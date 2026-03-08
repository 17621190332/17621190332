"""Inventory and shop service."""
import json
from app.database import get_db
from app.data.game_data import SHOP_ITEMS
from app.services.character_service import heal_character


def get_inventory(user_id: int, sort_by: str = 'order', filter_type: str = None, search: str = None) -> list:
    with get_db() as conn:
        char = conn.execute("SELECT id FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return []
        
        query = "SELECT * FROM inventory WHERE character_id = ?"
        params = [char["id"]]
        
        if filter_type and filter_type != 'all':
            query += " AND item_type = ?"
            params.append(filter_type)
        
        if search:
            query += " AND (item_name LIKE ? OR description LIKE ?)"
            params.extend([f"%{search}%", f"%{search}%"])
        
        if sort_by == 'order':
            query += " ORDER BY is_favorite DESC, item_order ASC"
        elif sort_by == 'quality':
            quality_order = "CASE quality WHEN 'artifact' THEN 6 WHEN 'legendary' THEN 5 WHEN 'epic' THEN 4 WHEN 'rare' THEN 3 WHEN 'uncommon' THEN 2 ELSE 1 END DESC"
            query += f" ORDER BY is_favorite DESC, {quality_order}"
        elif sort_by == 'type':
            query += " ORDER BY is_favorite DESC, item_type ASC"
        elif sort_by == 'name':
            query += " ORDER BY is_favorite DESC, item_name ASC"
        
        items = conn.execute(query, params).fetchall()
        return [dict(i) for i in items]


def reorder_inventory(user_id: int, item_orders: list) -> dict:
    with get_db() as conn:
        char = conn.execute("SELECT id FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}
        
        for item_order in item_orders:
            conn.execute(
                "UPDATE inventory SET item_order = ? WHERE id = ? AND character_id = ?",
                (item_order['order'], item_order['id'], char["id"])
            )
        
        return {"message": "背包排序已更新"}


def toggle_favorite(user_id: int, item_id: int) -> dict:
    with get_db() as conn:
        char = conn.execute("SELECT id FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}
        
        item = conn.execute(
            "SELECT id, is_favorite FROM inventory WHERE id = ? AND character_id = ?",
            (item_id, char["id"])
        ).fetchone()
        
        if not item:
            return {"error": "物品不存在"}
        
        new_favorite = 0 if item["is_favorite"] else 1
        conn.execute(
            "UPDATE inventory SET is_favorite = ? WHERE id = ?",
            (new_favorite, item_id)
        )
        
        return {"message": "已收藏" if new_favorite else "已取消收藏", "is_favorite": new_favorite}


def buy_item(user_id: int, item_name: str, quantity: int = 1) -> dict:
    shop_item = None
    for si in SHOP_ITEMS:
        if si["name"] == item_name:
            shop_item = si
            break
    if not shop_item:
        return {"error": f"商店中未找到: {item_name}"}

    total_cost = shop_item["price"] * quantity

    with get_db() as conn:
        char = conn.execute("SELECT * FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}
        if char["gold"] < total_cost:
            return {"error": f"金币不足，需要{total_cost}金币"}

        conn.execute("UPDATE characters SET gold = gold - ? WHERE id = ?", (total_cost, char["id"]))

        existing = conn.execute(
            "SELECT id, quantity FROM inventory WHERE character_id = ? AND item_name = ?",
            (char["id"], item_name)
        ).fetchone()

        if existing:
            conn.execute("UPDATE inventory SET quantity = quantity + ? WHERE id = ?", (quantity, existing["id"]))
        else:
            max_order = conn.execute(
                "SELECT COALESCE(MAX(item_order), -1) as max_order FROM inventory WHERE character_id = ?",
                (char["id"],)
            ).fetchone()
            
            conn.execute(
                "INSERT INTO inventory (character_id, item_name, item_type, quantity, quality, description, data, item_order) VALUES (?, ?, ?, ?, 'common', ?, ?, ?)",
                (char["id"], item_name, shop_item["type"], quantity, shop_item["effect"], json.dumps(shop_item.get("data", {})), max_order["max_order"] + 1)
            )

        return {"message": f"购买{quantity}个{item_name}，花费{total_cost}金币", "cost": total_cost}


def use_item(user_id: int, item_id: int) -> dict:
    with get_db() as conn:
        char = conn.execute("SELECT * FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}

        item = conn.execute(
            "SELECT * FROM inventory WHERE id = ? AND character_id = ?",
            (item_id, char["id"])
        ).fetchone()
        if not item:
            return {"error": "物品不存在"}

        if item["item_type"] != "consumable":
            return {"error": "该物品不可使用"}

        data = json.loads(item["data"]) if item["data"] else {}

        result_msg = ""

        if "heal_hp" in data:
            heal_result = heal_character(user_id, hp_amount=data["heal_hp"])
            result_msg = f"恢复{data['heal_hp']}点生命值"

        elif "heal_mp" in data:
            heal_result = heal_character(user_id, mp_amount=data["heal_mp"])
            result_msg = f"恢复{data['heal_mp']}点法力值"

        elif "pet_exp" in data:
            result_msg = f"宠物获得{data['pet_exp']}经验"

        elif "buff" in data:
            result_msg = f"获得增益效果: {data['buff']} +{int(data.get('value', 0) * 100)}%"

        elif "teleport" in data:
            result_msg = "传送符已使用"

        else:
            result_msg = f"使用了{item['item_name']}"

        if item["quantity"] > 1:
            conn.execute("UPDATE inventory SET quantity = quantity - 1 WHERE id = ?", (item_id,))
        else:
            conn.execute("DELETE FROM inventory WHERE id = ?", (item_id,))

        return {"message": result_msg, "item_name": item["item_name"]}


def sell_item(user_id: int, item_id: int, quantity: int = 1) -> dict:
    with get_db() as conn:
        char = conn.execute("SELECT id FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}

        item = conn.execute(
            "SELECT * FROM inventory WHERE id = ? AND character_id = ?",
            (item_id, char["id"])
        ).fetchone()
        if not item:
            return {"error": "物品不存在"}

        if item["quantity"] < quantity:
            return {"error": f"物品数量不足，当前{item['quantity']}个"}

        sell_price = 5
        for si in SHOP_ITEMS:
            if si["name"] == item["item_name"]:
                sell_price = si["price"] // 3
                break

        total = sell_price * quantity

        if item["quantity"] > quantity:
            conn.execute("UPDATE inventory SET quantity = quantity - ? WHERE id = ?", (quantity, item_id))
        else:
            conn.execute("DELETE FROM inventory WHERE id = ?", (item_id,))

        conn.execute("UPDATE characters SET gold = gold + ? WHERE id = ?", (total, char["id"]))
        return {"message": f"出售{quantity}个{item['item_name']}，获得{total}金币", "gold_earned": total}


def sell_items_batch(user_id: int, item_ids: list) -> dict:
    total_gold = 0
    results = []
    
    for item_id in item_ids:
        result = sell_item(user_id, item_id)
        if "gold_earned" in result:
            total_gold += result["gold_earned"]
            results.append(result)
    
    return {"message": f"批量出售完成，共获得{total_gold}金币", "total_gold": total_gold, "details": results}


def split_item(user_id: int, item_id: int, quantity: int) -> dict:
    with get_db() as conn:
        char = conn.execute("SELECT id FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}

        item = conn.execute(
            "SELECT * FROM inventory WHERE id = ? AND character_id = ?",
            (item_id, char["id"])
        ).fetchone()
        if not item:
            return {"error": "物品不存在"}

        if item["quantity"] <= quantity:
            return {"error": "拆分数量必须小于物品总数"}
        
        max_order = conn.execute(
            "SELECT COALESCE(MAX(item_order), -1) as max_order FROM inventory WHERE character_id = ?",
            (char["id"],)
        ).fetchone()

        conn.execute(
            "UPDATE inventory SET quantity = quantity - ? WHERE id = ?",
            (quantity, item_id)
        )
        
        conn.execute(
            "INSERT INTO inventory (character_id, item_name, item_type, quantity, quality, description, data, item_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
            (char["id"], item["item_name"], item["item_type"], quantity, item["quality"], item["description"], item["data"], max_order["max_order"] + 1)
        )

        return {"message": f"已拆分{quantity}个{item['item_name']}"}


def get_shop_items() -> list:
    return SHOP_ITEMS
