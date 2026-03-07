"""Quest management service."""
import json
from datetime import datetime
from app.database import get_db
from app.data.game_data import QUEST_TEMPLATES
from app.services.character_service import gain_exp


def get_available_quests(user_id: int) -> dict:
    with get_db() as conn:
        char = conn.execute("SELECT * FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}

        active_quests = conn.execute(
            "SELECT quest_id, quest_type, status, progress FROM quests WHERE character_id = ? AND status = 'active'",
            (char["id"],)
        ).fetchall()
        active_ids = {q["quest_id"] for q in active_quests}

        completed_quests = conn.execute(
            "SELECT quest_id FROM quests WHERE character_id = ? AND status = 'completed'",
            (char["id"],)
        ).fetchall()
        completed_ids = {q["quest_id"] for q in completed_quests}

        available = {"main": [], "side": [], "daily": [], "active": []}

        # Main quests
        for q in QUEST_TEMPLATES["main"]:
            if q["quest_id"] in completed_ids:
                continue
            if q["quest_id"] in active_ids:
                active_q = next((aq for aq in active_quests if aq["quest_id"] == q["quest_id"]), None)
                available["active"].append({
                    **q,
                    "status": "active",
                    "progress": json.loads(active_q["progress"]) if active_q else {}
                })
                continue
            if q["level_req"] <= char["level"]:
                # Check if previous main quest is completed
                idx = QUEST_TEMPLATES["main"].index(q)
                if idx == 0 or QUEST_TEMPLATES["main"][idx - 1]["quest_id"] in completed_ids:
                    available["main"].append(q)
                    break  # Only show next main quest

        # Side quests
        for q in QUEST_TEMPLATES["side"]:
            if q["quest_id"] in completed_ids or q["quest_id"] in active_ids:
                continue
            if q["level_req"] <= char["level"]:
                available["side"].append(q)

        # Daily quests
        for q in QUEST_TEMPLATES["daily"]:
            if q["quest_id"] not in active_ids:
                available["daily"].append(q)

        # Add active side/daily quests
        for aq in active_quests:
            if aq["quest_id"].startswith("side_") or aq["quest_id"].startswith("daily_"):
                quest_data = _find_quest(aq["quest_id"])
                if quest_data:
                    available["active"].append({
                        **quest_data,
                        "status": "active",
                        "progress": json.loads(aq["progress"]) if aq["progress"] else {}
                    })

        return available


def accept_quest(user_id: int, quest_id: str) -> dict:
    with get_db() as conn:
        char = conn.execute("SELECT * FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}

        existing = conn.execute(
            "SELECT id FROM quests WHERE character_id = ? AND quest_id = ? AND status = 'active'",
            (char["id"], quest_id)
        ).fetchone()
        if existing:
            return {"error": "任务已接取"}

        quest_data = _find_quest(quest_id)
        if not quest_data:
            return {"error": f"未找到任务: {quest_id}"}

        quest_type = "main" if quest_id.startswith("main_") else "side" if quest_id.startswith("side_") else "daily"

        init_progress = {}
        for obj in quest_data.get("objectives", []):
            key = f"{obj['type']}_{obj['target']}"
            init_progress[key] = {"current": 0, "required": obj["count"]}

        conn.execute(
            "INSERT INTO quests (character_id, quest_id, quest_type, status, progress) VALUES (?, ?, ?, 'active', ?)",
            (char["id"], quest_id, quest_type, json.dumps(init_progress))
        )
        return {"message": f"接取任务: {quest_data['name']}", "quest": quest_data}


def progress_quest(user_id: int, quest_id: str, objective_type: str = "", target: str = "", amount: int = 1) -> dict:
    with get_db() as conn:
        char = conn.execute("SELECT * FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}

        quest = conn.execute(
            "SELECT * FROM quests WHERE character_id = ? AND quest_id = ? AND status = 'active'",
            (char["id"], quest_id)
        ).fetchone()
        if not quest:
            return {"error": "任务未接取或已完成"}

        progress = json.loads(quest["progress"]) if quest["progress"] else {}
        key = f"{objective_type}_{target}"

        if key in progress:
            progress[key]["current"] = min(
                progress[key]["current"] + amount,
                progress[key]["required"]
            )
        else:
            # Auto-match for "any" targets like daily kill quests
            for k in progress:
                if k.startswith(f"{objective_type}_"):
                    progress[k]["current"] = min(
                        progress[k]["current"] + amount,
                        progress[k]["required"]
                    )
                    break

        # Check if all objectives complete
        all_complete = all(v["current"] >= v["required"] for v in progress.values())

        conn.execute(
            "UPDATE quests SET progress = ? WHERE id = ?",
            (json.dumps(progress), quest["id"])
        )

        return {
            "quest_id": quest_id,
            "progress": progress,
            "all_complete": all_complete,
            "message": "任务进度已更新" + ("，任务目标已全部完成！" if all_complete else "")
        }


def complete_quest(user_id: int, quest_id: str) -> dict:
    with get_db() as conn:
        char = conn.execute("SELECT * FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}

        quest = conn.execute(
            "SELECT * FROM quests WHERE character_id = ? AND quest_id = ? AND status = 'active'",
            (char["id"], quest_id)
        ).fetchone()
        if not quest:
            return {"error": "任务未接取或已完成"}

        progress = json.loads(quest["progress"]) if quest["progress"] else {}
        all_complete = all(v["current"] >= v["required"] for v in progress.values())

        if not all_complete:
            return {"error": "任务目标尚未完成"}

        quest_data = _find_quest(quest_id)
        if not quest_data:
            return {"error": "任务数据错误"}

        rewards = quest_data.get("rewards", {})
        exp_reward = rewards.get("exp", 0)
        gold_reward = rewards.get("gold", 0)
        item_rewards = rewards.get("items", [])

        conn.execute(
            "UPDATE quests SET status = 'completed', completed_at = CURRENT_TIMESTAMP WHERE id = ?",
            (quest["id"],)
        )
        conn.execute("UPDATE characters SET gold = gold + ? WHERE id = ?", (gold_reward, char["id"]))

        # Grant item rewards
        granted_items = []
        for item_name in item_rewards:
            from app.data.game_data import EQUIPMENT_TEMPLATES
            equip_template = None
            for et in EQUIPMENT_TEMPLATES:
                if et["name"] == item_name:
                    equip_template = et
                    break
            if equip_template:
                from app.data.game_data import EQUIPMENT_QUALITIES
                quality = equip_template.get("quality", "common")
                mult = EQUIPMENT_QUALITIES[quality]["stat_multiplier"]
                conn.execute(
                    """INSERT INTO equipment (character_id, name, slot, quality, level_req,
                       attack_bonus, defense_bonus, magic_attack_bonus, magic_defense_bonus,
                       hp_bonus, mp_bonus, speed_bonus, special_effect, description)
                       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)""",
                    (char["id"], equip_template["name"], equip_template["slot"], quality,
                     equip_template.get("level_req", 1),
                     int(equip_template.get("attack_bonus", 0) * mult),
                     int(equip_template.get("defense_bonus", 0) * mult),
                     int(equip_template.get("magic_attack_bonus", 0) * mult),
                     int(equip_template.get("magic_defense_bonus", 0) * mult),
                     int(equip_template.get("hp_bonus", 0) * mult),
                     int(equip_template.get("mp_bonus", 0) * mult),
                     int(equip_template.get("speed_bonus", 0) * mult),
                     equip_template.get("special_effect", ""),
                     equip_template.get("description", ""))
                )
                granted_items.append(equip_template["name"])
            else:
                conn.execute(
                    "INSERT INTO inventory (character_id, item_name, item_type, quantity) VALUES (?, ?, 'quest_reward', 1)",
                    (char["id"], item_name)
                )
                granted_items.append(item_name)

        exp_result = gain_exp(user_id, exp_reward)

        return {
            "message": f"完成任务: {quest_data['name']}！",
            "rewards": {
                "exp": exp_reward,
                "gold": gold_reward,
                "items": granted_items
            },
            "leveled_up": exp_result.get("leveled_up", False),
            "new_level": exp_result.get("new_level", char["level"])
        }


def abandon_quest(user_id: int, quest_id: str) -> dict:
    with get_db() as conn:
        char = conn.execute("SELECT id FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}

        quest = conn.execute(
            "SELECT id FROM quests WHERE character_id = ? AND quest_id = ? AND status = 'active'",
            (char["id"], quest_id)
        ).fetchone()
        if not quest:
            return {"error": "任务未接取"}

        conn.execute("DELETE FROM quests WHERE id = ?", (quest["id"],))
        return {"message": "已放弃任务"}


def _find_quest(quest_id: str) -> dict:
    for category in QUEST_TEMPLATES.values():
        for q in category:
            if q["quest_id"] == quest_id:
                return q
    return {}
