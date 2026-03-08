"""竞技场服务 - 赛季与段位系统."""
import datetime
import random
from app.database import get_db
from app.data.game_data import CLASSES

ARENA_RANKS = [
    {"rank_id": "bronze", "name": "青铜", "min_rating": 0, "max_rating": 999, "icon": "🥉"},
    {"rank_id": "silver", "name": "白银", "min_rating": 1000, "max_rating": 1499, "icon": "🥈"},
    {"rank_id": "gold", "name": "黄金", "min_rating": 1500, "max_rating": 1999, "icon": "🥇"},
    {"rank_id": "platinum", "name": "铂金", "min_rating": 2000, "max_rating": 2499, "icon": "💎"},
    {"rank_id": "diamond", "name": "钻石", "min_rating": 2500, "max_rating": 2999, "icon": "💠"},
    {"rank_id": "master", "name": "大师", "min_rating": 3000, "max_rating": 3499, "icon": "👑"},
    {"rank_id": "grandmaster", "name": "宗师", "min_rating": 3500, "max_rating": 9999, "icon": "🏆"}
]

ARENA_SEASONS = [
    {
        "season_id": "season_1",
        "name": "第一赛季 - 启程",
        "start_date": "2024-01-01",
        "end_date": "2024-03-31",
        "rewards": {
            "gold": {"bronze": 1000, "silver": 3000, "gold": 5000, "platinum": 10000, "diamond": 20000, "master": 50000, "grandmaster": 100000},
            "title": {"grandmaster": "绝世宗师"}
        }
    },
    {
        "season_id": "season_2",
        "name": "第二赛季 - 争锋",
        "start_date": "2024-04-01",
        "end_date": "2024-06-30",
        "rewards": {
            "gold": {"bronze": 1200, "silver": 3500, "gold": 6000, "platinum": 12000, "diamond": 25000, "master": 60000, "grandmaster": 120000},
            "title": {"grandmaster": "不败战神"}
        }
    }
]


def init_arena_system():
    """初始化竞技场系统数据"""
    with get_db() as conn:
        for rank in ARENA_RANKS:
            existing = conn.execute(
                "SELECT id FROM arena_ranks WHERE rank_id = ?",
                (rank["rank_id"],)
            ).fetchone()
            
            if not existing:
                conn.execute("""
                    INSERT INTO arena_ranks (rank_id, name, min_rating, max_rating, icon)
                    VALUES (?, ?, ?, ?, ?)
                """, (rank["rank_id"], rank["name"], rank["min_rating"], rank["max_rating"], rank["icon"]))
        
        for season in ARENA_SEASONS:
            existing = conn.execute(
                "SELECT id FROM arena_seasons WHERE season_id = ?",
                (season["season_id"],)
            ).fetchone()
            
            if not existing:
                conn.execute("""
                    INSERT INTO arena_seasons (season_id, name, start_date, end_date, rewards)
                    VALUES (?, ?, ?, ?, ?)
                """, (season["season_id"], season["name"], season["start_date"], season["end_date"], str(season["rewards"])))


def get_player_rank(rating: int):
    """根据积分获取段位"""
    for rank in ARENA_RANKS:
        if rank["min_rating"] <= rating <= rank["max_rating"]:
            return rank
    return ARENA_RANKS[-1]


def get_current_season():
    """获取当前赛季"""
    now = datetime.date.today()
    for season in ARENA_SEASONS:
        start_date = datetime.date.fromisoformat(season["start_date"])
        end_date = datetime.date.fromisoformat(season["end_date"])
        if start_date <= now <= end_date:
            return season
    return ARENA_SEASONS[-1]


def get_player_arena_info(user_id: int):
    """获取玩家竞技场信息"""
    with get_db() as conn:
        char = conn.execute("SELECT * FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}
        
        current_season = get_current_season()
        
        player_record = conn.execute("""
            SELECT * FROM arena_player_records 
            WHERE character_id = ? AND season_id = ?
        """, (char["id"], current_season["season_id"])).fetchone()
        
        if not player_record:
            rating = 1000
            wins = 0
            losses = 0
            conn.execute("""
                INSERT INTO arena_player_records 
                (character_id, season_id, rating, wins, losses)
                VALUES (?, ?, ?, ?, ?)
            """, (char["id"], current_season["season_id"], rating, wins, losses))
        else:
            rating = player_record["rating"]
            wins = player_record["wins"]
            losses = player_record["losses"]
        
        rank = get_player_rank(rating)
        win_rate = round((wins / (wins + losses) * 100) if (wins + losses) > 0 else 0, 1)
        
        match_history = conn.execute("""
            SELECT * FROM arena_matches 
            WHERE player_id = ? OR opponent_id = ?
            ORDER BY match_time DESC LIMIT 20
        """, (char["id"], char["id"])).fetchall()
        
        return {
            "season": current_season,
            "rating": rating,
            "rank": rank,
            "wins": wins,
            "losses": losses,
            "win_rate": win_rate,
            "match_history": [dict(m) for m in match_history]
        }


def find_match(user_id: int, match_type: str = "casual"):
    """匹配对手"""
    with get_db() as conn:
        char = conn.execute("SELECT * FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}
        
        current_season = get_current_season()
        player_record = conn.execute("""
            SELECT rating FROM arena_player_records 
            WHERE character_id = ? AND season_id = ?
        """, (char["id"], current_season["season_id"])).fetchone()
        
        player_rating = player_record["rating"] if player_record else 1000
        
        opponent_level = max(1, char["level"] + random.randint(-3, 3))
        opponent_names = ["影刃·暗夜", "圣光·阿瑟", "星穹·伊莎", "铁炉·格鲁", "银月·塞伦"]
        opponent_name = random.choice(opponent_names)
        opponent_class = random.choice(list(CLASSES.keys()))
        
        rating_diff = random.randint(-100, 100)
        opponent_rating = max(0, player_rating + rating_diff)
        
        opponent_rank = get_player_rank(opponent_rating)
        
        return {
            "opponent": {
                "name": opponent_name,
                "level": opponent_level,
                "class": opponent_class,
                "class_name": CLASSES[opponent_class]["name"],
                "rating": opponent_rating,
                "rank": opponent_rank
            },
            "match_type": match_type
        }


def complete_arena_match(user_id: int, opponent_id: int, result: str, match_type: str = "casual"):
    """完成竞技场对战"""
    with get_db() as conn:
        char = conn.execute("SELECT * FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}
        
        current_season = get_current_season()
        
        player_record = conn.execute("""
            SELECT * FROM arena_player_records 
            WHERE character_id = ? AND season_id = ?
        """, (char["id"], current_season["season_id"])).fetchone()
        
        if not player_record:
            player_rating = 1000
            player_wins = 0
            player_losses = 0
        else:
            player_rating = player_record["rating"]
            player_wins = player_record["wins"]
            player_losses = player_record["losses"]
        
        opponent_rating = 1200
        k_factor = 32
        
        expected_score_player = 1 / (1 + 10 ** ((opponent_rating - player_rating) / 400))
        actual_score_player = 1 if result == "win" else 0
        
        rating_change = int(k_factor * (actual_score_player - expected_score_player))
        new_rating = max(0, player_rating + rating_change)
        
        if result == "win":
            player_wins += 1
        else:
            player_losses += 1
        
        if not player_record:
            conn.execute("""
                INSERT INTO arena_player_records 
                (character_id, season_id, rating, wins, losses)
                VALUES (?, ?, ?, ?, ?)
            """, (char["id"], current_season["season_id"], new_rating, player_wins, player_losses))
        else:
            conn.execute("""
                UPDATE arena_player_records
                SET rating = ?, wins = ?, losses = ?
                WHERE id = ?
            """, (new_rating, player_wins, player_losses, player_record["id"]))
        
        conn.execute("""
            INSERT INTO arena_matches 
            (player_id, opponent_id, result, match_type, rating_change, match_time, season_id)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        """, (char["id"], opponent_id, result, match_type, rating_change, datetime.datetime.now().isoformat(), current_season["season_id"]))
        
        new_rank = get_player_rank(new_rating)
        
        rewards = {}
        if result == "win":
            exp_gained = int(50 * char["level"] * 0.5)
            gold_gained = int(20 * char["level"] * 0.3)
            rewards = {"exp": exp_gained, "gold": gold_gained}
            
            conn.execute("UPDATE characters SET gold = gold + ? WHERE id = ?", (gold_gained, char["id"]))
            from app.services.character_service import gain_exp
            gain_exp(user_id, exp_gained, conn, keep_current_hp=True)
        
        return {
            "result": result,
            "old_rating": player_rating,
            "new_rating": new_rating,
            "rating_change": rating_change,
            "new_rank": new_rank,
            "wins": player_wins,
            "losses": player_losses,
            "rewards": rewards
        }


def get_arena_leaderboard(season_id: str = None, limit: int = 100):
    """获取竞技场排行榜"""
    if not season_id:
        season_id = get_current_season()["season_id"]
    
    with get_db() as conn:
        leaderboard = conn.execute("""
            SELECT 
                apr.character_id,
                c.name as character_name,
                c.level,
                c.class_type,
                apr.rating,
                apr.wins,
                apr.losses
            FROM arena_player_records apr
            JOIN characters c ON apr.character_id = c.id
            WHERE apr.season_id = ?
            ORDER BY apr.rating DESC
            LIMIT ?
        """, (season_id, limit)).fetchall()
        
        result = []
        for i, player in enumerate(leaderboard):
            player_dict = dict(player)
            player_dict["rank"] = i + 1
            player_dict["arena_rank"] = get_player_rank(player_dict["rating"])
            player_dict["win_rate"] = round((player_dict["wins"] / (player_dict["wins"] + player_dict["losses"]) * 100) if (player_dict["wins"] + player_dict["losses"]) > 0 else 0, 1)
            result.append(player_dict)
        
        return result
