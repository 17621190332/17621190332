"""Pet and Mount management service."""
import random
import json
from app.database import get_db
from app.data.game_data import PET_TEMPLATES, MOUNT_TEMPLATES


def get_pets(user_id: int) -> list:
    with get_db() as conn:
        char = conn.execute("SELECT id FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return []
        pets = conn.execute("SELECT * FROM pets WHERE character_id = ?", (char["id"],)).fetchall()
        return [dict(p) for p in pets]


def get_mounts(user_id: int) -> list:
    with get_db() as conn:
        char = conn.execute("SELECT id FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return []
        mounts = conn.execute("SELECT * FROM mounts WHERE character_id = ?", (char["id"],)).fetchall()
        return [dict(m) for m in mounts]


def capture_pet(user_id: int, species: str = "") -> dict:
    with get_db() as conn:
        char = conn.execute("SELECT * FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}

        # Check for capture rope
        rope = conn.execute(
            "SELECT id, quantity FROM inventory WHERE character_id = ? AND item_name = '捕捉绳'",
            (char["id"],)
        ).fetchone()
        if not rope or rope["quantity"] < 1:
            return {"error": "需要捕捉绳才能捕捉宠物，请先在商店购买"}

        if rope["quantity"] > 1:
            conn.execute("UPDATE inventory SET quantity = quantity - 1 WHERE id = ?", (rope["id"],))
        else:
            conn.execute("DELETE FROM inventory WHERE id = ?", (rope["id"],))

        # Select a random pet template based on level
        available = []
        for t in PET_TEMPLATES:
            if t["quality"] in ["common", "rare"]:
                available.append(t)
            elif t["quality"] == "epic" and char["level"] >= 30:
                available.append(t)
            elif t["quality"] == "legendary" and char["level"] >= 50:
                available.append(t)

        if species:
            available = [t for t in available if t["species"] == species]

        if not available:
            available = [t for t in PET_TEMPLATES if t["quality"] == "common"]

        # Capture chance
        capture_chance = 0.5
        if random.random() > capture_chance:
            return {"success": False, "message": "捕捉失败！宠物逃跑了..."}

        template = random.choice(available)
        aptitudes = ["S", "A", "B", "C", "D"]
        apt_weights = [5, 15, 30, 35, 15]

        cursor = conn.execute(
            """INSERT INTO pets (character_id, name, species, pet_type, quality, level, hp, attack, defense, speed,
               growth_rate, aptitude_attack, aptitude_defense, aptitude_speed, aptitude_hp)
               VALUES (?, ?, ?, ?, ?, 1, ?, ?, ?, ?, ?, ?, ?, ?, ?)""",
            (char["id"], template["name"], template["species"], template["pet_type"], template["quality"],
             template["base_hp"], template["base_attack"], template["base_defense"], template["base_speed"],
             template["growth_rate"],
             _weighted_apt(aptitudes, apt_weights), _weighted_apt(aptitudes, apt_weights),
             _weighted_apt(aptitudes, apt_weights), _weighted_apt(aptitudes, apt_weights))
        )

        return {
            "success": True,
            "message": f"成功捕捉到{template['name']}！",
            "pet": {
                "id": cursor.lastrowid,
                "name": template["name"],
                "species": template["species"],
                "quality": template["quality"],
                "description": template["description"]
            }
        }


def _weighted_apt(choices: list, weights: list) -> str:
    total = sum(weights)
    r = random.uniform(0, total)
    cumulative = 0
    for choice, weight in zip(choices, weights):
        cumulative += weight
        if r <= cumulative:
            return choice
    return choices[-1]


def pet_action(user_id: int, pet_id: int, action: str, data: str = "") -> dict:
    with get_db() as conn:
        char = conn.execute("SELECT * FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}

        pet = conn.execute("SELECT * FROM pets WHERE id = ? AND character_id = ?",
                           (pet_id, char["id"])).fetchone()
        if not pet:
            return {"error": "宠物不存在"}

        if action == "activate":
            conn.execute("UPDATE pets SET is_active = 0 WHERE character_id = ?", (char["id"],))
            conn.execute("UPDATE pets SET is_active = 1 WHERE id = ?", (pet_id,))
            return {"message": f"已激活宠物{pet['name']}"}

        elif action == "feed":
            # Check for pet exp pill
            pill = conn.execute(
                "SELECT id, quantity FROM inventory WHERE character_id = ? AND item_name = '宠物经验丹'",
                (char["id"],)
            ).fetchone()
            if not pill or pill["quantity"] < 1:
                return {"error": "需要宠物经验丹"}
            if pill["quantity"] > 1:
                conn.execute("UPDATE inventory SET quantity = quantity - 1 WHERE id = ?", (pill["id"],))
            else:
                conn.execute("DELETE FROM inventory WHERE id = ?", (pill["id"],))

            new_exp = pet["exp"] + 200
            new_level = pet["level"]
            needed = 100 * new_level
            while new_exp >= needed and new_level < 80:
                new_exp -= needed
                new_level += 1
                needed = 100 * new_level

            growth = pet["growth_rate"]
            if new_level > pet["level"]:
                new_hp = int(pet["hp"] * (1 + (new_level - pet["level"]) * 0.08 * growth))
                new_atk = int(pet["attack"] * (1 + (new_level - pet["level"]) * 0.08 * growth))
                new_def = int(pet["defense"] * (1 + (new_level - pet["level"]) * 0.08 * growth))
                new_spd = int(pet["speed"] * (1 + (new_level - pet["level"]) * 0.08 * growth))
                conn.execute(
                    "UPDATE pets SET level = ?, exp = ?, hp = ?, attack = ?, defense = ?, speed = ? WHERE id = ?",
                    (new_level, new_exp, new_hp, new_atk, new_def, new_spd, pet_id)
                )
                return {"message": f"{pet['name']}升级到{new_level}级！", "new_level": new_level}
            else:
                conn.execute("UPDATE pets SET exp = ? WHERE id = ?", (new_exp, pet_id))
                return {"message": f"{pet['name']}获得200经验", "exp": new_exp}

        elif action == "rename":
            if not data:
                return {"error": "请提供新名字"}
            conn.execute("UPDATE pets SET name = ? WHERE id = ?", (data, pet_id))
            return {"message": f"宠物改名为{data}"}

        elif action == "release":
            if pet["is_active"]:
                conn.execute("UPDATE pets SET is_active = 0 WHERE id = ?", (pet_id,))
            conn.execute("DELETE FROM pets WHERE id = ?", (pet_id,))
            return {"message": f"已放生{pet['name']}"}

        return {"error": "无效的操作"}


def mount_action(user_id: int, mount_id: int, action: str) -> dict:
    with get_db() as conn:
        char = conn.execute("SELECT id FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}

        mount = conn.execute("SELECT * FROM mounts WHERE id = ? AND character_id = ?",
                             (mount_id, char["id"])).fetchone()
        if not mount:
            return {"error": "坐骑不存在"}

        if action == "activate":
            conn.execute("UPDATE mounts SET is_active = 0 WHERE character_id = ?", (char["id"],))
            conn.execute("UPDATE mounts SET is_active = 1 WHERE id = ?", (mount_id,))
            return {"message": f"已激活坐骑{mount['name']}"}

        elif action == "deactivate":
            conn.execute("UPDATE mounts SET is_active = 0 WHERE id = ?", (mount_id,))
            return {"message": f"已收回坐骑{mount['name']}"}

        return {"error": "无效的操作"}


def grant_mount(user_id: int, mount_type: str) -> dict:
    with get_db() as conn:
        char = conn.execute("SELECT id FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}

        template = None
        for t in MOUNT_TEMPLATES:
            if t["mount_type"] == mount_type:
                template = t
                break
        if not template:
            return {"error": f"未找到坐骑: {mount_type}"}

        conn.execute(
            "INSERT INTO mounts (character_id, name, mount_type, category, quality, speed_bonus) VALUES (?, ?, ?, ?, ?, ?)",
            (char["id"], template["name"], template["mount_type"], template["category"],
             template["quality"], template["speed_bonus"])
        )
        return {"message": f"获得坐骑: {template['name']}！"}
