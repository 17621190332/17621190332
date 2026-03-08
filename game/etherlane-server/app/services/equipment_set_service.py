"""装备套装效果系统服务."""
from app.database import get_db
import json

EQUIPMENT_SETS = [
    {
        "set_id": "warrior_set",
        "set_name": "战士的狂怒",
        "description": "战士专属套装，提升攻击力和暴击率",
        "pieces": [
            {"equipment_name": "狂怒战盔", "slot": "head"},
            {"equipment_name": "狂怒战甲", "slot": "chest"},
            {"equipment_name": "狂怒护腿", "slot": "legs"},
            {"equipment_name": "狂怒战靴", "slot": "feet"},
            {"equipment_name": "狂怒护手", "slot": "hands"},
            {"equipment_name": "狂怒巨剑", "slot": "weapon"}
        ],
        "bonuses": {
            "2": {"attack_bonus": 50, "crit_rate_bonus": 0.05},
            "4": {"attack_bonus": 100, "crit_rate_bonus": 0.1, "crit_damage_bonus": 0.2},
            "6": {"attack_bonus": 200, "crit_rate_bonus": 0.15, "crit_damage_bonus": 0.4, "hp_bonus": 500}
        }
    },
    {
        "set_id": "mage_set",
        "set_name": "法师的智慧",
        "description": "法师专属套装，提升魔法攻击和法力值",
        "pieces": [
            {"equipment_name": "智慧法帽", "slot": "head"},
            {"equipment_name": "智慧法袍", "slot": "chest"},
            {"equipment_name": "智慧护腿", "slot": "legs"},
            {"equipment_name": "智慧之靴", "slot": "feet"},
            {"equipment_name": "智慧护手", "slot": "hands"},
            {"equipment_name": "智慧法杖", "slot": "weapon"}
        ],
        "bonuses": {
            "2": {"magic_attack_bonus": 50, "mp_bonus": 200},
            "4": {"magic_attack_bonus": 100, "mp_bonus": 400, "magic_defense_bonus": 50},
            "6": {"magic_attack_bonus": 200, "mp_bonus": 800, "magic_defense_bonus": 100, "hp_bonus": 300}
        }
    },
    {
        "set_id": "archer_set",
        "set_name": "猎手的迅捷",
        "description": "射手专属套装，提升速度和闪避",
        "pieces": [
            {"equipment_name": "迅捷兜帽", "slot": "head"},
            {"equipment_name": "迅捷皮甲", "slot": "chest"},
            {"equipment_name": "迅捷护腿", "slot": "legs"},
            {"equipment_name": "迅捷之靴", "slot": "feet"},
            {"equipment_name": "迅捷护手", "slot": "hands"},
            {"equipment_name": "迅捷长弓", "slot": "weapon"}
        ],
        "bonuses": {
            "2": {"speed_bonus": 20, "crit_rate_bonus": 0.08},
            "4": {"speed_bonus": 40, "crit_rate_bonus": 0.15, "attack_bonus": 80},
            "6": {"speed_bonus": 70, "crit_rate_bonus": 0.2, "attack_bonus": 150, "hp_bonus": 400}
        }
    },
    {
        "set_id": "healer_set",
        "set_name": "医者的慈悲",
        "description": "治疗师专属套装，提升治疗效果和生存能力",
        "pieces": [
            {"equipment_name": "慈悲头冠", "slot": "head"},
            {"equipment_name": "慈悲长袍", "slot": "chest"},
            {"equipment_name": "慈悲护腿", "slot": "legs"},
            {"equipment_name": "慈悲之靴", "slot": "feet"},
            {"equipment_name": "慈悲护手", "slot": "hands"},
            {"equipment_name": "慈悲圣杖", "slot": "weapon"}
        ],
        "bonuses": {
            "2": {"hp_bonus": 300, "mp_bonus": 300},
            "4": {"hp_bonus": 600, "mp_bonus": 600, "magic_defense_bonus": 80},
            "6": {"hp_bonus": 1000, "mp_bonus": 1000, "magic_defense_bonus": 150, "defense_bonus": 100}
        }
    }
]


def init_equipment_sets():
    """初始化装备套装数据到数据库"""
    with get_db() as conn:
        for set_data in EQUIPMENT_SETS:
            existing = conn.execute(
                "SELECT id FROM equipment_sets WHERE set_id = ?",
                (set_data["set_id"],)
            ).fetchone()
            
            if not existing:
                conn.execute("""
                    INSERT INTO equipment_sets (set_id, set_name, description, pieces_required, set_bonus)
                    VALUES (?, ?, ?, ?, ?)
                """, (
                    set_data["set_id"],
                    set_data["set_name"],
                    set_data["description"],
                    2,
                    json.dumps(set_data["bonuses"])
                ))
                
                set_id = conn.execute("SELECT last_insert_rowid()").fetchone()[0]
                
                for piece in set_data["pieces"]:
                    conn.execute("""
                        INSERT INTO equipment_set_pieces (set_id, equipment_name, slot)
                        VALUES (?, ?, ?)
                    """, (set_data["set_id"], piece["equipment_name"], piece["slot"]))


def get_equipment_sets():
    """获取所有装备套装"""
    with get_db() as conn:
        sets = conn.execute("SELECT * FROM equipment_sets").fetchall()
        result = []
        
        for s in sets:
            pieces = conn.execute("""
                SELECT * FROM equipment_set_pieces WHERE set_id = ?
            """, (s["set_id"],)).fetchall()
            
            result.append({
                **dict(s),
                "pieces": [dict(p) for p in pieces],
                "bonuses": json.loads(s["set_bonus"])
            })
        
        return result


def get_character_set_bonuses(user_id: int):
    """计算角色当前装备的套装效果"""
    with get_db() as conn:
        char = conn.execute("SELECT id FROM characters WHERE user_id = ?", (user_id,)).fetchone()
        if not char:
            return {"error": "角色不存在"}
        
        equipped = conn.execute("""
            SELECT name, slot FROM equipment 
            WHERE character_id = ? AND equipped = 1
        """, (char["id"],)).fetchall()
        
        equipped_names = {e["name"]: e["slot"] for e in equipped}
        
        sets = get_equipment_sets()
        active_bonuses = {}
        active_sets = []
        
        for set_data in sets:
            pieces_equipped = 0
            set_pieces = set_data["pieces"]
            
            for piece in set_pieces:
                if piece["equipment_name"] in equipped_names:
                    pieces_equipped += 1
            
            if pieces_equipped >= 2:
                active_sets.append({
                    "set_id": set_data["set_id"],
                    "set_name": set_data["set_name"],
                    "pieces_equipped": pieces_equipped,
                    "total_pieces": len(set_pieces)
                })
                
                bonuses = set_data["bonuses"]
                for threshold, bonus in sorted(bonuses.items(), key=lambda x: int(x[0])):
                    if pieces_equipped >= int(threshold):
                        for stat, value in bonus.items():
                            if stat in active_bonuses:
                                active_bonuses[stat] += value
                            else:
                                active_bonuses[stat] = value
        
        return {
            "active_sets": active_sets,
            "total_bonuses": active_bonuses,
            "equipped_items": equipped_names
        }


def apply_set_bonuses_to_stats(base_stats: dict, set_bonuses: dict) -> dict:
    """将套装效果应用到基础属性上"""
    final_stats = base_stats.copy()
    
    for stat, value in set_bonuses.items():
        if stat.endswith("_bonus"):
            base_stat = stat.replace("_bonus", "")
            if base_stat in final_stats:
                if isinstance(final_stats[base_stat], int):
                    final_stats[base_stat] += int(value)
                elif isinstance(final_stats[base_stat], float):
                    final_stats[base_stat] += float(value)
    
    return final_stats
