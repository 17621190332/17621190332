"""Character management service."""
import json
from app.database import get_db
from app.data.game_data import RACES, CLASSES, ZONES, get_exp_for_level, get_stats_for_level


def create_character(user_id: int, name: str, race: str, class_type: str, faction: str) -> dict:
    if race not in RACES:
        return {"error": f"无效的种族: {race}"}
    if class_type not in CLASSES:
        return {"error": f"无效的职业: {class_type}"}
    if class_type not in RACES[race]["available_classes"]:
        return {"error": f"{RACES[race]['name']}不能选择{CLASSES[class_type]['name']}职业"}

    base_stats = CLASSES[class_type]["base_stats"]
    race_bonus = RACES[race]["stat_bonus"]
    stats = get_stats_for_level(base_stats, 1, race_bonus)

    with get_db() as conn:
        existing = conn.execute("SELECT id FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if existing:
            return {"error": "每个账号只能创建一个角色"}
        name_check = conn.execute("SELECT id FROM characters WHERE name = ?", (name,)).fetchone()
        if name_check:
            return {"error": "角色名已存在"}

        cursor = conn.execute(
            """INSERT INTO characters (user_id, name, race, class_type, faction, level, exp,
               hp, max_hp, mp, max_mp, attack, defense, magic_attack, magic_defense, speed,
               crit_rate, crit_damage, gold, current_zone, current_x, current_y, talent_points, talent_build)
               VALUES (?, ?, ?, ?, ?, 1, 0, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0.05, 1.5, 100, 'holy_light_plains', 400, 300, 0, '{}')""",
            (user_id, name, race, class_type, faction,
             stats["hp"], stats["hp"], stats["mp"], stats["mp"],
             stats["attack"], stats["defense"], stats["magic_attack"], stats["magic_defense"], stats["speed"])
        )
        char_id = cursor.lastrowid

        # Grant starting skills
        class_data = CLASSES[class_type]
        for idx, skill in enumerate(class_data["skills"][:4]):
            conn.execute(
                "INSERT INTO skills (character_id, skill_id, skill_name, level, is_equipped, slot_index) VALUES (?, ?, ?, 1, 1, ?)",
                (char_id, skill["id"], skill["name"], idx)
            )

        # Grant starting equipment
        if class_type in ["warrior", "paladin", "monk"]:
            _grant_equipment(conn, char_id, "学徒之剑", "main_weapon", "common", 1, attack_bonus=5)
        elif class_type in ["mage", "priest", "shadow_mage", "necromancer", "astrologer"]:
            _grant_equipment(conn, char_id, "学徒法杖", "main_weapon", "common", 1, magic_attack_bonus=5)
        elif class_type in ["assassin"]:
            _grant_equipment(conn, char_id, "学徒匕首", "main_weapon", "common", 1, attack_bonus=4, speed_bonus=1)
        elif class_type in ["ranger"]:
            _grant_equipment(conn, char_id, "猎人之弓", "main_weapon", "common", 1, attack_bonus=4, speed_bonus=1)

        _grant_equipment(conn, char_id, "布甲上衣", "chest", "common", 1, defense_bonus=3, hp_bonus=10)

        # Grant starting items
        conn.execute(
            "INSERT INTO inventory (character_id, item_name, item_type, quantity, quality, description) VALUES (?, '小回血丹', 'consumable', 10, 'common', '恢复50点生命')",
            (char_id,)
        )
        conn.execute(
            "INSERT INTO inventory (character_id, item_name, item_type, quantity, quality, description) VALUES (?, '小回蓝丹', 'consumable', 5, 'common', '恢复30点法力')",
            (char_id,)
        )

        return get_character(user_id)


def _grant_equipment(conn, char_id: int, name: str, slot: str, quality: str, level_req: int,
                     attack_bonus: int = 0, defense_bonus: int = 0, magic_attack_bonus: int = 0,
                     magic_defense_bonus: int = 0, hp_bonus: int = 0, mp_bonus: int = 0,
                     speed_bonus: int = 0, description: str = ""):
    conn.execute(
        """INSERT INTO equipment (character_id, name, slot, quality, level_req,
           attack_bonus, defense_bonus, magic_attack_bonus, magic_defense_bonus,
           hp_bonus, mp_bonus, speed_bonus, equipped, description)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?)""",
        (char_id, name, slot, quality, level_req, attack_bonus, defense_bonus,
         magic_attack_bonus, magic_defense_bonus, hp_bonus, mp_bonus, speed_bonus, description)
    )


def get_character(user_id: int) -> dict:
    with get_db() as conn:
        char = conn.execute("SELECT * FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}
        return dict(char)


def get_character_by_id(char_id: int) -> dict:
    with get_db() as conn:
        char = conn.execute("SELECT * FROM characters WHERE id = ?", (char_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}
        return dict(char)


def move_character(user_id: int, zone: str, x: int, y: int) -> dict:
    if zone not in ZONES:
        return {"error": f"无效的区域: {zone}"}
    with get_db() as conn:
        char = conn.execute("SELECT id, level FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}
        zone_data = ZONES[zone]
        if char["level"] < zone_data["level_range"][0]:
            return {"error": f"等级不足，需要{zone_data['level_range'][0]}级才能进入{zone_data['name']}"}
        conn.execute(
            "UPDATE characters SET current_zone = ?, current_x = ?, current_y = ? WHERE id = ?",
            (zone, x, y, char["id"])
        )
        return {"message": f"已移动到{zone_data['name']}", "zone": zone, "x": x, "y": y}


def gain_exp(user_id: int, exp_amount: int) -> dict:
    with get_db() as conn:
        char = conn.execute("SELECT * FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}

        new_exp = char["exp"] + exp_amount
        new_level = char["level"]
        talent_gained = 0
        leveled_up = False

        while new_level < 80:
            needed = get_exp_for_level(new_level + 1)
            if new_exp >= needed:
                new_exp -= needed
                new_level += 1
                talent_gained += 1
                leveled_up = True
            else:
                break

        if leveled_up:
            race = char["race"]
            class_type = char["class_type"]
            base_stats = CLASSES[class_type]["base_stats"]
            race_bonus = RACES[race]["stat_bonus"]
            stats = get_stats_for_level(base_stats, new_level, race_bonus)
            conn.execute(
                """UPDATE characters SET level = ?, exp = ?, max_hp = ?, hp = ?, max_mp = ?, mp = ?,
                   attack = ?, defense = ?, magic_attack = ?, magic_defense = ?, speed = ?,
                   talent_points = talent_points + ?
                   WHERE user_id = ?""",
                (new_level, new_exp, stats["hp"], stats["hp"], stats["mp"], stats["mp"],
                 stats["attack"], stats["defense"], stats["magic_attack"], stats["magic_defense"],
                 stats["speed"], talent_gained, user_id)
            )
            # Unlock new skills at certain levels
            if new_level >= 10:
                _try_unlock_skill(conn, char["id"], class_type, 4)
            if new_level >= 20:
                _try_unlock_skill(conn, char["id"], class_type, 5)
        else:
            conn.execute("UPDATE characters SET exp = ? WHERE user_id = ?", (new_exp, user_id))

        return {
            "exp_gained": exp_amount,
            "new_level": new_level,
            "new_exp": new_exp,
            "leveled_up": leveled_up,
            "talent_gained": talent_gained
        }


def _try_unlock_skill(conn, char_id: int, class_type: str, skill_index: int):
    class_data = CLASSES[class_type]
    if skill_index < len(class_data["skills"]):
        skill = class_data["skills"][skill_index]
        existing = conn.execute(
            "SELECT id FROM skills WHERE character_id = ? AND skill_id = ?",
            (char_id, skill["id"])
        ).fetchone()
        if not existing:
            conn.execute(
                "INSERT INTO skills (character_id, skill_id, skill_name, level, is_equipped, slot_index) VALUES (?, ?, ?, 1, 1, ?)",
                (char_id, skill["id"], skill["name"], skill_index)
            )


def allocate_talent(user_id: int, branch: str, points: int) -> dict:
    with get_db() as conn:
        char = conn.execute("SELECT * FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}
        if char["talent_points"] < points:
            return {"error": f"天赋点不足，当前{char['talent_points']}点"}

        class_data = CLASSES[char["class_type"]]
        if branch not in class_data["talent_branches"]:
            return {"error": f"无效的天赋分支: {branch}"}

        talent_build = json.loads(char["talent_build"]) if char["talent_build"] else {}
        current = talent_build.get(branch, 0)
        talent_build[branch] = current + points

        conn.execute(
            "UPDATE characters SET talent_points = talent_points - ?, talent_build = ? WHERE user_id = ?",
            (points, json.dumps(talent_build), user_id)
        )
        return {"message": f"已分配{points}天赋点到{branch}", "talent_build": talent_build, "remaining": char["talent_points"] - points}


def heal_character(user_id: int, hp_amount: int = 0, mp_amount: int = 0) -> dict:
    with get_db() as conn:
        char = conn.execute("SELECT * FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}
        new_hp = min(char["hp"] + hp_amount, char["max_hp"])
        new_mp = min(char["mp"] + mp_amount, char["max_mp"])
        conn.execute("UPDATE characters SET hp = ?, mp = ? WHERE user_id = ?", (new_hp, new_mp, user_id))
        return {"hp": new_hp, "mp": new_mp, "max_hp": char["max_hp"], "max_mp": char["max_mp"]}
