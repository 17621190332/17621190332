"""世界BOSS服务 - 定时刷新与挑战系统."""
import datetime
import random
from app.database import get_db
from app.data.game_data import ZONES

WORLD_BOSSES = [
    {
        "boss_id": "ancient_dragon",
        "name": "远古巨龙",
        "description": "沉睡万年的远古巨龙，苏醒后带来无尽的毁灭",
        "level": 50,
        "hp": 500000,
        "max_hp": 500000,
        "attack": 500,
        "defense": 300,
        "element": "fire",
        "zone": "dragon_lair",
        "refresh_interval_hours": 6,
        "rewards": {
            "exp": 10000,
            "gold": 5000,
            "equipment": ["legendary", "artifact"],
            "materials": ["星核碎片", "龙鳞"]
        }
    },
    {
        "boss_id": "ice_giant",
        "name": "冰霜巨人",
        "description": "来自极寒之地的远古巨人，周身环绕永恒冰霜",
        "level": 45,
        "hp": 400000,
        "max_hp": 400000,
        "attack": 450,
        "defense": 350,
        "element": "ice",
        "zone": "frozen_peak",
        "refresh_interval_hours": 8,
        "rewards": {
            "exp": 8000,
            "gold": 4000,
            "equipment": ["epic", "legendary"],
            "materials": ["寒冰精华", "巨人之心"]
        }
    },
    {
        "boss_id": "shadow_lord",
        "name": "暗影领主",
        "description": "统治着暗影界的神秘存在，能吞噬一切光明",
        "level": 55,
        "hp": 600000,
        "max_hp": 600000,
        "attack": 550,
        "defense": 280,
        "element": "shadow",
        "zone": "shadow_realm",
        "refresh_interval_hours": 12,
        "rewards": {
            "exp": 15000,
            "gold": 8000,
            "equipment": ["legendary", "artifact"],
            "materials": ["暗影精华", "虚空碎片"]
        }
    }
]


def init_world_bosses():
    """初始化世界BOSS数据到数据库"""
    with get_db() as conn:
        for boss in WORLD_BOSSES:
            existing = conn.execute(
                "SELECT id FROM world_bosses WHERE boss_id = ?",
                (boss["boss_id"],)
            ).fetchone()
            
            if not existing:
                refresh_time = datetime.datetime.now()
                conn.execute("""
                    INSERT INTO world_bosses (
                        boss_id, name, description, level, hp, max_hp,
                        attack, defense, element, zone, refresh_interval_hours,
                        last_refresh_time, next_refresh_time, is_alive
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """, (
                    boss["boss_id"],
                    boss["name"],
                    boss["description"],
                    boss["level"],
                    boss["hp"],
                    boss["max_hp"],
                    boss["attack"],
                    boss["defense"],
                    boss["element"],
                    boss["zone"],
                    boss["refresh_interval_hours"],
                    refresh_time.isoformat(),
                    (refresh_time + datetime.timedelta(hours=boss["refresh_interval_hours"])).isoformat(),
                    True
                ))


def get_all_world_bosses():
    """获取所有世界BOSS信息"""
    with get_db() as conn:
        now = datetime.datetime.now()
        bosses = conn.execute("""
            SELECT * FROM world_bosses ORDER BY level
        """).fetchall()
        
        result = []
        for boss in bosses:
            boss_dict = dict(boss)
            next_refresh = datetime.datetime.fromisoformat(boss_dict["next_refresh_time"])
            
            if now >= next_refresh and not boss_dict["is_alive"]:
                refresh_world_boss(boss_dict["boss_id"])
                boss_dict["is_alive"] = True
                boss_dict["hp"] = boss_dict["max_hp"]
                boss_dict["last_refresh_time"] = now.isoformat()
                boss_dict["next_refresh_time"] = (now + datetime.timedelta(hours=boss_dict["refresh_interval_hours"])).isoformat()
            
            time_to_refresh = max(0, (next_refresh - now).total_seconds())
            boss_dict["time_to_refresh_seconds"] = time_to_refresh
            
            result.append(boss_dict)
        
        return result


def get_world_boss(boss_id: str):
    """获取单个世界BOSS信息"""
    with get_db() as conn:
        boss = conn.execute(
            "SELECT * FROM world_bosses WHERE boss_id = ?",
            (boss_id,)
        ).fetchone()
        
        if not boss:
            return {"error": "世界BOSS不存在"}
        
        return dict(boss)


def refresh_world_boss(boss_id: str):
    """刷新世界BOSS"""
    with get_db() as conn:
        boss_template = next((b for b in WORLD_BOSSES if b["boss_id"] == boss_id), None)
        if not boss_template:
            return {"error": "世界BOSS不存在"}
        
        now = datetime.datetime.now()
        conn.execute("""
            UPDATE world_bosses
            SET hp = ?, is_alive = ?, last_refresh_time = ?, next_refresh_time = ?
            WHERE boss_id = ?
        """, (
            boss_template["max_hp"],
            True,
            now.isoformat(),
            (now + datetime.timedelta(hours=boss_template["refresh_interval_hours"])).isoformat(),
            boss_id
        ))
        
        return {"message": f"{boss_template['name']}已刷新！"}


def attack_world_boss(user_id: int, boss_id: str, damage: int):
    """攻击世界BOSS"""
    with get_db() as conn:
        char = conn.execute("SELECT * FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}
        
        boss = conn.execute(
            "SELECT * FROM world_bosses WHERE boss_id = ?",
            (boss_id,)
        ).fetchone()
        
        if not boss:
            return {"error": "世界BOSS不存在"}
        
        if not boss["is_alive"]:
            return {"error": "该世界BOSS已被击杀，请等待刷新"}
        
        new_hp = max(0, boss["hp"] - damage)
        is_alive = new_hp > 0
        
        conn.execute("""
            UPDATE world_bosses SET hp = ?, is_alive = ? WHERE boss_id = ?
        """, (new_hp, is_alive, boss_id))
        
        result = {
            "damage_dealt": damage,
            "boss_remaining_hp": new_hp,
            "boss_remaining_percent": round(new_hp / boss["max_hp"] * 100, 1)
        }
        
        if not is_alive:
            boss_template = next((b for b in WORLD_BOSSES if b["boss_id"] == boss_id), None)
            if boss_template:
                rewards = boss_template["rewards"]
                result["boss_killed"] = True
                result["rewards"] = rewards
                
                conn.execute("""
                    INSERT INTO world_boss_kills (
                        character_id, boss_id, damage_dealt, kill_time
                    ) VALUES (?, ?, ?, ?)
                """, (char["id"], boss_id, damage, datetime.datetime.now().isoformat()))
        
        return result


def get_world_boss_rankings(boss_id: str):
    """获取世界BOSS伤害排行榜"""
    with get_db() as conn:
        rankings = conn.execute("""
            SELECT 
                wbk.character_id,
                c.name as character_name,
                c.level,
                c.class_type,
                SUM(wbk.damage_dealt) as total_damage,
                COUNT(*) as attack_count
            FROM world_boss_kills wbk
            JOIN characters c ON wbk.character_id = c.id
            WHERE wbk.boss_id = ?
            GROUP BY wbk.character_id
            ORDER BY total_damage DESC
            LIMIT 100
        """, (boss_id,)).fetchall()
        
        return [dict(r) for r in rankings]
