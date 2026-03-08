"""每日签到系统服务."""
import datetime
from app.database import get_db


def get_daily_reward_info(user_id: int) -> dict:
    """获取用户签到信息"""
    with get_db() as conn:
        char = conn.execute("SELECT id FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}
        
        today = datetime.date.today().isoformat()
        
        # 检查今天是否已签到
        existing = conn.execute(
            "SELECT * FROM daily_checkins WHERE character_id = ? AND checkin_date = ?",
            (char["id"], today)
        ).fetchone()
        
        # 获取连续签到天数
        checkins = conn.execute(
            "SELECT checkin_date FROM daily_checkins WHERE character_id = ? ORDER BY checkin_date DESC LIMIT 7",
            (char["id"],)
        ).fetchall()
        
        consecutive_days = 0
        expected_date = datetime.date.today()
        
        for checkin in checkins:
            checkin_date = datetime.date.fromisoformat(checkin["checkin_date"])
            if checkin_date == expected_date:
                consecutive_days += 1
                expected_date -= datetime.timedelta(days=1)
            else:
                break
        
        # 签到奖励配置
        rewards = {
            1: {"gold": 50, "exp": 100, "item": None},
            2: {"gold": 100, "exp": 200, "item": None},
            3: {"gold": 150, "exp": 300, "item": {"name": "小回血丹", "type": "consumable", "quantity": 5}},
            4: {"gold": 200, "exp": 400, "item": None},
            5: {"gold": 250, "exp": 500, "item": {"name": "强化石", "type": "material", "quantity": 3}},
            6: {"gold": 300, "exp": 600, "item": None},
            7: {"gold": 500, "exp": 1000, "item": {"name": "星核碎片", "type": "material", "quantity": 10}}
        }
        
        next_reward = rewards.get(min(consecutive_days + 1, 7), rewards[1])
        
        return {
            "checked_in_today": existing is not None,
            "consecutive_days": consecutive_days,
            "next_reward": next_reward,
            "today": today
        }


def perform_daily_checkin(user_id: int) -> dict:
    """执行每日签到"""
    from app.services.character_service import gain_exp
    from app.services.achievement_service import check_and_unlock_achievements
    
    with get_db() as conn:
        char = conn.execute("SELECT id, gold FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}
        
        today = datetime.date.today().isoformat()
        
        # 检查今天是否已签到
        existing = conn.execute(
            "SELECT id FROM daily_checkins WHERE character_id = ? AND checkin_date = ?",
            (char["id"], today)
        ).fetchone()
        
        if existing:
            return {"error": "今日已签到，明天再来吧！"}
        
        # 获取连续签到天数
        checkins = conn.execute(
            "SELECT checkin_date FROM daily_checkins WHERE character_id = ? ORDER BY checkin_date DESC LIMIT 7",
            (char["id"],)
        ).fetchall()
        
        consecutive_days = 0
        expected_date = datetime.date.today() - datetime.timedelta(days=1)
        
        for checkin in checkins:
            checkin_date = datetime.date.fromisoformat(checkin["checkin_date"])
            if checkin_date == expected_date:
                consecutive_days += 1
                expected_date -= datetime.timedelta(days=1)
            else:
                break
        
        # 计算奖励
        rewards = {
            1: {"gold": 50, "exp": 100, "item": None},
            2: {"gold": 100, "exp": 200, "item": None},
            3: {"gold": 150, "exp": 300, "item": {"name": "小回血丹", "type": "consumable", "quantity": 5}},
            4: {"gold": 200, "exp": 400, "item": None},
            5: {"gold": 250, "exp": 500, "item": {"name": "强化石", "type": "material", "quantity": 3}},
            6: {"gold": 300, "exp": 600, "item": None},
            7: {"gold": 500, "exp": 1000, "item": {"name": "星核碎片", "type": "material", "quantity": 10}}
        }
        
        reward = rewards.get(min(consecutive_days + 1, 7), rewards[1])
        
        # 插入签到记录
        conn.execute(
            "INSERT INTO daily_checkins (character_id, checkin_date, gold_reward, exp_reward) VALUES (?, ?, ?, ?)",
            (char["id"], today, reward["gold"], reward["exp"])
        )
        
        # 发放奖励
        conn.execute("UPDATE characters SET gold = gold + ? WHERE id = ?", (reward["gold"], char["id"]))
        gain_exp(user_id, reward["exp"], conn, keep_current_hp=True)
        
        # 发放物品奖励
        items_gained = []
        if reward["item"]:
            item = reward["item"]
            existing = conn.execute(
                "SELECT id, quantity FROM inventory WHERE character_id = ? AND item_name = ?",
                (char["id"], item["name"])
            ).fetchone()
            
            if existing:
                conn.execute("UPDATE inventory SET quantity = quantity + ? WHERE id = ?", 
                           (item["quantity"], existing["id"]))
            else:
                conn.execute(
                    "INSERT INTO inventory (character_id, item_name, item_type, quantity, quality, description) VALUES (?, ?, ?, ?, 'common', ?)",
                    (char["id"], item["name"], item["type"], item["quantity"], 
                     f"每日签到奖励")
                )
            items_gained.append(f"{item['name']} x{item['quantity']}")
        
        # 检查成就
        unlocked_achievements = check_and_unlock_achievements(user_id, conn)
        
        return {
            "message": "签到成功！",
            "gold_reward": reward["gold"],
            "exp_reward": reward["exp"],
            "items_gained": items_gained,
            "consecutive_days": consecutive_days + 1,
            "unlocked_achievements": unlocked_achievements
        }
