"""Dungeon and Boss Battle Service - 副本与Boss战服务"""
import random
import json
from datetime import datetime
from app.database import get_db
from app.data.xianxia_boss_system import (
    DUNGEON_SCENES, BOSS_MODELS, BOSS_MECHANICS,
    DUNGEON_STORIES, DUNGEON_REWARDS
)


def start_dungeon(user_id: int, dungeon_id: str) -> dict:
    """开始一个副本"""
    if dungeon_id not in DUNGEON_SCENES:
        return {"error": f"副本不存在: {dungeon_id}"}

    with get_db() as conn:
        char = conn.execute("SELECT * FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}

        dungeon_story = DUNGEON_STORIES.get(dungeon_id, {})
        dungeon_scene = DUNGEON_SCENES[dungeon_id]

        dungeon_session = {
            "dungeon_id": dungeon_id,
            "character_id": char["id"],
            "started_at": datetime.now().isoformat(),
            "current_phase": 1,
            "boss_hp_percent": 100,
            "status": "in_progress"
        }

        conn.execute(
            """INSERT INTO dungeon_sessions 
               (character_id, dungeon_id, started_at, current_phase, boss_hp_percent, status)
               VALUES (?, ?, ?, ?, ?, ?)""",
            (char["id"], dungeon_id, dungeon_session["started_at"], 1, 100, "in_progress")
        )
        session_id = conn.lastrowid

        return {
            "success": True,
            "session_id": session_id,
            "dungeon": dungeon_scene,
            "story": dungeon_story,
            "dialogue": dungeon_story.get("intro_dialogue", [])
        }


def get_dungeon_boss(dungeon_id: str) -> dict:
    """获取副本Boss信息"""
    boss_map = {
        "wanfu_cave": "black_water_snake",
        "flaming_mountain": "bull_demon_king",
        "qingyun_temple": "qingyun_zhangjiao"
    }

    boss_id = boss_map.get(dungeon_id)
    if not boss_id or boss_id not in BOSS_MODELS:
        return {"error": "Boss未找到"}

    return {
        "model": BOSS_MODELS[boss_id],
        "mechanics": BOSS_MECHANICS.get(boss_id, {})
    }


def boss_battle_turn(
    user_id: int,
    session_id: int,
    action: str,
    skill_id: str = None
) -> dict:
    """Boss战回合"""
    with get_db() as conn:
        session = conn.execute(
            "SELECT * FROM dungeon_sessions WHERE id = ?", (session_id,)
        ).fetchone()
        if not session:
            return {"error": "副本会话不存在"}

        if session["status"] != "in_progress":
            return {"error": "副本已结束"}

        char = conn.execute("SELECT * FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}

        dungeon_id = session["dungeon_id"]
        boss_data = get_dungeon_boss(dungeon_id)
        if "error" in boss_data:
            return boss_data

        boss_model = boss_data["model"]
        boss_mechanics = boss_data["mechanics"]

        equip_bonus = _get_equipment_bonuses(conn, char["id"])
        char_attack = char["attack"] + equip_bonus.get("attack", 0)
        char_defense = char["defense"] + equip_bonus.get("defense", 0)
        char_magic_attack = char["magic_attack"] + equip_bonus.get("magic_attack", 0)
        char_crit_rate = char["crit_rate"] + equip_bonus.get("crit_rate", 0)

        battle_log = []
        turn_result = {"log": [], "player_damage_dealt": 0, "boss_damage_dealt": 0}

        base_boss_hp = _calculate_boss_hp(boss_model["level"], char["level"])
        current_boss_hp = int(base_boss_hp * (session["boss_hp_percent"] / 100))
        current_char_hp = char["hp"]

        if action == "attack":
            damage, is_crit = _calculate_player_damage(
                char_attack, char_magic_attack, char_crit_rate, char["crit_damage"],
                boss_mechanics.get("resistances", {})
            )
            current_boss_hp -= damage
            turn_result["player_damage_dealt"] = damage
            crit_text = "（暴击！）" if is_crit else ""
            battle_log.append(f"你对{boss_model['name']}造成了 {damage} 点伤害{crit_text}")

        elif action == "skill" and skill_id:
            damage, is_crit, skill_name = _calculate_skill_damage(
                skill_id, char["class_type"], char_attack, char_magic_attack,
                char_crit_rate, char["crit_damage"], boss_mechanics.get("resistances", {})
            )
            if damage > 0:
                current_boss_hp -= damage
                turn_result["player_damage_dealt"] = damage
                crit_text = "（暴击！）" if is_crit else ""
                battle_log.append(f"你使用【{skill_name}】对{boss_model['name']}造成了 {damage} 点伤害{crit_text}")

        elif action == "defend":
            char_defense *= 2
            battle_log.append("你采取防御姿态！")

        new_boss_hp_percent = max(0, (current_boss_hp / base_boss_hp) * 100)

        if current_boss_hp > 0:
            boss_damage = _calculate_boss_damage(
                boss_model, boss_mechanics, char_defense, char["level"], session["current_phase"]
            )
            current_char_hp -= boss_damage
            turn_result["boss_damage_dealt"] = boss_damage
            battle_log.append(f"{boss_model['name']}对你造成了 {boss_damage} 点伤害！")

        new_phase = session["current_phase"]
        phase_transitions = boss_mechanics.get("phase_transitions", [])
        for transition in phase_transitions:
            if (new_boss_hp_percent <= transition["hp_percent"] and
                    new_boss_hp_percent > 0 and
                    new_phase < len(phase_transitions) + 1):
                new_phase = len(phase_transitions) + 1
                battle_log.append(f"{boss_model['name']}进入了狂暴状态！")
                break

        if current_boss_hp <= 0:
            rewards = _calculate_dungeon_rewards(dungeon_id, char["level"])
            conn.execute(
                "UPDATE dungeon_sessions SET status = 'completed', completed_at = ? WHERE id = ?",
                (datetime.now().isoformat(), session_id)
            )
            _grant_rewards(conn, char["id"], rewards)
            return {
                "result": "victory",
                "log": battle_log,
                "boss_hp_percent": 0,
                "char_hp": max(1, current_char_hp),
                "phase": new_phase,
                "rewards": rewards,
                "dialogue": DUNGEON_STORIES[dungeon_id].get("victory_dialogue", [])
            }

        if current_char_hp <= 0:
            conn.execute(
                "UPDATE dungeon_sessions SET status = 'defeated', completed_at = ? WHERE id = ?",
                (datetime.now().isoformat(), session_id)
            )
            return {
                "result": "defeat",
                "log": battle_log + [f"你被{boss_model['name']}击败了..."],
                "boss_hp_percent": new_boss_hp_percent,
                "char_hp": 1,
                "phase": new_phase
            }

        conn.execute(
            "UPDATE dungeon_sessions SET current_phase = ?, boss_hp_percent = ? WHERE id = ?",
            (new_phase, new_boss_hp_percent, session_id)
        )
        conn.execute(
            "UPDATE characters SET hp = ? WHERE id = ?",
            (max(1, current_char_hp), char["id"])
        )

        return {
            "result": "continue",
            "log": battle_log,
            "boss_hp_percent": new_boss_hp_percent,
            "char_hp": current_char_hp,
            "phase": new_phase
        }


def _calculate_boss_hp(boss_level: int, player_level: int) -> int:
    """计算Boss血量 - 数值平衡"""
    level_diff = player_level - boss_level
    base_hp = 500 + (boss_level * 150)

    if level_diff > 0:
        multiplier = max(0.6, 1 - (level_diff * 0.05))
    elif level_diff < 0:
        multiplier = min(2.0, 1 + (abs(level_diff) * 0.08))
    else:
        multiplier = 1.0

    return int(base_hp * multiplier)


def _calculate_player_damage(
    attack: int, magic_attack: int, crit_rate: float, crit_damage: float,
    resistances: dict
) -> tuple[int, bool]:
    """计算玩家伤害"""
    base_damage = attack * 1.2 + magic_attack * 0.5
    is_crit = random.random() < crit_rate

    if is_crit:
        base_damage *= crit_damage

    final_damage = int(max(1, base_damage))
    return final_damage, is_crit


def _calculate_skill_damage(
    skill_id: str, class_type: str, attack: int, magic_attack: int,
    crit_rate: float, crit_damage: float, resistances: dict
) -> tuple[int, bool, str]:
    """计算技能伤害"""
    skills = {
        "fireball": {"name": "火球术", "damage": 35, "magic_scaling": 1.5},
        "sword_strike": {"name": "剑斩", "damage": 40, "attack_scaling": 1.4},
        "heal": {"name": "治疗术", "damage": 0},
        "thunder": {"name": "雷电术", "damage": 45, "magic_scaling": 1.6}
    }

    skill = skills.get(skill_id, {"name": "普通攻击", "damage": 30, "attack_scaling": 1.0})
    base_damage = skill.get("damage", 0)

    if "attack_scaling" in skill:
        base_damage += attack * skill["attack_scaling"]
    if "magic_scaling" in skill:
        base_damage += magic_attack * skill["magic_scaling"]

    is_crit = random.random() < crit_rate
    if is_crit:
        base_damage *= crit_damage

    return int(max(1, base_damage)), is_crit, skill["name"]


def _calculate_boss_damage(
    boss_model: dict, boss_mechanics: dict, player_defense: int,
    player_level: int, phase: int
) -> int:
    """计算Boss伤害 - 数值平衡"""
    boss_level = boss_model["level"]
    level_diff = player_level - boss_level

    base_damage = 20 + (boss_level * 8)
    phase_multiplier = 1 + (phase - 1) * 0.15

    if level_diff > 0:
        level_multiplier = max(0.5, 1 - (level_diff * 0.04))
    elif level_diff < 0:
        level_multiplier = min(1.8, 1 + (abs(level_diff) * 0.06))
    else:
        level_multiplier = 1.0

    damage = int((base_damage * phase_multiplier * level_multiplier) - (player_defense * 0.3))
    return max(5, damage)


def _calculate_dungeon_rewards(dungeon_id: str, player_level: int) -> dict:
    """计算副本奖励"""
    reward_data = DUNGEON_REWARDS.get(dungeon_id, {})
    if not reward_data:
        return {"exp": 0, "gold": 0, "items": []}

    exp = random.randint(*reward_data["exp_range"])
    gold = random.randint(*reward_data["gold_range"])

    items = reward_data.get("guaranteed_items", []).copy()
    loot_table = reward_data.get("loot_table", [])

    for loot in loot_table:
        if random.random() < loot["chance"]:
            items.append({
                "name": loot["item"],
                "type": loot["type"],
                "quality": loot["quality"]
            })

    return {
        "exp": exp,
        "gold": gold,
        "items": items
    }


def _grant_rewards(conn, char_id: int, rewards: dict):
    """发放奖励"""
    conn.execute(
        "UPDATE characters SET exp = exp + ?, gold = gold + ? WHERE id = ?",
        (rewards["exp"], rewards["gold"], char_id)
    )

    for item in rewards["items"]:
        conn.execute(
            "INSERT INTO inventory (character_id, item_name, item_type, quantity, description) VALUES (?, ?, ?, 1, ?)",
            (char_id, item["name"], item.get("type", "material"), f"品质: {item.get('quality', 'common')}")
        )


def _get_equipment_bonuses(conn, char_id: int) -> dict:
    """获取装备加成"""
    equips = conn.execute(
        "SELECT * FROM equipment WHERE character_id = ? AND equipped = 1", (char_id,)
    ).fetchall()
    bonus = {"attack": 0, "defense": 0, "magic_attack": 0, "magic_defense": 0,
             "hp": 0, "mp": 0, "speed": 0, "crit_rate": 0}
    for eq in equips:
        for key in bonus:
            bonus[key] += eq.get(f"{key}_bonus", 0)
    return bonus


def get_dungeon_list() -> list:
    """获取副本列表"""
    return [
        {
            "id": dungeon_id,
            "name": data["name"],
            "name_en": data.get("name_en"),
            "type": data["type"],
            "theme": data["theme"],
            "description": data["description"]
        }
        for dungeon_id, data in DUNGEON_SCENES.items()
    ]
