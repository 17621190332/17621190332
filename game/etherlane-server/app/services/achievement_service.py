"""成就系统服务."""
from app.database import get_db
import json

ACHIEVEMENTS = [
    {
        "achievement_id": "first_level_up",
        "name": "初入江湖",
        "description": "首次升级",
        "category": "level",
        "points": 10,
        "rewards": {"gold": 100},
        "condition_type": "level",
        "condition_value": 2
    },
    {
        "achievement_id": "level_10",
        "name": "小有名气",
        "description": "达到10级",
        "category": "level",
        "points": 50,
        "rewards": {"gold": 500},
        "condition_type": "level",
        "condition_value": 10
    },
    {
        "achievement_id": "level_30",
        "name": "一方豪杰",
        "description": "达到30级",
        "category": "level",
        "points": 100,
        "rewards": {"gold": 2000},
        "condition_type": "level",
        "condition_value": 30
    },
    {
        "achievement_id": "first_battle_win",
        "name": "初战告捷",
        "description": "首次战斗胜利",
        "category": "combat",
        "points": 15,
        "rewards": {"gold": 150},
        "condition_type": "battle_wins",
        "condition_value": 1
    },
    {
        "achievement_id": "battles_100",
        "name": "身经百战",
        "description": "赢得100场战斗",
        "category": "combat",
        "points": 200,
        "rewards": {"gold": 5000},
        "condition_type": "battle_wins",
        "condition_value": 100
    },
    {
        "achievement_id": "gold_10000",
        "name": "腰缠万贯",
        "description": "拥有10000金币",
        "category": "wealth",
        "points": 80,
        "rewards": {"gold": 1000},
        "condition_type": "gold",
        "condition_value": 10000
    },
    {
        "achievement_id": "first_equipment",
        "name": "披坚执锐",
        "description": "首次装备物品",
        "category": "equipment",
        "points": 10,
        "rewards": {"gold": 100},
        "condition_type": "equipment_equipped",
        "condition_value": 1
    },
    {
        "achievement_id": "checkin_7",
        "name": "持之以恒",
        "description": "连续签到7天",
        "category": "daily",
        "points": 50,
        "rewards": {"gold": 1000},
        "condition_type": "consecutive_checkins",
        "condition_value": 7
    },
    {
        "achievement_id": "checkin_30",
        "name": "坚持不懈",
        "description": "连续签到30天",
        "category": "daily",
        "points": 200,
        "rewards": {"gold": 5000},
        "condition_type": "consecutive_checkins",
        "condition_value": 30
    },
    {
        "achievement_id": "first_quest_complete",
        "name": "助人为乐",
        "description": "完成第一个任务",
        "category": "quest",
        "points": 15,
        "rewards": {"gold": 150},
        "condition_type": "quests_completed",
        "condition_value": 1
    },
    {
        "achievement_id": "first_pet",
        "name": "灵兽相伴",
        "description": "获得第一只宠物",
        "category": "pet",
        "points": 20,
        "rewards": {"gold": 200},
        "condition_type": "pets_owned",
        "condition_value": 1
    },
    {
        "achievement_id": "first_mount",
        "name": "策马奔腾",
        "description": "获得第一只坐骑",
        "category": "mount",
        "points": 25,
        "rewards": {"gold": 250},
        "condition_type": "mounts_owned",
        "condition_value": 1
    }
]


def init_achievements():
    """初始化成就数据到数据库"""
    with get_db() as conn:
        for achievement in ACHIEVEMENTS:
            existing = conn.execute(
                "SELECT id FROM achievements WHERE achievement_id = ?",
                (achievement["achievement_id"],)
            ).fetchone()
            
            if not existing:
                conn.execute("""
                    INSERT INTO achievements (
                        achievement_id, name, description, category,
                        points, rewards, condition_type, condition_value
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                """, (
                    achievement["achievement_id"],
                    achievement["name"],
                    achievement["description"],
                    achievement["category"],
                    achievement["points"],
                    json.dumps(achievement["rewards"]),
                    achievement["condition_type"],
                    achievement["condition_value"]
                ))


def get_all_achievements():
    """获取所有成就"""
    with get_db() as conn:
        achievements = conn.execute("""
            SELECT * FROM achievements ORDER BY category, id
        """).fetchall()
        return [dict(a) for a in achievements]


def get_character_achievements(user_id: int):
    """获取角色已获得的成就"""
    with get_db() as conn:
        char = conn.execute("SELECT id FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}
        
        unlocked = conn.execute("""
            SELECT ca.*, a.name, a.description, a.category, a.points, a.rewards
            FROM character_achievements ca
            JOIN achievements a ON ca.achievement_id = a.achievement_id
            WHERE ca.character_id = ?
            ORDER BY ca.unlocked_at DESC
        """, (char["id"],)).fetchall()
        
        return {
            "unlocked": [dict(u) for u in unlocked]
        }


def check_and_unlock_achievements(user_id: int, conn=None):
    """检查并解锁成就"""
    should_close = False
    if not conn:
        conn = get_db().__enter__()
        should_close = True
    
    try:
        char = conn.execute("SELECT * FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return []
        
        unlocked_achievements = []
        
        achievements = conn.execute("SELECT * FROM achievements").fetchall()
        
        for achievement in achievements:
            existing = conn.execute(
                "SELECT id FROM character_achievements WHERE character_id = ? AND achievement_id = ?",
                (char["id"], achievement["achievement_id"])
            ).fetchone()
            
            if existing:
                continue
            
            condition_met = False
            condition_type = achievement["condition_type"]
            condition_value = achievement["condition_value"]
            
            if condition_type == "level":
                condition_met = char["level"] >= condition_value
            elif condition_type == "gold":
                condition_met = char["gold"] >= condition_value
            elif condition_type == "battle_wins":
                battle_count = conn.execute(
                    "SELECT COUNT(*) as count FROM battle_logs WHERE character_id = ? AND result = 'win'",
                    (char["id"],)
                ).fetchone()
                condition_met = battle_count["count"] >= condition_value
            elif condition_type == "equipment_equipped":
                equip_count = conn.execute(
                    "SELECT COUNT(*) as count FROM equipment WHERE character_id = ? AND equipped = 1",
                    (char["id"],)
                ).fetchone()
                condition_met = equip_count["count"] >= condition_value
            elif condition_type == "consecutive_checkins":
                checkins = conn.execute(
                    "SELECT checkin_date FROM daily_checkins WHERE character_id = ? ORDER BY checkin_date DESC LIMIT ?",
                    (char["id"], condition_value)
                ).fetchall()
                if len(checkins) >= condition_value:
                    condition_met = True
            elif condition_type == "quests_completed":
                quest_count = conn.execute(
                    "SELECT COUNT(*) as count FROM quests WHERE character_id = ? AND status = 'completed'",
                    (char["id"],)
                ).fetchone()
                condition_met = quest_count["count"] >= condition_value
            elif condition_type == "pets_owned":
                pet_count = conn.execute(
                    "SELECT COUNT(*) as count FROM pets WHERE character_id = ?",
                    (char["id"],)
                ).fetchone()
                condition_met = pet_count["count"] >= condition_value
            elif condition_type == "mounts_owned":
                mount_count = conn.execute(
                    "SELECT COUNT(*) as count FROM mounts WHERE character_id = ?",
                    (char["id"],)
                ).fetchone()
                condition_met = mount_count["count"] >= condition_value
            
            if condition_met:
                conn.execute("""
                    INSERT INTO character_achievements (character_id, achievement_id)
                    VALUES (?, ?)
                """, (char["id"], achievement["achievement_id"]))
                
                rewards = json.loads(achievement["rewards"])
                if "gold" in rewards:
                    conn.execute(
                        "UPDATE characters SET gold = gold + ? WHERE id = ?",
                        (rewards["gold"], char["id"])
                    )
                
                unlocked_achievements.append({
                    "achievement_id": achievement["achievement_id"],
                    "name": achievement["name"],
                    "description": achievement["description"],
                    "points": achievement["points"],
                    "rewards": rewards
                })
        
        return unlocked_achievements
    finally:
        if should_close:
            conn.commit()
            conn.close()


def get_achievement_stats(user_id: int):
    """获取成就统计信息"""
    with get_db() as conn:
        char = conn.execute("SELECT id FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}
        
        total = conn.execute("SELECT COUNT(*) as count FROM achievements").fetchone()["count"]
        unlocked = conn.execute(
            "SELECT COUNT(*) as count FROM character_achievements WHERE character_id = ?",
            (char["id"],)
        ).fetchone()["count"]
        
        total_points = conn.execute("""
            SELECT COALESCE(SUM(a.points), 0) as total
            FROM character_achievements ca
            JOIN achievements a ON ca.achievement_id = a.achievement_id
            WHERE ca.character_id = ?
        """, (char["id"],)).fetchone()["total"]
        
        return {
            "total_achievements": total,
            "unlocked_achievements": unlocked,
            "total_points": total_points,
            "completion_rate": round(unlocked / total * 100, 1) if total > 0 else 0
        }
