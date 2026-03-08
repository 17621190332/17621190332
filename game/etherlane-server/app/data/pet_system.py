"""Pet System - 宠物系统完整功能模块

包含:
- 宠物培养系统 (升级、资质提升)
- 宠物进化系统 (形态进化、觉醒)
- 宠物技能系统 (技能学习、升级)
- 宠物装备系统 (宠物装备、饰品)
- 宠物互动系统 (喂养、玩耍、训练)
- 宠物繁殖系统 (繁殖、遗传)
"""

# ============================================================
# 宠物培养系统 - Pet Cultivation System
# ============================================================

PET_EXPERIENCE_TABLE = {
    1: 0,
    2: 100,
    3: 250,
    4: 450,
    5: 700,
    10: 2000,
    20: 8000,
    30: 20000,
    40: 50000,
    50: 100000,
    60: 200000,
    70: 400000,
    80: 800000,
    90: 1500000,
    100: 3000000,
}

PET_FOOD_ITEMS = {
    "pet_food_basic": {
        "name": "普通宠物粮",
        "name_en": "Basic Pet Food",
        "exp_bonus": 50,
        "hunger_restore": 20,
        "mood_boost": 5,
        "price": 10,
        "quality": "common"
    },
    "pet_food_premium": {
        "name": "高级宠物粮",
        "name_en": "Premium Pet Food",
        "exp_bonus": 150,
        "hunger_restore": 40,
        "mood_boost": 15,
        "price": 50,
        "quality": "uncommon"
    },
    "pet_food_deluxe": {
        "name": "豪华宠物粮",
        "name_en": "Deluxe Pet Food",
        "exp_bonus": 500,
        "hunger_restore": 80,
        "mood_boost": 30,
        "price": 200,
        "quality": "rare"
    },
    "spirit_fruit": {
        "name": "灵果",
        "name_en": "Spirit Fruit",
        "exp_bonus": 1000,
        "hunger_restore": 100,
        "mood_boost": 50,
        "aptitude_boost": {"random_range": [1, 3]},
        "price": 500,
        "quality": "epic"
    },
    "celestial_pill": {
        "name": "天灵丹",
        "name_en": "Celestial Pill",
        "exp_bonus": 5000,
        "hunger_restore": 100,
        "mood_boost": 100,
        "aptitude_boost": {"random_range": [3, 8]},
        "price": 2000,
        "quality": "legendary"
    },
    "phoenix_essence": {
        "name": "凤凰精华",
        "name_en": "Phoenix Essence",
        "exp_bonus": 20000,
        "hunger_restore": 100,
        "mood_boost": 100,
        "aptitude_boost": {"random_range": [5, 15]},
        "skill_exp_boost": 1000,
        "price": 10000,
        "quality": "artifact"
    }
}

PET_TRAINING_TYPES = {
    "attack_training": {
        "name": "攻击训练",
        "name_en": "Attack Training",
        "stat_boost": {"attack": [2, 5]},
        "duration_hours": 1,
        "cost": {"gold": 100},
        "mood_cost": 10,
        "exp_gain": 100
    },
    "defense_training": {
        "name": "防御训练",
        "name_en": "Defense Training",
        "stat_boost": {"defense": [2, 5]},
        "duration_hours": 1,
        "cost": {"gold": 100},
        "mood_cost": 10,
        "exp_gain": 100
    },
    "speed_training": {
        "name": "速度训练",
        "name_en": "Speed Training",
        "stat_boost": {"speed": [1, 3]},
        "duration_hours": 1,
        "cost": {"gold": 100},
        "mood_cost": 10,
        "exp_gain": 100
    },
    "hp_training": {
        "name": "体力训练",
        "name_en": "HP Training",
        "stat_boost": {"max_hp": [10, 30]},
        "duration_hours": 1,
        "cost": {"gold": 100},
        "mood_cost": 10,
        "exp_gain": 100
    },
    "comprehensive_training": {
        "name": "综合训练",
        "name_en": "Comprehensive Training",
        "stat_boost": {"attack": [1, 3], "defense": [1, 3], "speed": [1, 2], "max_hp": [5, 15]},
        "duration_hours": 2,
        "cost": {"gold": 300},
        "mood_cost": 20,
        "exp_gain": 300
    },
    "meditation": {
        "name": "冥想修炼",
        "name_en": "Meditation",
        "stat_boost": {"magic_attack": [2, 5]},
        "duration_hours": 2,
        "cost": {"gold": 200},
        "mood_cost": 5,
        "exp_gain": 200,
        "special": "may_learn_skill"
    }
}

# ============================================================
# 宠物进化系统 - Pet Evolution System
# ============================================================

PET_EVOLUTION_PATHS = {
    "pet_xianhe": {
        "base_form": "仙鹤",
        "evolutions": [
            {
                "stage": 2,
                "name": "灵鹤",
                "name_en": "Spirit Crane",
                "level_req": 20,
                "materials": {"spirit_feather": 10, "celestial_stone": 1},
                "stat_multiplier": 1.5,
                "new_skills": ["灵鹤之舞"],
                "appearance_change": "glow_aura"
            },
            {
                "stage": 3,
                "name": "仙鹤王",
                "name_en": "Crane King",
                "level_req": 40,
                "materials": {"phoenix_feather": 5, "dragon_scale": 2, "celestial_crystal": 1},
                "stat_multiplier": 2.0,
                "new_skills": ["王者之风", "仙鹤神光"],
                "appearance_change": "golden_crown"
            },
            {
                "stage": 4,
                "name": "九天仙鹤",
                "name_en": "Nine Heavens Crane",
                "level_req": 60,
                "materials": {"divine_feather": 10, "immortal_essence": 5, "heavenly_stone": 1},
                "stat_multiplier": 3.0,
                "new_skills": ["九天翱翔", "神圣治愈", "仙鹤涅槃"],
                "appearance_change": "divine_wings"
            }
        ]
    },
    "pet_huagu": {
        "base_form": "花狐",
        "evolutions": [
            {
                "stage": 2,
                "name": "灵狐",
                "name_en": "Spirit Fox",
                "level_req": 20,
                "materials": {"fox_orb": 10, "nature_essence": 5},
                "stat_multiplier": 1.5,
                "new_skills": ["灵狐幻影"],
                "appearance_change": "spirit_aura"
            },
            {
                "stage": 3,
                "name": "九尾狐",
                "name_en": "Nine-Tailed Fox",
                "level_req": 40,
                "materials": {"fox_pearl": 3, "moon_stone": 2, "illusion_crystal": 1},
                "stat_multiplier": 2.0,
                "new_skills": ["九尾魅惑", "幻境"],
                "appearance_change": "nine_tails"
            },
            {
                "stage": 4,
                "name": "天狐",
                "name_en": "Heavenly Fox",
                "level_req": 60,
                "materials": {"celestial_fox_orb": 1, "divine_fur": 10, "heavenly_crystal": 1},
                "stat_multiplier": 3.0,
                "new_skills": ["天狐之火", "九尾天狐", "魅惑众生"],
                "appearance_change": "divine_nine_tails"
            }
        ]
    },
    "pet_qinglong": {
        "base_form": "青龙",
        "evolutions": [
            {
                "stage": 2,
                "name": "苍龙",
                "name_en": "Azure Dragon",
                "level_req": 30,
                "materials": {"dragon_scale": 20, "wind_crystal": 10, "azure_pearl": 1},
                "stat_multiplier": 1.3,
                "new_skills": ["苍龙破"],
                "appearance_change": "larger_horns"
            },
            {
                "stage": 3,
                "name": "神龙",
                "name_en": "Divine Dragon",
                "level_req": 50,
                "materials": {"divine_scale": 10, "storm_essence": 5, "dragon_heart": 1},
                "stat_multiplier": 1.8,
                "new_skills": ["神龙摆尾", "龙威"],
                "appearance_change": "divine_aura"
            },
            {
                "stage": 4,
                "name": "太古青龙",
                "name_en": "Ancient Azure Dragon",
                "level_req": 70,
                "materials": {"ancient_dragon_scale": 5, "primordial_essence": 3, "heavenly_dragon_pearl": 1},
                "stat_multiplier": 2.5,
                "new_skills": ["太古龙息", "天地同寿", "青龙神威"],
                "appearance_change": "ancient_divine"
            }
        ]
    },
    "pet_baihu": {
        "base_form": "白虎",
        "evolutions": [
            {
                "stage": 2,
                "name": "银虎",
                "name_en": "Silver Tiger",
                "level_req": 30,
                "materials": {"tiger_fang": 15, "thunder_crystal": 10, "silver_pearl": 1},
                "stat_multiplier": 1.3,
                "new_skills": ["银虎啸"],
                "appearance_change": "silver_stripes"
            },
            {
                "stage": 3,
                "name": "雷虎",
                "name_en": "Thunder Tiger",
                "level_req": 50,
                "materials": {"thunder_fang": 10, "storm_essence": 5, "tiger_king_pearl": 1},
                "stat_multiplier": 1.8,
                "new_skills": ["雷霆万钧", "虎啸山林"],
                "appearance_change": "thunder_aura"
            },
            {
                "stage": 4,
                "name": "太古白虎",
                "name_en": "Ancient White Tiger",
                "level_req": 70,
                "materials": {"ancient_tiger_fang": 5, "primordial_thunder": 3, "heavenly_tiger_pearl": 1},
                "stat_multiplier": 2.5,
                "new_skills": ["太古虎威", "雷霆灭世", "白虎神罚"],
                "appearance_change": "ancient_divine"
            }
        ]
    },
    "pet_zhuque": {
        "base_form": "朱雀",
        "evolutions": [
            {
                "stage": 2,
                "name": "火凤",
                "name_en": "Fire Phoenix",
                "level_req": 30,
                "materials": {"phoenix_feather": 20, "fire_crystal": 10, "crimson_pearl": 1},
                "stat_multiplier": 1.3,
                "new_skills": ["火凤燎原"],
                "appearance_change": "fire_trail"
            },
            {
                "stage": 3,
                "name": "真凤",
                "name_en": "True Phoenix",
                "level_req": 50,
                "materials": {"true_feather": 10, "sun_essence": 5, "phoenix_heart": 1},
                "stat_multiplier": 1.8,
                "new_skills": ["凤凰涅槃", "浴火重生"],
                "appearance_change": "divine_flames"
            },
            {
                "stage": 4,
                "name": "太古朱雀",
                "name_en": "Ancient Vermilion Bird",
                "level_req": 70,
                "materials": {"ancient_feather": 5, "primordial_flame": 3, "heavenly_phoenix_pearl": 1},
                "stat_multiplier": 2.5,
                "new_skills": ["太古凤炎", "涅槃重生", "朱雀神火"],
                "appearance_change": "ancient_divine"
            }
        ]
    },
    "pet_xuanwu": {
        "base_form": "玄武",
        "evolutions": [
            {
                "stage": 2,
                "name": "玄龟",
                "name_en": "Mystic Turtle",
                "level_req": 30,
                "materials": {"turtle_shell": 15, "water_crystal": 10, "black_pearl": 1},
                "stat_multiplier": 1.3,
                "new_skills": ["玄龟护盾"],
                "appearance_change": "larger_shell"
            },
            {
                "stage": 3,
                "name": "神龟",
                "name_en": "Divine Turtle",
                "level_req": 50,
                "materials": {"divine_shell": 10, "ocean_essence": 5, "turtle_king_pearl": 1},
                "stat_multiplier": 1.8,
                "new_skills": ["神龟护体", "龟息大法"],
                "appearance_change": "divine_shell"
            },
            {
                "stage": 4,
                "name": "太古玄武",
                "name_en": "Ancient Black Tortoise",
                "level_req": 70,
                "materials": {"ancient_shell": 5, "primordial_water": 3, "heavenly_turtle_pearl": 1},
                "stat_multiplier": 2.5,
                "new_skills": ["太古龟甲", "天地护佑", "玄武神盾"],
                "appearance_change": "ancient_divine"
            }
        ]
    }
}

PET_AWAKENING_SYSTEM = {
    "awakening_stages": [
        {
            "stage": 1,
            "name": "觉醒一阶",
            "name_en": "Awakening Stage 1",
            "level_req": 30,
            "materials": {"awakening_stone": 10, "spirit_essence": 5},
            "stat_bonus": 0.1,
            "unlock_slot": "skill_slot_3"
        },
        {
            "stage": 2,
            "name": "觉醒二阶",
            "name_en": "Awakening Stage 2",
            "level_req": 45,
            "materials": {"awakening_crystal": 5, "divine_essence": 3},
            "stat_bonus": 0.15,
            "unlock_slot": "skill_slot_4"
        },
        {
            "stage": 3,
            "name": "觉醒三阶",
            "name_en": "Awakening Stage 3",
            "level_req": 60,
            "materials": {"awakening_gem": 3, "celestial_essence": 2},
            "stat_bonus": 0.2,
            "unlock_slot": "skill_slot_5"
        },
        {
            "stage": 4,
            "name": "觉醒四阶",
            "name_en": "Awakening Stage 4",
            "level_req": 75,
            "materials": {"awakening_pearl": 1, "heavenly_essence": 1},
            "stat_bonus": 0.25,
            "unlock_slot": "ultimate_skill"
        }
    ]
}

# ============================================================
# 宠物技能系统 - Pet Skill System
# ============================================================

PET_SKILL_CATEGORIES = {
    "attack": "攻击技能",
    "defense": "防御技能",
    "support": "辅助技能",
    "passive": "被动技能",
    "ultimate": "终极技能"
}

PET_SKILLS = {
    "basic_attack": {
        "name": "普通攻击",
        "name_en": "Basic Attack",
        "category": "attack",
        "type": "active",
        "damage_multiplier": 1.0,
        "mp_cost": 0,
        "cooldown": 0,
        "description": "基础攻击技能",
        "learn_cost": 0
    },
    "flame_breath": {
        "name": "火焰吐息",
        "name_en": "Flame Breath",
        "category": "attack",
        "type": "active",
        "damage_multiplier": 1.5,
        "element": "fire",
        "mp_cost": 20,
        "cooldown": 3,
        "description": "喷吐火焰，造成火属性伤害",
        "learn_cost": 500,
        "skill_books": ["flame_skill_book"]
    },
    "ice_bite": {
        "name": "冰霜撕咬",
        "name_en": "Frost Bite",
        "category": "attack",
        "type": "active",
        "damage_multiplier": 1.4,
        "element": "water",
        "effect": "freeze_chance_20",
        "mp_cost": 25,
        "cooldown": 4,
        "description": "带有冰霜之力的撕咬，有几率冻结敌人",
        "learn_cost": 600,
        "skill_books": ["ice_skill_book"]
    },
    "thunder_claw": {
        "name": "雷霆利爪",
        "name_en": "Thunder Claw",
        "category": "attack",
        "type": "active",
        "damage_multiplier": 1.6,
        "element": "thunder",
        "effect": "stun_chance_15",
        "mp_cost": 30,
        "cooldown": 5,
        "description": "带有雷霆之力的利爪攻击，有几率眩晕敌人",
        "learn_cost": 800,
        "skill_books": ["thunder_skill_book"]
    },
    "poison_fang": {
        "name": "剧毒之牙",
        "name_en": "Poison Fang",
        "category": "attack",
        "type": "active",
        "damage_multiplier": 1.2,
        "element": "dark",
        "effect": "poison_3_turns",
        "mp_cost": 15,
        "cooldown": 2,
        "description": "注入剧毒，使敌人持续受到伤害",
        "learn_cost": 400,
        "skill_books": ["poison_skill_book"]
    },
    "iron_hide": {
        "name": "铁甲护体",
        "name_en": "Iron Hide",
        "category": "defense",
        "type": "active",
        "effect": "defense_boost_50_3_turns",
        "mp_cost": 25,
        "cooldown": 5,
        "description": "提升防御力50%，持续3回合",
        "learn_cost": 500,
        "skill_books": ["defense_skill_book"]
    },
    "spirit_shield": {
        "name": "灵力护盾",
        "name_en": "Spirit Shield",
        "category": "defense",
        "type": "active",
        "effect": "absorb_damage_30_percent_max_hp",
        "mp_cost": 40,
        "cooldown": 6,
        "description": "生成护盾，吸收相当于最大生命值30%的伤害",
        "learn_cost": 1000,
        "skill_books": ["shield_skill_book"]
    },
    "healing_light": {
        "name": "治愈之光",
        "name_en": "Healing Light",
        "category": "support",
        "type": "active",
        "effect": "heal_20_percent_hp",
        "mp_cost": 30,
        "cooldown": 4,
        "description": "恢复主人20%的生命值",
        "learn_cost": 700,
        "skill_books": ["healing_skill_book"]
    },
    "purify": {
        "name": "净化",
        "name_en": "Purify",
        "category": "support",
        "type": "active",
        "effect": "remove_debuffs",
        "mp_cost": 20,
        "cooldown": 5,
        "description": "清除主人的负面状态",
        "learn_cost": 600,
        "skill_books": ["purify_skill_book"]
    },
    "battle_roar": {
        "name": "战吼",
        "name_en": "Battle Roar",
        "category": "support",
        "type": "active",
        "effect": "team_attack_boost_20_2_turns",
        "mp_cost": 35,
        "cooldown": 6,
        "description": "发出战吼，提升全队攻击力20%，持续2回合",
        "learn_cost": 900,
        "skill_books": ["roar_skill_book"]
    },
    "swift_reflexes": {
        "name": "迅捷反应",
        "name_en": "Swift Reflexes",
        "category": "passive",
        "type": "passive",
        "effect": "dodge_chance_10",
        "description": "被动提升10%闪避率",
        "learn_cost": 800,
        "skill_books": ["swift_skill_book"]
    },
    "vitality": {
        "name": "生命强化",
        "name_en": "Vitality",
        "category": "passive",
        "type": "passive",
        "effect": "max_hp_boost_15_percent",
        "description": "被动提升15%最大生命值",
        "learn_cost": 600,
        "skill_books": ["vitality_skill_book"]
    },
    "fierce_strike": {
        "name": "猛击",
        "name_en": "Fierce Strike",
        "category": "passive",
        "type": "passive",
        "effect": "critical_chance_15",
        "description": "被动提升15%暴击率",
        "learn_cost": 700,
        "skill_books": ["fierce_skill_book"]
    },
    "dragon_breath": {
        "name": "龙息",
        "name_en": "Dragon Breath",
        "category": "ultimate",
        "type": "active",
        "damage_multiplier": 3.0,
        "element": "neutral",
        "effect": "aoe_damage",
        "mp_cost": 100,
        "cooldown": 10,
        "description": "强大的龙息攻击，对全体敌人造成伤害",
        "learn_cost": 5000,
        "skill_books": ["dragon_skill_book"],
        "awakening_req": 3
    },
    "phoenix_rebirth": {
        "name": "凤凰涅槃",
        "name_en": "Phoenix Rebirth",
        "category": "ultimate",
        "type": "active",
        "effect": "revive_with_50_hp",
        "mp_cost": 150,
        "cooldown": 0,
        "usage_limit": 1,
        "description": "死亡时自动复活，恢复50%生命值（每场战斗限一次）",
        "learn_cost": 8000,
        "skill_books": ["phoenix_skill_book"],
        "awakening_req": 4
    }
}

PET_SKILL_LEVEL_BONUSES = {
    1: {"damage_multiplier": 1.0, "effect_power": 1.0},
    2: {"damage_multiplier": 1.1, "effect_power": 1.1},
    3: {"damage_multiplier": 1.2, "effect_power": 1.2},
    4: {"damage_multiplier": 1.35, "effect_power": 1.35},
    5: {"damage_multiplier": 1.5, "effect_power": 1.5},
    6: {"damage_multiplier": 1.7, "effect_power": 1.7},
    7: {"damage_multiplier": 1.9, "effect_power": 1.9},
    8: {"damage_multiplier": 2.15, "effect_power": 2.15},
    9: {"damage_multiplier": 2.4, "effect_power": 2.4},
    10: {"damage_multiplier": 2.7, "effect_power": 2.7, "cooldown_reduction": 1}
}

# ============================================================
# 宠物装备系统 - Pet Equipment System
# ============================================================

PET_EQUIPMENT_SLOTS = {
    "collar": "项圈",
    "armor": "护甲",
    "accessory": "饰品",
    "talisman": "符咒"
}

PET_EQUIPMENT = {
    "basic_collar": {
        "name": "普通项圈",
        "name_en": "Basic Collar",
        "slot": "collar",
        "quality": "common",
        "stats": {"attack": 5},
        "level_req": 1,
        "price": 100
    },
    "spirit_collar": {
        "name": "灵力项圈",
        "name_en": "Spirit Collar",
        "slot": "collar",
        "quality": "uncommon",
        "stats": {"attack": 15, "speed": 5},
        "level_req": 10,
        "price": 500
    },
    "dragon_collar": {
        "name": "龙纹项圈",
        "name_en": "Dragon Collar",
        "slot": "collar",
        "quality": "rare",
        "stats": {"attack": 30, "speed": 10, "critical_rate": 5},
        "level_req": 25,
        "price": 2000
    },
    "celestial_collar": {
        "name": "天神项圈",
        "name_en": "Celestial Collar",
        "slot": "collar",
        "quality": "epic",
        "stats": {"attack": 60, "speed": 20, "critical_rate": 10, "critical_damage": 20},
        "level_req": 40,
        "price": 8000
    },
    "divine_collar": {
        "name": "神圣项圈",
        "name_en": "Divine Collar",
        "slot": "collar",
        "quality": "legendary",
        "stats": {"attack": 100, "speed": 30, "critical_rate": 15, "critical_damage": 40},
        "special_effect": "attack_boost_10_percent",
        "level_req": 55,
        "price": 30000
    },
    "basic_armor": {
        "name": "普通护甲",
        "name_en": "Basic Armor",
        "slot": "armor",
        "quality": "common",
        "stats": {"defense": 5, "max_hp": 20},
        "level_req": 1,
        "price": 100
    },
    "iron_armor": {
        "name": "铁甲",
        "name_en": "Iron Armor",
        "slot": "armor",
        "quality": "uncommon",
        "stats": {"defense": 15, "max_hp": 50},
        "level_req": 10,
        "price": 500
    },
    "spirit_armor": {
        "name": "灵甲",
        "name_en": "Spirit Armor",
        "slot": "armor",
        "quality": "rare",
        "stats": {"defense": 30, "max_hp": 100, "dodge_rate": 5},
        "level_req": 25,
        "price": 2000
    },
    "dragon_armor": {
        "name": "龙鳞甲",
        "name_en": "Dragon Scale Armor",
        "slot": "armor",
        "quality": "epic",
        "stats": {"defense": 60, "max_hp": 200, "dodge_rate": 10, "damage_reduction": 5},
        "level_req": 40,
        "price": 8000
    },
    "divine_armor": {
        "name": "神圣护甲",
        "name_en": "Divine Armor",
        "slot": "armor",
        "quality": "legendary",
        "stats": {"defense": 100, "max_hp": 400, "dodge_rate": 15, "damage_reduction": 10},
        "special_effect": "damage_reflect_10_percent",
        "level_req": 55,
        "price": 30000
    },
    "spirit_gem": {
        "name": "灵石",
        "name_en": "Spirit Gem",
        "slot": "accessory",
        "quality": "uncommon",
        "stats": {"magic_attack": 10, "mp_regen": 2},
        "level_req": 10,
        "price": 400
    },
    "phoenix_feather_accessory": {
        "name": "凤凰羽饰",
        "name_en": "Phoenix Feather Accessory",
        "slot": "accessory",
        "quality": "epic",
        "stats": {"magic_attack": 40, "mp_regen": 5, "fire_resistance": 20},
        "special_effect": "revive_once_20_percent",
        "level_req": 40,
        "price": 10000
    },
    "heavenly_talisman": {
        "name": "天符",
        "name_en": "Heavenly Talisman",
        "slot": "talisman",
        "quality": "rare",
        "stats": {"all_stats": 10},
        "special_effect": "skill_cooldown_reduction_10_percent",
        "level_req": 30,
        "price": 5000
    },
    "immortal_talisman": {
        "name": "仙符",
        "name_en": "Immortal Talisman",
        "slot": "talisman",
        "quality": "legendary",
        "stats": {"all_stats": 25},
        "special_effect": "skill_cooldown_reduction_20_percent",
        "level_req": 50,
        "price": 25000
    }
}

# ============================================================
# 宠物互动系统 - Pet Interaction System
# ============================================================

PET_MOOD_STATES = {
    "ecstatic": {"name": "欣喜若狂", "mood_range": [90, 100], "stat_bonus": 0.15},
    "happy": {"name": "开心", "mood_range": [70, 89], "stat_bonus": 0.1},
    "content": {"name": "满足", "mood_range": [50, 69], "stat_bonus": 0.05},
    "neutral": {"name": "一般", "mood_range": [30, 49], "stat_bonus": 0},
    "unhappy": {"name": "不高兴", "mood_range": [10, 29], "stat_bonus": -0.05},
    "miserable": {"name": "悲伤", "mood_range": [0, 9], "stat_bonus": -0.1}
}

PET_HUNGER_STATES = {
    "full": {"name": "饱腹", "hunger_range": [80, 100], "mood_change": 1},
    "satisfied": {"name": "满足", "hunger_range": [50, 79], "mood_change": 0},
    "hungry": {"name": "饥饿", "hunger_range": [20, 49], "mood_change": -1},
    "starving": {"name": "极度饥饿", "hunger_range": [0, 19], "mood_change": -3, "stat_penalty": 0.2}
}

PET_INTERACTIONS = {
    "pet": {
        "name": "抚摸",
        "name_en": "Pet",
        "mood_boost": 5,
        "intimacy_boost": 1,
        "cooldown_seconds": 60,
        "description": "轻轻抚摸宠物，增加好感度"
    },
    "play": {
        "name": "玩耍",
        "name_en": "Play",
        "mood_boost": 15,
        "hunger_cost": 10,
        "intimacy_boost": 3,
        "cooldown_seconds": 300,
        "description": "与宠物玩耍，大幅提升心情"
    },
    "walk": {
        "name": "散步",
        "name_en": "Walk",
        "mood_boost": 10,
        "hunger_cost": 5,
        "intimacy_boost": 2,
        "cooldown_seconds": 600,
        "exp_bonus": 50,
        "description": "带宠物散步，可能触发奇遇"
    },
    "train": {
        "name": "训练",
        "name_en": "Train",
        "mood_cost": 10,
        "hunger_cost": 15,
        "exp_bonus": 200,
        "cooldown_seconds": 1800,
        "description": "训练宠物，获得经验值"
    },
    "groom": {
        "name": "梳洗",
        "name_en": "Groom",
        "mood_boost": 8,
        "intimacy_boost": 2,
        "appearance_boost": True,
        "cooldown_seconds": 3600,
        "description": "为宠物梳洗，提升外观评分"
    }
}

PET_INTIMACY_LEVELS = {
    1: {"name": "陌生", "name_en": "Stranger", "intimacy_req": 0, "bonus": 0},
    2: {"name": "认识", "name_en": "Acquaintance", "intimacy_req": 100, "bonus": 0.02},
    3: {"name": "熟悉", "name_en": "Familiar", "intimacy_req": 300, "bonus": 0.05},
    4: {"name": "亲密", "name_en": "Close", "intimacy_req": 600, "bonus": 0.08},
    5: {"name": "挚友", "name_en": "Best Friend", "intimacy_req": 1000, "bonus": 0.12},
    6: {"name": "灵魂伴侣", "name_en": "Soul Mate", "intimacy_req": 2000, "bonus": 0.18},
    7: {"name": "生死之交", "name_en": "Life Bond", "intimacy_req": 5000, "bonus": 0.25}
}

# ============================================================
# 宠物繁殖系统 - Pet Breeding System
# ============================================================

PET_BREEDING_RULES = {
    "min_level": 30,
    "min_intimacy_level": 4,
    "breeding_cooldown_hours": 168,
    "offspring_quality_base": 0.5,
    "offspring_quality_parent_bonus": 0.25
}

PET_BREEDING_INHERITANCE = {
    "stats": {
        "inheritance_rate": 0.6,
        "random_range": 0.2
    },
    "skills": {
        "inheritance_rate": 0.4,
        "max_inherited": 2
    },
    "aptitude": {
        "inheritance_rate": 0.7,
        "mutation_chance": 0.1
    }
}

PET_GENDER = {
    "male": "雄性",
    "female": "雌性",
    "unknown": "未知"
}

# ============================================================
# 宠物品质系统 - Pet Quality System
# ============================================================

PET_QUALITY_STATS_MULTIPLIER = {
    "common": 1.0,
    "uncommon": 1.15,
    "rare": 1.35,
    "epic": 1.6,
    "legendary": 2.0,
    "artifact": 2.5
}

PET_QUALITY_SKILL_SLOTS = {
    "common": 2,
    "uncommon": 3,
    "rare": 4,
    "epic": 5,
    "legendary": 6,
    "artifact": 7
}

# ============================================================
# 宠物战斗AI系统 - Pet Combat AI System
# ============================================================

PET_COMBAT_AI_MODES = {
    "aggressive": {
        "name": "攻击型",
        "name_en": "Aggressive",
        "behavior": "prioritize_attack",
        "skill_preference": ["attack", "ultimate"],
        "target_selection": "lowest_hp_enemy"
    },
    "defensive": {
        "name": "防御型",
        "name_en": "Defensive",
        "behavior": "prioritize_defense",
        "skill_preference": ["defense", "support"],
        "target_selection": "self_or_owner"
    },
    "balanced": {
        "name": "平衡型",
        "name_en": "Balanced",
        "behavior": "adaptive",
        "skill_preference": ["attack", "defense", "support"],
        "target_selection": "smart"
    },
    "support": {
        "name": "辅助型",
        "name_en": "Support",
        "behavior": "prioritize_support",
        "skill_preference": ["support", "defense"],
        "target_selection": "lowest_hp_ally"
    }
}

# ============================================================
# 宠物成就系统 - Pet Achievement System
# ============================================================

PET_ACHIEVEMENTS = {
    "first_pet": {
        "name": "初次相遇",
        "name_en": "First Encounter",
        "description": "获得第一只宠物",
        "reward": {"gold": 100, "pet_food_basic": 10}
    },
    "pet_collector_10": {
        "name": "宠物收藏家 I",
        "name_en": "Pet Collector I",
        "description": "拥有10只宠物",
        "reward": {"gold": 500, "spirit_fruit": 5}
    },
    "pet_collector_30": {
        "name": "宠物收藏家 II",
        "name_en": "Pet Collector II",
        "description": "拥有30只宠物",
        "reward": {"gold": 2000, "celestial_pill": 3}
    },
    "pet_collector_50": {
        "name": "宠物收藏家 III",
        "name_en": "Pet Collector III",
        "description": "拥有50只宠物",
        "reward": {"gold": 10000, "phoenix_essence": 1}
    },
    "evolution_master": {
        "name": "进化大师",
        "name_en": "Evolution Master",
        "description": "成功进化一只宠物到最终形态",
        "reward": {"gold": 5000, "awakening_gem": 1}
    },
    "awakening_master": {
        "name": "觉醒大师",
        "name_en": "Awakening Master",
        "description": "将一只宠物觉醒到满阶",
        "reward": {"gold": 10000, "heavenly_essence": 1}
    },
    "soul_mate": {
        "name": "灵魂伴侣",
        "name_en": "Soul Mate",
        "description": "与宠物达到生死之交等级",
        "reward": {"gold": 3000, "intimacy_boost_item": 1}
    },
    "breeder": {
        "name": "繁殖专家",
        "name_en": "Breeder",
        "description": "成功繁殖出一只宠物",
        "reward": {"gold": 2000, "breeding_boost_item": 1}
    }
}
