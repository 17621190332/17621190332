"""Combat service for PVE and PVP battles."""
import random
import json
from app.database import get_db
from app.data.game_data import ZONES, CLASSES, EQUIPMENT_QUALITIES, EQUIPMENT_TEMPLATES, AFFIXES, DUNGEONS
from app.services.character_service import gain_exp


def battle_monster(user_id: int, target_name: str, zone: str) -> dict:
    if zone not in ZONES:
        return {"error": f"无效的区域: {zone}"}

    zone_data = ZONES[zone]
    monster = None
    for m in zone_data["monsters"]:
        if m["name"] == target_name:
            monster = m
            break

    if not monster:
        return {"error": f"在{zone_data['name']}中未找到{target_name}"}

    with get_db() as conn:
        char = conn.execute("SELECT * FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}

        if char["hp"] <= 0:
            return {"error": "角色已死亡，请先复活或使用回血道具"}

        # Get equipped items bonuses
        equip_bonus = _get_equipment_bonuses(conn, char["id"])
        char_attack = char["attack"] + equip_bonus.get("attack", 0)
        char_defense = char["defense"] + equip_bonus.get("defense", 0)
        char_hp = char["hp"]
        char_magic_attack = char["magic_attack"] + equip_bonus.get("magic_attack", 0)
        char_crit_rate = char["crit_rate"] + equip_bonus.get("crit_rate", 0)

        # Get character skills
        skills = conn.execute(
            "SELECT * FROM skills WHERE character_id = ? AND is_equipped = 1", (char["id"],)
        ).fetchall()

        # Simulate combat
        monster_hp = monster["hp"]
        monster_attack = monster["attack"]
        monster_defense = monster["defense"]
        battle_log = []
        turn = 0
        max_turns = 30

        while monster_hp > 0 and char_hp > 0 and turn < max_turns:
            turn += 1

            # Player attack
            use_skill = None
            if skills and random.random() < 0.6:
                skill_row = random.choice(skills)
                skill_data = _get_skill_data(char["class_type"], skill_row["skill_id"])
                if skill_data and skill_data.get("damage", 0) > 0:
                    use_skill = skill_data

            if use_skill:
                base_dmg = use_skill["damage"] + char_attack + char_magic_attack * 0.5
                is_crit = random.random() < char_crit_rate
                if is_crit:
                    base_dmg *= char["crit_damage"]
                dmg = max(1, int(base_dmg - monster_defense * 0.3))
                if use_skill.get("aoe"):
                    dmg = int(dmg * 0.8)
                monster_hp -= dmg
                crit_text = "（暴击！）" if is_crit else ""
                battle_log.append(f"你使用【{use_skill['name']}】对{target_name}造成{dmg}点伤害{crit_text}")
            else:
                base_dmg = char_attack * 1.2
                is_crit = random.random() < char_crit_rate
                if is_crit:
                    base_dmg *= char["crit_damage"]
                dmg = max(1, int(base_dmg - monster_defense * 0.3))
                monster_hp -= dmg
                crit_text = "（暴击！）" if is_crit else ""
                battle_log.append(f"你对{target_name}造成{dmg}点伤害{crit_text}")

            if monster_hp <= 0:
                break

            # Monster attack
            m_dmg = max(1, int(monster_attack * 1.1 - char_defense * 0.4))
            if random.random() < 0.1:  # dodge chance
                battle_log.append(f"{target_name}的攻击被你闪避了！")
            else:
                char_hp -= m_dmg
                battle_log.append(f"{target_name}对你造成{m_dmg}点伤害")

        # Determine result
        if monster_hp <= 0:
            result = "victory"
            exp_gained = monster["exp"]
            gold_gained = monster["gold"]

            # Random loot
            loot = _generate_loot(char["level"], monster.get("type", "normal"))

            # Update character
            new_hp = max(1, char_hp)
            conn.execute("UPDATE characters SET hp = ?, gold = gold + ? WHERE user_id = ?",
                         (new_hp, gold_gained, user_id))

            # Add loot to inventory/equipment
            loot_names = []
            for item in loot:
                if item["type"] == "equipment":
                    conn.execute(
                        """INSERT INTO equipment (character_id, name, slot, quality, level_req,
                           attack_bonus, defense_bonus, magic_attack_bonus, magic_defense_bonus,
                           hp_bonus, mp_bonus, speed_bonus, special_effect, affixes, description)
                           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)""",
                        (char["id"], item["name"], item["slot"], item["quality"], item["level_req"],
                         item.get("attack_bonus", 0), item.get("defense_bonus", 0),
                         item.get("magic_attack_bonus", 0), item.get("magic_defense_bonus", 0),
                         item.get("hp_bonus", 0), item.get("mp_bonus", 0), item.get("speed_bonus", 0),
                         item.get("special_effect", ""), json.dumps(item.get("affixes", [])),
                         item.get("description", ""))
                    )
                    loot_names.append(f"[{EQUIPMENT_QUALITIES[item['quality']]['name']}]{item['name']}")
                else:
                    existing = conn.execute(
                        "SELECT id, quantity FROM inventory WHERE character_id = ? AND item_name = ?",
                        (char["id"], item["name"])
                    ).fetchone()
                    if existing:
                        conn.execute("UPDATE inventory SET quantity = quantity + 1 WHERE id = ?", (existing["id"],))
                    else:
                        conn.execute(
                            "INSERT INTO inventory (character_id, item_name, item_type, quantity, description) VALUES (?, ?, ?, 1, ?)",
                            (char["id"], item["name"], item.get("item_type", "material"), item.get("description", ""))
                        )
                    loot_names.append(item["name"])

            # Log battle
            conn.execute(
                "INSERT INTO battle_logs (character_id, battle_type, enemy_name, result, exp_gained, gold_gained, loot) VALUES (?, 'pve', ?, 'victory', ?, ?, ?)",
                (char["id"], target_name, exp_gained, gold_gained, json.dumps(loot_names))
            )

            # Gain exp (this commits separately)
            exp_result = gain_exp(user_id, exp_gained)

            battle_log.append(f"战斗胜利！获得{exp_gained}经验和{gold_gained}金币")
            if loot_names:
                battle_log.append(f"战利品: {', '.join(loot_names)}")
            if exp_result.get("leveled_up"):
                battle_log.append(f"恭喜！升级到{exp_result['new_level']}级！")

            return {
                "result": result,
                "battle_log": battle_log,
                "exp_gained": exp_gained,
                "gold_gained": gold_gained,
                "loot": loot_names,
                "leveled_up": exp_result.get("leveled_up", False),
                "new_level": exp_result.get("new_level", char["level"]),
                "hp_remaining": new_hp
            }
        else:
            result = "defeat"
            conn.execute("UPDATE characters SET hp = 1 WHERE user_id = ?", (user_id,))
            conn.execute(
                "INSERT INTO battle_logs (character_id, battle_type, enemy_name, result) VALUES (?, 'pve', ?, 'defeat')",
                (char["id"], target_name)
            )
            battle_log.append(f"战斗失败！你被{target_name}击败了...")
            return {
                "result": result,
                "battle_log": battle_log,
                "exp_gained": 0,
                "gold_gained": 0,
                "loot": [],
                "hp_remaining": 1
            }


def _get_equipment_bonuses(conn, char_id: int) -> dict:
    equips = conn.execute(
        "SELECT * FROM equipment WHERE character_id = ? AND equipped = 1", (char_id,)
    ).fetchall()
    bonus = {"attack": 0, "defense": 0, "magic_attack": 0, "magic_defense": 0,
             "hp": 0, "mp": 0, "speed": 0, "crit_rate": 0}
    for eq in equips:
        bonus["attack"] += eq["attack_bonus"]
        bonus["defense"] += eq["defense_bonus"]
        bonus["magic_attack"] += eq["magic_attack_bonus"]
        bonus["magic_defense"] += eq["magic_defense_bonus"]
        bonus["hp"] += eq["hp_bonus"]
        bonus["mp"] += eq["mp_bonus"]
        bonus["speed"] += eq["speed_bonus"]
        bonus["crit_rate"] += eq["crit_rate_bonus"]
    return bonus


def _get_skill_data(class_type: str, skill_id: str) -> dict:
    class_data = CLASSES.get(class_type, {})
    for skill in class_data.get("skills", []):
        if skill["id"] == skill_id:
            return skill
    return {}


def _generate_loot(char_level: int, monster_type: str) -> list:
    loot = []
    # Drop rate based on monster type
    if monster_type == "normal":
        equip_chance = 0.15
        quality_weights = {"common": 60, "uncommon": 30, "rare": 10}
    elif monster_type == "elite":
        equip_chance = 0.35
        quality_weights = {"common": 20, "uncommon": 40, "rare": 30, "epic": 10}
    elif monster_type == "boss":
        equip_chance = 0.70
        quality_weights = {"uncommon": 20, "rare": 40, "epic": 30, "legendary": 10}
    elif monster_type == "world_boss":
        equip_chance = 1.0
        quality_weights = {"rare": 20, "epic": 40, "legendary": 30, "artifact": 10}
    else:
        equip_chance = 0.15
        quality_weights = {"common": 70, "uncommon": 30}

    if random.random() < equip_chance:
        # Generate equipment drop
        quality = _weighted_choice(quality_weights)
        suitable = [t for t in EQUIPMENT_TEMPLATES if t["level_req"] <= char_level + 5]
        if suitable:
            template = random.choice(suitable)
            equip = dict(template)
            equip["type"] = "equipment"
            equip["quality"] = quality
            quality_data = EQUIPMENT_QUALITIES[quality]
            mult = quality_data["stat_multiplier"]
            for key in ["attack_bonus", "defense_bonus", "magic_attack_bonus", "magic_defense_bonus", "hp_bonus", "mp_bonus", "speed_bonus"]:
                if key in equip:
                    equip[key] = int(equip[key] * mult)

            # Add random affixes
            affix_count = quality_data["affix_count"]
            if affix_count > 0:
                selected_affixes = random.sample(AFFIXES, min(affix_count, len(AFFIXES)))
                equip["affixes"] = [a["name"] for a in selected_affixes]
                for a in selected_affixes:
                    for key, val in a["effect"].items():
                        if key in equip:
                            equip[key] = equip.get(key, 0) + val
                        else:
                            equip[key] = val

            loot.append(equip)

    # Material/consumable drops
    if random.random() < 0.4:
        materials = ["强化石", "附魔精华", "星核碎片"]
        mat = random.choice(materials)
        loot.append({"name": mat, "type": "material", "item_type": "material", "description": f"可用于装备强化的材料"})

    if random.random() < 0.3:
        potions = ["小回血丹", "小回蓝丹"]
        pot = random.choice(potions)
        loot.append({"name": pot, "type": "consumable", "item_type": "consumable", "description": "恢复药水"})

    return loot


def _weighted_choice(weights: dict) -> str:
    total = sum(weights.values())
    r = random.uniform(0, total)
    cumulative = 0
    for key, weight in weights.items():
        cumulative += weight
        if r <= cumulative:
            return key
    return list(weights.keys())[-1]


def dungeon_battle(user_id: int, dungeon_id: str) -> dict:
    dungeon = None
    for d in DUNGEONS:
        if d["id"] == dungeon_id:
            dungeon = d
            break

    if not dungeon:
        return {"error": f"未找到副本: {dungeon_id}"}

    with get_db() as conn:
        char = conn.execute("SELECT * FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}
        if char["level"] < dungeon["level_req"]:
            return {"error": f"等级不足，需要{dungeon['level_req']}级"}

        equip_bonus = _get_equipment_bonuses(conn, char["id"])
        char_attack = char["attack"] + equip_bonus.get("attack", 0)
        char_defense = char["defense"] + equip_bonus.get("defense", 0)
        char_hp = char["hp"]
        char_max_hp = char["max_hp"] + equip_bonus.get("hp", 0)

        battle_log = [f"进入副本: {dungeon['name']} ({dungeon['difficulty']})"]
        total_exp = 0
        total_gold = 0
        all_loot = []
        bosses_killed = 0

        for boss in dungeon["bosses"]:
            boss_hp = boss["hp"]
            battle_log.append(f"\n--- 遭遇BOSS: {boss['name']} (Lv.{boss['level']}) ---")

            # Simplified boss combat
            turns = 0
            while boss_hp > 0 and char_hp > 0 and turns < 50:
                turns += 1
                # Player damage
                dmg = max(1, int(char_attack * 1.5 + char["magic_attack"] * 0.5 - boss["defense"] * 0.3))
                dmg = int(dmg * random.uniform(0.9, 1.2))
                if random.random() < char["crit_rate"]:
                    dmg = int(dmg * char["crit_damage"])
                boss_hp -= dmg

                if boss_hp <= 0:
                    break

                # Boss damage
                b_dmg = max(1, int(boss["attack"] * 1.1 - char_defense * 0.4))
                b_dmg = int(b_dmg * random.uniform(0.8, 1.2))
                char_hp -= b_dmg

            if boss_hp <= 0:
                bosses_killed += 1
                total_exp += boss["exp"]
                total_gold += boss["gold"]
                battle_log.append(f"击败{boss['name']}! +{boss['exp']}经验 +{boss['gold']}金币")
                # Heal between bosses
                char_hp = min(char_max_hp, char_hp + int(char_max_hp * 0.3))
            else:
                battle_log.append(f"被{boss['name']}击败...")
                break

        if bosses_killed == len(dungeon["bosses"]):
            # Full clear bonus
            bonus_exp = total_exp // 2
            bonus_gold = total_gold // 2
            total_exp += bonus_exp
            total_gold += bonus_gold
            battle_log.append(f"\n副本通关！额外奖励: +{bonus_exp}经验 +{bonus_gold}金币")

            # Generate dungeon loot
            for quality_name in dungeon["rewards"]:
                if random.random() < 0.5:
                    suitable = [t for t in EQUIPMENT_TEMPLATES if t["level_req"] <= char["level"] + 10]
                    if suitable:
                        template = random.choice(suitable)
                        equip = dict(template)
                        equip["quality"] = quality_name
                        quality_data = EQUIPMENT_QUALITIES[quality_name]
                        mult = quality_data["stat_multiplier"]
                        for key in ["attack_bonus", "defense_bonus", "magic_attack_bonus", "magic_defense_bonus", "hp_bonus", "mp_bonus", "speed_bonus"]:
                            if key in equip:
                                equip[key] = int(equip[key] * mult)
                        conn.execute(
                            """INSERT INTO equipment (character_id, name, slot, quality, level_req,
                               attack_bonus, defense_bonus, magic_attack_bonus, magic_defense_bonus,
                               hp_bonus, mp_bonus, speed_bonus, special_effect, description)
                               VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)""",
                            (char["id"], equip["name"], equip["slot"], equip["quality"], equip["level_req"],
                             equip.get("attack_bonus", 0), equip.get("defense_bonus", 0),
                             equip.get("magic_attack_bonus", 0), equip.get("magic_defense_bonus", 0),
                             equip.get("hp_bonus", 0), equip.get("mp_bonus", 0), equip.get("speed_bonus", 0),
                             equip.get("special_effect", ""), equip.get("description", ""))
                        )
                        all_loot.append(f"[{quality_data['name']}]{equip['name']}")

        conn.execute("UPDATE characters SET hp = ?, gold = gold + ? WHERE user_id = ?",
                     (max(1, char_hp), total_gold, user_id))

        exp_result = gain_exp(user_id, total_exp)

        return {
            "dungeon_name": dungeon["name"],
            "difficulty": dungeon["difficulty"],
            "bosses_killed": bosses_killed,
            "total_bosses": len(dungeon["bosses"]),
            "cleared": bosses_killed == len(dungeon["bosses"]),
            "battle_log": battle_log,
            "exp_gained": total_exp,
            "gold_gained": total_gold,
            "loot": all_loot,
            "leveled_up": exp_result.get("leveled_up", False),
            "new_level": exp_result.get("new_level", char["level"])
        }


def pvp_battle(user_id: int, arena_type: str) -> dict:
    with get_db() as conn:
        char = conn.execute("SELECT * FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}

        # Simulate PVP against AI opponent
        opponent_level = max(1, char["level"] + random.randint(-3, 3))
        opponent_name = random.choice(["影刃·暗夜", "圣光·阿瑟", "星穹·伊莎", "铁炉·格鲁", "银月·塞伦"])
        opponent_class = random.choice(list(CLASSES.keys()))

        base_stats = CLASSES[opponent_class]["base_stats"]
        growth = 1 + (opponent_level - 1) * 0.08
        opp_hp = int(base_stats["hp"] * growth)
        opp_attack = int(base_stats["attack"] * growth)
        opp_defense = int(base_stats["defense"] * growth)

        equip_bonus = _get_equipment_bonuses(conn, char["id"])
        char_power = char["attack"] + char["magic_attack"] + char["defense"] + equip_bonus.get("attack", 0)
        opp_power = opp_attack + opp_defense + int(base_stats["magic_attack"] * growth)

        # Simplified PVP
        win_chance = 0.5 + (char_power - opp_power) / max(1, (char_power + opp_power)) * 0.3
        win_chance = max(0.2, min(0.8, win_chance))

        battle_log = [f"PVP {arena_type} 对战: {opponent_name} (Lv.{opponent_level} {CLASSES[opponent_class]['name']})"]

        if random.random() < win_chance:
            result = "victory"
            rating_change = random.randint(15, 30)
            battle_log.append(f"战斗胜利！积分+{rating_change}")
        else:
            result = "defeat"
            rating_change = -random.randint(10, 20)
            battle_log.append(f"战斗失败！积分{rating_change}")

        # Get or create PVP record
        last_record = conn.execute(
            "SELECT arena_rating FROM pvp_records WHERE character_id = ? ORDER BY id DESC LIMIT 1",
            (char["id"],)
        ).fetchone()
        current_rating = last_record["arena_rating"] if last_record else 1000
        new_rating = max(0, current_rating + rating_change)

        conn.execute(
            "INSERT INTO pvp_records (character_id, opponent_name, result, rating_change, arena_rating) VALUES (?, ?, ?, ?, ?)",
            (char["id"], f"{opponent_name}(Lv.{opponent_level})", result, rating_change, new_rating)
        )

        # PVP rewards
        exp_gained = 0
        gold_gained = 0
        if result == "victory":
            exp_gained = int(50 * char["level"] * 0.5)
            gold_gained = int(20 * char["level"] * 0.3)
            conn.execute("UPDATE characters SET gold = gold + ? WHERE user_id = ?", (gold_gained, user_id))
            gain_exp(user_id, exp_gained)

        return {
            "result": result,
            "opponent": f"{opponent_name} (Lv.{opponent_level} {CLASSES[opponent_class]['name']})",
            "battle_log": battle_log,
            "rating_change": rating_change,
            "new_rating": new_rating,
            "exp_gained": exp_gained,
            "gold_gained": gold_gained
        }
