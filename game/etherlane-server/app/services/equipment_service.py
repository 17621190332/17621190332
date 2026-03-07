"""Equipment management service."""
import random
import json
from app.database import get_db
from app.data.game_data import EQUIPMENT_QUALITIES, AFFIXES


def get_equipment(user_id: int) -> list:
    with get_db() as conn:
        char = conn.execute("SELECT id FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return []
        equips = conn.execute("SELECT * FROM equipment WHERE character_id = ?", (char["id"],)).fetchall()
        return [dict(e) for e in equips]


def equip_item(user_id: int, equipment_id: int, action: str) -> dict:
    with get_db() as conn:
        char = conn.execute("SELECT * FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}

        equip = conn.execute("SELECT * FROM equipment WHERE id = ? AND character_id = ?",
                             (equipment_id, char["id"])).fetchone()
        if not equip:
            return {"error": "装备不存在"}

        if action == "equip":
            if equip["level_req"] > char["level"]:
                return {"error": f"等级不足，需要{equip['level_req']}级"}
            # Unequip existing item in same slot
            conn.execute("UPDATE equipment SET equipped = 0 WHERE character_id = ? AND slot = ? AND equipped = 1",
                         (char["id"], equip["slot"]))
            conn.execute("UPDATE equipment SET equipped = 1 WHERE id = ?", (equipment_id,))
            return {"message": f"已装备{equip['name']}"}
        elif action == "unequip":
            conn.execute("UPDATE equipment SET equipped = 0 WHERE id = ?", (equipment_id,))
            return {"message": f"已卸下{equip['name']}"}
        else:
            return {"error": "无效的操作"}


def enhance_equipment(user_id: int, equipment_id: int) -> dict:
    with get_db() as conn:
        char = conn.execute("SELECT * FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}

        equip = conn.execute("SELECT * FROM equipment WHERE id = ? AND character_id = ?",
                             (equipment_id, char["id"])).fetchone()
        if not equip:
            return {"error": "装备不存在"}

        if equip["enhance_level"] >= 15:
            return {"error": "装备已达最高强化等级+15"}

        # Check for enhancement stones
        stone = conn.execute(
            "SELECT id, quantity FROM inventory WHERE character_id = ? AND item_name = '强化石'",
            (char["id"],)
        ).fetchone()

        if not stone or stone["quantity"] < 1:
            # Check gold cost
            cost = 50 * (equip["enhance_level"] + 1)
            if char["gold"] < cost:
                return {"error": f"金币不足，需要{cost}金币或强化石"}
            conn.execute("UPDATE characters SET gold = gold - ? WHERE id = ?", (cost, char["id"]))
        else:
            if stone["quantity"] > 1:
                conn.execute("UPDATE inventory SET quantity = quantity - 1 WHERE id = ?", (stone["id"],))
            else:
                conn.execute("DELETE FROM inventory WHERE id = ?", (stone["id"],))

        # Success rate decreases with level
        success_rates = {
            0: 1.0, 1: 0.95, 2: 0.90, 3: 0.85, 4: 0.80,
            5: 0.70, 6: 0.60, 7: 0.50, 8: 0.45, 9: 0.40,
            10: 0.35, 11: 0.30, 12: 0.25, 13: 0.20, 14: 0.15
        }
        success_rate = success_rates.get(equip["enhance_level"], 0.1)

        if random.random() < success_rate:
            new_level = equip["enhance_level"] + 1
            # Increase stats
            bonus_mult = 1 + new_level * 0.05
            conn.execute(
                """UPDATE equipment SET enhance_level = ?,
                   attack_bonus = CAST(attack_bonus * ? AS INTEGER),
                   defense_bonus = CAST(defense_bonus * ? AS INTEGER),
                   magic_attack_bonus = CAST(magic_attack_bonus * ? AS INTEGER),
                   magic_defense_bonus = CAST(magic_defense_bonus * ? AS INTEGER),
                   hp_bonus = CAST(hp_bonus * ? AS INTEGER)
                   WHERE id = ?""",
                (new_level, bonus_mult, bonus_mult, bonus_mult, bonus_mult, bonus_mult, equipment_id)
            )
            return {"success": True, "message": f"强化成功！{equip['name']} +{new_level}", "new_level": new_level}
        else:
            # Failed - level doesn't decrease below +7
            if equip["enhance_level"] > 7:
                conn.execute("UPDATE equipment SET enhance_level = enhance_level - 1 WHERE id = ?", (equipment_id,))
                return {"success": False, "message": f"强化失败！{equip['name']}强化等级降低到+{equip['enhance_level'] - 1}"}
            return {"success": False, "message": f"强化失败！{equip['name']}保持+{equip['enhance_level']}"}


def sell_equipment(user_id: int, equipment_id: int) -> dict:
    with get_db() as conn:
        char = conn.execute("SELECT id FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}

        equip = conn.execute("SELECT * FROM equipment WHERE id = ? AND character_id = ?",
                             (equipment_id, char["id"])).fetchone()
        if not equip:
            return {"error": "装备不存在"}
        if equip["equipped"]:
            return {"error": "请先卸下装备再出售"}

        quality_prices = {"common": 5, "uncommon": 15, "rare": 50, "epic": 200, "legendary": 1000, "artifact": 5000}
        price = quality_prices.get(equip["quality"], 5) * (1 + equip["enhance_level"] * 0.2)
        price = int(price)

        conn.execute("DELETE FROM equipment WHERE id = ?", (equipment_id,))
        conn.execute("UPDATE characters SET gold = gold + ? WHERE id = ?", (price, char["id"]))
        return {"message": f"出售{equip['name']}获得{price}金币", "gold_earned": price}
