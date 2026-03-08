"""Pet Care & Costume System - 宠物养成与装扮系统

包含:
- 宠物日常养成系统 (喂养、清洁、训练、休息)
- 宠物成长系统 (成长阶段、里程碑奖励)
- 宠物装扮系统 (时装、外观、特效)
- 宠物家园系统 (宠物小屋、装饰、互动设施)
"""

# ============================================================
# 宠物日常养成系统 - Pet Daily Care System
# ============================================================

PET_DAILY_SCHEDULE = {
    "feeding_time": {
        "name": "喂食时间",
        "name_en": "Feeding Time",
        "time_slots": ["morning", "noon", "evening"],
        "hunger_restore": 30,
        "mood_boost": 5,
        "intimacy_boost": 2
    },
    "grooming_time": {
        "name": "梳洗时间",
        "name_en": "Grooming Time",
        "recommended_times_per_day": 1,
        "mood_boost": 10,
        "appearance_boost": 5,
        "intimacy_boost": 3
    },
    "training_time": {
        "name": "训练时间",
        "name_en": "Training Time",
        "recommended_times_per_day": 2,
        "exp_gain": 100,
        "skill_exp_gain": 50,
        "mood_cost": 10,
        "hunger_cost": 15
    },
    "play_time": {
        "name": "玩耍时间",
        "name_en": "Play Time",
        "recommended_times_per_day": 1,
        "mood_boost": 20,
        "intimacy_boost": 5,
        "hunger_cost": 10
    },
    "rest_time": {
        "name": "休息时间",
        "name_en": "Rest Time",
        "recommended_hours": 8,
        "stamina_restore": 100,
        "hp_regen_rate": 2,
        "mood_restore": 10
    }
}

PET_CARE_ITEMS = {
    "pet_shampoo": {
        "name": "宠物洗发水",
        "name_en": "Pet Shampoo",
        "type": "grooming",
        "quality": "common",
        "cleanliness_boost": 20,
        "mood_boost": 5,
        "price": 50
    },
    "premium_shampoo": {
        "name": "高级洗发水",
        "name_en": "Premium Shampoo",
        "type": "grooming",
        "quality": "uncommon",
        "cleanliness_boost": 40,
        "mood_boost": 10,
        "appearance_boost": 3,
        "price": 200
    },
    "pet_toys": {
        "name": "宠物玩具",
        "name_en": "Pet Toys",
        "type": "play",
        "quality": "common",
        "mood_boost": 15,
        "intimacy_boost": 3,
        "durability": 10,
        "price": 100
    },
    "premium_toys": {
        "name": "高级玩具",
        "name_en": "Premium Toys",
        "type": "play",
        "quality": "rare",
        "mood_boost": 30,
        "intimacy_boost": 8,
        "durability": 30,
        "price": 500
    },
    "pet_bed_basic": {
        "name": "普通宠物窝",
        "name_en": "Basic Pet Bed",
        "type": "rest",
        "quality": "common",
        "rest_quality": 1.0,
        "price": 200
    },
    "pet_bed_luxury": {
        "name": "豪华宠物窝",
        "name_en": "Luxury Pet Bed",
        "type": "rest",
        "quality": "epic",
        "rest_quality": 2.0,
        "mood_boost_passive": 5,
        "price": 2000
    },
    "pet_bed_divine": {
        "name": "神圣宠物窝",
        "name_en": "Divine Pet Bed",
        "type": "rest",
        "quality": "legendary",
        "rest_quality": 3.0,
        "mood_boost_passive": 10,
        "hp_regen_passive": 1,
        "price": 10000
    }
}

# ============================================================
# 宠物成长系统 - Pet Growth System
# ============================================================
PET_GROWTH_STAGES = {
    "baby": {
        "name": "幼年期",
        "name_en": "Baby Stage",
        "level_range": [1, 9],
        "stat_multiplier": 0.5,
        "skill_slots": 1,
        "can_evolve": False,
        "description": "宠物刚出生，需要精心照料"
    },
    "juvenile": {
        "name": "成长期",
        "name_en": "Juvenile Stage",
        "level_range": [10, 29],
        "stat_multiplier": 0.8,
        "skill_slots": 2,
        "can_evolve": False,
        "description": "宠物正在成长，开始学习技能"
    },
    "adult": {
        "name": "成年期",
        "name_en": "Adult Stage",
        "level_range": [30, 59],
        "stat_multiplier": 1.0,
        "skill_slots": 4,
        "can_evolve": True,
        "description": "宠物已成年，可以进行进化"
    },
    "prime": {
        "name": "壮年期",
        "name_en": "Prime Stage",
        "level_range": [60, 89],
        "stat_multiplier": 1.2,
        "skill_slots": 5,
        "can_evolve": True,
        "description": "宠物处于巅峰状态，能力最强"
    },
    "elder": {
        "name": "老年期",
        "name_en": "Elder Stage",
        "level_range": [90, 100],
        "stat_multiplier": 0.9,
        "skill_slots": 6,
        "can_evolve": False,
        "special_abilities": ["wisdom_bonus"],
        "description": "宠物进入老年，智慧提升"
    }
}
PET_MILESTONES = {
    "first_level_up": {
        "name": "初次成长",
        "name_en": "First Growth",
        "condition": "reach_level_5",
        "rewards": {"gold": 50, "pet_food_basic": 5}
    },
    "level_10_milestone": {
        "name": "成长之路",
        "name_en": "Path of Growth",
        "condition": "reach_level_10",
        "rewards": {"gold": 200, "spirit_fruit": 1, "skill_book_basic": 1}
    },
    "level_30_milestone": {
        "name": "成年礼",
        "name_en": "Coming of Age",
        "condition": "reach_level_30",
        "rewards": {"gold": 1000, "celestial_pill": 1, "evolution_material": 5}
    },
    "level_50_milestone": {
        "name": "巅峰时刻",
        "name_en": "Prime Time",
        "condition": "reach_level_50",
        "rewards": {"gold": 5000, "phoenix_essence": 1, "awakening_stone": 3}
    },
    "level_70_milestone": {
        "name": "传奇之路",
        "name_en": "Path of Legend",
        "condition": "reach_level_70",
        "rewards": {"gold": 20000, "divine_artifact": 1, "ultimate_skill_book": 1}
    },
    "level_100_milestone": {
        "name": "神话诞生",
        "name_en": "Birth of Myth",
        "condition": "reach_level_100",
        "rewards": {"gold": 100000, "mythical_essence": 1, "legendary_title": "Mythical Pet"}
    },
    "first_evolution": {
        "name": "初次进化",
        "name_en": "First Evolution",
        "condition": "evolve_any_pet_once",
        "rewards": {"gold": 1000, "evolution_boost_item": 1}
    },
    "max_intimacy": {
        "name": "生死之交",
        "name_en": "Life Bond",
        "condition": "reach_max_intimacy",
        "rewards": {"gold": 5000, "soul_bond_item": 1, "special_skin": 1}
    }
}

# ============================================================
# 宠物装扮系统 - Pet Costume System
# ============================================================
PET_COSTUME_CATEGORIES = {
    "hat": "帽子",
    "collar": "项圈",
    "clothing": "服装",
    "accessory": "饰品",
    "effect": "特效"
}
PET_COSTUMES = {
    "red_ribbon": {
        "name": "红色蝴蝶结",
        "name_en": "Red Ribbon",
        "category": "accessory",
        "quality": "common",
        "appearance_boost": 5,
        "price": 100,
        "description": "可爱的红色蝴蝶结"
    },
    "golden_crown": {
        "name": "金色王冠",
        "name_en": "Golden Crown",
        "category": "hat",
        "quality": "rare",
        "appearance_boost": 20,
        "mood_boost_passive": 2,
        "price": 1000,
        "description": "彰显王者风范的金色王冠"
    },
    "phoenix_wings": {
        "name": "凤凰羽翼",
        "name_en": "Phoenix Wings",
        "category": "clothing",
        "quality": "epic",
        "appearance_boost": 50,
        "fire_resistance": 20,
        "special_effect": "fire_trail",
        "price": 5000,
        "description": "华丽的凤凰羽翼装饰"
    },
    "dragon_armor_costume": {
        "name": "龙甲套装",
        "name_en": "Dragon Armor Costume",
        "category": "clothing",
        "quality": "legendary",
        "appearance_boost": 100,
        "defense_boost": 50,
        "all_resistance": 10,
        "special_effect": "dragon_aura",
        "price": 20000,
        "description": "龙鳞打造的华丽套装"
    },
    "celestial_halo": {
        "name": "神圣光环",
        "name_en": "Celestial Halo",
        "category": "effect",
        "quality": "epic",
        "appearance_boost": 80,
        "holy_damage_boost": 10,
        "special_effect": "holy_glow",
        "price": 8000,
        "description": "环绕周身的神圣光环"
    },
    "shadow_aura": {
        "name": "暗影光环",
        "name_en": "Shadow Aura",
        "category": "effect",
        "quality": "epic",
        "appearance_boost": 80,
        "dark_damage_boost": 10,
        "special_effect": "shadow_trail",
        "price": 8000,
        "description": "神秘的暗影光环"
    },
    "rainbow_trail": {
        "name": "彩虹尾迹",
        "name_en": "Rainbow Trail",
        "category": "effect",
        "quality": "rare",
        "appearance_boost": 40,
        "special_effect": "rainbow_particles",
        "price": 2000,
        "description": "移动时留下彩虹轨迹"
    },
    "crystal_collar": {
        "name": "水晶项圈",
        "name_en": "Crystal Collar",
        "category": "collar",
        "quality": "rare",
        "appearance_boost": 25,
        "magic_attack_boost": 10,
        "price": 1500,
        "description": "由水晶打造的精美项圈"
    },
    "spirit_bell": {
        "name": "灵铃",
        "name_en": "Spirit Bell",
        "category": "accessory",
        "quality": "uncommon",
        "appearance_boost": 10,
        "speed_boost": 0.01,
        "price": 300,
        "description": "带有灵力的铃铛"
    },
    "immortal_crown": {
        "name": "不朽王冠",
        "name_en": "Immortal Crown",
        "category": "hat",
        "quality": "artifact",
        "appearance_boost": 200,
        "all_stats_boost": 5,
        "special_effect": "immortal_glow",
        "price": 100000,
        "description": "传说中的不朽王冠，赋予宠物神圣之力"
    }
}
PET_COSTUME_SETS = {
    "spring_festival_set": {
        "name": "春节套装",
        "name_en": "Spring Festival Set",
        "items": ["red_ribbon", "golden_crown"],
        "set_bonus": {"mood_boost_passive": 5, "luck_boost": 10},
        "price": 800,
        "limited_time": True
    },
    "phoenix_set": {
        "name": "凤凰套装",
        "name_en": "Phoenix Set",
        "items": ["phoenix_wings", "celestial_halo"],
        "set_bonus": {"fire_damage_boost": 20, "revive_chance": 5},
        "price": 10000
    },
    "dragon_set": {
        "name": "龙族套装",
        "name_en": "Dragon Set",
        "items": ["dragon_armor_costume", "immortal_crown"],
        "set_bonus": {"all_stats_boost": 10, "dragon_breath_damage": 30},
        "price": 100000
    }
}
# ============================================================
# 宠物家园系统 - Pet Home System
# ============================================================
PET_HOME_FACILITIES = {
    "basic_yard": {
        "name": "普通庭院",
        "name_en": "Basic Yard",
        "capacity": 3,
        "comfort_level": 1,
        "price": 500,
        "description": "基础的宠物活动空间"
    },
    "garden": {
        "name": "花园",
        "name_en": "Garden",
        "capacity": 5,
        "comfort_level": 2,
        "mood_boost_passive": 2,
        "price": 2000,
        "description": "美丽的花园，宠物心情更好"
    },
    "spirit_garden": {
        "name": "灵园",
        "name_en": "Spirit Garden",
        "capacity": 8,
        "comfort_level": 3,
        "mood_boost_passive": 5,
        "exp_boost_passive": 0.1,
        "price": 10000,
        "description": "充满灵气的花园，加速宠物成长"
    },
    "celestial_palace": {
        "name": "天宫",
        "name_en": "Celestial Palace",
        "capacity": 15,
        "comfort_level": 5,
        "mood_boost_passive": 10,
        "exp_boost_passive": 0.2,
        "all_stats_boost": 5,
        "price": 50000,
        "description": "神圣的天宫，宠物成长的理想之地"
    }
}
PET_HOME_DECORATIONS = {
    "water_fountain": {
        "name": "喷泉",
        "name_en": "Water Fountain",
        "comfort_boost": 1,
        "mood_boost_passive": 2,
        "price": 300
    },
    "flower_bed": {
        "name": "花坛",
        "name_en": "Flower Bed",
        "comfort_boost": 1,
        "appearance_boost": 5,
        "price": 200
    },
    "pet_statue": {
        "name": "宠物雕像",
        "name_en": "Pet Statue",
        "comfort_boost": 2,
        "intimacy_boost_passive": 1,
        "price": 1000
    },
    "spirit_tree": {
        "name": "灵树",
        "name_en": "Spirit Tree",
        "comfort_boost": 3,
        "exp_boost_passive": 0.05,
        "price": 5000
    },
    "celestial_pool": {
        "name": "仙池",
        "name_en": "Celestial Pool",
        "comfort_boost": 5,
        "mood_boost_passive": 5,
        "hp_regen_passive": 1,
        "price": 20000
    }
}
PET_HOME_TOYS = {
    "ball": {
        "name": "球",
        "name_en": "Ball",
        "fun_value": 10,
        "durability": 20,
        "price": 50
    },
    "frisbee": {
        "name": "飞盘",
        "name_en": "Frisbee",
        "fun_value": 15,
        "durability": 15,
        "price": 100
    },
    "tunnel": {
        "name": "隧道玩具",
        "name_en": "Tunnel",
        "fun_value": 20,
        "durability": 30,
        "price": 300
    },
    "puzzle_toy": {
        "name": "智力玩具",
        "name_en": "Puzzle Toy",
        "fun_value": 25,
        "intelligence_boost": 1,
        "durability": 50,
        "price": 1000
    },
    "spirit_toy": {
        "name": "灵力玩具",
        "name_en": "Spirit Toy",
        "fun_value": 40,
        "exp_boost": 10,
        "durability": 100,
        "price": 5000
    }
}
# ============================================================
# 宠物互动小游戏 - Pet Mini Games
# ============================================================

PET_MINI_GAMES = {
    "catch_ball": {
        "name": "接球游戏",
        "name_en": "Catch Ball",
        "description": "扔出球让宠物接住",
        "duration_seconds": 30,
        "mood_reward": 10,
        "intimacy_reward": 2,
        "exp_reward": 20,
        "cooldown_seconds": 60
    },
    "hide_seek": {
        "name": "捉迷藏",
        "name_en": "Hide and Seek",
        "description": "和宠物玩捉迷藏",
        "duration_seconds": 60,
        "mood_reward": 15,
        "intimacy_reward": 5,
        "exp_reward": 50,
        "cooldown_seconds": 120
    },
    "race": {
        "name": "赛跑",
        "name_en": "Race",
        "description": "和宠物赛跑",
        "duration_seconds": 45,
        "mood_reward": 20,
        "intimacy_reward": 3,
        "exp_reward": 80,
        "stamina_cost": 20,
        "cooldown_seconds": 180
    },
    "trick_training": {
        "name": "技巧训练",
        "name_en": "Trick Training",
        "description": "教宠物新技巧",
        "duration_seconds": 120,
        "mood_reward": 10,
        "intimacy_reward": 10,
        "exp_reward": 100,
        "skill_exp_reward": 50,
        "cooldown_seconds": 300
    },
    "treasure_hunt": {
        "name": "寻宝游戏",
        "name_en": "Treasure Hunt",
        "description": "和宠物一起寻找宝藏",
        "duration_seconds": 180,
        "mood_reward": 25,
        "intimacy_reward": 8,
        "exp_reward": 150,
        "possible_rewards": ["gold", "materials", "rare_items"],
        "cooldown_seconds": 600
    }
}
