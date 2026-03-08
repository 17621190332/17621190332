"""每日/每周任务服务."""
import datetime
from app.database import get_db

DAILY_TASKS = [
    {
        "task_id": "daily_battle_5",
        "name": "勇猛无双",
        "description": "完成5场战斗",
        "type": "daily",
        "target": 5,
        "rewards": {"gold": 200, "exp": 500},
        "condition_type": "battles"
    },
    {
        "task_id": "daily_battle_win_3",
        "name": "三战三胜",
        "description": "赢得3场战斗",
        "type": "daily",
        "target": 3,
        "rewards": {"gold": 300, "exp": 800},
        "condition_type": "battle_wins"
    },
    {
        "task_id": "daily_quest_2",
        "name": "助人为乐",
        "description": "完成2个任务",
        "type": "daily",
        "target": 2,
        "rewards": {"gold": 250, "exp": 600},
        "condition_type": "quests_completed"
    },
    {
        "task_id": "daily_equipment_1",
        "name": "披坚执锐",
        "description": "装备1件新装备",
        "type": "daily",
        "target": 1,
        "rewards": {"gold": 150, "exp": 300},
        "condition_type": "equipment_equipped"
    }
]

WEEKLY_TASKS = [
    {
        "task_id": "weekly_battle_20",
        "name": "身经百战",
        "description": "完成20场战斗",
        "type": "weekly",
        "target": 20,
        "rewards": {"gold": 2000, "exp": 5000},
        "condition_type": "battles"
    },
    {
        "task_id": "weekly_dungeon_3",
        "name": "勇闯地下城",
        "description": "完成3次副本",
        "type": "weekly",
        "target": 3,
        "rewards": {"gold": 3000, "exp": 8000},
        "condition_type": "dungeons_completed"
    },
    {
        "task_id": "weekly_boss_2",
        "name": "BOSS猎人",
        "description": "击败2个BOSS",
        "type": "weekly",
        "target": 2,
        "rewards": {"gold": 2500, "exp": 6000},
        "condition_type": "bosses_killed"
    }
]


def init_tasks():
    """初始化任务数据到数据库"""
    with get_db() as conn:
        for task in DAILY_TASKS + WEEKLY_TASKS:
            existing = conn.execute(
                "SELECT id FROM daily_weekly_tasks WHERE task_id = ?",
                (task["task_id"],)
            ).fetchone()
            
            if not existing:
                conn.execute("""
                    INSERT INTO daily_weekly_tasks (
                        task_id, name, description, type, target, rewards, condition_type)
                    VALUES (?, ?, ?, ?, ?, ?, ?)
                """, (
                    task["task_id"],
                    task["name"],
                    task["description"],
                    task["type"],
                    task["target"],
                    str(task["rewards"]),
                    task["condition_type"]
                ))


def get_player_tasks(user_id: int):
    """获取玩家任务"""
    with get_db() as conn:
        char = conn.execute("SELECT id FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}
        
        today = datetime.date.today().isoformat()
        week_start = (datetime.date.today() - datetime.timedelta(days=datetime.date.today().weekday())).isoformat()
        
        daily_tasks = conn.execute("""
            SELECT t.*, COALESCE(pt.progress, 0) as progress,
                   pt.is_completed, pt.is_claimed
            FROM daily_weekly_tasks t
            LEFT JOIN player_tasks pt ON t.task_id = pt.task_id AND pt.character_id = ? 
                AND pt.period_start = ?
            WHERE t.type = 'daily'
            ORDER BY t.id
        """, (char["id"], today)).fetchall()
        
        weekly_tasks = conn.execute("""
            SELECT t.*, COALESCE(pt.progress, 0) as progress,
                   pt.is_completed, pt.is_claimed
            FROM daily_weekly_tasks t
            LEFT JOIN player_tasks pt ON t.task_id = pt.task_id AND pt.character_id = ? 
                AND pt.period_start = ?
            WHERE t.type = 'weekly'
            ORDER BY t.id
        """, (char["id"], week_start)).fetchall()
        
        return {
            "daily": [dict(t) for t in daily_tasks],
            "weekly": [dict(t) for t in weekly_tasks],
            "today": today,
            "week_start": week_start
        }


def update_task_progress(user_id: int, condition_type: str, increment: int = 1):
    """更新任务进度"""
    with get_db() as conn:
        char = conn.execute("SELECT id FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}
        
        today = datetime.date.today().isoformat()
        week_start = (datetime.date.today() - datetime.timedelta(days=datetime.date.today().weekday())).isoformat()
        
        tasks = conn.execute("""
            SELECT * FROM daily_weekly_tasks WHERE condition_type = ?
        """, (condition_type,)).fetchall()
        
        for task in tasks:
            period_start = today if task["type"] == "daily" else week_start
            
            player_task = conn.execute("""
                SELECT * FROM player_tasks 
                WHERE task_id = ? AND character_id = ? AND period_start = ?
            """, (task["task_id"], char["id"], period_start)).fetchone()
            
            if not player_task:
                conn.execute("""
                    INSERT INTO player_tasks 
                    (task_id, character_id, period_start, progress, is_completed, is_claimed)
                    VALUES (?, ?, ?, ?, ?, ?)
                """, (task["task_id"], char["id"], period_start, increment, increment >= task["target"], False))
            else:
                new_progress = player_task["progress"] + increment
                is_completed = new_progress >= task["target"]
                conn.execute("""
                    UPDATE player_tasks
                    SET progress = ?, is_completed = ?
                    WHERE id = ?
                """, (new_progress, is_completed, player_task["id"]))
        
        return {"message": "任务进度已更新"}


def claim_task_reward(user_id: int, task_id: str):
    """领取任务奖励"""
    with get_db() as conn:
        char = conn.execute("SELECT * FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}
        
        task = conn.execute("""
            SELECT * FROM daily_weekly_tasks WHERE task_id = ?
        """, (task_id,)).fetchone()
        
        if not task:
            return {"error": "任务不存在"}
        
        today = datetime.date.today().isoformat()
        week_start = (datetime.date.today() - datetime.timedelta(days=datetime.date.today().weekday())).isoformat()
        period_start = today if task["type"] == "daily" else week_start
        
        player_task = conn.execute("""
            SELECT * FROM player_tasks 
            WHERE task_id = ? AND character_id = ? AND period_start = ?
        """, (task_id, char["id"], period_start)).fetchone()
        
        if not player_task:
            return {"error": "玩家任务不存在"}
        
        if not player_task["is_completed"]:
            return {"error": "任务未完成"}
        
        if player_task["is_claimed"]:
            return {"error": "奖励已领取"}
        
        rewards = eval(task["rewards"])
        
        if "gold" in rewards:
            conn.execute("UPDATE characters SET gold = gold + ? WHERE id = ?", (rewards["gold"], char["id"]))
        
        if "exp" in rewards:
            from app.services.character_service import gain_exp
            gain_exp(user_id, rewards["exp"], conn, keep_current_hp=True)
        
        conn.execute("""
            UPDATE player_tasks SET is_claimed = ? WHERE id = ?
        """, (True, player_task["id"]))
        
        return {
            "message": "奖励领取成功",
            "rewards": rewards
        }
