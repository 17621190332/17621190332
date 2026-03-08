"""随机事件系统 - 创新功能."""
import random
from app.database import get_db
from datetime import datetime, timedelta

RANDOM_EVENTS = [
    {
        "event_id": "mysterious_merchant",
        "name": "神秘商人",
        "description": "一位神秘的商人出现在你面前，他有一些稀有的物品要出售...",
        "category": "shop",
        "rarity": "rare",
        "options": [
            {
                "text": "查看商品",
                "result": "shop",
                "rewards": {"gold": -100, "special_item": "神秘宝箱"}
            },
            {
                "text": "礼貌拒绝",
                "result": "nothing",
                "rewards": {}
            }
        ]
    },
    {
        "event_id": "treasure_found",
        "name": "意外发现",
        "description": "你在路边发现了一个闪闪发光的宝箱！",
        "category": "treasure",
        "rarity": "uncommon",
        "options": [
            {
                "text": "打开宝箱",
                "result": "treasure",
                "rewards": {"gold": random.randint(50, 200), "exp": 50}
            }
        ]
    },
    {
        "event_id": "old_man_help",
        "name": "老人求助",
        "description": "一位老人请求你的帮助，看起来他遇到了麻烦...",
        "category": "quest",
        "rarity": "common",
        "options": [
            {
                "text": "帮助他",
                "result": "reward",
                "rewards": {"gold": 80, "exp": 100, "reputation": 10}
            },
            {
                "text": "假装没看见",
                "result": "nothing",
                "rewards": {"reputation": -5}
            }
        ]
    },
    {
        "event_id": "divine_blessing",
        "name": "神祝福",
        "description": "一道温暖的光芒笼罩着你，你感到力量在增强！",
        "category": "blessing",
        "rarity": "legendary",
        "options": [
            {
                "text": "接受祝福",
                "result": "blessing",
                "rewards": {
                    "hp": 50,
                    "max_hp": 20,
                    "attack": 5,
                    "exp": 200
                }
            }
        ]
    },
    {
        "event_id": "wild_animal",
        "name": "野兽袭击",
        "description": "一只饥饿的野兽向你扑来！",
        "category": "combat",
        "rarity": "common",
        "options": [
            {
                "text": "战斗",
                "result": "combat",
                "rewards": {"exp": 80, "gold": 30}
            },
            {
                "text": "逃跑",
                "result": "flee",
                "rewards": {"hp": -20}
            }
        ]
    },
    {
        "event_id": "lost_traveler",
        "name": "迷路旅人",
        "description": "一位旅人向你询问方向，你应该帮助他吗？",
        "category": "social",
        "rarity": "common",
        "options": [
            {
                "text": "指引方向",
                "result": "reward",
                "rewards": {"gold": 50, "reputation": 5}
            },
            {
                "text": "一起走一段",
                "result": "bonus",
                "rewards": {"gold": 100, "exp": 60, "reputation": 10}
            }
        ]
    },
    {
        "event_id": "ancient_relic",
        "name": "古代遗迹",
        "description": "你发现了一处古代遗迹，里面可能藏有宝藏...",
        "category": "exploration",
        "rarity": "epic",
        "options": [
            {
                "text": "探索遗迹",
                "result": "explore",
                "rewards": {"gold": 300, "exp": 300, "special_item": "古代卷轴"}
            },
            {
                "text": "太危险了，离开",
                "result": "nothing",
                "rewards": {}
            }
        ]
    },
    {
        "event_id": "friendly_spirit",
        "name": "友善精灵",
        "description": "一个小精灵出现在你面前，它愿意帮你实现一个小愿望！",
        "category": "wish",
        "rarity": "rare",
        "options": [
            {
                "text": "我要金币！",
                "result": "wish_gold",
                "rewards": {"gold": 200}
            },
            {
                "text": "我要经验！",
                "result": "wish_exp",
                "rewards": {"exp": 200}
            },
            {
                "text": "我要变强！",
                "result": "wish_stats",
                "rewards": {"attack": 3, "defense": 3, "max_hp": 30}
            }
        ]
    },
    {
        "event_id": "weather_change",
        "name": "天气突变",
        "description": "天空突然乌云密布，一场暴风雨即将来临！",
        "category": "weather",
        "rarity": "common",
        "options": [
            {
                "text": "寻找避难所",
                "result": "shelter",
                "rewards": {"hp": 10}
            },
            {
                "text": "继续前进",
                "result": "brave",
                "rewards": {"hp": -15, "exp": 30}
            }
        ]
    },
    {
        "event_id": "festival",
        "name": "节日庆典",
        "description": "前方城镇正在举办盛大的节日庆典！",
        "category": "festival",
        "rarity": "uncommon",
        "options": [
            {
                "text": "参加庆典",
                "result": "celebrate",
                "rewards": {"gold": 150, "exp": 100, "hp": 30}
            }
        ]
    }
]


def get_random_event(user_id: int) -> dict:
    """获取随机事件"""
    with get_db() as conn:
        char = conn.execute("SELECT id FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}
        
        last_event = conn.execute("""
            SELECT created_at FROM character_events 
            WHERE character_id = ? 
            ORDER BY created_at DESC LIMIT 1
        """, (char["id"],)).fetchone()
        
        if last_event:
            last_time = datetime.fromisoformat(last_event["created_at"])
            if datetime.now() - last_time < timedelta(minutes=5):
                return {"error": "事件冷却中，请稍后再试"}
        
        rarity_weights = {
            "common": 50,
            "uncommon": 30,
            "rare": 15,
            "epic": 4,
            "legendary": 1
        }
        
        weighted_events = []
        for event in RANDOM_EVENTS:
            weight = rarity_weights.get(event["rarity"], 10)
            weighted_events.extend([event] * weight)
        
        selected_event = random.choice(weighted_events)
        
        event_copy = selected_event.copy()
        for option in event_copy["options"]:
            if "gold" in option["rewards"] and option["rewards"]["gold"] < 0:
                continue
            if "gold" in option["rewards"]:
                option["rewards"]["gold"] = random.randint(
                    max(1, option["rewards"]["gold"] - 20),
                    option["rewards"]["gold"] + 20
                )
        
        return event_copy


def trigger_event_option(user_id: int, event_id: str, option_index: int) -> dict:
    """触发事件选项"""
    from app.services.character_service import gain_exp
    from app.services.achievement_service import check_and_unlock_achievements
    
    with get_db() as conn:
        char = conn.execute("SELECT * FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}
        
        event = next((e for e in RANDOM_EVENTS if e["event_id"] == event_id), None)
        if not event:
            return {"error": "事件不存在"}
        
        if option_index < 0 or option_index >= len(event["options"]):
            return {"error": "无效的选项"}
        
        option = event["options"][option_index]
        rewards = option["rewards"]
        
        conn.execute("""
            INSERT INTO character_events (character_id, event_id, option_selected)
            VALUES (?, ?, ?)
        """, (char["id"], event_id, option_index))
        
        messages = []
        
        if "gold" in rewards:
            new_gold = max(0, char["gold"] + rewards["gold"])
            conn.execute("UPDATE characters SET gold = ? WHERE id = ?", (new_gold, char["id"]))
            if rewards["gold"] > 0:
                messages.append(f"获得 {rewards['gold']} 金币")
            elif rewards["gold"] < 0:
                messages.append(f"消耗 {-rewards['gold']} 金币")
        
        if "exp" in rewards:
            gain_exp(user_id, rewards["exp"], conn, keep_current_hp=True)
            messages.append(f"获得 {rewards['exp']} 经验")
        
        if "hp" in rewards:
            new_hp = max(0, min(char["max_hp"], char["hp"] + rewards["hp"]))
            conn.execute("UPDATE characters SET hp = ? WHERE id = ?", (new_hp, char["id"]))
            if rewards["hp"] > 0:
                messages.append(f"恢复 {rewards['hp']} 生命值")
            elif rewards["hp"] < 0:
                messages.append(f"损失 {-rewards['hp']} 生命值")
        
        if "max_hp" in rewards:
            conn.execute("UPDATE characters SET max_hp = max_hp + ?, hp = hp + ? WHERE id = ?", 
                        (rewards["max_hp"], rewards["max_hp"], char["id"]))
            messages.append(f"最大生命值 +{rewards['max_hp']}")
        
        if "attack" in rewards:
            conn.execute("UPDATE characters SET attack = attack + ? WHERE id = ?", 
                        (rewards["attack"], char["id"]))
            messages.append(f"攻击力 +{rewards['attack']}")
        
        if "defense" in rewards:
            conn.execute("UPDATE characters SET defense = defense + ? WHERE id = ?", 
                        (rewards["defense"], char["id"]))
            messages.append(f"防御力 +{rewards['defense']}")
        
        if "reputation" in rewards:
            conn.execute("UPDATE characters SET faction_reputation = faction_reputation + ? WHERE id = ?", 
                        (rewards["reputation"], char["id"]))
            if rewards["reputation"] > 0:
                messages.append(f"声望 +{rewards['reputation']}")
            elif rewards["reputation"] < 0:
                messages.append(f"声望 {rewards['reputation']}")
        
        if "special_item" in rewards:
            existing = conn.execute(
                "SELECT id, quantity FROM inventory WHERE character_id = ? AND item_name = ?",
                (char["id"], rewards["special_item"])
            ).fetchone()
            
            if existing:
                conn.execute("UPDATE inventory SET quantity = quantity + 1 WHERE id = ?", (existing["id"],))
            else:
                conn.execute("""
                    INSERT INTO inventory (character_id, item_name, item_type, quantity, quality, description)
                    VALUES (?, ?, 'special', 1, 'rare', ?)
                """, (char["id"], rewards["special_item"], f"{rewards['special_item']} - 随机事件获得"))
            messages.append(f"获得特殊物品：{rewards['special_item']}")
        
        unlocked_achievements = check_and_unlock_achievements(user_id, conn)
        
        return {
            "message": "事件完成！",
            "result_messages": messages,
            "unlocked_achievements": unlocked_achievements
        }


def init_event_database():
    """初始化事件数据库表"""
    with get_db() as conn:
        conn.execute("""
            CREATE TABLE IF NOT EXISTS character_events (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                character_id INTEGER NOT NULL,
                event_id TEXT NOT NULL,
                option_selected INTEGER NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (character_id) REFERENCES characters(id)
            )
        """)
