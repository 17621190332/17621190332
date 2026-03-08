"""Mount System - 坐骑系统完整功能模块

包含:
- 坐骑培养系统 (升级、速度提升)
- 坐骑进化系统 (形态进化、觉醒)
- 坐骑装备系统 (马鞍、缰绳、护甲)
- 坐骑技能系统 (骑乘技能、战斗辅助)
- 坐骑繁育系统 (繁殖、遗传)
- 坐骑竞速系统 (赛马、竞速)
"""

# ============================================================
# 坐骑培养系统 - Mount Cultivation System
# ============================================================

MOUNT_EXPERIENCE_TABLE = {
    1: 0,
    2: 150,
    3: 400,
    4: 750,
    5: 1200,
    10: 3500,
    20: 15000,
    30: 40000,
    40: 100000,
    50: 250000,
    60: 500000,
    70: 1000000,
    80: 2000000,
    90: 4000000,
    100: 8000000,
}

MOUNT_FOOD_ITEMS = {
    "mount_fodder": {
        "name": "马草",
        "name_en": "Fodder",
        "exp_bonus": 30,
        "stamina_restore": 10,
        "price": 5,
        "quality": "common"
    },
    "quality_hay": {
        "name": "优质干草",
        "name_en": "Quality Hay",
        "exp_bonus": 80,
        "stamina_restore": 25,
        "price": 25,
        "quality": "uncommon"
    },
    "spirit_grass": {
        "name": "灵草",
        "name_en": "Spirit Grass",
        "exp_bonus": 200,
        "stamina_restore": 50,
        "speed_boost": {"value": 0.02, "duration_hours": 1},
        "price": 100,
        "quality": "rare"
    },
    "celestial_beans": {
        "name": "仙豆",
        "name_en": "Celestial Beans",
        "exp_bonus": 600,
        "stamina_restore": 100,
        "speed_boost": {"value": 0.05, "duration_hours": 2},
        "stamina_boost": {"value": 10, "permanent": True},
        "price": 500,
        "quality": "epic"
    },
    "dragon_grass": {
        "name": "龙草",
        "name_en": "Dragon Grass",
        "exp_bonus": 2000,
        "stamina_restore": 200,
        "speed_boost": {"value": 0.1, "duration_hours": 4},
        "stamina_boost": {"value": 30, "permanent": True},
        "aptitude_boost": {"speed_aptitude": [1, 5]},
        "price": 2000,
        "quality": "legendary"
    },
    "phoenix_grain": {
        "name": "凤凰谷",
        "name_en": "Phoenix Grain",
        "exp_bonus": 10000,
        "stamina_restore": 500,
        "speed_boost": {"value": 0.15, "duration_hours": 8},
        "stamina_boost": {"value": 50, "permanent": True},
        "aptitude_boost": {"speed_aptitude": [5, 10]},
        "price": 10000,
        "quality": "artifact"
    }
}

MOUNT_TRAINING_TYPES = {
    "speed_training": {
        "name": "速度训练",
        "name_en": "Speed Training",
        "stat_boost": {"speed_bonus": [0.01, 0.03]},
        "duration_hours": 1,
        "cost": {"gold": 150},
        "stamina_cost": 20,
        "exp_gain": 150
    },
    "stamina_training": {
        "name": "耐力训练",
        "name_en": "Stamina Training",
        "stat_boost": {"max_stamina": [5, 15]},
        "duration_hours": 1,
        "cost": {"gold": 150},
        "stamina_cost": 15,
        "exp_gain": 150
    },
    "endurance_training": {
        "name": "耐久训练",
        "name_en": "Endurance Training",
        "stat_boost": {"defense": [1, 3]},
        "duration_hours": 2,
        "cost": {"gold": 300},
        "stamina_cost": 30,
        "exp_gain": 300
    },
    "agility_training": {
        "name": "敏捷训练",
        "name_en": "Agility Training",
        "stat_boost": {"dodge_rate": [0.5, 1.5]},
        "duration_hours": 1,
        "cost": {"gold": 200},
        "stamina_cost": 25,
        "exp_gain": 200
    },
    "long_distance_run": {
        "name": "长跑训练",
        "name_en": "Long Distance Run",
        "stat_boost": {"speed_bonus": [0.005, 0.015], "max_stamina": [10, 25]},
        "duration_hours": 3,
        "cost": {"gold": 500},
        "stamina_cost": 50,
        "exp_gain": 500
    },
    "obstacle_course": {
        "name": "障碍训练",
        "name_en": "Obstacle Course",
        "stat_boost": {"dodge_rate": [1, 3], "speed_bonus": [0.005, 0.01]},
        "duration_hours": 2,
        "cost": {"gold": 400},
        "stamina_cost": 40,
        "exp_gain": 400
    }
}

# ============================================================
# 坐骑进化系统 - Mount Evolution System
# ============================================================

MOUNT_EVOLUTION_PATHS = {
    "mount_baima": {
        "base_form": "白马",
        "evolutions": [
            {
                "stage": 2,
                "name": "骏马",
                "name_en": "Steed",
                "level_req": 15,
                "materials": {"horse_medal": 5, "spirit_grass": 10},
                "speed_multiplier": 1.2,
                "appearance_change": "shiny_coat"
            },
            {
                "stage": 3,
                "name": "神骏",
                "name_en": "Divine Steed",
                "level_req": 35,
                "materials": {"divine_horseshoe": 3, "celestial_beans": 5, "spirit_crystal": 1},
                "speed_multiplier": 1.5,
                "new_skills": ["神骏冲刺"],
                "appearance_change": "divine_aura"
            },
            {
                "stage": 4,
                "name": "天马",
                "name_en": "Pegasus",
                "level_req": 55,
                "materials": {"pegasus_feather": 5, "cloud_essence": 3, "heavenly_crystal": 1},
                "speed_multiplier": 2.0,
                "new_skills": ["天马行空", "云端漫步"],
                "appearance_change": "wings"
            }
        ]
    },
    "mount_huoju": {
        "base_form": "火驹",
        "evolutions": [
            {
                "stage": 2,
                "name": "烈焰马",
                "name_en": "Flame Horse",
                "level_req": 20,
                "materials": {"fire_crystal": 10, "phoenix_feather": 3},
                "speed_multiplier": 1.3,
                "new_skills": ["烈焰冲刺"],
                "appearance_change": "fire_mane"
            },
            {
                "stage": 3,
                "name": "炎龙马",
                "name_en": "Flame Dragon Horse",
                "level_req": 40,
                "materials": {"dragon_scale": 5, "fire_essence": 3, "phoenix_heart": 1},
                "speed_multiplier": 1.7,
                "new_skills": ["炎龙奔腾", "火焰护盾"],
                "appearance_change": "dragon_horns"
            },
            {
                "stage": 4,
                "name": "赤焰神驹",
                "name_en": "Crimson Divine Horse",
                "level_req": 60,
                "materials": {"divine_flame": 3, "dragon_heart": 1, "heavenly_fire_crystal": 1},
                "speed_multiplier": 2.3,
                "new_skills": ["赤焰焚天", "神驹降临", "火焰领域"],
                "appearance_change": "divine_fire_aura"
            }
        ]
    },
    "mount_qinglong": {
        "base_form": "青龙",
        "evolutions": [
            {
                "stage": 2,
                "name": "苍龙",
                "name_en": "Azure Dragon",
                "level_req": 30,
                "materials": {"dragon_scale": 20, "wind_crystal": 10, "azure_pearl": 1},
                "speed_multiplier": 1.3,
                "new_skills": ["苍龙破空"],
                "appearance_change": "larger_horns"
            },
            {
                "stage": 3,
                "name": "神龙",
                "name_en": "Divine Dragon",
                "level_req": 50,
                "materials": {"divine_scale": 10, "storm_essence": 5, "dragon_heart": 1},
                "speed_multiplier": 1.8,
                "new_skills": ["神龙摆尾", "龙威"],
                "appearance_change": "divine_aura"
            },
            {
                "stage": 4,
                "name": "太古青龙",
                "name_en": "Ancient Azure Dragon",
                "level_req": 70,
                "materials": {"ancient_dragon_scale": 5, "primordial_essence": 3, "heavenly_dragon_pearl": 1},
                "speed_multiplier": 2.5,
                "new_skills": ["太古龙息", "天地同寿", "青龙神威"],
                "appearance_change": "ancient_divine"
            }
        ]
    },
    "mount_jindouyun": {
        "base_form": "筋斗云",
        "evolutions": [
            {
                "stage": 2,
                "name": "祥云",
                "name_en": "Auspicious Cloud",
                "level_req": 25,
                "materials": {"cloud_essence": 15, "spirit_dew": 10},
                "speed_multiplier": 1.2,
                "new_skills": ["云雾缭绕"],
                "appearance_change": "golden_edges"
            },
            {
                "stage": 3,
                "name": "七彩祥云",
                "name_en": "Rainbow Cloud",
                "level_req": 45,
                "materials": {"rainbow_essence": 5, "celestial_dew": 3, "immortal_crystal": 1},
                "speed_multiplier": 1.6,
                "new_skills": ["七彩祥光", "云中漫步"],
                "appearance_change": "rainbow_colors"
            },
            {
                "stage": 4,
                "name": "九天祥云",
                "name_en": "Nine Heavens Cloud",
                "level_req": 65,
                "materials": {"heavenly_cloud_essence": 3, "divine_dew": 2, "supreme_crystal": 1},
                "speed_multiplier": 2.2,
                "new_skills": ["九天遨游", "筋斗十万八千里", "云海翻腾"],
                "appearance_change": "divine_radiance"
            }
        ]
    }
}

MOUNT_AWAKENING_SYSTEM = {
    "awakening_stages": [
        {
            "stage": 1,
            "name": "觉醒一阶",
            "name_en": "Awakening Stage 1",
            "level_req": 25,
            "materials": {"mount_awakening_stone": 10, "spirit_essence": 5},
            "speed_bonus": 0.05,
            "unlock_slot": "skill_slot_2"
        },
        {
            "stage": 2,
            "name": "觉醒二阶",
            "name_en": "Awakening Stage 2",
            "level_req": 40,
            "materials": {"mount_awakening_crystal": 5, "divine_essence": 3},
            "speed_bonus": 0.1,
            "unlock_slot": "skill_slot_3"
        },
        {
            "stage": 3,
            "name": "觉醒三阶",
            "name_en": "Awakening Stage 3",
            "level_req": 55,
            "materials": {"mount_awakening_gem": 3, "celestial_essence": 2},
            "speed_bonus": 0.15,
            "unlock_slot": "skill_slot_4"
        },
        {
            "stage": 4,
            "name": "觉醒四阶",
            "name_en": "Awakening Stage 4",
            "level_req": 70,
            "materials": {"mount_awakening_pearl": 1, "heavenly_essence": 1},
            "speed_bonus": 0.2,
            "unlock_slot": "ultimate_skill"
        }
    ]
}

# ============================================================
# 坐骑装备系统 - Mount Equipment System
# ============================================================

MOUNT_EQUIPMENT_SLOTS = {
    "saddle": "马鞍",
    "reins": "缰绳",
    "armor": "护甲",
    "horseshoe": "马蹄铁",
    "accessory": "饰品"
}

MOUNT_EQUIPMENT = {
    "basic_saddle": {
        "name": "普通马鞍",
        "name_en": "Basic Saddle",
        "slot": "saddle",
        "quality": "common",
        "stats": {"stamina_regen": 1},
        "level_req": 1,
        "price": 100
    },
    "leather_saddle": {
        "name": "皮革马鞍",
        "name_en": "Leather Saddle",
        "slot": "saddle",
        "quality": "uncommon",
        "stats": {"stamina_regen": 2, "comfort": 10},
        "level_req": 10,
        "price": 500
    },
    "spirit_saddle": {
        "name": "灵木马鞍",
        "name_en": "Spirit Saddle",
        "slot": "saddle",
        "quality": "rare",
        "stats": {"stamina_regen": 4, "comfort": 20, "speed_bonus": 0.02},
        "level_req": 25,
        "price": 2000
    },
    "dragon_saddle": {
        "name": "龙骨马鞍",
        "name_en": "Dragon Saddle",
        "slot": "saddle",
        "quality": "epic",
        "stats": {"stamina_regen": 6, "comfort": 35, "speed_bonus": 0.05, "defense": 20},
        "level_req": 40,
        "price": 8000
    },
    "divine_saddle": {
        "name": "神圣马鞍",
        "name_en": "Divine Saddle",
        "slot": "saddle",
        "quality": "legendary",
        "stats": {"stamina_regen": 10, "comfort": 50, "speed_bonus": 0.1, "defense": 50},
        "special_effect": "reduce_fall_damage_50_percent",
        "level_req": 55,
        "price": 30000
    },
    "basic_reins": {
        "name": "普通缰绳",
        "name_en": "Basic Reins",
        "slot": "reins",
        "quality": "common",
        "stats": {"control": 5},
        "level_req": 1,
        "price": 50
    },
    "silk_reins": {
        "name": "丝绸缰绳",
        "name_en": "Silk Reins",
        "slot": "reins",
        "quality": "uncommon",
        "stats": {"control": 10, "agility": 5},
        "level_req": 10,
        "price": 300
    },
    "spirit_reins": {
        "name": "灵力缰绳",
        "name_en": "Spirit Reins",
        "slot": "reins",
        "quality": "rare",
        "stats": {"control": 20, "agility": 10, "speed_bonus": 0.02},
        "level_req": 25,
        "price": 1500
    },
    "dragon_reins": {
        "name": "龙筋缰绳",
        "name_en": "Dragon Reins",
        "slot": "reins",
        "quality": "epic",
        "stats": {"control": 35, "agility": 20, "speed_bonus": 0.05},
        "level_req": 40,
        "price": 6000
    },
    "basic_horseshoe": {
        "name": "普通马蹄铁",
        "name_en": "Basic Horseshoe",
        "slot": "horseshoe",
        "quality": "common",
        "stats": {"speed_bonus": 0.01},
        "level_req": 1,
        "price": 100
    },
    "iron_horseshoe": {
        "name": "精铁马蹄铁",
        "name_en": "Iron Horseshoe",
        "slot": "horseshoe",
        "quality": "uncommon",
        "stats": {"speed_bonus": 0.02, "stamina_cost_reduction": 5},
        "level_req": 10,
        "price": 500
    },
    "spirit_horseshoe": {
        "name": "灵铁马蹄铁",
        "name_en": "Spirit Horseshoe",
        "slot": "horseshoe",
        "quality": "rare",
        "stats": {"speed_bonus": 0.04, "stamina_cost_reduction": 10},
        "level_req": 25,
        "price": 2500
    },
    "cloud_horseshoe": {
        "name": "云纹马蹄铁",
        "name_en": "Cloud Horseshoe",
        "slot": "horseshoe",
        "quality": "epic",
        "stats": {"speed_bonus": 0.07, "stamina_cost_reduction": 15, "can_walk_on_water": True},
        "level_req": 40,
        "price": 10000
    },
    "wind_horseshoe": {
        "name": "风神马蹄铁",
        "name_en": "Wind God Horseshoe",
        "slot": "horseshoe",
        "quality": "legendary",
        "stats": {"speed_bonus": 0.12, "stamina_cost_reduction": 25, "can_walk_on_water": True, "can_walk_on_air": True},
        "special_effect": "leave_wind_trail",
        "level_req": 55,
        "price": 40000
    },
    "basic_armor": {
        "name": "普通护甲",
        "name_en": "Basic Armor",
        "slot": "armor",
        "quality": "common",
        "stats": {"defense": 10},
        "level_req": 1,
        "price": 200
    },
    "iron_armor": {
        "name": "铁甲",
        "name_en": "Iron Armor",
        "slot": "armor",
        "quality": "uncommon",
        "stats": {"defense": 25, "hp_bonus": 50},
        "level_req": 10,
        "price": 800
    },
    "dragon_scale_armor": {
        "name": "龙鳞甲",
        "name_en": "Dragon Scale Armor",
        "slot": "armor",
        "quality": "epic",
        "stats": {"defense": 80, "hp_bonus": 200, "damage_reflect": 10},
        "level_req": 40,
        "price": 15000
    },
    "phoenix_feather_charm": {
        "name": "凤凰羽饰",
        "name_en": "Phoenix Feather Charm",
        "slot": "accessory",
        "quality": "epic",
        "stats": {"speed_bonus": 0.05, "fire_resistance": 30},
        "special_effect": "revive_once_20_percent",
        "level_req": 40,
        "price": 12000
    }
}

# ============================================================
# 坐骑技能系统 - Mount Skill System
# ============================================================

MOUNT_SKILLS = {
    "sprint": {
        "name": "冲刺",
        "name_en": "Sprint",
        "type": "active",
        "effect": "speed_boost_50_percent_10_seconds",
        "cooldown": 60,
        "stamina_cost": 30,
        "description": "短时间内大幅提升移动速度"
    },
    "charge": {
        "name": "冲锋",
        "name_en": "Charge",
        "type": "active",
        "effect": "charge_forward_damage_enemies",
        "damage_multiplier": 1.5,
        "cooldown": 30,
        "stamina_cost": 20,
        "description": "向前冲锋，对路径上的敌人造成伤害"
    },
    "trample": {
        "name": "践踏",
        "name_en": "Trample",
        "type": "active",
        "effect": "aoe_damage_around_mount",
        "damage_multiplier": 1.2,
        "cooldown": 45,
        "stamina_cost": 25,
        "description": "践踏周围敌人，造成范围伤害"
    },
    "swift_escape": {
        "name": "疾风逃脱",
        "name_en": "Swift Escape",
        "type": "active",
        "effect": "instant_teleport_short_distance",
        "cooldown": 120,
        "stamina_cost": 50,
        "description": "瞬间传送一段距离，脱离危险"
    },
    "mount_guardian": {
        "name": "坐骑守护",
        "name_en": "Mount Guardian",
        "type": "passive",
        "effect": "reduce_damage_taken_while_mounted_15_percent",
        "description": "骑乘时减少受到的伤害"
    },
    "wind_rider": {
        "name": "御风",
        "name_en": "Wind Rider",
        "type": "passive",
        "effect": "ignore_terrain_slow_effects",
        "description": "无视地形减速效果"
    },
    "endurance": {
        "name": "耐力强化",
        "name_en": "Endurance",
        "type": "passive",
        "effect": "stamina_cost_reduction_20_percent",
        "description": "减少移动消耗的耐力"
    },
    "cloud_walk": {
        "name": "云端漫步",
        "name_en": "Cloud Walk",
        "type": "passive",
        "effect": "can_walk_on_air_briefly",
        "description": "可以在空中短暂行走",
        "awakening_req": 2
    },
    "dragon_might": {
        "name": "龙威",
        "name_en": "Dragon Might",
        "type": "passive",
        "effect": "intimidate_nearby_enemies_reduce_attack_10_percent",
        "description": "震慑周围敌人，降低其攻击力",
        "awakening_req": 3
    },
    "divine_speed": {
        "name": "神速",
        "name_en": "Divine Speed",
        "type": "ultimate",
        "effect": "speed_boost_200_percent_30_seconds_immune_cc",
        "cooldown": 300,
        "stamina_cost": 100,
        "description": "进入神速状态，大幅提升速度并无视控制",
        "awakening_req": 4
    }
}

# ============================================================
# 坐骑竞速系统 - Mount Racing System
# ============================================================

MOUNT_RACE_TYPES = {
    "sprint_race": {
        "name": "短跑赛",
        "name_en": "Sprint Race",
        "distance": 500,
        "description": "短距离竞速，考验爆发力",
        "rewards": {
            "first": {"gold": 500, "exp": 1000, "reputation": 50},
            "second": {"gold": 300, "exp": 600, "reputation": 30},
            "third": {"gold": 150, "exp": 300, "reputation": 15}
        }
    },
    "endurance_race": {
        "name": "耐力赛",
        "name_en": "Endurance Race",
        "distance": 2000,
        "description": "长距离竞速，考验耐力",
        "rewards": {
            "first": {"gold": 1000, "exp": 2000, "reputation": 100},
            "second": {"gold": 600, "exp": 1200, "reputation": 60},
            "third": {"gold": 300, "exp": 600, "reputation": 30}
        }
    },
    "obstacle_race": {
        "name": "障碍赛",
        "name_en": "Obstacle Race",
        "distance": 1000,
        "obstacles": 10,
        "description": "穿越障碍的竞速比赛",
        "rewards": {
            "first": {"gold": 800, "exp": 1500, "reputation": 80},
            "second": {"gold": 500, "exp": 900, "reputation": 50},
            "third": {"gold": 250, "exp": 450, "reputation": 25}
        }
    },
    "championship": {
        "name": "冠军赛",
        "name_en": "Championship",
        "distance": 5000,
        "description": "最高级别的竞速比赛",
        "level_req": 50,
        "rewards": {
            "first": {"gold": 5000, "exp": 10000, "reputation": 500, "special_item": "champion_medal"},
            "second": {"gold": 3000, "exp": 6000, "reputation": 300},
            "third": {"gold": 1500, "exp": 3000, "reputation": 150}
        }
    }
}

MOUNT_RACE_TRACKS = {
    "grassland_track": {
        "name": "草原赛道",
        "name_en": "Grassland Track",
        "terrain": "grass",
        "difficulty": 1,
        "weather_effects": True
    },
    "mountain_track": {
        "name": "山地赛道",
        "name_en": "Mountain Track",
        "terrain": "mountain",
        "difficulty": 2,
        "weather_effects": True
    },
    "sky_track": {
        "name": "云端赛道",
        "name_en": "Sky Track",
        "terrain": "air",
        "difficulty": 3,
        "weather_effects": True,
        "mount_req": "can_fly"
    },
    "dragon_valley_track": {
        "name": "龙谷赛道",
        "name_en": "Dragon Valley Track",
        "terrain": "mixed",
        "difficulty": 4,
        "weather_effects": True,
        "level_req": 40
    }
}

# ============================================================
# 坐骑繁育系统 - Mount Breeding System
# ============================================================

MOUNT_BREEDING_RULES = {
    "min_level": 25,
    "min_intimacy_level": 3,
    "breeding_cooldown_hours": 120,
    "offspring_quality_base": 0.5,
    "offspring_quality_parent_bonus": 0.25
}

MOUNT_BREEDING_INHERITANCE = {
    "stats": {
        "inheritance_rate": 0.5,
        "random_range": 0.3
    },
    "skills": {
        "inheritance_rate": 0.3,
        "max_inherited": 2
    },
    "speed_aptitude": {
        "inheritance_rate": 0.6,
        "mutation_chance": 0.15
    }
}

# ============================================================
# 坐骑成就系统 - Mount Achievement System
# ============================================================

MOUNT_ACHIEVEMENTS = {
    "first_mount": {
        "name": "初次骑乘",
        "name_en": "First Ride",
        "description": "获得第一只坐骑",
        "reward": {"gold": 100, "mount_fodder": 10}
    },
    "mount_collector_10": {
        "name": "坐骑收藏家 I",
        "name_en": "Mount Collector I",
        "description": "拥有10只坐骑",
        "reward": {"gold": 500, "spirit_grass": 5}
    },
    "mount_collector_30": {
        "name": "坐骑收藏家 II",
        "name_en": "Mount Collector II",
        "description": "拥有30只坐骑",
        "reward": {"gold": 2000, "celestial_beans": 3}
    },
    "evolution_master": {
        "name": "坐骑进化大师",
        "name_en": "Mount Evolution Master",
        "description": "成功进化一只坐骑到最终形态",
        "reward": {"gold": 5000, "mount_awakening_gem": 1}
    },
    "race_champion": {
        "name": "竞速冠军",
        "name_en": "Race Champion",
        "description": "获得冠军赛第一名",
        "reward": {"gold": 3000, "champion_medal": 1, "special_mount_skin": 1}
    },
    "long_distance_traveler": {
        "name": "长途旅行者",
        "name_en": "Long Distance Traveler",
        "description": "累计骑乘距离达到10000公里",
        "reward": {"gold": 1000, "endurance_badge": 1}
    }
}
