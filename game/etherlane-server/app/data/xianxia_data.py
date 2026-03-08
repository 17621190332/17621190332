"""Xianxia (修仙武侠) themed game data for Etherlane."""

# ============================================================
# XIANXIA RACES - 修仙种族
# ============================================================
XIANXIA_RACES = {
    "xianxia_cultivator": {
        "name": "修仙者（先天道体）",
        "name_en": "Cultivator (Innate Dao Body)",
        "faction_tendency": "neutral",
        "racial_talent": "先天道体（修炼速度+15%，顿悟概率+5%）",
        "available_classes": ["sword_immortal", "alchemist", "artifact_master", "talisman_master", "formation_master", "body_refiner", "warrior", "monk", "mage", "priest"],
        "stat_bonus": {"all": 0.05, "magic_attack": 0.10},
        "height_range": "1.65-1.85m",
        "description": "人族中拥有先天道体的特殊存在，万中无一，眉宇间有神光。"
    },
    "martial_heir": {
        "name": "武道世家子弟",
        "name_en": "Martial Family Heir",
        "faction_tendency": "holy_light_alliance",
        "racial_talent": "家传绝学（特定武技威力+20%）",
        "available_classes": ["sword_immortal", "warrior", "monk", "body_refiner"],
        "stat_bonus": {"attack": 0.10, "defense": 0.05},
        "height_range": "1.70-1.90m",
        "description": "来自传承数百年的武道世家，锦衣华服，气度不凡。"
    },
    "yao_cultivator": {
        "name": "妖修",
        "name_en": "Yao Cultivator",
        "faction_tendency": "neutral",
        "racial_talent": "妖躯（肉身+20%，化形后保留妖族特征）",
        "available_classes": ["warrior", "monk", "assassin", "body_refiner"],
        "stat_bonus": {"hp": 0.20, "attack": 0.08},
        "height_range": "1.60-2.00m",
        "description": "修炼成人形的妖族，渴望融入人族社会，保留部分妖族特征（狐耳、龙角等）。"
    },
    "dragon_bloodline": {
        "name": "龙族血脉",
        "name_en": "Dragon Bloodline",
        "faction_tendency": "neutral",
        "racial_talent": "龙威（对妖族压制+30%，肉身+15%）",
        "available_classes": ["warrior", "mage", "astrologer", "sword_immortal"],
        "stat_bonus": {"attack": 0.15, "hp": 0.10, "magic_defense": 0.10},
        "height_range": "1.75-1.95m",
        "description": "拥有龙族血脉的混血者，人形但带有龙族特征（金瞳、龙鳞等）。"
    },
    "banished_immortal": {
        "name": "谪仙",
        "name_en": "Banished Immortal",
        "faction_tendency": "holy_light_alliance",
        "racial_talent": "仙骨（修仙速度+20%，仙灵之力亲和）",
        "available_classes": ["mage", "priest", "astrologer", "alchemist", "talisman_master"],
        "stat_bonus": {"magic_attack": 0.15, "mp": 0.10},
        "height_range": "1.70-1.85m",
        "description": "被贬下凡的仙人，或仙人后裔，俊美非凡，周身有仙气缭绕。"
    },
    "spirit_child": {
        "name": "灵童",
        "name_en": "Spirit Child",
        "faction_tendency": "neutral",
        "racial_talent": "通灵（与万物沟通，宠物/坐骑忠诚度+50%）",
        "available_classes": ["ranger", "priest", "tamer", "formation_master"],
        "stat_bonus": {"speed": 0.08, "mp": 0.05},
        "height_range": "1.50-1.70m",
        "description": "天生能与灵物沟通的特殊存在，纯真无邪，眼有灵光。"
    },
    "blood_cultivator": {
        "name": "血修",
        "name_en": "Blood Cultivator",
        "faction_tendency": "shadow_cult",
        "racial_talent": "血祭（击杀敌人恢复生命+30%）",
        "available_classes": ["assassin", "shadow_mage", "necromancer", "body_refiner"],
        "stat_bonus": {"attack": 0.12, "hp": 0.08},
        "height_range": "1.65-1.85m",
        "description": "修炼血道功法的修士，面色苍白，眼底有血色。"
    },
    "soul_cultivator": {
        "name": "魂修",
        "name_en": "Soul Cultivator",
        "faction_tendency": "shadow_cult",
        "racial_talent": "夺魄（精神攻击+25%，可吞噬灵魂增强）",
        "available_classes": ["shadow_mage", "necromancer", "priest", "talisman_master"],
        "stat_bonus": {"magic_attack": 0.15, "mp": 0.10},
        "height_range": "1.60-1.80m",
        "description": "以灵魂为食的修士，眼神空洞，周身有阴气。"
    }
}

# ============================================================
# XIANXIA CLASSES - 修仙职业
# ============================================================
XIANXIA_CLASSES = {
    "sword_immortal": {
        "name": "剑修",
        "name_en": "Sword Immortal",
        "role": ["melee_dps", "ranged_dps"],
        "weapons": ["飞剑", "长剑", "仙剑"],
        "resource": "剑意",
        "description": "一剑破万法，招式华丽，杀伤力极强",
        "base_stats": {"hp": 100, "mp": 80, "attack": 18, "defense": 7, "magic_attack": 12, "magic_defense": 6, "speed": 12},
        "talent_branches": ["yu_jian", "jian_dao", "jian_xin"],
        "skills": [
            {"id": "sword_draw", "name": "拔剑式", "type": "active", "damage": 20, "cost": 10, "cooldown": 2, "description": "快速拔剑攻击"},
            {"id": "flying_sword", "name": "御剑术", "type": "active", "damage": 25, "cost": 15, "cooldown": 4, "description": "远程飞剑攻击", "aoe": False},
            {"id": "sword_barrier", "name": "剑盾", "type": "active", "damage": 0, "cost": 20, "cooldown": 12, "description": "剑意护体", "buff": "sword_shield"},
            {"id": "ten_thousand_swords", "name": "万剑归宗", "type": "active", "damage": 45, "cost": 35, "cooldown": 15, "description": "万剑齐发，AOE伤害", "aoe": True},
            {"id": "sword_intent", "name": "剑意领域", "type": "active", "damage": 0, "cost": 25, "cooldown": 20, "description": "剑意笼罩，提升全队攻击", "buff": "attack_up"},
            {"id": "one_with_sword", "name": "人剑合一", "type": "passive", "damage": 0, "cost": 0, "cooldown": 0, "description": "暴击伤害提升25%"}
        ]
    },
    "alchemist": {
        "name": "丹修",
        "name_en": "Alchemist",
        "role": ["healer", "support", "ranged_dps"],
        "weapons": ["丹炉", "药锄", "药鼎"],
        "resource": "丹火",
        "description": "以丹药辅助队友，以丹火攻击敌人",
        "base_stats": {"hp": 85, "mp": 110, "attack": 5, "defense": 5, "magic_attack": 17, "magic_defense": 9, "speed": 9},
        "talent_branches": ["alchemy", "poison_pill", "fire_pill"],
        "skills": [
            {"id": "pill_heal", "name": "疗伤丹", "type": "active", "damage": -30, "cost": 12, "cooldown": 3, "description": "恢复目标生命", "heal": True},
            {"id": "dan_fire", "name": "丹火术", "type": "active", "damage": 22, "cost": 15, "cooldown": 3, "description": "丹火攻击敌人"},
            {"id": "poison_pill", "name": "毒丹", "type": "active", "damage": 15, "cost": 18, "cooldown": 6, "description": "持续毒伤害DOT", "dot": True},
            {"id": "power_pill", "name": "增功丹", "type": "active", "damage": 0, "cost": 20, "cooldown": 15, "description": "全队攻击力提升", "buff": "attack_up"},
            {"id": "alchemy_blast", "name": "丹爆术", "type": "active", "damage": 40, "cost": 30, "cooldown": 12, "description": "丹药爆炸，AOE伤害", "aoe": True},
            {"id": "dan_mastery", "name": "丹道精通", "type": "passive", "damage": 0, "cost": 0, "cooldown": 0, "description": "治疗效果提升20%"}
        ]
    },
    "artifact_master": {
        "name": "器修",
        "name_en": "Artifact Master",
        "role": ["tank", "melee_dps", "support"],
        "weapons": ["法宝", "仙剑", "神锤"],
        "resource": "法宝",
        "description": "法宝漫天，攻防一体",
        "base_stats": {"hp": 120, "mp": 70, "attack": 14, "defense": 12, "magic_attack": 10, "magic_defense": 8, "speed": 8},
        "talent_branches": ["refining", "controlling", "protecting"],
        "skills": [
            {"id": "artifact_strike", "name": "法宝击", "type": "active", "damage": 18, "cost": 10, "cooldown": 3, "description": "法宝攻击敌人"},
            {"id": "artifact_shield", "name": "法宝护盾", "type": "active", "damage": 0, "cost": 20, "cooldown": 10, "description": "法宝护体", "buff": "artifact_shield"},
            {"id": "multi_artifact", "name": "多宝齐发", "type": "active", "damage": 30, "cost": 25, "cooldown": 8, "description": "多个法宝同时攻击", "aoe": True},
            {"id": "artifact_enhance", "name": "法宝增幅", "type": "active", "damage": 0, "cost": 15, "cooldown": 15, "description": "强化队友法宝", "buff": "attack_up"},
            {"id": "supreme_artifact", "name": "至宝降临", "type": "active", "damage": 45, "cost": 35, "cooldown": 20, "description": "召唤至宝攻击", "aoe": True},
            {"id": "artifact_resonance", "name": "法宝共鸣", "type": "passive", "damage": 0, "cost": 0, "cooldown": 0, "description": "防御提升15%"}
        ]
    },
    "talisman_master": {
        "name": "符修",
        "name_en": "Talisman Master",
        "role": ["ranged_dps", "control", "support"],
        "weapons": ["符笔", "符纸", "符剑"],
        "resource": "符箓",
        "description": "符箓漫天，控制多样",
        "base_stats": {"hp": 80, "mp": 100, "attack": 4, "defense": 4, "magic_attack": 18, "magic_defense": 7, "speed": 10},
        "talent_branches": ["attack_talisman", "defense_talisman", "control_talisman"],
        "skills": [
            {"id": "fire_talisman", "name": "火球符", "type": "active", "damage": 24, "cost": 12, "cooldown": 3, "description": "火球符攻击"},
            {"id": "ice_talisman", "name": "冰箭符", "type": "active", "damage": 20, "cost": 14, "cooldown": 4, "description": "冰箭符攻击，减速敌人"},
            {"id": "shield_talisman", "name": "护盾符", "type": "active", "damage": 0, "cost": 18, "cooldown": 12, "description": "护盾符保护", "buff": "talisman_shield"},
            {"id": "stun_talisman", "name": "定身符", "type": "active", "damage": 10, "cost": 20, "cooldown": 15, "description": "定身符定住敌人", "debuff": "stun"},
            {"id": "explosion_talisman", "name": "爆裂符", "type": "active", "damage": 42, "cost": 30, "cooldown": 12, "description": "爆裂符爆炸，AOE伤害", "aoe": True},
            {"id": "talisman_mastery", "name": "符道精通", "type": "passive", "damage": 0, "cost": 0, "cooldown": 0, "description": "魔法攻击提升15%"}
        ]
    },
    "formation_master": {
        "name": "阵修",
        "name_en": "Formation Master",
        "role": ["support", "control", "ranged_dps"],
        "weapons": ["阵旗", "阵盘", "罗盘"],
        "resource": "阵法",
        "description": "阵法大师，控场王者",
        "base_stats": {"hp": 90, "mp": 115, "attack": 5, "defense": 6, "magic_attack": 16, "magic_defense": 10, "speed": 9},
        "talent_branches": ["kill_formation", "trap_formation", "protect_formation"],
        "skills": [
            {"id": "formation_deploy", "name": "布阵", "type": "active", "damage": 0, "cost": 15, "cooldown": 5, "description": "布置基础阵法"},
            {"id": "kill_formation", "name": "杀阵", "type": "active", "damage": 28, "cost": 20, "cooldown": 8, "description": "杀阵攻击，AOE", "aoe": True},
            {"id": "trap_formation", "name": "困阵", "type": "active", "damage": 15, "cost": 25, "cooldown": 12, "description": "困阵困住敌人", "debuff": "slow"},
            {"id": "protect_formation", "name": "护阵", "type": "active", "damage": 0, "cost": 25, "cooldown": 15, "description": "护阵保护队友", "buff": "defense_up"},
            {"id": "super_formation", "name": "大阵", "type": "active", "damage": 40, "cost": 40, "cooldown": 25, "description": "超级阵法，大AOE", "aoe": True},
            {"id": "formation_mastery", "name": "阵道精通", "type": "passive", "damage": 0, "cost": 0, "cooldown": 0, "description": "魔法防御提升15%"}
        ]
    },
    "body_refiner": {
        "name": "体修",
        "name_en": "Body Refiner",
        "role": ["tank", "melee_dps"],
        "weapons": ["拳套", "重兵器", "肉身"],
        "resource": "炼体",
        "description": "横练金刚，硬抗硬打",
        "base_stats": {"hp": 140, "mp": 40, "attack": 16, "defense": 15, "magic_attack": 3, "magic_defense": 5, "speed": 9},
        "talent_branches": ["vajra", "fury_body", "immortal"],
        "skills": [
            {"id": "iron_fist", "name": "铁拳", "type": "active", "damage": 22, "cost": 10, "cooldown": 2, "description": "铁拳攻击"},
            {"id": "iron_skin", "name": "铁布衫", "type": "active", "damage": 0, "cost": 15, "cooldown": 10, "description": "铁布衫护体", "buff": "defense_up"},
            {"id": "shatter_ground", "name": "裂地", "type": "active", "damage": 25, "cost": 20, "cooldown": 6, "description": "裂地攻击，AOE", "aoe": True},
            {"id": "heal_body", "name": "滴血重生", "type": "active", "damage": -35, "cost": 25, "cooldown": 15, "description": "恢复生命", "heal": True},
            {"id": "vajra_body", "name": "金刚不坏", "type": "active", "damage": 0, "cost": 35, "cooldown": 25, "description": "无敌5秒", "buff": "invincible"},
            {"id": "body_mastery", "name": "体道精通", "type": "passive", "damage": 0, "cost": 0, "cooldown": 0, "description": "生命提升20%"}
        ]
    }
}

# ============================================================
# XIANXIA ZONES - 修仙场景
# ============================================================
XIANXIA_ZONES = {
    "lingxiao_sect": {
        "name": "凌霄仙宗",
        "name_en": "Lingxiao Immortal Sect",
        "description": "云端之上，浮空仙山，云雾缭绕，仙鹤飞舞",
        "level_range": [50, 80],
        "faction": "neutral",
        "core_city": "凌霄宝殿",
        "color": "#FFD700",
        "bg_color": "#87CEEB",
        "monsters": [
            {"name": "仙鹤童子", "level": 50, "hp": 400, "attack": 45, "defense": 25, "exp": 350, "gold": 175, "type": "normal"},
            {"name": "护山神兽", "level": 55, "hp": 600, "attack": 55, "defense": 30, "exp": 500, "gold": 250, "type": "elite"},
            {"name": "凌霄掌教·玄真子", "level": 75, "hp": 3500, "attack": 120, "defense": 70, "exp": 3000, "gold": 1500, "type": "boss"}
        ],
        "npcs": ["凌霄掌教", "传功长老", "执法弟子", "炼丹长老", "器阁阁主"],
        "resources": ["仙灵石", "仙草药", "天蚕丝"]
    },
    "ten_thousand_demon_palace": {
        "name": "万妖殿",
        "name_en": "Ten Thousand Demon Palace",
        "description": "十万大山深处，古木参天，妖雾弥漫，奇花异草",
        "level_range": [45, 75],
        "faction": "neutral",
        "core_city": "妖皇殿",
        "color": "#9932CC",
        "bg_color": "#006400",
        "monsters": [
            {"name": "狐妖", "level": 45, "hp": 350, "attack": 40, "defense": 20, "exp": 300, "gold": 150, "type": "normal"},
            {"name": "狼王", "level": 50, "hp": 500, "attack": 50, "defense": 25, "exp": 450, "gold": 225, "type": "elite"},
            {"name": "妖皇·九翅天鹏", "level": 72, "hp": 3000, "attack": 110, "defense": 65, "exp": 2500, "gold": 1250, "type": "boss"}
        ],
        "npcs": ["妖皇", "妖后", "狐族族长", "龙族长老", "熊王"],
        "resources": ["妖丹", "妖骨", "妖血草"]
    },
    "blood_river_demon": {
        "name": "魔道血河",
        "name_en": "Blood River Demon Path",
        "description": "地下深处，血河滚滚，白骨如山，阴气森森",
        "level_range": [55, 80],
        "faction": "shadow_cult",
        "core_city": "血河殿",
        "color": "#8B0000",
        "bg_color": "#1a0a0a",
        "monsters": [
            {"name": "血神子", "level": 55, "hp": 450, "attack": 50, "defense": 22, "exp": 400, "gold": 200, "type": "normal"},
            {"name": "骨魔", "level": 60, "hp": 650, "attack": 60, "defense": 30, "exp": 550, "gold": 275, "type": "elite"},
            {"name": "血河老祖", "level": 78, "hp": 4000, "attack": 130, "defense": 75, "exp": 3500, "gold": 1750, "type": "boss"}
        ],
        "npcs": ["血河老祖", "魔帅", "血神子", "血侍", "魔将"],
        "resources": ["血晶", "魔骨", "血魂草"]
    },
    "dan_ding_mountain": {
        "name": "丹鼎山",
        "name_en": "Alchemy Peak",
        "description": "火山群中，火山林立，地热充沛，药草遍地",
        "level_range": [35, 65],
        "faction": "neutral",
        "core_city": "丹城",
        "color": "#FF4500",
        "bg_color": "#4a1a00",
        "monsters": [
            {"name": "火蜥蜴", "level": 35, "hp": 250, "attack": 30, "defense": 15, "exp": 200, "gold": 100, "type": "normal"},
            {"name": "丹炉守卫", "level": 45, "hp": 450, "attack": 45, "defense": 25, "exp": 400, "gold": 200, "type": "elite"},
            {"name": "丹帝·火真君", "level": 62, "hp": 2000, "attack": 85, "defense": 50, "exp": 1800, "gold": 900, "type": "boss"}
        ],
        "npcs": ["丹帝", "炼丹大师", "药农", "丹童", "火工道人"],
        "resources": ["火灵草", "炼丹炉", "地心火"]
    },
    "qi_zong_valley": {
        "name": "器宗谷",
        "name_en": "Artifact Sect Valley",
        "description": "矿藏丰富的山脉，矿脉纵横，锻造坊林立",
        "level_range": [40, 70],
        "faction": "neutral",
        "core_city": "器城",
        "color": "#B8860B",
        "bg_color": "#2d1a00",
        "monsters": [
            {"name": "矿精", "level": 40, "hp": 300, "attack": 35, "defense": 20, "exp": 250, "gold": 125, "type": "normal"},
            {"name": "傀儡守卫", "level": 50, "hp": 550, "attack": 52, "defense": 30, "exp": 480, "gold": 240, "type": "elite"},
            {"name": "器圣·金神子", "level": 68, "hp": 2500, "attack": 100, "defense": 60, "exp": 2200, "gold": 1100, "type": "boss"}
        ],
        "npcs": ["器圣", "锻造大师", "矿工", "器童", "打铁师傅"],
        "resources": ["星铁矿", "精金", "陨铁"]
    },
    "ancient_immortal_ruins": {
        "name": "上古遗迹",
        "name_en": "Ancient Immortal Ruins",
        "description": "远古建筑，机关重重，随机刷新",
        "level_range": [55, 75],
        "faction": "neutral",
        "core_city": "",
        "color": "#9370DB",
        "bg_color": "#1a0a2e",
        "monsters": [
            {"name": "上古傀儡", "level": 55, "hp": 480, "attack": 55, "defense": 28, "exp": 420, "gold": 210, "type": "normal"},
            {"name": "守墓神兽", "level": 62, "hp": 700, "attack": 65, "defense": 35, "exp": 600, "gold": 300, "type": "elite"},
            {"name": "上古仙尊·太玄真人", "level": 73, "hp": 3200, "attack": 115, "defense": 68, "exp": 2800, "gold": 1400, "type": "boss"}
        ],
        "npcs": ["残影老者", "守墓人", "机关师"],
        "resources": ["上古碎片", "仙古玉", "传承石"]
    },
    "spirit_pulse_cave": {
        "name": "灵脉洞天",
        "name_en": "Spirit Pulse Cave",
        "description": "灵脉汇聚之地，灵气浓郁，钟乳石林立",
        "level_range": [30, 60],
        "faction": "neutral",
        "core_city": "",
        "color": "#00FFFF",
        "bg_color": "#0a1a2e",
        "monsters": [
            {"name": "灵石精", "level": 30, "hp": 200, "attack": 25, "defense": 12, "exp": 150, "gold": 75, "type": "normal"},
            {"name": "灵脉守卫", "level": 45, "hp": 400, "attack": 42, "defense": 22, "exp": 350, "gold": 175, "type": "elite"},
            {"name": "灵脉之主·灵虚子", "level": 58, "hp": 1800, "attack": 78, "defense": 45, "exp": 1600, "gold": 800, "type": "boss"}
        ],
        "npcs": ["灵脉守护者", "炼气士"],
        "resources": ["灵液", "灵髓", "灵脉石"]
    },
    "demon_realm_rift": {
        "name": "魔界裂缝",
        "name_en": "Demon Realm Rift",
        "description": "空间薄弱处，空间扭曲，魔气弥漫",
        "level_range": [60, 80],
        "faction": "shadow_cult",
        "core_city": "",
        "color": "#4B0082",
        "bg_color": "#0a001a",
        "monsters": [
            {"name": "魔界小兵", "level": 60, "hp": 500, "attack": 58, "defense": 28, "exp": 450, "gold": 225, "type": "normal"},
            {"name": "魔将", "level": 68, "hp": 750, "attack": 72, "defense": 35, "exp": 650, "gold": 325, "type": "elite"},
            {"name": "魔界王子·夜摩天", "level": 77, "hp": 3800, "attack": 125, "defense": 72, "exp": 3200, "gold": 1600, "type": "boss"}
        ],
        "npcs": ["魔界使者", "魔族将领"],
        "resources": ["魔晶", "魔核", "魔气精华"]
    },
    "dragon_secret_realm": {
        "name": "龙族秘境",
        "name_en": "Dragon Secret Realm",
        "description": "深海龙宫，水底宫殿，珊瑚林立",
        "level_range": [50, 75],
        "faction": "neutral",
        "core_city": "龙宫",
        "color": "#00CED1",
        "bg_color": "#001a2e",
        "monsters": [
            {"name": "巡海夜叉", "level": 50, "hp": 420, "attack": 48, "defense": 24, "exp": 380, "gold": 190, "type": "normal"},
            {"name": "龙卫", "level": 60, "hp": 620, "attack": 60, "defense": 32, "exp": 550, "gold": 275, "type": "elite"},
            {"name": "龙王·敖广", "level": 74, "hp": 3100, "attack": 112, "defense": 66, "exp": 2700, "gold": 1350, "type": "boss"}
        ],
        "npcs": ["龙王", "龙母", "龙太子", "龟丞相", "虾兵蟹将"],
        "resources": ["龙涎草", "龙鳞", "龙珠"]
    },
    "xiuzhen_city": {
        "name": "修真城",
        "name_en": "Cultivation City",
        "description": "修仙者聚集的大城市，任务大厅、修炼室、竞技场",
        "level_range": [1, 80],
        "faction": "neutral",
        "core_city": "修真广场",
        "color": "#DAA520",
        "bg_color": "#1a1a0a",
        "monsters": [],
        "npcs": ["城主", "护卫", "任务发布者", "商会会长", "竞技场裁判", "丹药商人", "法宝商人"],
        "resources": []
    },
    "xiuxian_market": {
        "name": "修仙坊市",
        "name_en": "Cultivation Market",
        "description": "修仙者交易场所，摆摊、拍卖、店铺",
        "level_range": [1, 80],
        "faction": "neutral",
        "core_city": "坊市广场",
        "color": "#F4A460",
        "bg_color": "#2a1a0a",
        "monsters": [],
        "npcs": ["商人", "拍卖师", "中介", "摊主", "鉴定师"],
        "resources": []
    },
    "ascension_platform": {
        "name": "飞升台",
        "name_en": "Ascension Platform",
        "description": "大乘期修士飞升之地，神圣庄严，渡劫场所",
        "level_range": [75, 80],
        "faction": "neutral",
        "core_city": "",
        "color": "#FFD700",
        "bg_color": "#0a0a2e",
        "monsters": [
            {"name": "天劫守护者", "level": 75, "hp": 2000, "attack": 100, "defense": 50, "exp": 2000, "gold": 1000, "type": "elite"},
            {"name": "心魔化身", "level": 78, "hp": 3000, "attack": 120, "defense": 60, "exp": 3000, "gold": 1500, "type": "boss"},
            {"name": "接引仙使", "level": 80, "hp": 5000, "attack": 150, "defense": 80, "exp": 5000, "gold": 2500, "type": "world_boss"}
        ],
        "npcs": ["接引仙使", "守护者"],
        "resources": ["飞升石", "仙气精华"]
    }
}

# ============================================================
# XIANXIA CHARACTERS - 修仙人物
# ============================================================
XIANXIA_CHARACTERS = {
    "xuan_zhen_zi": {
        "name": "玄真子",
        "name_en": "Xuan Zhenzi",
        "race": "banished_immortal",
        "class": "sword_immortal",
        "faction": "neutral",
        "title": "凌霄掌教",
        "level": 78,
        "description": "凌霄仙宗掌教，剑道通天，为人正直",
        "background": "飞升失败的谪仙，创立凌霄仙宗",
        "key_quote": "剑道无形，道法自然。",
        "personality": "正直、威严、慈悲"
    },
    "jiu_chi_tian_peng": {
        "name": "九翅天鹏",
        "name_en": "Nine Wing Heavenly Roc",
        "race": "yao_cultivator",
        "class": "warrior",
        "faction": "neutral",
        "title": "妖皇",
        "level": 75,
        "description": "万妖殿之主，九翅天鹏化形",
        "background": "太古妖禽后裔，一统万妖",
        "key_quote": "妖族当兴，谁能阻我！",
        "personality": "霸道、豪爽、重情"
    },
    "xue_he_lao_zu": {
        "name": "血河老祖",
        "name_en": "Blood River Ancestor",
        "race": "blood_cultivator",
        "class": "necromancer",
        "faction": "shadow_cult",
        "title": "魔道至尊",
        "level": 80,
        "description": "魔道血河之主，修炼血道大法",
        "background": "上古魔头转世，创立血河道",
        "key_quote": "天道不仁，我便逆天！",
        "personality": "残忍、狡诈、野心勃勃"
    },
    "huo_zhen_jun": {
        "name": "火真君",
        "name_en": "Fire True Lord",
        "race": "xianxia_cultivator",
        "class": "alchemist",
        "faction": "neutral",
        "title": "丹帝",
        "level": 65,
        "description": "丹鼎山之主，丹道至尊",
        "background": "炼丹世家出身，丹道大成",
        "key_quote": "丹道一途，无止境也。",
        "personality": "热情、专注、豪爽"
    },
    "jin_shen_zi": {
        "name": "金神子",
        "name_en": "Gold Divine Child",
        "race": "xianxia_cultivator",
        "class": "artifact_master",
        "faction": "neutral",
        "title": "器圣",
        "level": 70,
        "description": "器宗谷之主，器道至尊",
        "background": "器修世家传人，炼制无数至宝",
        "key_quote": "器以载道，道以器传。",
        "personality": "沉稳、严谨、追求完美"
    },
    "ao_guang": {
        "name": "敖广",
        "name_en": "Ao Guang",
        "race": "dragon_bloodline",
        "class": "mage",
        "faction": "neutral",
        "title": "东海龙王",
        "level": 75,
        "description": "龙族秘境之主，东海龙宫之主",
        "background": "龙族正统，掌管东海",
        "key_quote": "龙族威严，不可侵犯！",
        "personality": "威严、慈爱、保守"
    },
    "ling_xu_zi": {
        "name": "灵虚子",
        "name_en": "Ling Xuzi",
        "race": "spirit_child",
        "class": "formation_master",
        "faction": "neutral",
        "title": "灵脉之主",
        "level": 60,
        "description": "灵脉洞天守护者",
        "background": "天生地养的灵童，守护灵脉",
        "key_quote": "灵脉有灵，敬之护之。",
        "personality": "纯真、善良、神秘"
    },
    "ye_mo_tian": {
        "name": "夜摩天",
        "name_en": "Ye Motian",
        "race": "soul_cultivator",
        "class": "shadow_mage",
        "faction": "shadow_cult",
        "title": "魔界王子",
        "level": 78,
        "description": "魔界裂缝之主，魔界王子",
        "background": "魔界至尊之子，入侵凡界",
        "key_quote": "凡界众生，皆为吾之食粮！",
        "personality": "傲慢、残忍、好战"
    },
    "tai_xuan_zhen_ren": {
        "name": "太玄真人",
        "name_en": "Tai Xuan True Man",
        "race": "banished_immortal",
        "class": "sword_immortal",
        "faction": "neutral",
        "title": "上古仙尊",
        "level": 80,
        "description": "上古遗迹之主，上古仙尊残影",
        "background": "上古飞升的仙尊，留下传承",
        "key_quote": "吾道不孤，后继有人。",
        "personality": "慈祥、智慧、超脱"
    },
    "xiao_bai": {
        "name": "小白",
        "name_en": "Xiao Bai",
        "race": "yao_cultivator",
        "class": "healer",
        "faction": "neutral",
        "title": "灵狐仙子",
        "level": 55,
        "description": "九尾天狐化形，善良可爱",
        "background": "青丘狐族，向往人间",
        "key_quote": "人间好热闹呀！",
        "personality": "活泼、善良、好奇"
    },
    "mo_jian": {
        "name": "莫剑",
        "name_en": "Mo Jian",
        "race": "martial_heir",
        "class": "sword_immortal",
        "faction": "holy_light_alliance",
        "title": "少年剑侠",
        "level": 30,
        "description": "武道世家子弟，少年英雄",
        "background": "莫家少主，自幼练剑",
        "key_quote": "一剑在手，天下我有！",
        "personality": "热血、正义、冲动"
    },
    "du_gu_qiu": {
        "name": "独孤求",
        "name_en": "Du Gu Qiu",
        "race": "xianxia_cultivator",
        "class": "sword_immortal",
        "faction": "neutral",
        "title": "剑魔",
        "level": 72,
        "description": "孤独求败的剑客",
        "background": "一生求败，无人能敌",
        "key_quote": "平生但求一败！",
        "personality": "孤傲、冷漠、执着"
    },
    "hong_chen_zi": {
        "name": "红尘子",
        "name_en": "Hong Chenzi",
        "race": "xianxia_cultivator",
        "class": "alchemist",
        "faction": "neutral",
        "title": "散修",
        "level": 50,
        "description": "游戏人间的散修",
        "background": "游历天下，游戏红尘",
        "key_quote": "红尘滚滚，何不潇洒走一回？",
        "personality": "潇洒、幽默、随性"
    },
    "qing_yi": {
        "name": "青衣",
        "name_en": "Qing Yi",
        "race": "banished_immortal",
        "class": "priest",
        "faction": "holy_light_alliance",
        "title": "月宫仙子",
        "level": 68,
        "description": "广寒宫仙子",
        "background": "月宫仙女，下凡历练",
        "key_quote": "但愿人长久，千里共婵娟。",
        "personality": "清冷、温柔、寂寞"
    },
    "lei_gong": {
        "name": "雷公",
        "name_en": "Lei Gong",
        "race": "xianxia_cultivator",
        "class": "mage",
        "faction": "neutral",
        "title": "雷部正神",
        "level": 75,
        "description": "掌管雷霆的正神",
        "background": "天庭雷部，司职雷电",
        "key_quote": "雷霆一怒，万邪皆伏！",
        "personality": "刚烈、正直、暴躁"
    }
}

# ============================================================
# XIANXIA ITEMS - 修仙物品
# ============================================================
XIANXIA_PILLS = [
    {"name": "炼气丹", "type": "pill", "level_req": 1, "effect": "炼气境修炼速度+20%", "description": "辅助炼气境修炼的丹药"},
    {"name": "筑基丹", "type": "pill", "level_req": 10, "effect": "筑基成功率+30%", "description": "帮助突破筑基境的丹药"},
    {"name": "金丹", "type": "pill", "level_req": 20, "effect": "金丹境修炼速度+25%", "description": "辅助金丹境修炼的丹药"},
    {"name": "元婴丹", "type": "pill", "level_req": 30, "effect": "元婴成功率+25%", "description": "帮助突破元婴境的丹药"},
    {"name": "渡劫丹", "type": "pill", "level_req": 70, "effect": "渡劫成功率+20%", "description": "增加渡劫成功率的丹药"},
    {"name": "疗伤丹", "type": "pill", "level_req": 1, "effect": "恢复50%生命", "description": "恢复伤势的丹药"},
    {"name": "增功丹", "type": "pill", "level_req": 10, "effect": "攻击力+20%持续10分钟", "description": "临时增加功力的丹药"},
    {"name": "避毒丹", "type": "pill", "level_req": 5, "effect": "免疫毒素持续30分钟", "description": "抵御毒素的丹药"},
    {"name": "回春丹", "type": "pill", "level_req": 15, "effect": "持续恢复生命", "description": "持续恢复生命的丹药"},
    {"name": "清心丹", "type": "pill", "level_req": 25, "effect": "抵抗心魔", "description": "抵抗心魔侵蚀的丹药"}
]

XIANXIA_ARTIFACTS = [
    {"name": "青钢剑", "type": "artifact", "quality": "common", "level_req": 1, "attack_bonus": 5, "description": "普通法器级飞剑"},
    {"name": "紫云剑", "type": "artifact", "quality": "uncommon", "level_req": 15, "attack_bonus": 12, "speed_bonus": 2, "description": "灵器级飞剑"},
    {"name": "青冥剑", "type": "artifact", "quality": "rare", "level_req": 30, "attack_bonus": 20, "crit_rate_bonus": 0.05, "description": "宝器级飞剑"},
    {"name": "紫郢剑", "type": "artifact", "quality": "epic", "level_req": 45, "attack_bonus": 35, "crit_rate_bonus": 0.08, "special_effect": "攻击时有10%几率释放剑气", "description": "道器级飞剑"},
    {"name": "诛仙剑", "type": "artifact", "quality": "legendary", "level_req": 60, "attack_bonus": 55, "crit_rate_bonus": 0.12, "special_effect": "攻击时有20%几率造成额外50%伤害", "description": "仙器级飞剑"},
    {"name": "太极图", "type": "artifact", "quality": "legendary", "level_req": 55, "magic_attack_bonus": 40, "defense_bonus": 25, "special_effect": "可吸收伤害转化为护盾", "description": "先天至宝"},
    {"name": "神农鼎", "type": "artifact", "quality": "legendary", "level_req": 50, "magic_attack_bonus": 30, "mp_bonus": 100, "special_effect": "炼丹成功率+30%", "description": "上古炼丹神器"},
    {"name": "轩辕剑", "type": "artifact", "quality": "artifact", "level_req": 75, "attack_bonus": 80, "magic_attack_bonus": 50, "crit_rate_bonus": 0.15, "special_effect": "对魔族伤害+50%，可释放轩辕剑气", "description": "人族圣道之剑"}
]

XIANXIA_TALISMANS = [
    {"name": "火球符", "type": "talisman", "level_req": 1, "effect": "释放火球攻击", "description": "基础攻击符箓"},
    {"name": "冰箭符", "type": "talisman", "level_req": 5, "effect": "释放冰箭攻击并减速", "description": "控制符箓"},
    {"name": "护盾符", "type": "talisman", "level_req": 10, "effect": "生成护盾吸收伤害", "description": "防御符箓"},
    {"name": "隐身符", "type": "talisman", "level_req": 15, "effect": "隐身30秒", "description": "隐身符箓"},
    {"name": "传送符", "type": "talisman", "level_req": 20, "effect": "传送到指定区域", "description": "传送符箓"},
    {"name": "定身符", "type": "talisman", "level_req": 25, "effect": "定住敌人5秒", "description": "控制符箓"},
    {"name": "爆裂符", "type": "talisman", "level_req": 30, "effect": "爆炸造成AOE伤害", "description": "攻击符箓"},
    {"name": "神行符", "type": "talisman", "level_req": 35, "effect": "移动速度+50%持续5分钟", "description": "辅助符箓"}
]

XIANXIA_MATERIALS = [
    {"name": "千年灵芝", "type": "material", "description": "炼制疗伤丹药的主材"},
    {"name": "万年人参", "type": "material", "description": "炼制增功丹药的主材"},
    {"name": "龙涎草", "type": "material", "description": "龙族秘境特产，炼制龙族丹药"},
    {"name": "凤凰羽", "type": "material", "description": "炼制火系法宝的主材"},
    {"name": "麒麟角", "type": "material", "description": "炼制防御法宝的主材"},
    {"name": "星辰砂", "type": "material", "description": "炼制星术法宝的主材"},
    {"name": "九叶灵芝", "type": "material", "description": "炼制筑基丹的主材"},
    {"name": "太阴神铁", "type": "material", "description": "炼制飞剑的主材"},
    {"name": "太阳精金", "type": "material", "description": "炼制火系法宝的主材"},
    {"name": "九天息壤", "type": "material", "description": "炼制防御法宝的主材"}
]
