"""武侠仙侠系统服务 - 门派、NPC、修仙、剧情系统"""
import json
from app.database import get_db
from app.data.wuxia_data import (
    SECTS, WUXIA_NPCS, WUXIA_QUESTS, CULTIVATION_REALMS,
    ROOT_BONES, WUXIA_ZONES, WUXIA_MONSTERS, WUXIA_EQUIPMENT, WUXIA_ACHIEVEMENTS
)
from app.data.xianxia_story_quests import (
    XIANXIA_MAIN_STORY, XIANXIA_LOVE_QUESTS, XIANXIA_ADVENTURE_QUESTS,
    XIANXIA_HIDDEN_QUESTS, XIANXIA_DAILY_QUESTS, XIANXIA_FACTION_QUESTS,
    XIANXIA_ACHIEVEMENTS
)
from app.data.xianxia_zones import XIANXIA_ADDITIONAL_ZONES
from app.data.xianxia_npcs import XIANXIA_NPCS, XIANXIA_ADDITIONAL_CHARACTERS
from app.data.xianxia_monsters import XIANXIA_MONSTERS


def init_wuxia_data():
    """初始化武侠仙侠数据到数据库"""
    with get_db() as conn:
        for sect_id, sect in SECTS.items():
            conn.execute("""
                INSERT OR IGNORE INTO sects (name, description, leader_title)
                VALUES (?, ?, ?)
            """, (sect["name"], sect["description"], sect["leader_title"]))
        
        for npc in WUXIA_NPCS:
            conn.execute("""
                INSERT OR IGNORE INTO npcs (npc_id, name, title, zone, x, y, npc_type, faction, sect_id, description)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """, (
                npc["npc_id"], npc["name"], npc.get("title"), npc["zone"],
                npc["x"], npc["y"], npc["npc_type"], npc.get("faction"),
                npc.get("sect_id"), npc["description"]
            ))
            if "dialogues" in npc:
                for dialogue in npc["dialogues"]:
                    conn.execute("""
                        INSERT OR IGNORE INTO dialogues (npc_id, dialogue_id, speaker, content, options, next_dialogue, quest_trigger)
                        VALUES (?, ?, ?, ?, ?, ?, ?)
                    """, (
                        npc["npc_id"], dialogue["dialogue_id"], dialogue["speaker"],
                        dialogue["content"], json.dumps(dialogue.get("options", [])),
                        dialogue.get("next"), dialogue.get("quest_trigger")
                    ))
        
        for ach in WUXIA_ACHIEVEMENTS:
            conn.execute("""
                INSERT OR IGNORE INTO achievements (achievement_id, name, description, category, points, condition)
                VALUES (?, ?, ?, ?, ?, ?)
            """, (ach["achievement_id"], ach["name"], ach["description"], 
                  ach["category"], ach["points"], ach["condition"]))
        
        for ach in XIANXIA_ACHIEVEMENTS:
            conn.execute("""
                INSERT OR IGNORE INTO achievements (achievement_id, name, description, category, points, condition)
                VALUES (?, ?, ?, ?, ?, ?)
            """, (ach["achievement_id"], ach["name"], ach["description"], 
                  ach["category"], ach["points"], ach["condition"]))


def get_sects_list() -> list:
    """获取所有门派列表"""
    sects_list = []
    for sect_id, sect in SECTS.items():
        sects_list.append({
            "sect_id": sect_id,
            "name": sect["name"],
            "description": sect["description"],
            "specialty": sect["specialty"],
            "leader_title": sect["leader_title"],
            "colors": sect["colors"],
            "entry_requirement": sect["entry_requirement"]
        })
    return sects_list


def get_sect_info(sect_id: str) -> dict:
    """获取门派详细信息"""
    if sect_id not in SECTS:
        return {"error": "门派不存在"}
    return SECTS[sect_id]


def join_sect(user_id: int, sect_id: str) -> dict:
    """加入门派"""
    with get_db() as conn:
        char = conn.execute("SELECT * FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}
        
        if sect_id not in SECTS:
            return {"error": "门派不存在"}
        
        sect = SECTS[sect_id]
        if char["level"] < sect["entry_requirement"].get("level", 1):
            return {"error": f"等级不足，需要达到{sect['entry_requirement'].get('level', 1)}级"}
        
        existing = conn.execute("""
            SELECT sm.id FROM sect_members sm
            JOIN characters c ON sm.character_id = c.id
            WHERE c.user_id = ?
        """, (user_id,)).fetchone()
        
        if existing:
            return {"error": "你已经加入了一个门派"}
        
        sect_db = conn.execute("SELECT id FROM sects WHERE name = ?", (sect["name"],)).fetchone()
        if not sect_db:
            sect_db = conn.execute("""
                INSERT INTO sects (name, description, leader_title)
                VALUES (?, ?, ?)
            """, (sect["name"], sect["description"], sect["leader_title"]))
            sect_id_db = sect_db.lastrowid
        else:
            sect_id_db = sect_db["id"]
        
        conn.execute("""
            INSERT INTO sect_members (sect_id, character_id, role, contribution, level)
            VALUES (?, ?, ?, 0, 1)
        """, (sect_id_db, char["id"], sect["ranks"][0]))
        
        conn.execute("UPDATE sects SET member_count = member_count + 1 WHERE id = ?", (sect_id_db,))
        
        _init_cultivation(conn, char["id"])
        
        _unlock_achievement(conn, char["id"], "wuxia_join_sect")
        
        return {"message": f"成功加入{sect['name']}！", "sect": sect}


def _init_cultivation(conn, character_id: int):
    """初始化修仙数据"""
    existing = conn.execute("SELECT id FROM cultivation WHERE character_id = ?", (character_id,)).fetchone()
    if not existing:
        conn.execute("""
            INSERT INTO cultivation (character_id, realm, realm_level, spiritual_power, max_spiritual_power, comprehension, root_bone)
            VALUES (?, '炼气期', 1, 0, 100, 1, 'ordinary')
        """, (character_id,))


def get_cultivation_info(user_id: int) -> dict:
    """获取修仙信息"""
    with get_db() as conn:
        char = conn.execute("SELECT * FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}
        
        cult = conn.execute("SELECT * FROM cultivation WHERE character_id = ?", (char["id"],)).fetchone()
        if not cult:
            _init_cultivation(conn, char["id"])
            cult = conn.execute("SELECT * FROM cultivation WHERE character_id = ?", (char["id"],)).fetchone()
        
        return {
            "realm": cult["realm"],
            "realm_level": cult["realm_level"],
            "spiritual_power": cult["spiritual_power"],
            "max_spiritual_power": cult["max_spiritual_power"],
            "comprehension": cult["comprehension"],
            "root_bone": ROOT_BONES.get(cult["root_bone"], ROOT_BONES["ordinary"]),
            "techniques": json.loads(cult["techniques"])
        }


def cultivate_spiritual_power(user_id: int, amount: int = 10) -> dict:
    """修炼灵力"""
    with get_db() as conn:
        char = conn.execute("SELECT * FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}
        
        cult = conn.execute("SELECT * FROM cultivation WHERE character_id = ?", (char["id"],)).fetchone()
        if not cult:
            return {"error": "请先初始化修仙数据"}
        
        root_bonus = ROOT_BONES.get(cult["root_bone"], {}).get("bonus", 1.0)
        actual_amount = int(amount * root_bonus)
        
        new_sp = min(cult["spiritual_power"] + actual_amount, cult["max_spiritual_power"])
        leveled_up = False
        new_realm = cult["realm"]
        new_realm_level = cult["realm_level"]
        new_max_sp = cult["max_spiritual_power"]
        
        if new_sp >= cult["max_spiritual_power"]:
            realm_info = _get_realm_info(cult["realm"])
            if realm_info and cult["realm_level"] < realm_info["levels"]:
                new_realm_level = cult["realm_level"] + 1
                new_sp = 0
                leveled_up = True
            elif realm_info:
                realm_idx = next((i for i, r in enumerate(CULTIVATION_REALMS) if r["realm"] == cult["realm"]), -1)
                if realm_idx >= 0 and realm_idx < len(CULTIVATION_REALMS) - 1:
                    next_realm = CULTIVATION_REALMS[realm_idx + 1]
                    new_realm = next_realm["realm"]
                    new_realm_level = 1
                    new_max_sp = next_realm["spiritual_power"]
                    new_sp = 0
                    leveled_up = True
                    
                    if new_realm == "筑基期":
                        _unlock_achievement(conn, char["id"], "wuxia_foundational")
                    elif new_realm == "金丹期":
                        _unlock_achievement(conn, char["id"], "wuxia_golden_core")
        
        conn.execute("""
            UPDATE cultivation 
            SET spiritual_power = ?, realm = ?, realm_level = ?, max_spiritual_power = ?
            WHERE character_id = ?
        """, (new_sp, new_realm, new_realm_level, new_max_sp, char["id"]))
        
        return {
            "message": "修炼成功！",
            "spiritual_power": new_sp,
            "max_spiritual_power": new_max_sp,
            "realm": new_realm,
            "realm_level": new_realm_level,
            "leveled_up": leveled_up,
            "gained": actual_amount
        }


def _get_realm_info(realm_name: str) -> dict:
    for realm in CULTIVATION_REALMS:
        if realm["realm"] == realm_name:
            return realm
    return None


def get_npc_list(zone: str = None) -> list:
    """获取NPC列表"""
    if zone:
        return [npc for npc in WUXIA_NPCS if npc["zone"] == zone]
    return WUXIA_NPCS


def get_npc_dialogue(npc_id: str, dialogue_id: str = "greet") -> dict:
    """获取NPC对话"""
    for npc in WUXIA_NPCS:
        if npc["npc_id"] == npc_id and "dialogues" in npc:
            for dialogue in npc["dialogues"]:
                if dialogue["dialogue_id"] == dialogue_id:
                    return dialogue
    return {"error": "对话不存在"}


def get_wuxia_quests(user_id: int, quest_type: str = "all") -> dict:
    """获取武侠仙侠任务"""
    with get_db() as conn:
        char = conn.execute("SELECT * FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}
        
        result = {}
        
        if quest_type in ["all", "main"]:
            result["main_story"] = WUXIA_QUESTS.get("main_story", [])
        
        if quest_type in ["all", "side"]:
            result["side_quests"] = WUXIA_QUESTS.get("side_quests", [])
        
        if quest_type in ["all", "daily"]:
            result["daily_quests"] = WUXIA_QUESTS.get("daily_quests", [])
        
        if quest_type in ["all", "love"]:
            result["love_quests"] = WUXIA_QUESTS.get("love_quests", [])
        
        if quest_type in ["all", "adventure"]:
            result["adventure_quests"] = WUXIA_QUESTS.get("adventure_quests", [])
        
        if quest_type in ["all", "hidden"]:
            result["hidden_quests"] = WUXIA_QUESTS.get("hidden_quests", [])
        
        if quest_type in ["all", "faction"]:
            result["faction_quests"] = WUXIA_QUESTS.get("faction_quests", {})
        
        sect_member = conn.execute("""
            SELECT s.name FROM sect_members sm
            JOIN sects s ON sm.sect_id = s.id
            WHERE sm.character_id = ?
        """, (char["id"],)).fetchone()
        
        if sect_member:
            sect_name = sect_member["name"]
            sect_id = next((k for k, v in SECTS.items() if v["name"] == sect_name), None)
            if sect_id and sect_id in WUXIA_QUESTS.get("sect_quests", {}):
                result["sect_quests"] = WUXIA_QUESTS["sect_quests"][sect_id]
        
        return result


def get_wuxia_zone(zone_id: str) -> dict:
    """获取武侠仙侠区域信息"""
    if zone_id in WUXIA_ZONES:
        zone = WUXIA_ZONES[zone_id]
        zone["monsters"] = WUXIA_MONSTERS.get(zone_id, [])
        return zone
    return {"error": "区域不存在"}


def get_wuxia_monsters(zone_id: str) -> list:
    """获取区域怪物"""
    return WUXIA_MONSTERS.get(zone_id, [])


def get_achievements(user_id: int) -> dict:
    """获取成就列表和解锁状态"""
    with get_db() as conn:
        char = conn.execute("SELECT * FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}
        
        unlocked = conn.execute("""
            SELECT achievement_id FROM character_achievements WHERE character_id = ?
        """, (char["id"],)).fetchall()
        unlocked_ids = {a["achievement_id"] for a in unlocked}
        
        all_achievements = []
        for ach in WUXIA_ACHIEVEMENTS:
            ach_copy = ach.copy()
            ach_copy["unlocked"] = ach["achievement_id"] in unlocked_ids
            all_achievements.append(ach_copy)
        
        return {
            "achievements": all_achievements,
            "total_points": sum(a["points"] for a in all_achievements if a["unlocked"])
        }


def _unlock_achievement(conn, character_id: int, achievement_id: str):
    """解锁成就"""
    existing = conn.execute("""
        SELECT id FROM character_achievements 
        WHERE character_id = ? AND achievement_id = ?
    """, (character_id, achievement_id)).fetchone()
    
    if not existing:
        conn.execute("""
            INSERT INTO character_achievements (character_id, achievement_id)
            VALUES (?, ?)
        """, (character_id, achievement_id))


def get_character_sect(user_id: int) -> dict:
    """获取角色门派信息"""
    with get_db() as conn:
        char = conn.execute("SELECT * FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}
        
        member = conn.execute("""
            SELECT s.*, sm.role, sm.contribution, sm.level as member_level
            FROM sect_members sm
            JOIN sects s ON sm.sect_id = s.id
            WHERE sm.character_id = ?
        """, (char["id"],)).fetchone()
        
        if not member:
            return {"in_sect": False}
        
        sect_id = next((k for k, v in SECTS.items() if v["name"] == member["name"]), None)
        sect_info = SECTS.get(sect_id, {}) if sect_id else {}
        
        return {
            "in_sect": True,
            "sect": {
                "id": member["id"],
                "name": member["name"],
                "description": member["description"],
                "leader_title": member["leader_title"],
                "level": member["level"],
                "member_count": member["member_count"],
                "funds": member["funds"],
                "reputation": member["reputation"]
            },
            "member": {
                "role": member["role"],
                "contribution": member["contribution"],
                "level": member["member_level"]
            },
            "sect_info": sect_info
        }


def leave_sect(user_id: int) -> dict:
    """离开门派"""
    with get_db() as conn:
        char = conn.execute("SELECT * FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}
        
        member = conn.execute("""
            SELECT sm.id, s.id as sect_id FROM sect_members sm
            JOIN sects s ON sm.sect_id = s.id
            WHERE sm.character_id = ?
        """, (char["id"],)).fetchone()
        
        if not member:
            return {"error": "你没有加入任何门派"}
        
        conn.execute("DELETE FROM sect_members WHERE id = ?", (member["id"],))
        conn.execute("UPDATE sects SET member_count = member_count - 1 WHERE id = ?", (member["sect_id"],))
        
        return {"message": "已离开门派"}


def get_xianxia_main_story(act_id: str = None) -> dict:
    """获取仙侠主线剧情"""
    if act_id:
        if act_id in XIANXIA_MAIN_STORY:
            return XIANXIA_MAIN_STORY[act_id]
        return {"error": "章节不存在"}
    return XIANXIA_MAIN_STORY


def get_xianxia_love_quests(line_id: str = None) -> dict:
    """获取仙侠情缘任务"""
    if line_id:
        if line_id in XIANXIA_LOVE_QUESTS:
            return XIANXIA_LOVE_QUESTS[line_id]
        return {"error": "情缘线不存在"}
    return XIANXIA_LOVE_QUESTS


def get_xianxia_adventure_quests() -> list:
    """获取仙侠奇遇任务"""
    return XIANXIA_ADVENTURE_QUESTS


def get_xianxia_hidden_quests() -> list:
    """获取仙侠隐藏任务"""
    return XIANXIA_HIDDEN_QUESTS


def get_xianxia_daily_quests() -> list:
    """获取仙侠日常任务"""
    return XIANXIA_DAILY_QUESTS


def get_xianxia_faction_quests(faction: str = None) -> dict:
    """获取仙侠阵营任务"""
    if faction:
        if faction in XIANXIA_FACTION_QUESTS:
            return XIANXIA_FACTION_QUESTS[faction]
        return {"error": "阵营不存在"}
    return XIANXIA_FACTION_QUESTS


def get_xianxia_achievements() -> list:
    """获取仙侠成就列表"""
    return XIANXIA_ACHIEVEMENTS


def get_xianxia_zones(zone_id: str = None) -> dict:
    """获取仙侠区域"""
    all_zones = {}
    all_zones.update(WUXIA_ZONES)
    all_zones.update(XIANXIA_ADDITIONAL_ZONES)
    
    if zone_id:
        if zone_id in all_zones:
            zone = all_zones[zone_id]
            return zone
        return {"error": "区域不存在"}
    return all_zones


def get_xianxia_npcs(npc_id: str = None) -> dict:
    """获取仙侠NPC"""
    all_npcs = {}
    for npc in WUXIA_NPCS:
        all_npcs[npc["npc_id"]] = npc
    for npc_id, npc in XIANXIA_NPCS.items():
        all_npcs[npc_id] = npc
    for npc_id, npc in XIANXIA_ADDITIONAL_CHARACTERS.items():
        all_npcs[npc_id] = npc
    
    if npc_id:
        if npc_id in all_npcs:
            return all_npcs[npc_id]
        return {"error": "NPC不存在"}
    return all_npcs


def get_xianxia_monsters() -> list:
    """获取仙侠怪物列表"""
    return XIANXIA_MONSTERS


def get_complete_wuxia_quests(user_id: int, quest_type: str = "all") -> dict:
    """获取完整的武侠仙侠任务（包含仙侠扩展）"""
    with get_db() as conn:
        char = conn.execute("SELECT * FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}
        
        result = {}
        
        if quest_type in ["all", "main"]:
            result["main_story"] = WUXIA_QUESTS.get("main_story", [])
            result["xianxia_main_story"] = XIANXIA_MAIN_STORY
        
        if quest_type in ["all", "side"]:
            result["side_quests"] = WUXIA_QUESTS.get("side_quests", [])
        
        if quest_type in ["all", "daily"]:
            result["daily_quests"] = WUXIA_QUESTS.get("daily_quests", [])
            result["xianxia_daily_quests"] = XIANXIA_DAILY_QUESTS
        
        if quest_type in ["all", "love"]:
            result["love_quests"] = WUXIA_QUESTS.get("love_quests", [])
            result["xianxia_love_quests"] = XIANXIA_LOVE_QUESTS
        
        if quest_type in ["all", "adventure"]:
            result["adventure_quests"] = WUXIA_QUESTS.get("adventure_quests", [])
            result["xianxia_adventure_quests"] = XIANXIA_ADVENTURE_QUESTS
        
        if quest_type in ["all", "hidden"]:
            result["hidden_quests"] = WUXIA_QUESTS.get("hidden_quests", [])
            result["xianxia_hidden_quests"] = XIANXIA_HIDDEN_QUESTS
        
        if quest_type in ["all", "faction"]:
            result["faction_quests"] = WUXIA_QUESTS.get("faction_quests", {})
            result["xianxia_faction_quests"] = XIANXIA_FACTION_QUESTS
        
        sect_member = conn.execute("""
            SELECT s.name FROM sect_members sm
            JOIN sects s ON sm.sect_id = s.id
            WHERE sm.character_id = ?
        """, (char["id"],)).fetchone()
        
        if sect_member:
            sect_name = sect_member["name"]
            sect_id = next((k for k, v in SECTS.items() if v["name"] == sect_name), None)
            if sect_id and sect_id in WUXIA_QUESTS.get("sect_quests", {}):
                result["sect_quests"] = WUXIA_QUESTS["sect_quests"][sect_id]
        
        return result
