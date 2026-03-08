"""Complete game data definitions for Etherlane: Star Dome Era."""

# ============================================================
# RACES - 7 Races
# ============================================================
RACES = {
    "human": {
        "name": "人类",
        "name_en": "Human",
        "faction_tendency": "holy_light_alliance",
        "racial_talent": "适应力（全属性+2%）",
        "available_classes": ["warrior", "paladin", "assassin", "mage", "priest", "ranger", "monk", "shadow_mage", "necromancer", "astrologer"],
        "stat_bonus": {"all": 0.02},
        "height_range": "1.65-1.85m",
        "description": "人类是艾瑟兰大陆最具适应力的种族，可选择所有职业。"
    },
    "elf": {
        "name": "精灵",
        "name_en": "Elf",
        "faction_tendency": "holy_light_alliance",
        "racial_talent": "自然亲和（魔法+5%，自然抗性+10%）",
        "available_classes": ["mage", "ranger", "priest", "astrologer"],
        "stat_bonus": {"magic_attack": 0.05, "magic_defense": 0.10},
        "height_range": "1.70-1.90m",
        "description": "精灵族修长优雅，拥有尖耳和银色瞳孔，与自然亲和。"
    },
    "dwarf": {
        "name": "矮人",
        "name_en": "Dwarf",
        "faction_tendency": "iron_forge_alliance",
        "racial_talent": "岩石之躯（物防+5%，生命+3%）",
        "available_classes": ["warrior", "paladin"],
        "stat_bonus": {"defense": 0.05, "hp": 0.03},
        "height_range": "1.20-1.40m",
        "description": "矮人族粗壮敦实，浓密胡须，是天生的锻造师和战士。"
    },
    "light_wing": {
        "name": "光翼族",
        "name_en": "Light Wing",
        "faction_tendency": "holy_light_alliance",
        "racial_talent": "星穹庇佑（治疗+8%，飞行速度+5%）",
        "available_classes": ["priest", "paladin", "astrologer"],
        "stat_bonus": {"magic_attack": 0.08},
        "height_range": "1.65-1.80m",
        "description": "光翼族纤细灵动，背部有光翼，金色眼瞳闪耀星辉。"
    },
    "shadow_blade": {
        "name": "影刃族",
        "name_en": "Shadow Blade",
        "faction_tendency": "shadow_cult",
        "racial_talent": "暗影步（闪避+5%，暴击+3%）",
        "available_classes": ["assassin", "shadow_mage", "necromancer"],
        "stat_bonus": {"speed": 0.05, "crit_rate": 0.03},
        "height_range": "1.70-1.85m",
        "description": "影刃族精瘦矫健，暗纹刺青覆盖全身，紫色眼瞳中透着杀意。"
    },
    "orc": {
        "name": "兽人族",
        "name_en": "Orc",
        "faction_tendency": "iron_forge_alliance",
        "racial_talent": "战怒（攻击+5%，受伤时攻速+10%）",
        "available_classes": ["warrior", "monk"],
        "stat_bonus": {"attack": 0.05},
        "height_range": "1.90-2.20m",
        "description": "兽人族高大魁梧，獠牙锐利，天生的战争机器。"
    },
    "star_fallen": {
        "name": "星陨族",
        "name_en": "Star Fallen",
        "faction_tendency": "star_fallen_tribe",
        "racial_talent": "星核共鸣（星穹技能+8%，采集+5%）",
        "available_classes": ["warrior", "paladin", "assassin", "mage", "priest", "ranger", "monk", "shadow_mage", "necromancer", "astrologer"],
        "stat_bonus": {"magic_attack": 0.08},
        "height_range": "1.75-1.95m",
        "description": "星陨族身带星核纹路，琥珀色眼瞳，与星穹之力有天然共鸣。"
    }
}

# ============================================================
# CLASSES - 10 Classes
# ============================================================
CLASSES = {
    "warrior": {
        "name": "战士",
        "name_en": "Warrior",
        "role": ["tank", "melee_dps"],
        "weapons": ["双手剑", "剑盾", "双手斧"],
        "resource": "怒气",
        "description": "近身肉搏，攻守兼备，重量感十足",
        "base_stats": {"hp": 150, "mp": 30, "attack": 15, "defense": 12, "magic_attack": 3, "magic_defense": 5, "speed": 8},
        "talent_branches": ["guardian", "fury", "arms"],
        "skills": [
            {"id": "heroic_strike", "name": "英勇打击", "type": "active", "damage": 25, "cost": 15, "cooldown": 3, "description": "消耗怒气，造成高额物理伤害"},
            {"id": "whirlwind", "name": "旋风斩", "type": "active", "damage": 18, "cost": 20, "cooldown": 5, "description": "AOE旋转攻击，命中越多怒气回复越多", "aoe": True},
            {"id": "shield_wall", "name": "盾墙", "type": "active", "damage": 0, "cost": 25, "cooldown": 15, "description": "举盾格挡所有伤害5秒", "buff": "shield"},
            {"id": "execute", "name": "斩杀", "type": "active", "damage": 50, "cost": 30, "cooldown": 8, "description": "目标血量低于20%时可释放，一击致命"},
            {"id": "battle_shout", "name": "战吼", "type": "active", "damage": 0, "cost": 10, "cooldown": 20, "description": "群体增益，提升攻击力10%", "buff": "attack_up"},
            {"id": "unyielding", "name": "不屈意志", "type": "passive", "damage": 0, "cost": 0, "cooldown": 0, "description": "生命低于30%时，防御提升25%"}
        ]
    },
    "paladin": {
        "name": "圣骑士",
        "name_en": "Paladin",
        "role": ["tank", "healer", "melee_dps"],
        "weapons": ["双手锤", "剑盾", "权杖"],
        "resource": "圣光值",
        "description": "攻防一体，兼具治疗与惩戒能力",
        "base_stats": {"hp": 140, "mp": 60, "attack": 12, "defense": 10, "magic_attack": 10, "magic_defense": 8, "speed": 7},
        "talent_branches": ["protection", "holy", "retribution"],
        "skills": [
            {"id": "holy_strike", "name": "圣光打击", "type": "active", "damage": 20, "cost": 12, "cooldown": 3, "description": "以圣光之力攻击敌人"},
            {"id": "holy_shield", "name": "圣光护盾", "type": "active", "damage": 0, "cost": 20, "cooldown": 10, "description": "为自身施加圣光护盾", "buff": "holy_shield"},
            {"id": "lay_on_hands", "name": "圣疗术", "type": "active", "damage": -40, "cost": 30, "cooldown": 15, "description": "强大的治疗技能", "heal": True},
            {"id": "judgment", "name": "审判", "type": "active", "damage": 35, "cost": 25, "cooldown": 8, "description": "圣光审判，对暗影系增伤50%"},
            {"id": "divine_protection", "name": "神圣守护", "type": "active", "damage": 0, "cost": 35, "cooldown": 30, "description": "无敌3秒", "buff": "invincible"},
            {"id": "holy_aura", "name": "圣光光环", "type": "passive", "damage": 0, "cost": 0, "cooldown": 0, "description": "持续为周围队友恢复生命"}
        ]
    },
    "assassin": {
        "name": "刺客",
        "name_en": "Assassin",
        "role": ["melee_dps"],
        "weapons": ["双匕首", "飞刀"],
        "resource": "连击点",
        "description": "暗影潜行，高爆发，操作上限极高",
        "base_stats": {"hp": 90, "mp": 40, "attack": 18, "defense": 5, "magic_attack": 5, "magic_defense": 4, "speed": 15},
        "talent_branches": ["assassination", "combat", "subtlety"],
        "skills": [
            {"id": "backstab", "name": "背刺", "type": "active", "damage": 30, "cost": 15, "cooldown": 4, "description": "从背后攻击，暴击率翻倍"},
            {"id": "stealth", "name": "潜行", "type": "active", "damage": 0, "cost": 10, "cooldown": 12, "description": "进入潜行状态", "buff": "stealth"},
            {"id": "blade_flurry", "name": "剑刃乱舞", "type": "active", "damage": 22, "cost": 20, "cooldown": 6, "description": "快速连击周围敌人", "aoe": True},
            {"id": "eviscerate", "name": "剔骨", "type": "active", "damage": 45, "cost": 30, "cooldown": 8, "description": "消耗连击点的终结技"},
            {"id": "shadow_step", "name": "暗影步", "type": "active", "damage": 15, "cost": 10, "cooldown": 10, "description": "瞬移到目标背后"},
            {"id": "lethality", "name": "致命", "type": "passive", "damage": 0, "cost": 0, "cooldown": 0, "description": "暴击伤害提升30%"}
        ]
    },
    "mage": {
        "name": "法师",
        "name_en": "Mage",
        "role": ["ranged_dps"],
        "weapons": ["法杖", "星杖"],
        "resource": "法力",
        "description": "远程施法，高AOE伤害，脆皮高输出",
        "base_stats": {"hp": 70, "mp": 120, "attack": 3, "defense": 3, "magic_attack": 20, "magic_defense": 8, "speed": 9},
        "talent_branches": ["fire", "frost", "star_dome"],
        "skills": [
            {"id": "fireball", "name": "火球术", "type": "active", "damage": 28, "cost": 15, "cooldown": 3, "description": "发射火球攻击敌人"},
            {"id": "blizzard", "name": "暴风雪", "type": "active", "damage": 20, "cost": 25, "cooldown": 8, "description": "召唤暴风雪覆盖区域", "aoe": True},
            {"id": "ice_barrier", "name": "寒冰屏障", "type": "active", "damage": 0, "cost": 20, "cooldown": 15, "description": "冰盾吸收伤害", "buff": "ice_shield"},
            {"id": "star_burst", "name": "星爆术", "type": "active", "damage": 40, "cost": 35, "cooldown": 10, "description": "释放星穹能量爆发"},
            {"id": "blink", "name": "闪现", "type": "active", "damage": 0, "cost": 10, "cooldown": 12, "description": "瞬间移动短距离"},
            {"id": "arcane_intellect", "name": "奥术智慧", "type": "passive", "damage": 0, "cost": 0, "cooldown": 0, "description": "魔法攻击力提升10%"}
        ]
    },
    "priest": {
        "name": "祭司",
        "name_en": "Priest",
        "role": ["healer", "ranged_dps"],
        "weapons": ["权杖", "圣典"],
        "resource": "信仰之力",
        "description": "后排治疗/辅助，可切换暗影输出",
        "base_stats": {"hp": 80, "mp": 110, "attack": 3, "defense": 4, "magic_attack": 16, "magic_defense": 10, "speed": 8},
        "talent_branches": ["holy", "discipline", "shadow"],
        "skills": [
            {"id": "heal", "name": "治疗术", "type": "active", "damage": -35, "cost": 15, "cooldown": 3, "description": "恢复目标大量生命值", "heal": True},
            {"id": "renew", "name": "恢复", "type": "active", "damage": -20, "cost": 10, "cooldown": 5, "description": "持续恢复生命", "heal": True},
            {"id": "power_word_shield", "name": "真言术·盾", "type": "active", "damage": 0, "cost": 20, "cooldown": 8, "description": "为目标施加吸收盾", "buff": "absorb_shield"},
            {"id": "shadow_word_pain", "name": "暗影词术·痛", "type": "active", "damage": 25, "cost": 15, "cooldown": 4, "description": "对敌人施加暗影DOT"},
            {"id": "resurrection", "name": "复活", "type": "active", "damage": 0, "cost": 50, "cooldown": 60, "description": "复活一名死亡队友"},
            {"id": "inner_fire", "name": "心灵之火", "type": "passive", "damage": 0, "cost": 0, "cooldown": 0, "description": "精神力提升治疗效果15%"}
        ]
    },
    "ranger": {
        "name": "游侠",
        "name_en": "Ranger",
        "role": ["ranged_dps"],
        "weapons": ["长弓", "弩", "星弓"],
        "resource": "集中值",
        "description": "远程物理输出，可携带战宠辅助",
        "base_stats": {"hp": 90, "mp": 50, "attack": 16, "defense": 6, "magic_attack": 5, "magic_defense": 5, "speed": 13},
        "talent_branches": ["marksmanship", "survival", "beast_mastery"],
        "skills": [
            {"id": "aimed_shot", "name": "瞄准射击", "type": "active", "damage": 30, "cost": 15, "cooldown": 4, "description": "精准射击造成高伤害"},
            {"id": "multi_shot", "name": "多重射击", "type": "active", "damage": 18, "cost": 20, "cooldown": 6, "description": "同时射出多支箭矢", "aoe": True},
            {"id": "trap", "name": "陷阱", "type": "active", "damage": 15, "cost": 15, "cooldown": 10, "description": "放置陷阱减速敌人"},
            {"id": "rapid_fire", "name": "急速射击", "type": "active", "damage": 35, "cost": 25, "cooldown": 12, "description": "连续快速射击"},
            {"id": "disengage", "name": "脱离", "type": "active", "damage": 0, "cost": 10, "cooldown": 15, "description": "向后跳跃拉开距离"},
            {"id": "eagle_eye", "name": "鹰眼", "type": "passive", "damage": 0, "cost": 0, "cooldown": 0, "description": "命中率和暴击率提升5%"}
        ]
    },
    "monk": {
        "name": "武僧",
        "name_en": "Monk",
        "role": ["melee_dps", "tank", "healer"],
        "weapons": ["拳套", "棍棒"],
        "resource": "气",
        "description": "暗黑武侠核心职业，拳脚连招，招式华丽",
        "base_stats": {"hp": 110, "mp": 60, "attack": 14, "defense": 8, "magic_attack": 8, "magic_defense": 7, "speed": 12},
        "talent_branches": ["brewmaster", "windwalker", "mistweaver"],
        "skills": [
            {"id": "tiger_palm", "name": "虎掌", "type": "active", "damage": 22, "cost": 10, "cooldown": 2, "description": "快速掌击"},
            {"id": "rising_sun_kick", "name": "旭日东升踢", "type": "active", "damage": 30, "cost": 20, "cooldown": 6, "description": "强力踢击"},
            {"id": "keg_smash", "name": "醉酒猛击", "type": "active", "damage": 18, "cost": 15, "cooldown": 5, "description": "醉拳攻击减速敌人", "aoe": True},
            {"id": "chi_wave", "name": "真气波", "type": "active", "damage": 25, "cost": 15, "cooldown": 8, "description": "释放真气治疗或伤害"},
            {"id": "fortifying_brew", "name": "壮胆酒", "type": "active", "damage": 0, "cost": 20, "cooldown": 20, "description": "减伤20%持续10秒", "buff": "damage_reduction"},
            {"id": "inner_peace", "name": "内心宁静", "type": "passive", "damage": 0, "cost": 0, "cooldown": 0, "description": "闪避率提升10%"}
        ]
    },
    "shadow_mage": {
        "name": "暗影法师",
        "name_en": "Shadow Mage",
        "role": ["ranged_dps", "support"],
        "weapons": ["暗影法杖", "诅咒之书"],
        "resource": "暗影能量",
        "description": "DOT持续伤害+诅咒减益，暗黑风格浓郁",
        "base_stats": {"hp": 75, "mp": 100, "attack": 3, "defense": 4, "magic_attack": 18, "magic_defense": 7, "speed": 9},
        "talent_branches": ["affliction", "destruction", "curse"],
        "skills": [
            {"id": "shadow_bolt", "name": "暗影箭", "type": "active", "damage": 25, "cost": 12, "cooldown": 3, "description": "发射暗影能量箭"},
            {"id": "corruption", "name": "腐蚀术", "type": "active", "damage": 30, "cost": 15, "cooldown": 6, "description": "持续暗影伤害DOT"},
            {"id": "fear", "name": "恐惧", "type": "active", "damage": 0, "cost": 20, "cooldown": 15, "description": "使敌人恐惧4秒", "debuff": "fear"},
            {"id": "shadow_burst", "name": "暗影爆发", "type": "active", "damage": 40, "cost": 30, "cooldown": 10, "description": "引爆所有暗影印记"},
            {"id": "drain_life", "name": "生命汲取", "type": "active", "damage": 20, "cost": 15, "cooldown": 8, "description": "吸取敌人生命恢复自身"},
            {"id": "shadow_mastery", "name": "暗影精通", "type": "passive", "damage": 0, "cost": 0, "cooldown": 0, "description": "暗影伤害提升15%"}
        ]
    },
    "necromancer": {
        "name": "死灵师",
        "name_en": "Necromancer",
        "role": ["ranged_dps", "support"],
        "weapons": ["死灵之杖", "亡骨之书"],
        "resource": "亡灵之力",
        "description": "召唤流+暗黑系DOT，暗黑武侠中的邪道",
        "base_stats": {"hp": 80, "mp": 95, "attack": 3, "defense": 4, "magic_attack": 17, "magic_defense": 6, "speed": 8},
        "talent_branches": ["summoning", "bone", "plague"],
        "skills": [
            {"id": "summon_skeleton", "name": "召唤骷髅", "type": "active", "damage": 15, "cost": 20, "cooldown": 8, "description": "召唤骷髅士兵助战"},
            {"id": "bone_spear", "name": "骨矛", "type": "active", "damage": 28, "cost": 15, "cooldown": 4, "description": "投射骨矛穿透敌人"},
            {"id": "plague", "name": "瘟疫", "type": "active", "damage": 20, "cost": 20, "cooldown": 8, "description": "传播瘟疫伤害多个敌人", "aoe": True},
            {"id": "life_tap", "name": "生命分流", "type": "active", "damage": 0, "cost": 0, "cooldown": 10, "description": "消耗生命恢复法力"},
            {"id": "army_of_dead", "name": "亡灵大军", "type": "active", "damage": 35, "cost": 40, "cooldown": 30, "description": "召唤亡灵军团"},
            {"id": "death_pact", "name": "死亡契约", "type": "passive", "damage": 0, "cost": 0, "cooldown": 0, "description": "击杀时恢复10%生命"}
        ]
    },
    "astrologer": {
        "name": "星术师",
        "name_en": "Astrologer",
        "role": ["ranged_dps", "support"],
        "weapons": ["星盘", "星杖"],
        "resource": "星象",
        "description": "星穹特色核心职业，星象切换提供多样性",
        "base_stats": {"hp": 85, "mp": 105, "attack": 3, "defense": 4, "magic_attack": 19, "magic_defense": 9, "speed": 10},
        "talent_branches": ["star_burst", "star_blessing", "star_fate"],
        "skills": [
            {"id": "star_ray", "name": "星穹射线", "type": "active", "damage": 26, "cost": 12, "cooldown": 3, "description": "释放星穹能量射线"},
            {"id": "constellation_blast", "name": "星座爆发", "type": "active", "damage": 35, "cost": 25, "cooldown": 8, "description": "引爆星座能量"},
            {"id": "star_blessing", "name": "星象祝福", "type": "active", "damage": 0, "cost": 20, "cooldown": 12, "description": "为队友施加星象增益", "buff": "star_buff"},
            {"id": "fate_vision", "name": "命运预见", "type": "active", "damage": 0, "cost": 15, "cooldown": 15, "description": "预见攻击，闪避率大增", "buff": "fate_vision"},
            {"id": "celestial_storm", "name": "星穹风暴", "type": "active", "damage": 45, "cost": 40, "cooldown": 15, "description": "终极星穹AOE技能", "aoe": True},
            {"id": "star_affinity", "name": "星穹亲和", "type": "passive", "damage": 0, "cost": 0, "cooldown": 0, "description": "星穹技能效果提升12%"}
        ]
    }
}

# ============================================================
# FACTIONS
# ============================================================
FACTIONS = {
    "human_faction": {
        "name": "人族阵营",
        "ideology": "秩序、光明、守护",
        "races": ["human", "light_wing"],
        "territory": "圣光平原",
        "color": "#FFD700"
    },
    "fairy_faction": {
        "name": "仙族阵营",
        "ideology": "自然、智慧、平衡",
        "races": ["elf", "dwarf"],
        "territory": "银月森林/铁炉山脉",
        "color": "#00CED1"
    },
    "demon_faction": {
        "name": "魔族阵营",
        "ideology": "力量、自由、野心",
        "races": ["shadow_blade", "star_fallen", "orc"],
        "territory": "暗影峡谷/星陨荒漠",
        "color": "#8B008B"
    }
}

# ============================================================
# ZONES / GAME WORLD
# ============================================================
ZONES = {
    "holy_light_plains": {
        "name": "圣光平原",
        "name_en": "Holy Light Plains",
        "description": "地势开阔，绿草如茵，河流纵横，阳光充足",
        "level_range": [1, 20],
        "faction": "human_faction",
        "core_city": "圣光之城·奥伦",
        "color": "#FFD700",
        "bg_color": "#2d5a1e",
        "monsters": [
            {"name": "平原野狼", "level": 2, "hp": 30, "attack": 5, "defense": 2, "exp": 15, "gold": 5, "type": "normal"},
            {"name": "野猪", "level": 3, "hp": 40, "attack": 6, "defense": 3, "exp": 20, "gold": 8, "type": "normal"},
            {"name": "盗匪", "level": 5, "hp": 60, "attack": 8, "defense": 4, "exp": 30, "gold": 15, "type": "normal"},
            {"name": "暗影侦察兵", "level": 8, "hp": 100, "attack": 12, "defense": 6, "exp": 50, "gold": 25, "type": "elite"},
            {"name": "腐化树精", "level": 10, "hp": 200, "attack": 18, "defense": 10, "exp": 100, "gold": 50, "type": "elite"},
            {"name": "平原巨熊·古尔克", "level": 15, "hp": 500, "attack": 30, "defense": 15, "exp": 300, "gold": 150, "type": "boss"}
        ],
        "npcs": ["圣光塔守卫", "神殿祭司", "平原农夫", "城邦商人", "巡逻骑士"],
        "resources": ["铜矿", "草药", "普通木材"]
    },
    "shadow_canyon": {
        "name": "暗影峡谷",
        "name_en": "Shadow Canyon",
        "description": "阴暗潮湿，岩石嶙峋，终年不见阳光，紫黑色雾气弥漫",
        "level_range": [15, 35],
        "faction": "demon_faction",
        "core_city": "暗影之城·莫甘堡",
        "color": "#8B008B",
        "bg_color": "#1a0a2e",
        "monsters": [
            {"name": "暗影蝙蝠", "level": 15, "hp": 80, "attack": 14, "defense": 5, "exp": 45, "gold": 20, "type": "normal"},
            {"name": "影魔犬", "level": 18, "hp": 110, "attack": 18, "defense": 7, "exp": 60, "gold": 30, "type": "normal"},
            {"name": "堕落祭司", "level": 22, "hp": 150, "attack": 22, "defense": 10, "exp": 80, "gold": 40, "type": "normal"},
            {"name": "暗影执行者", "level": 25, "hp": 250, "attack": 30, "defense": 15, "exp": 150, "gold": 80, "type": "elite"},
            {"name": "深渊使者·卡洛斯", "level": 30, "hp": 800, "attack": 45, "defense": 25, "exp": 500, "gold": 250, "type": "boss"}
        ],
        "npcs": ["暗影祭司", "影刃刺客", "堕落学者", "黑市商人", "异端审判者"],
        "resources": ["暗铁矿", "毒草", "暗影木"]
    },
    "silver_moon_forest": {
        "name": "银月森林",
        "name_en": "Silver Moon Forest",
        "description": "古木参天，溪流潺潺，林间萤火虫与星核光点漂浮",
        "level_range": [20, 40],
        "faction": "fairy_faction",
        "core_city": "银月城·塞伦迪尔",
        "color": "#C0C0C0",
        "bg_color": "#0d3b2e",
        "monsters": [
            {"name": "森林蜘蛛", "level": 20, "hp": 100, "attack": 16, "defense": 8, "exp": 55, "gold": 25, "type": "normal"},
            {"name": "暗夜狼人", "level": 24, "hp": 140, "attack": 22, "defense": 10, "exp": 75, "gold": 35, "type": "normal"},
            {"name": "腐化精灵", "level": 28, "hp": 180, "attack": 26, "defense": 12, "exp": 95, "gold": 45, "type": "normal"},
            {"name": "古树守卫", "level": 32, "hp": 350, "attack": 35, "defense": 20, "exp": 200, "gold": 100, "type": "elite"},
            {"name": "月影之主·赛勒妮", "level": 38, "hp": 1200, "attack": 55, "defense": 30, "exp": 800, "gold": 400, "type": "boss"}
        ],
        "npcs": ["精灵守护者", "月光祭司", "林间猎人", "魔法学徒", "树精长老"],
        "resources": ["精灵木", "月光花", "银矿"]
    },
    "iron_forge_mountains": {
        "name": "铁炉山脉",
        "name_en": "Iron Forge Mountains",
        "description": "山峦险峻，火山林立，烟雾缭绕，岩浆河流穿行其间",
        "level_range": [30, 50],
        "faction": "fairy_faction",
        "core_city": "铁炉之城·卡兹拉克",
        "color": "#FF6347",
        "bg_color": "#3d1c02",
        "monsters": [
            {"name": "熔岩蜥蜴", "level": 30, "hp": 160, "attack": 28, "defense": 15, "exp": 100, "gold": 50, "type": "normal"},
            {"name": "石化傀儡", "level": 35, "hp": 220, "attack": 32, "defense": 22, "exp": 130, "gold": 65, "type": "normal"},
            {"name": "矿洞蝎王", "level": 40, "hp": 300, "attack": 40, "defense": 25, "exp": 180, "gold": 90, "type": "elite"},
            {"name": "熔岩巨人", "level": 45, "hp": 500, "attack": 50, "defense": 30, "exp": 300, "gold": 150, "type": "elite"},
            {"name": "铁炉之王·格鲁莫斯", "level": 48, "hp": 1800, "attack": 70, "defense": 40, "exp": 1200, "gold": 600, "type": "boss"}
        ],
        "npcs": ["矮人锻造师", "矿工头领", "兽人战士", "蒸汽工程师", "酒馆老板"],
        "resources": ["秘银矿", "火焰花", "精钢"]
    },
    "star_fallen_desert": {
        "name": "星陨荒漠",
        "name_en": "Star Fallen Desert",
        "description": "黄沙漫天，遍布星核碎片与古老遗迹，气候恶劣",
        "level_range": [40, 60],
        "faction": "demon_faction",
        "core_city": "星陨之城·泽拉图斯",
        "color": "#DAA520",
        "bg_color": "#4a3b1f",
        "monsters": [
            {"name": "沙漠蝎", "level": 40, "hp": 250, "attack": 35, "defense": 20, "exp": 150, "gold": 75, "type": "normal"},
            {"name": "流沙巨虫", "level": 45, "hp": 350, "attack": 42, "defense": 25, "exp": 200, "gold": 100, "type": "normal"},
            {"name": "星核傀儡", "level": 50, "hp": 500, "attack": 55, "defense": 30, "exp": 300, "gold": 150, "type": "elite"},
            {"name": "沙暴元素", "level": 55, "hp": 700, "attack": 65, "defense": 35, "exp": 450, "gold": 225, "type": "elite"},
            {"name": "远古守卫·安克拉", "level": 58, "hp": 2500, "attack": 85, "defense": 50, "exp": 1500, "gold": 750, "type": "boss"}
        ],
        "npcs": ["部落勇士", "占星术士", "沙漠商旅", "遗迹守卫", "驯兽师"],
        "resources": ["星铁矿", "星核碎片", "仙人掌"]
    },
    "star_dome_hub": {
        "name": "星穹枢纽",
        "name_en": "Star Dome Hub",
        "description": "位于大陆中心，地势平缓，四通八达，全服交汇核心",
        "level_range": [1, 80],
        "faction": "neutral",
        "core_city": "星穹广场",
        "color": "#00BFFF",
        "bg_color": "#1a1a3e",
        "monsters": [],
        "npcs": ["跨族商人", "中立酒馆老板娘玛莎", "情报贩子", "竞技场裁判", "月老", "附魔师"],
        "resources": []
    },
    "wind_whisper_prairie": {
        "name": "风语草原",
        "name_en": "Wind Whisper Prairie",
        "description": "温和的草原，适合10-20级玩家升级",
        "level_range": [10, 20],
        "faction": "neutral",
        "core_city": "",
        "color": "#90EE90",
        "bg_color": "#3d6b35",
        "monsters": [
            {"name": "草原兔", "level": 10, "hp": 50, "attack": 8, "defense": 3, "exp": 25, "gold": 10, "type": "normal"},
            {"name": "草原狼", "level": 12, "hp": 70, "attack": 10, "defense": 5, "exp": 35, "gold": 15, "type": "normal"},
            {"name": "风语鹰", "level": 15, "hp": 90, "attack": 14, "defense": 6, "exp": 50, "gold": 25, "type": "normal"},
            {"name": "草原王蛇", "level": 18, "hp": 150, "attack": 20, "defense": 8, "exp": 80, "gold": 40, "type": "elite"}
        ],
        "npcs": ["流浪猎人", "草药师"],
        "resources": ["草药", "野花"]
    },
    "frozen_canyon": {
        "name": "冰封峡谷",
        "name_en": "Frozen Canyon",
        "description": "冰雪覆盖，30-40级挑战区",
        "level_range": [30, 45],
        "faction": "neutral",
        "core_city": "",
        "color": "#87CEEB",
        "bg_color": "#1a3a4a",
        "monsters": [
            {"name": "冰霜狼", "level": 30, "hp": 180, "attack": 25, "defense": 15, "exp": 90, "gold": 45, "type": "normal"},
            {"name": "冰元素", "level": 35, "hp": 250, "attack": 32, "defense": 20, "exp": 130, "gold": 65, "type": "normal"},
            {"name": "雪人勇士", "level": 38, "hp": 350, "attack": 40, "defense": 25, "exp": 180, "gold": 90, "type": "elite"},
            {"name": "冰霜古龙", "level": 42, "hp": 1500, "attack": 60, "defense": 35, "exp": 800, "gold": 400, "type": "boss"}
        ],
        "npcs": ["冰霜猎人"],
        "resources": ["冰晶", "寒铁矿"]
    },
    "abyss_rift": {
        "name": "深渊裂隙",
        "name_en": "Abyss Rift",
        "description": "大陆最深处，影魔封印所在地，黑暗笼罩，地表扭曲",
        "level_range": [70, 80],
        "faction": "neutral",
        "core_city": "",
        "color": "#4B0082",
        "bg_color": "#0a0a1a",
        "monsters": [
            {"name": "深渊小鬼", "level": 70, "hp": 800, "attack": 80, "defense": 45, "exp": 600, "gold": 300, "type": "normal"},
            {"name": "影魔精锐", "level": 73, "hp": 1200, "attack": 95, "defense": 55, "exp": 900, "gold": 450, "type": "elite"},
            {"name": "深渊守卫", "level": 76, "hp": 2000, "attack": 120, "defense": 70, "exp": 1500, "gold": 750, "type": "elite"},
            {"name": "深渊之主·卡尔萨斯", "level": 80, "hp": 10000, "attack": 200, "defense": 100, "exp": 10000, "gold": 5000, "type": "world_boss"}
        ],
        "npcs": ["封印守卫残影"],
        "resources": ["暗金矿", "深渊精华"]
    },
    "ancient_ruins": {
        "name": "远古星灵遗迹",
        "name_en": "Ancient Star Spirit Ruins",
        "description": "星灵族遗留的核心遗迹，星光笼罩，时空扭曲",
        "level_range": [55, 70],
        "faction": "neutral",
        "core_city": "",
        "color": "#E6E6FA",
        "bg_color": "#1a1a3e",
        "monsters": [
            {"name": "星灵残影", "level": 55, "hp": 600, "attack": 60, "defense": 35, "exp": 400, "gold": 200, "type": "normal"},
            {"name": "远古机关守卫", "level": 60, "hp": 900, "attack": 75, "defense": 45, "exp": 600, "gold": 300, "type": "elite"},
            {"name": "时空裂隙元素", "level": 65, "hp": 1500, "attack": 90, "defense": 55, "exp": 1000, "gold": 500, "type": "elite"},
            {"name": "星灵大祭司·伊瑟拉之影", "level": 68, "hp": 3000, "attack": 110, "defense": 65, "exp": 2000, "gold": 1000, "type": "boss"}
        ],
        "npcs": ["星灵残影NPC", "记忆碎片"],
        "resources": ["星核精华", "远古合金"]
    }
}

# ============================================================
# EQUIPMENT TEMPLATES
# ============================================================
EQUIPMENT_QUALITIES = {
    "common": {"name": "普通", "color": "#FFFFFF", "stat_multiplier": 1.0, "affix_count": 0},
    "uncommon": {"name": "优秀", "color": "#1EFF00", "stat_multiplier": 1.3, "affix_count": 1},
    "rare": {"name": "精良", "color": "#0070DD", "stat_multiplier": 1.6, "affix_count": 2},
    "epic": {"name": "史诗", "color": "#A335EE", "stat_multiplier": 2.0, "affix_count": 3},
    "legendary": {"name": "传说", "color": "#FF8000", "stat_multiplier": 2.5, "affix_count": 4},
    "artifact": {"name": "神器", "color": "#E6CC80", "stat_multiplier": 3.0, "affix_count": 5}
}

EQUIPMENT_SLOTS = [
    "helmet", "shoulder", "chest", "bracer", "gloves",
    "belt", "legs", "boots", "main_weapon", "off_hand",
    "necklace", "ring1", "ring2", "cloak", "star_core"
]

EQUIPMENT_SLOT_NAMES = {
    "helmet": "头盔", "shoulder": "肩甲", "chest": "胸甲",
    "bracer": "护腕", "gloves": "手套", "belt": "腰带",
    "legs": "腿甲", "boots": "鞋子", "main_weapon": "主武器",
    "off_hand": "副手", "necklace": "项链", "ring1": "戒指1",
    "ring2": "戒指2", "cloak": "披风", "star_core": "星穹核心"
}

EQUIPMENT_TEMPLATES = [
    {"name": "学徒之剑", "slot": "main_weapon", "quality": "common", "level_req": 1, "attack_bonus": 5, "description": "新手用剑"},
    {"name": "铜盾", "slot": "off_hand", "quality": "common", "level_req": 1, "defense_bonus": 3, "description": "基础铜盾"},
    {"name": "布甲上衣", "slot": "chest", "quality": "common", "level_req": 1, "defense_bonus": 3, "hp_bonus": 10, "description": "基础布甲"},
    {"name": "学徒法杖", "slot": "main_weapon", "quality": "common", "level_req": 1, "magic_attack_bonus": 5, "description": "新手法杖"},
    {"name": "猎人之弓", "slot": "main_weapon", "quality": "common", "level_req": 1, "attack_bonus": 4, "speed_bonus": 1, "description": "基础猎弓"},
    {"name": "圣光之剑", "slot": "main_weapon", "quality": "uncommon", "level_req": 10, "attack_bonus": 12, "description": "散发圣光的利剑"},
    {"name": "暗影匕首", "slot": "main_weapon", "quality": "uncommon", "level_req": 10, "attack_bonus": 10, "speed_bonus": 2, "crit_rate_bonus": 0.03, "description": "暗影附着的匕首"},
    {"name": "星穹法杖", "slot": "main_weapon", "quality": "rare", "level_req": 20, "magic_attack_bonus": 18, "mp_bonus": 20, "description": "蕴含星穹之力的法杖"},
    {"name": "铁炉战锤", "slot": "main_weapon", "quality": "rare", "level_req": 25, "attack_bonus": 20, "defense_bonus": 5, "description": "矮人锻造的精良战锤"},
    {"name": "银月之弓", "slot": "main_weapon", "quality": "rare", "level_req": 25, "attack_bonus": 16, "speed_bonus": 3, "crit_rate_bonus": 0.05, "description": "精灵工匠的杰作"},
    {"name": "圣光守护者胸甲", "slot": "chest", "quality": "epic", "level_req": 40, "defense_bonus": 25, "hp_bonus": 50, "magic_defense_bonus": 15, "description": "圣骑士专属史诗胸甲"},
    {"name": "深渊之刃", "slot": "main_weapon", "quality": "legendary", "level_req": 60, "attack_bonus": 45, "crit_rate_bonus": 0.08, "special_effect": "攻击时10%概率造成额外暗影伤害", "description": "深渊中铸造的传说武器"},
    {"name": "星穹之心", "slot": "star_core", "quality": "legendary", "level_req": 50, "magic_attack_bonus": 30, "hp_bonus": 100, "mp_bonus": 50, "special_effect": "星穹技能伤害+15%", "description": "蕴含星穹原初之力的核心"},
    {"name": "伊瑟拉之泪", "slot": "necklace", "quality": "legendary", "level_req": 65, "magic_attack_bonus": 25, "magic_defense_bonus": 20, "special_effect": "治疗效果+20%", "description": "大祭司伊瑟拉的遗物"},
    {"name": "深渊之主·卡尔萨斯的战戟", "slot": "main_weapon", "quality": "artifact", "level_req": 78, "attack_bonus": 80, "magic_attack_bonus": 40, "crit_rate_bonus": 0.1, "special_effect": "改变普攻为暗影形态，每次攻击额外造成目标最大生命5%的伤害", "description": "深渊之主的神器战戟，蕴含毁灭一切的力量"}
]

# ============================================================
# PET TEMPLATES
# ============================================================
PET_TEMPLATES = [
    {"species": "flame_lion", "name": "炎狮", "pet_type": "strength", "quality": "common", "base_hp": 40, "base_attack": 8, "base_defense": 4, "base_speed": 6, "growth_rate": 1.0, "description": "火焰之力的幼狮"},
    {"species": "rock_turtle", "name": "岩甲龟", "pet_type": "defense", "quality": "common", "base_hp": 60, "base_attack": 3, "base_defense": 10, "base_speed": 3, "growth_rate": 1.0, "description": "坚硬如岩的防御型宠物"},
    {"species": "wind_fox", "name": "风狐", "pet_type": "agility", "quality": "common", "base_hp": 35, "base_attack": 6, "base_defense": 3, "base_speed": 10, "growth_rate": 1.0, "description": "风之精灵，速度极快"},
    {"species": "holy_crane", "name": "仙鹤", "pet_type": "healing", "quality": "common", "base_hp": 45, "base_attack": 4, "base_defense": 5, "base_speed": 7, "growth_rate": 1.0, "description": "能为主人恢复生命的灵鹤"},
    {"species": "shadow_wolf", "name": "暗影狼", "pet_type": "strength", "quality": "rare", "base_hp": 50, "base_attack": 12, "base_defense": 5, "base_speed": 9, "growth_rate": 1.3, "description": "暗影中的猎手"},
    {"species": "thunder_eagle", "name": "雷鹰", "pet_type": "strength", "quality": "rare", "base_hp": 45, "base_attack": 11, "base_defense": 4, "base_speed": 12, "growth_rate": 1.3, "description": "雷电交织的猛禽"},
    {"species": "iron_bear", "name": "铁壁熊", "pet_type": "defense", "quality": "rare", "base_hp": 80, "base_attack": 7, "base_defense": 14, "base_speed": 4, "growth_rate": 1.3, "description": "铁甲般坚固的战熊"},
    {"species": "moon_rabbit", "name": "月兔", "pet_type": "agility", "quality": "rare", "base_hp": 40, "base_attack": 5, "base_defense": 4, "base_speed": 14, "growth_rate": 1.3, "description": "月光下灵动的精灵兔"},
    {"species": "holy_deer", "name": "圣光鹿", "pet_type": "healing", "quality": "rare", "base_hp": 55, "base_attack": 5, "base_defense": 8, "base_speed": 8, "growth_rate": 1.3, "description": "能散发圣光治愈之力的神鹿"},
    {"species": "star_spirit", "name": "星穹精灵", "pet_type": "star_dome", "quality": "epic", "base_hp": 60, "base_attack": 14, "base_defense": 8, "base_speed": 10, "growth_rate": 1.6, "description": "由星穹之力凝聚的精灵"},
    {"species": "void_jellyfish", "name": "虚空水母", "pet_type": "star_dome", "quality": "epic", "base_hp": 55, "base_attack": 16, "base_defense": 6, "base_speed": 8, "growth_rate": 1.6, "description": "漂浮在虚空中的神秘水母"},
    {"species": "soul_bat", "name": "噬魂蝙蝠", "pet_type": "shadow", "quality": "epic", "base_hp": 50, "base_attack": 18, "base_defense": 5, "base_speed": 11, "growth_rate": 1.6, "description": "能吞噬灵魂的暗影蝙蝠"},
    {"species": "shadow_dragon", "name": "暗影龙", "pet_type": "shadow", "quality": "legendary", "base_hp": 100, "base_attack": 25, "base_defense": 15, "base_speed": 12, "growth_rate": 2.0, "description": "暗影深处诞生的幼龙"},
    {"species": "star_phoenix", "name": "星陨凤凰", "pet_type": "star_dome", "quality": "legendary", "base_hp": 90, "base_attack": 22, "base_defense": 12, "base_speed": 14, "growth_rate": 2.0, "description": "星穹之力孕育的凤凰"},
    {"species": "life_treant", "name": "生命树精", "pet_type": "healing", "quality": "legendary", "base_hp": 120, "base_attack": 10, "base_defense": 20, "base_speed": 5, "growth_rate": 2.0, "description": "远古生命之树的守护精灵"},
    {"species": "star_qilin", "name": "星穹麒麟", "pet_type": "star_dome", "quality": "divine", "base_hp": 150, "base_attack": 30, "base_defense": 25, "base_speed": 18, "growth_rate": 2.5, "description": "神兽·全队星穹技能+15%"},
    {"species": "abyss_dragon", "name": "深渊巨龙", "pet_type": "shadow", "quality": "divine", "base_hp": 180, "base_attack": 35, "base_defense": 20, "base_speed": 15, "growth_rate": 2.5, "description": "神兽·暗影伤害+20%，恐惧光环"},
    {"species": "holy_phoenix", "name": "圣光凤凰", "pet_type": "healing", "quality": "divine", "base_hp": 140, "base_attack": 20, "base_defense": 22, "base_speed": 16, "growth_rate": 2.5, "description": "神兽·死亡后自动复活1次"}
]

# ============================================================
# MOUNT TEMPLATES
# ============================================================
MOUNT_TEMPLATES = [
    {"name": "棕色战马", "mount_type": "brown_horse", "category": "land", "quality": "common", "speed_bonus": 0.6, "description": "基础陆地坐骑"},
    {"name": "灰狼", "mount_type": "gray_wolf", "category": "land", "quality": "common", "speed_bonus": 0.6, "description": "敏捷的灰狼坐骑"},
    {"name": "圣光战马", "mount_type": "holy_horse", "category": "land", "quality": "rare", "speed_bonus": 0.8, "description": "圣光粒子拖尾"},
    {"name": "暗影狼骑", "mount_type": "shadow_wolf", "category": "land", "quality": "rare", "speed_bonus": 0.8, "description": "暗影雾气环绕"},
    {"name": "铁炉蒸汽车", "mount_type": "steam_car", "category": "land", "quality": "rare", "speed_bonus": 0.8, "description": "矮人工程杰作，蒸汽排放"},
    {"name": "荒漠巨蝎", "mount_type": "desert_scorpion", "category": "land", "quality": "epic", "speed_bonus": 1.0, "description": "沙尘飞扬的巨蝎"},
    {"name": "暗黑战狮", "mount_type": "dark_lion", "category": "land", "quality": "epic", "speed_bonus": 1.0, "description": "暗黑武侠风格战狮"},
    {"name": "星穹独角兽", "mount_type": "star_unicorn", "category": "land", "quality": "legendary", "speed_bonus": 1.2, "description": "星光粒子环绕"},
    {"name": "狮鹫", "mount_type": "griffin", "category": "flying", "quality": "rare", "speed_bonus": 0.8, "description": "经典飞行坐骑"},
    {"name": "星穹飞龙", "mount_type": "star_dragon", "category": "flying", "quality": "epic", "speed_bonus": 1.0, "description": "星光翅膀特效"},
    {"name": "凤凰", "mount_type": "phoenix", "category": "flying", "quality": "legendary", "speed_bonus": 1.2, "description": "火焰拖尾+重生特效"},
    {"name": "御剑飞行", "mount_type": "sword_ride", "category": "flying", "quality": "epic", "speed_bonus": 1.0, "description": "武侠风格，站立在剑上飞行"},
    {"name": "海龟", "mount_type": "sea_turtle", "category": "water", "quality": "rare", "speed_bonus": 0.8, "description": "水上漂浮+水下潜行"},
    {"name": "幽灵船", "mount_type": "ghost_ship", "category": "water", "quality": "epic", "speed_bonus": 1.0, "description": "幽灵光效"},
    {"name": "深渊噩梦马", "mount_type": "nightmare_horse", "category": "land", "quality": "legendary", "speed_bonus": 1.2, "description": "暗影火焰蹄印"},
    {"name": "虚空鲲鹏", "mount_type": "void_roc", "category": "flying", "quality": "divine", "speed_bonus": 1.5, "description": "神级·最快飞行速度+特殊特效"}
]

# ============================================================
# QUEST TEMPLATES
# ============================================================
QUEST_TEMPLATES = {
    "main": [
        {"quest_id": "main_001", "name": "命运之夜·觉醒", "chapter": "序章", "level_req": 1, "zone": "holy_light_plains",
         "description": "你在一个平凡的夜晚觉醒了沉睡的星穹之力...",
         "objectives": [{"type": "talk", "target": "神殿祭司", "count": 1}],
         "rewards": {"exp": 50, "gold": 20, "items": ["学徒之剑"]},
         "next_quest": "main_002"},
        {"quest_id": "main_002", "name": "初识伙伴", "chapter": "第一章", "level_req": 3, "zone": "holy_light_plains",
         "description": "圣光联盟的莉娅丝邀请你前往圣光塔了解星穹之力。",
         "objectives": [{"type": "talk", "target": "莉娅丝", "count": 1}, {"type": "kill", "target": "平原野狼", "count": 5}],
         "rewards": {"exp": 100, "gold": 50, "items": []},
         "next_quest": "main_003"},
        {"quest_id": "main_003", "name": "选择阵营", "chapter": "第一章", "level_req": 5, "zone": "holy_light_plains",
         "description": "是时候选择你的立场了。三大阵营各有信仰，你将为谁而战？",
         "objectives": [{"type": "choice", "target": "阵营选择", "count": 1}],
         "rewards": {"exp": 200, "gold": 100, "items": []},
         "next_quest": "main_004"},
        {"quest_id": "main_004", "name": "星核试炼", "chapter": "第二章", "level_req": 15, "zone": "holy_light_plains",
         "description": "完成阵营试炼，证明你配得上星穹之力。",
         "objectives": [{"type": "kill", "target": "腐化树精", "count": 3}, {"type": "collect", "target": "星核碎片", "count": 5}],
         "rewards": {"exp": 500, "gold": 200, "items": ["圣光之剑"]},
         "next_quest": "main_005"},
        {"quest_id": "main_005", "name": "暗影初现", "chapter": "第三章", "level_req": 25, "zone": "shadow_canyon",
         "description": "暗影教派的阴谋浮出水面，前往暗影峡谷调查。",
         "objectives": [{"type": "kill", "target": "暗影执行者", "count": 5}, {"type": "explore", "target": "暗影祭坛", "count": 1}],
         "rewards": {"exp": 1000, "gold": 500, "items": []},
         "next_quest": "main_006"},
        {"quest_id": "main_006", "name": "银月之殇", "chapter": "第四章", "level_req": 35, "zone": "silver_moon_forest",
         "description": "影魔入侵银月森林！精灵族请求你的援助。",
         "objectives": [{"type": "kill", "target": "腐化精灵", "count": 10}, {"type": "talk", "target": "精灵守护者·艾琳娜", "count": 1}],
         "rewards": {"exp": 2000, "gold": 800, "items": ["星穹法杖"]},
         "next_quest": "main_007"},
        {"quest_id": "main_007", "name": "铁炉危机", "chapter": "第五章", "level_req": 45, "zone": "iron_forge_mountains",
         "description": "铁炉山脉的矿脉被暗影力量污染，矮人王国告急。",
         "objectives": [{"type": "kill", "target": "熔岩巨人", "count": 5}, {"type": "collect", "target": "净化之水", "count": 10}],
         "rewards": {"exp": 3000, "gold": 1200, "items": ["铁炉战锤"]},
         "next_quest": "main_008"},
        {"quest_id": "main_008", "name": "远古之路", "chapter": "第六章", "level_req": 50, "zone": "ancient_ruins",
         "description": "探索远古星灵遗迹，寻找对抗深渊之主的关键。",
         "objectives": [{"type": "explore", "target": "星灵殿堂", "count": 1}, {"type": "kill", "target": "远古机关守卫", "count": 8}],
         "rewards": {"exp": 5000, "gold": 2000, "items": ["星穹之心"]},
         "next_quest": "main_009"},
        {"quest_id": "main_009", "name": "势力会战", "chapter": "第七章", "level_req": 55, "zone": "star_dome_hub",
         "description": "四大势力在星穹枢纽进行会谈，然而暗影教派暗中破坏...",
         "objectives": [{"type": "talk", "target": "各势力代表", "count": 4}, {"type": "kill", "target": "暗影间谍", "count": 3}],
         "rewards": {"exp": 6000, "gold": 2500, "items": []},
         "next_quest": "main_010"},
        {"quest_id": "main_010", "name": "黑暗降临", "chapter": "第八章", "level_req": 60, "zone": "star_fallen_desert",
         "description": "影魔大军全面入侵！整个大陆陷入危机。",
         "objectives": [{"type": "kill", "target": "影魔精锐", "count": 20}, {"type": "defend", "target": "星陨要塞", "count": 1}],
         "rewards": {"exp": 8000, "gold": 3000, "items": ["深渊之刃"]},
         "next_quest": "main_011"},
        {"quest_id": "main_011", "name": "联盟集结", "chapter": "第九章", "level_req": 65, "zone": "star_dome_hub",
         "description": "联合各方势力，组建讨伐深渊之主的联军。",
         "objectives": [{"type": "talk", "target": "联盟各方领袖", "count": 6}],
         "rewards": {"exp": 10000, "gold": 5000, "items": ["伊瑟拉之泪"]},
         "next_quest": "main_012"},
        {"quest_id": "main_012", "name": "深渊之战", "chapter": "终章", "level_req": 75, "zone": "abyss_rift",
         "description": "决战深渊之主·卡尔萨斯！艾瑟兰大陆的命运系于你手。",
         "objectives": [{"type": "kill", "target": "深渊之主·卡尔萨斯", "count": 1}],
         "rewards": {"exp": 50000, "gold": 20000, "items": ["深渊之主·卡尔萨斯的战戟"]},
         "next_quest": None}
    ],
    "side": [
        {"quest_id": "side_001", "name": "银月森林·月下之约", "level_req": 35, "zone": "silver_moon_forest",
         "description": "在银月城找到艾琳娜，陪她前往月影湖。",
         "objectives": [{"type": "kill", "target": "影魔污染体", "count": 3}, {"type": "collect", "target": "月光之花", "count": 3}],
         "rewards": {"exp": 800, "gold": 300, "items": []}},
        {"quest_id": "side_002", "name": "矮人的烦恼", "level_req": 30, "zone": "iron_forge_mountains",
         "description": "矮人锻造师需要特殊矿石来完成一件传说武器。",
         "objectives": [{"type": "collect", "target": "秘银矿", "count": 10}],
         "rewards": {"exp": 600, "gold": 400, "items": []}},
        {"quest_id": "side_003", "name": "沙漠商人的委托", "level_req": 40, "zone": "star_fallen_desert",
         "description": "一位沙漠商人请你护送货物穿越危险地带。",
         "objectives": [{"type": "escort", "target": "商人阿布", "count": 1}],
         "rewards": {"exp": 1000, "gold": 600, "items": []}},
        {"quest_id": "side_004", "name": "精灵族的试炼", "level_req": 25, "zone": "silver_moon_forest",
         "description": "证明你值得精灵族的信任。",
         "objectives": [{"type": "kill", "target": "暗夜狼人", "count": 10}],
         "rewards": {"exp": 500, "gold": 200, "items": []}},
        {"quest_id": "side_005", "name": "星穹枢纽·情报收集", "level_req": 20, "zone": "star_dome_hub",
         "description": "情报贩子需要你帮忙收集各势力的情报。",
         "objectives": [{"type": "talk", "target": "各势力NPC", "count": 4}],
         "rewards": {"exp": 400, "gold": 250, "items": []}}
    ],
    "daily": [
        {"quest_id": "daily_patrol", "name": "星穹巡逻", "description": "在当前区域巡逻，消灭入侵怪物",
         "objectives": [{"type": "kill", "target": "any", "count": 10}],
         "rewards": {"exp": 200, "gold": 100}},
        {"quest_id": "daily_gather", "name": "资源采集", "description": "采集当前区域的资源",
         "objectives": [{"type": "collect", "target": "资源", "count": 5}],
         "rewards": {"exp": 150, "gold": 80}},
        {"quest_id": "daily_escort", "name": "护送商队", "description": "护送商队安全到达目的地",
         "objectives": [{"type": "escort", "target": "商队", "count": 1}],
         "rewards": {"exp": 250, "gold": 150}},
        {"quest_id": "daily_arena", "name": "竞技训练", "description": "参加竞技场训练",
         "objectives": [{"type": "pvp", "target": "竞技场", "count": 3}],
         "rewards": {"exp": 200, "gold": 100}},
        {"quest_id": "daily_pet", "name": "宠物遛弯", "description": "带宠物在世界中散步",
         "objectives": [{"type": "walk", "target": "宠物", "count": 1}],
         "rewards": {"exp": 100, "gold": 50}}
    ]
}

# ============================================================
# DUNGEON TEMPLATES
# ============================================================
DUNGEONS = [
    {"id": "shadow_cellar", "name": "暗影地窖", "level_req": 15, "players": 5, "difficulty": "normal",
     "zone": "shadow_canyon", "boss_count": 3,
     "bosses": [
         {"name": "暗影蜘蛛女王", "level": 17, "hp": 300, "attack": 20, "defense": 10, "exp": 200, "gold": 100},
         {"name": "堕落祭司·哈尔克", "level": 19, "hp": 400, "attack": 25, "defense": 12, "exp": 250, "gold": 130},
         {"name": "暗影傀儡师", "level": 20, "hp": 500, "attack": 30, "defense": 15, "exp": 350, "gold": 180}
     ],
     "rewards": ["uncommon", "rare"]},
    {"id": "silver_moon_secret", "name": "银月密林", "level_req": 20, "players": 5, "difficulty": "normal",
     "zone": "silver_moon_forest", "boss_count": 3,
     "bosses": [
         {"name": "毒雾蛇王", "level": 22, "hp": 400, "attack": 28, "defense": 12, "exp": 280, "gold": 140},
         {"name": "腐化树精长老", "level": 24, "hp": 500, "attack": 32, "defense": 15, "exp": 350, "gold": 175},
         {"name": "银月幽灵", "level": 25, "hp": 600, "attack": 35, "defense": 18, "exp": 450, "gold": 225}
     ],
     "rewards": ["uncommon", "rare"]},
    {"id": "iron_mine", "name": "铁炉矿洞", "level_req": 25, "players": 5, "difficulty": "normal",
     "zone": "iron_forge_mountains", "boss_count": 4,
     "bosses": [
         {"name": "矿洞蜘蛛", "level": 27, "hp": 500, "attack": 32, "defense": 18, "exp": 350, "gold": 175},
         {"name": "岩浆元素", "level": 29, "hp": 600, "attack": 38, "defense": 22, "exp": 450, "gold": 225},
         {"name": "机关傀儡", "level": 30, "hp": 700, "attack": 42, "defense": 25, "exp": 500, "gold": 250},
         {"name": "铁炉矿王", "level": 30, "hp": 900, "attack": 48, "defense": 28, "exp": 700, "gold": 350}
     ],
     "rewards": ["rare", "epic"]},
    {"id": "shadow_temple", "name": "暗影圣殿", "level_req": 40, "players": 5, "difficulty": "elite",
     "zone": "shadow_canyon", "boss_count": 5,
     "bosses": [
         {"name": "暗影执行者·双刃", "level": 42, "hp": 800, "attack": 50, "defense": 28, "exp": 600, "gold": 300},
         {"name": "暗影祭司·血月", "level": 44, "hp": 1000, "attack": 55, "defense": 30, "exp": 750, "gold": 375},
         {"name": "深渊使者", "level": 45, "hp": 1200, "attack": 60, "defense": 35, "exp": 900, "gold": 450},
         {"name": "暗影傀儡大帝", "level": 46, "hp": 1500, "attack": 65, "defense": 38, "exp": 1100, "gold": 550},
         {"name": "暗影大祭司·莫甘", "level": 48, "hp": 2000, "attack": 75, "defense": 42, "exp": 1500, "gold": 750}
     ],
     "rewards": ["rare", "epic"]},
    {"id": "lava_heart", "name": "熔岩之心", "level_req": 50, "players": 10, "difficulty": "epic",
     "zone": "iron_forge_mountains", "boss_count": 6,
     "bosses": [
         {"name": "熔岩犬群首领", "level": 52, "hp": 1500, "attack": 65, "defense": 38, "exp": 1000, "gold": 500},
         {"name": "烈焰元素", "level": 54, "hp": 1800, "attack": 72, "defense": 42, "exp": 1200, "gold": 600},
         {"name": "火山巨人", "level": 56, "hp": 2200, "attack": 80, "defense": 48, "exp": 1500, "gold": 750},
         {"name": "熔岩龙", "level": 57, "hp": 2500, "attack": 85, "defense": 50, "exp": 1800, "gold": 900},
         {"name": "炽炎将军", "level": 58, "hp": 2800, "attack": 90, "defense": 55, "exp": 2000, "gold": 1000},
         {"name": "熔岩之心·炎帝", "level": 60, "hp": 4000, "attack": 110, "defense": 60, "exp": 3000, "gold": 1500}
     ],
     "rewards": ["epic", "legendary"]},
    {"id": "ancient_star_hall", "name": "远古星灵殿堂", "level_req": 65, "players": 25, "difficulty": "legendary",
     "zone": "ancient_ruins", "boss_count": 10,
     "bosses": [
         {"name": "星灵守卫·初号", "level": 66, "hp": 2000, "attack": 80, "defense": 50, "exp": 1500, "gold": 750},
         {"name": "时空裂隙守望者", "level": 67, "hp": 2500, "attack": 88, "defense": 55, "exp": 1800, "gold": 900},
         {"name": "记忆碎片·战士", "level": 68, "hp": 2800, "attack": 92, "defense": 58, "exp": 2000, "gold": 1000},
         {"name": "星灵工匠", "level": 68, "hp": 2500, "attack": 85, "defense": 60, "exp": 1800, "gold": 900},
         {"name": "虚空行者", "level": 69, "hp": 3000, "attack": 95, "defense": 60, "exp": 2200, "gold": 1100},
         {"name": "星灵图书管理员", "level": 69, "hp": 2800, "attack": 90, "defense": 55, "exp": 2000, "gold": 1000},
         {"name": "时空龙", "level": 70, "hp": 3500, "attack": 100, "defense": 65, "exp": 2500, "gold": 1250},
         {"name": "星灵将军·双子", "level": 70, "hp": 4000, "attack": 105, "defense": 68, "exp": 3000, "gold": 1500},
         {"name": "星灵大法师", "level": 71, "hp": 4500, "attack": 110, "defense": 70, "exp": 3500, "gold": 1750},
         {"name": "大祭司·伊瑟拉之影", "level": 72, "hp": 6000, "attack": 130, "defense": 80, "exp": 5000, "gold": 2500}
     ],
     "rewards": ["epic", "legendary"]},
    {"id": "abyss_core", "name": "深渊裂隙·核心", "level_req": 75, "players": 25, "difficulty": "legendary",
     "zone": "abyss_rift", "boss_count": 12,
     "bosses": [
         {"name": "深渊守门人", "level": 76, "hp": 3000, "attack": 100, "defense": 60, "exp": 2000, "gold": 1000},
         {"name": "影魔先锋", "level": 76, "hp": 3200, "attack": 105, "defense": 62, "exp": 2200, "gold": 1100},
         {"name": "腐蚀巨兽", "level": 77, "hp": 3500, "attack": 110, "defense": 65, "exp": 2500, "gold": 1250},
         {"name": "暗影刽子手", "level": 77, "hp": 3800, "attack": 115, "defense": 68, "exp": 2800, "gold": 1400},
         {"name": "深渊法师", "level": 78, "hp": 4000, "attack": 120, "defense": 70, "exp": 3000, "gold": 1500},
         {"name": "虚空恐惧", "level": 78, "hp": 4200, "attack": 125, "defense": 72, "exp": 3200, "gold": 1600},
         {"name": "影魔将军·暗刃", "level": 79, "hp": 4500, "attack": 130, "defense": 75, "exp": 3500, "gold": 1750},
         {"name": "影魔将军·暗焰", "level": 79, "hp": 4500, "attack": 135, "defense": 72, "exp": 3500, "gold": 1750},
         {"name": "深渊议会·第一席", "level": 79, "hp": 5000, "attack": 140, "defense": 78, "exp": 4000, "gold": 2000},
         {"name": "深渊议会·第二席", "level": 80, "hp": 5000, "attack": 145, "defense": 80, "exp": 4000, "gold": 2000},
         {"name": "深渊之心", "level": 80, "hp": 6000, "attack": 155, "defense": 85, "exp": 5000, "gold": 2500},
         {"name": "深渊之主·卡尔萨斯", "level": 80, "hp": 10000, "attack": 200, "defense": 100, "exp": 10000, "gold": 5000}
     ],
     "rewards": ["legendary", "artifact"]}
]

# ============================================================
# LEVEL UP EXPERIENCE TABLE
# ============================================================
def get_exp_for_level(level: int) -> int:
    """Calculate experience needed for a given level."""
    if level <= 0:
        return 0
    return int(100 * (level ** 1.8))

def get_stats_for_level(base_stats: dict, level: int, race_bonus: dict) -> dict:
    """Calculate character stats based on level and racial bonuses."""
    growth = 1 + (level - 1) * 0.08
    stats = {}
    for key, base_val in base_stats.items():
        val = int(base_val * growth)
        if key in race_bonus:
            val = int(val * (1 + race_bonus[key]))
        elif "all" in race_bonus:
            val = int(val * (1 + race_bonus["all"]))
        stats[key] = val
    return stats

# ============================================================
# AFFIXES
# ============================================================
AFFIXES = [
    {"name": "嗜血", "type": "attack", "effect": {"attack_bonus": 5}},
    {"name": "破甲", "type": "attack", "effect": {"attack_bonus": 3, "defense_bonus": -2}},
    {"name": "穿透", "type": "attack", "effect": {"crit_rate_bonus": 0.03}},
    {"name": "坚韧", "type": "defense", "effect": {"defense_bonus": 5}},
    {"name": "不屈", "type": "defense", "effect": {"hp_bonus": 20}},
    {"name": "吸收", "type": "defense", "effect": {"magic_defense_bonus": 5}},
    {"name": "炽火", "type": "element", "effect": {"attack_bonus": 3, "magic_attack_bonus": 3}},
    {"name": "寒冰", "type": "element", "effect": {"defense_bonus": 2, "magic_defense_bonus": 3}},
    {"name": "雷鸣", "type": "element", "effect": {"speed_bonus": 2, "attack_bonus": 2}},
    {"name": "星辉", "type": "star", "effect": {"magic_attack_bonus": 4, "mp_bonus": 10}},
    {"name": "星陨", "type": "star", "effect": {"attack_bonus": 4, "crit_rate_bonus": 0.02}},
    {"name": "暗噬", "type": "shadow", "effect": {"attack_bonus": 5, "hp_bonus": -10}},
    {"name": "疾风", "type": "special", "effect": {"speed_bonus": 3}},
    {"name": "神速", "type": "special", "effect": {"speed_bonus": 5, "crit_rate_bonus": 0.02}},
]

# ============================================================
# SHOP ITEMS
# ============================================================
SHOP_ITEMS = [
    {"name": "小回血丹", "type": "consumable", "price": 10, "effect": "恢复50点生命", "data": {"heal_hp": 50}},
    {"name": "中回血丹", "type": "consumable", "price": 30, "effect": "恢复150点生命", "data": {"heal_hp": 150}},
    {"name": "大回血丹", "type": "consumable", "price": 80, "effect": "恢复500点生命", "data": {"heal_hp": 500}},
    {"name": "小回蓝丹", "type": "consumable", "price": 10, "effect": "恢复30点法力", "data": {"heal_mp": 30}},
    {"name": "中回蓝丹", "type": "consumable", "price": 30, "effect": "恢复100点法力", "data": {"heal_mp": 100}},
    {"name": "强化石", "type": "material", "price": 50, "effect": "用于装备强化", "data": {"enhance_type": "normal"}},
    {"name": "高级强化石", "type": "material", "price": 200, "effect": "用于高级装备强化", "data": {"enhance_type": "advanced"}},
    {"name": "附魔精华", "type": "material", "price": 100, "effect": "用于装备附魔", "data": {"enchant": True}},
    {"name": "宠物经验丹", "type": "consumable", "price": 50, "effect": "宠物获得200经验", "data": {"pet_exp": 200}},
    {"name": "洗练丹", "type": "consumable", "price": 200, "effect": "重新随机宠物资质", "data": {"reroll_aptitude": True}},
    {"name": "捕捉绳", "type": "tool", "price": 20, "effect": "用于捕捉野外宠物", "data": {"capture": True}},
    {"name": "传送符", "type": "consumable", "price": 15, "effect": "传送到指定区域", "data": {"teleport": True}},
    {"name": "力量丹", "type": "consumable", "price": 60, "effect": "攻击力+10%持续5分钟", "data": {"buff": "attack", "value": 0.1, "duration": 300}},
    {"name": "敏捷丹", "type": "consumable", "price": 60, "effect": "速度+10%持续5分钟", "data": {"buff": "speed", "value": 0.1, "duration": 300}},
    {"name": "重铸石", "type": "material", "price": 150, "effect": "重新随机装备词缀", "data": {"reforge": True}},
]

# ============================================================
# PVP RANKS
# ============================================================
PVP_RANKS = [
    {"name": "青铜", "name_en": "Bronze", "min_rating": 0, "max_rating": 1099, "color": "#CD7F32"},
    {"name": "白银", "name_en": "Silver", "min_rating": 1100, "max_rating": 1299, "color": "#C0C0C0"},
    {"name": "黄金", "name_en": "Gold", "min_rating": 1300, "max_rating": 1499, "color": "#FFD700"},
    {"name": "铂金", "name_en": "Platinum", "min_rating": 1500, "max_rating": 1699, "color": "#E5E4E2"},
    {"name": "钻石", "name_en": "Diamond", "min_rating": 1700, "max_rating": 1899, "color": "#B9F2FF"},
    {"name": "大师", "name_en": "Master", "min_rating": 1900, "max_rating": 2099, "color": "#FF4500"},
    {"name": "宗师", "name_en": "Grandmaster", "min_rating": 2100, "max_rating": 2499, "color": "#8B0000"},
    {"name": "星穹传奇", "name_en": "Star Legend", "min_rating": 2500, "max_rating": 99999, "color": "#FFD700"}
]

# ============================================================
# COMBAT ANIMATIONS AND EFFECTS
# ============================================================
from app.data.combat_animations import (
    ANIMATION_TYPES,
    ELEMENT_COLORS,
    CLASS_ANIMATIONS,
    XIANXIA_CLASS_ANIMATIONS,
    BOSS_ANIMATIONS,
    MONSTER_ANIMATIONS,
    EFFECT_CATALOG,
    COMBO_ANIMATIONS,
    CRITICAL_EFFECTS,
    ENVIRONMENTAL_EFFECTS,
    WEATHER_EFFECTS,
    BATTLE_STATE_EFFECTS,
    SKILL_CHAINS
)
