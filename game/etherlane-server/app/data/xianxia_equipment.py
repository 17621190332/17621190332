"""Xianxia (修仙武侠) equipment, items, and pets for Etherlane."""

# ============================================================
# XIANXIA WEAPONS - 修仙武器
# ============================================================
XIANXIA_WEAPONS = [
    {"name": "青钢剑", "type": "weapon", "subtype": "sword", "quality": "common", "level_req": 1, "attack_bonus": 5, "description": "普通法器级飞剑"},
    {"name": "紫云剑", "type": "weapon", "subtype": "sword", "quality": "uncommon", "level_req": 15, "attack_bonus": 12, "speed_bonus": 2, "description": "灵器级飞剑"},
    {"name": "青冥剑", "type": "weapon", "subtype": "sword", "quality": "rare", "level_req": 30, "attack_bonus": 20, "crit_rate_bonus": 0.05, "description": "宝器级飞剑"},
    {"name": "紫郢剑", "type": "weapon", "subtype": "sword", "quality": "epic", "level_req": 45, "attack_bonus": 35, "crit_rate_bonus": 0.08, "special_effect": "攻击时有10%几率释放剑气", "description": "道器级飞剑"},
    {"name": "诛仙剑", "type": "weapon", "subtype": "sword", "quality": "legendary", "level_req": 60, "attack_bonus": 55, "crit_rate_bonus": 0.12, "special_effect": "攻击时有20%几率造成额外50%伤害", "description": "仙器级飞剑"},
    {"name": "金箍棒", "type": "weapon", "subtype": "staff", "quality": "legendary", "level_req": 70, "attack_bonus": 70, "crit_rate_bonus": 0.10, "special_effect": "可大可小，重量随心，对妖族伤害+30%", "description": "如意金箍棒，齐天大圣的兵器"},
    {"name": "九齿钉耙", "type": "weapon", "subtype": "polearm", "quality": "epic", "level_req": 60, "attack_bonus": 45, "hp_bonus": 100, "special_effect": "攻击时有15%几率使敌人减速", "description": "天蓬元帅的兵器"},
    {"name": "降妖宝杖", "type": "weapon", "subtype": "staff", "quality": "epic", "level_req": 55, "attack_bonus": 40, "defense_bonus": 15, "special_effect": "对妖魔鬼怪伤害+25%", "description": "卷帘大将的兵器"},
    {"name": "三尖两刃刀", "type": "weapon", "subtype": "polearm", "quality": "legendary", "level_req": 72, "attack_bonus": 65, "crit_rate_bonus": 0.10, "special_effect": "攻击时有18%几率造成暴击伤害", "description": "二郎神的兵器"},
    {"name": "火尖枪", "type": "weapon", "subtype": "spear", "quality": "epic", "level_req": 50, "attack_bonus": 38, "magic_attack_bonus": 25, "special_effect": "攻击附带火焰伤害，有20%几率灼烧敌人", "description": "红孩儿的兵器"},
    {"name": "混铁棍", "type": "weapon", "subtype": "staff", "quality": "epic", "level_req": 68, "attack_bonus": 52, "hp_bonus": 150, "special_effect": "攻击时有20%几率击晕敌人", "description": "牛魔王的兵器"},
    {"name": "轩辕剑", "type": "weapon", "subtype": "sword", "quality": "artifact", "level_req": 75, "attack_bonus": 80, "magic_attack_bonus": 50, "crit_rate_bonus": 0.15, "special_effect": "对魔族伤害+50%，可释放轩辕剑气", "description": "人族圣道之剑"},
    {"name": "青龙偃月刀", "type": "weapon", "subtype": "polearm", "quality": "legendary", "level_req": 65, "attack_bonus": 58, "crit_rate_bonus": 0.12, "special_effect": "攻击时有22%几率造成额外伤害", "description": "关公的兵器"},
    {"name": "丈八蛇矛", "type": "weapon", "subtype": "spear", "quality": "epic", "level_req": 60, "attack_bonus": 48, "crit_rate_bonus": 0.10, "special_effect": "攻击时有18%几率使敌人流血", "description": "张飞的兵器"},
    {"name": "羽扇", "type": "weapon", "subtype": "fan", "quality": "legendary", "level_req": 70, "magic_attack_bonus": 55, "mp_bonus": 120, "special_effect": "可召唤风系法术，增强阵法威力", "description": "诸葛亮的羽扇"}
]

# ============================================================
# XIANXIA ARMOR - 修仙防具
# ============================================================
XIANXIA_ARMOR = [
    {"name": "布衣", "type": "armor", "subtype": "cloth", "quality": "common", "level_req": 1, "defense_bonus": 3, "description": "普通布衣"},
    {"name": "道袍", "type": "armor", "subtype": "cloth", "quality": "uncommon", "level_req": 15, "defense_bonus": 8, "magic_defense_bonus": 5, "description": "修道之人穿的道袍"},
    {"name": "锁子甲", "type": "armor", "subtype": "light", "quality": "uncommon", "level_req": 20, "defense_bonus": 12, "hp_bonus": 30, "description": "轻铠甲"},
    {"name": "铁甲", "type": "armor", "subtype": "heavy", "quality": "rare", "level_req": 30, "defense_bonus": 20, "hp_bonus": 60, "attack_bonus": -2, "description": "重铠甲"},
    {"name": "八卦仙衣", "type": "armor", "subtype": "cloth", "quality": "epic", "level_req": 45, "defense_bonus": 25, "magic_defense_bonus": 20, "mp_bonus": 80, "special_effect": "可吸收伤害转化为护盾", "description": "道器级仙衣"},
    {"name": "紫金冠", "type": "armor", "subtype": "helmet", "quality": "epic", "level_req": 50, "defense_bonus": 15, "crit_rate_bonus": 0.05, "special_effect": "增加暴击率", "description": "紫金冠"},
    {"name": "凤翅紫金冠", "type": "armor", "subtype": "helmet", "quality": "legendary", "level_req": 65, "defense_bonus": 20, "crit_rate_bonus": 0.08, "speed_bonus": 5, "special_effect": "大幅增加暴击率和速度", "description": "孙悟空的紫金冠"},
    {"name": "锁子黄金甲", "type": "armor", "subtype": "heavy", "quality": "legendary", "level_req": 68, "defense_bonus": 35, "hp_bonus": 150, "special_effect": "极强的防御能力", "description": "孙悟空的黄金甲"},
    {"name": "藕丝步云履", "type": "armor", "subtype": "boots", "quality": "legendary", "level_req": 65, "defense_bonus": 10, "speed_bonus": 15, "special_effect": "大幅增加移动速度", "description": "孙悟空的步云履"},
    {"name": "红莲业火甲", "type": "armor", "subtype": "heavy", "quality": "epic", "level_req": 55, "defense_bonus": 28, "fire_resistance": 0.30, "special_effect": "反弹火焰伤害", "description": "火系铠甲"},
    {"name": "瀚海碧波甲", "type": "armor", "subtype": "cloth", "quality": "epic", "level_req": 52, "defense_bonus": 22, "water_resistance": 0.30, "special_effect": "在水中移动速度+50%", "description": "水系仙衣"},
    {"name": "太清道袍", "type": "armor", "subtype": "cloth", "quality": "legendary", "level_req": 70, "defense_bonus": 30, "magic_defense_bonus": 25, "mp_bonus": 150, "special_effect": "所有法术伤害+15%", "description": "太上老君的道袍"},
    {"name": "锦襕袈裟", "type": "armor", "subtype": "cloth", "quality": "legendary", "level_req": 60, "defense_bonus": 25, "holy_resistance": 0.40, "special_effect": "对邪恶生物伤害+20%", "description": "唐僧的袈裟"},
    {"name": "龙鳞宝甲", "type": "armor", "subtype": "heavy", "quality": "legendary", "level_req": 72, "defense_bonus": 40, "hp_bonus": 200, "all_resistance": 0.20, "special_effect": "龙族血脉穿着效果翻倍", "description": "龙族至宝"}
]

# ============================================================
# XIANXIA ACCESSORIES - 修仙饰品
# ============================================================
XIANXIA_ACCESSORIES = [
    {"name": "木戒指", "type": "accessory", "subtype": "ring", "quality": "common", "level_req": 1, "hp_bonus": 10, "description": "普通木戒指"},
    {"name": "铁项链", "type": "accessory", "subtype": "necklace", "quality": "common", "level_req": 5, "mp_bonus": 10, "description": "普通铁项链"},
    {"name": "玉佩", "type": "accessory", "subtype": "pendant", "quality": "uncommon", "level_req": 20, "hp_bonus": 40, "mp_bonus": 30, "description": "灵气玉佩"},
    {"name": "储物戒指", "type": "accessory", "subtype": "ring", "quality": "rare", "level_req": 25, "hp_bonus": 30, "special_effect": "背包容量+50", "description": "储物戒指"},
    {"name": "乾坤袋", "type": "accessory", "subtype": "pouch", "quality": "epic", "level_req": 45, "hp_bonus": 60, "mp_bonus": 50, "special_effect": "背包容量+100", "description": "乾坤袋"},
    {"name": "龙珠", "type": "accessory", "subtype": "pendant", "quality": "epic", "level_req": 50, "magic_attack_bonus": 25, "water_resistance": 0.25, "special_effect": "龙族血脉佩戴可召唤龙形", "description": "龙族至宝"},
    {"name": "舍利子", "type": "accessory", "subtype": "pendant", "quality": "legendary", "level_req": 60, "holy_resistance": 0.35, "hp_regen": 5, "special_effect": "对邪恶生物伤害+30%", "description": "高僧舍利子"},
    {"name": "月光宝盒", "type": "accessory", "subtype": "box", "quality": "legendary", "level_req": 70, "all_stats_bonus": 10, "special_effect": "可短暂时间倒流", "description": "传说中的月光宝盒"},
    {"name": "紫金红葫芦", "type": "accessory", "subtype": "bottle", "quality": "epic", "level_req": 55, "magic_attack_bonus": 20, "special_effect": "可收妖魔鬼怪", "description": "太上老君的葫芦"},
    {"name": "羊脂玉净瓶", "type": "accessory", "subtype": "bottle", "quality": "legendary", "level_req": 65, "healing_power": 30, "special_effect": "可装下四海之水，治疗效果+50%", "description": "观音菩萨的净瓶"},
    {"name": "芭蕉扇", "type": "accessory", "subtype": "fan", "quality": "legendary", "level_req": 70, "magic_attack_bonus": 35, "special_effect": "可扇灭火焰山的火，风系法术+50%", "description": "铁扇公主的芭蕉扇"},
    {"name": "照妖镜", "type": "accessory", "subtype": "mirror", "quality": "epic", "level_req": 50, "crit_rate_bonus": 0.05, "special_effect": "可识破妖魔鬼怪的真身", "description": "照妖镜"},
    {"name": "风火轮", "type": "accessory", "subtype": "trinket", "quality": "legendary", "level_req": 68, "speed_bonus": 25, "fire_resistance": 0.30, "special_effect": "可飞行，速度极快", "description": "哪吒的风火轮"},
    {"name": "混天绫", "type": "accessory", "subtype": "sash", "quality": "epic", "level_req": 58, "defense_bonus": 15, "speed_bonus": 8, "special_effect": "可捆绑敌人", "description": "哪吒的混天绫"},
    {"name": "金击子", "type": "accessory", "subtype": "tool", "quality": "rare", "level_req": 40, "special_effect": "可采摘人参果", "description": "五庄观的金击子"}
]

# ============================================================
# XIANXIA MORE PILLS - 更多修仙丹药
# ============================================================
XIANXIA_MORE_PILLS = [
    {"name": "炼气丹", "type": "pill", "level_req": 1, "effect": "炼气境修炼速度+20%", "description": "辅助炼气境修炼的丹药"},
    {"name": "筑基丹", "type": "pill", "level_req": 10, "effect": "筑基成功率+30%", "description": "帮助突破筑基境的丹药"},
    {"name": "金丹", "type": "pill", "level_req": 20, "effect": "金丹境修炼速度+25%", "description": "辅助金丹境修炼的丹药"},
    {"name": "元婴丹", "type": "pill", "level_req": 30, "effect": "元婴成功率+25%", "description": "帮助突破元婴境的丹药"},
    {"name": "化神丹", "type": "pill", "level_req": 40, "effect": "化神境修炼速度+30%", "description": "辅助化神境修炼的丹药"},
    {"name": "炼虚丹", "type": "pill", "level_req": 50, "effect": "炼虚成功率+20%", "description": "帮助突破炼虚境的丹药"},
    {"name": "合体丹", "type": "pill", "level_req": 60, "effect": "合体境修炼速度+25%", "description": "辅助合体境修炼的丹药"},
    {"name": "大乘丹", "type": "pill", "level_req": 70, "effect": "大乘成功率+15%", "description": "帮助突破大乘境的丹药"},
    {"name": "渡劫丹", "type": "pill", "level_req": 75, "effect": "渡劫成功率+20%", "description": "增加渡劫成功率的丹药"},
    {"name": "疗伤丹", "type": "pill", "level_req": 1, "effect": "恢复50%生命", "description": "恢复伤势的丹药"},
    {"name": "增功丹", "type": "pill", "level_req": 10, "effect": "攻击力+20%持续10分钟", "description": "临时增加功力的丹药"},
    {"name": "避毒丹", "type": "pill", "level_req": 5, "effect": "免疫毒素持续30分钟", "description": "抵御毒素的丹药"},
    {"name": "回春丹", "type": "pill", "level_req": 15, "effect": "持续恢复生命", "description": "持续恢复生命的丹药"},
    {"name": "清心丹", "type": "pill", "level_req": 25, "effect": "抵抗心魔", "description": "抵抗心魔侵蚀的丹药"},
    {"name": "聚气丹", "type": "pill", "level_req": 8, "effect": "MP恢复速度+30%", "description": "加快MP恢复的丹药"},
    {"name": "定神丹", "type": "pill", "level_req": 18, "effect": "免疫眩晕持续20分钟", "description": "免疫眩晕的丹药"},
    {"name": "九转金丹", "type": "pill", "level_req": 55, "effect": "全属性+10%，永久提升", "description": "太上老君炼制的金丹"},
    {"name": "不死药", "type": "pill", "level_req": 70, "effect": "死亡后立即复活，恢复50%生命", "description": "传说中的不死药"},
    {"name": "忘情丹", "type": "pill", "level_req": 40, "effect": "清除所有负面状态", "description": "忘情丹"},
    {"name": "大还丹", "type": "pill", "level_req": 35, "effect": "恢复全部生命和MP", "description": "少林寺的大还丹"}
]

# ============================================================
# XIANXIA MORE ARTIFACTS - 更多修仙法宝
# ============================================================
XIANXIA_MORE_ARTIFACTS = [
    {"name": "太极图", "type": "artifact", "quality": "legendary", "level_req": 55, "magic_attack_bonus": 40, "defense_bonus": 25, "special_effect": "可吸收伤害转化为护盾", "description": "先天至宝"},
    {"name": "神农鼎", "type": "artifact", "quality": "legendary", "level_req": 50, "magic_attack_bonus": 30, "mp_bonus": 100, "special_effect": "炼丹成功率+30%", "description": "上古炼丹神器"},
    {"name": "盘古斧", "type": "artifact", "quality": "artifact", "level_req": 80, "attack_bonus": 100, "special_effect": "可开天辟地，无视防御", "description": "盘古的斧头"},
    {"name": "东皇钟", "type": "artifact", "quality": "artifact", "level_req": 78, "defense_bonus": 50, "all_resistance": 0.50, "special_effect": "可镇压万物", "description": "先天至宝"},
    {"name": "诛仙四剑", "type": "artifact", "quality": "artifact", "level_req": 75, "attack_bonus": 90, "crit_rate_bonus": 0.20, "special_effect": "组成诛仙剑阵，威力无穷", "description": "诛仙剑、戮仙剑、陷仙剑、绝仙剑"},
    {"name": "金刚琢", "type": "artifact", "quality": "legendary", "level_req": 65, "defense_bonus": 30, "special_effect": "可收万物", "description": "太上老君的金刚琢"},
    {"name": "人种袋", "type": "artifact", "quality": "epic", "level_req": 58, "hp_bonus": 100, "special_effect": "可装人", "description": "弥勒佛的人种袋"},
    {"name": "紫金铃", "type": "artifact", "quality": "epic", "level_req": 52, "magic_attack_bonus": 25, "special_effect": "可释放火、烟、沙", "description": "观音菩萨的紫金铃"},
    {"name": "阴阳二气瓶", "type": "artifact", "quality": "epic", "level_req": 55, "magic_attack_bonus": 28, "special_effect": "可装人，阴阳二气炼化", "description": "金角大王和银角大王的宝贝"},
    {"name": "芭蕉扇（太上老君）", "type": "artifact", "quality": "legendary", "level_req": 68, "magic_attack_bonus": 40, "special_effect": "可放出三昧真火", "description": "太上老君的芭蕉扇"},
    {"name": "七星剑", "type": "artifact", "quality": "epic", "level_req": 50, "attack_bonus": 35, "special_effect": "可斩妖除魔", "description": "太上老君的七星剑"},
    {"name": "红葫芦", "type": "artifact", "quality": "epic", "level_req": 48, "magic_attack_bonus": 22, "special_effect": "叫人名字答应就会被收进去", "description": "金角大王的红葫芦"},
    {"name": "玉净瓶", "type": "artifact", "quality": "epic", "level_req": 48, "magic_attack_bonus": 22, "special_effect": "叫人名字答应就会被收进去", "description": "银角大王的玉净瓶"},
    {"name": "芭蕉扇（铁扇公主）", "type": "artifact", "quality": "legendary", "level_req": 70, "magic_attack_bonus": 38, "special_effect": "可扇灭火焰山的火", "description": "铁扇公主的芭蕉扇"},
    {"name": "定风丹", "type": "artifact", "quality": "rare", "level_req": 40, "wind_resistance": 1.00, "special_effect": "免疫风系伤害", "description": "灵吉菩萨的定风丹"}
]

# ============================================================
# XIANXIA MORE TALISMANS - 更多修仙符箓
# ============================================================
XIANXIA_MORE_TALISMANS = [
    {"name": "火球符", "type": "talisman", "level_req": 1, "effect": "释放火球攻击", "description": "基础攻击符箓"},
    {"name": "冰箭符", "type": "talisman", "level_req": 5, "effect": "释放冰箭攻击并减速", "description": "控制符箓"},
    {"name": "护盾符", "type": "talisman", "level_req": 10, "effect": "生成护盾吸收伤害", "description": "防御符箓"},
    {"name": "隐身符", "type": "talisman", "level_req": 15, "effect": "隐身30秒", "description": "隐身符箓"},
    {"name": "传送符", "type": "talisman", "level_req": 20, "effect": "传送到指定区域", "description": "传送符箓"},
    {"name": "定身符", "type": "talisman", "level_req": 25, "effect": "定住敌人5秒", "description": "控制符箓"},
    {"name": "爆裂符", "type": "talisman", "level_req": 30, "effect": "爆炸造成AOE伤害", "description": "攻击符箓"},
    {"name": "神行符", "type": "talisman", "level_req": 35, "effect": "移动速度+50%持续5分钟", "description": "辅助符箓"},
    {"name": "雷符", "type": "talisman", "level_req": 40, "effect": "释放雷电攻击", "description": "雷系攻击符箓"},
    {"name": "风符", "type": "talisman", "level_req": 42, "effect": "释放风刃攻击", "description": "风系攻击符箓"},
    {"name": "治愈符", "type": "talisman", "level_req": 28, "effect": "治疗目标", "description": "治疗符箓"},
    {"name": "驱魔符", "type": "talisman", "level_req": 38, "effect": "对妖魔鬼怪造成额外伤害", "description": "驱魔符箓"},
    {"name": "镇尸符", "type": "talisman", "level_req": 32, "effect": "定住僵尸", "description": "镇尸符箓"},
    {"name": "召神符", "type": "talisman", "level_req": 50, "effect": "召唤神灵助战", "description": "召唤符箓"},
    {"name": "封魔符", "type": "talisman", "level_req": 55, "effect": "封印敌人的法术", "description": "封魔术符箓"},
    {"name": "飞天符", "type": "talisman", "level_req": 45, "effect": "短暂飞行", "description": "飞行符箓"},
    {"name": "避水符", "type": "talisman", "level_req": 33, "effect": "在水中呼吸", "description": "避水符箓"},
    {"name": "避火符", "type": "talisman", "level_req": 34, "effect": "免疫火焰伤害", "description": "避火符箓"},
    {"name": "隔音符", "type": "talisman", "level_req": 22, "effect": "隔绝声音", "description": "隔音符箓"},
    {"name": "迷魂符", "type": "talisman", "level_req": 48, "effect": "使敌人混乱", "description": "迷魂符箓"}
]

# ============================================================
# XIANXIA MORE MATERIALS - 更多修仙材料
# ============================================================
XIANXIA_MORE_MATERIALS = [
    {"name": "千年灵芝", "type": "material", "description": "炼制疗伤丹药的主材"},
    {"name": "万年人参", "type": "material", "description": "炼制增功丹药的主材"},
    {"name": "龙涎草", "type": "material", "description": "龙族秘境特产，炼制龙族丹药"},
    {"name": "凤凰羽", "type": "material", "description": "炼制火系法宝的主材"},
    {"name": "麒麟角", "type": "material", "description": "炼制防御法宝的主材"},
    {"name": "星辰砂", "type": "material", "description": "炼制星术法宝的主材"},
    {"name": "九叶灵芝", "type": "material", "description": "炼制筑基丹的主材"},
    {"name": "太阴神铁", "type": "material", "description": "炼制飞剑的主材"},
    {"name": "太阳精金", "type": "material", "description": "炼制火系法宝的主材"},
    {"name": "九天息壤", "type": "material", "description": "炼制防御法宝的主材"},
    {"name": "蟠桃", "type": "material", "description": "三千年一熟，吃了成仙了道"},
    {"name": "人参果", "type": "material", "description": "万年一熟，闻一闻活三百六十岁"},
    {"name": "九转金丹", "type": "material", "description": "太上老君炼制的金丹"},
    {"name": "瑶池玉液", "type": "material", "description": "瑶池的玉液琼浆"},
    {"name": "龙肝凤髓", "type": "material", "description": "天庭宴席的佳肴"},
    {"name": "火枣", "type": "material", "description": "吃了可以延年益寿"},
    {"name": "交梨", "type": "material", "description": "仙家果品"},
    {"name": "火枣", "type": "material", "description": "仙家果品"},
    {"name": "冰魄", "type": "material", "description": "极寒之地的宝物"},
    {"name": "炎晶", "type": "material", "description": "极热之地的宝物"},
    {"name": "风灵石", "type": "material", "description": "风系灵石"},
    {"name": "雷灵石", "type": "material", "description": "雷系灵石"},
    {"name": "土灵石", "type": "material", "description": "土系灵石"},
    {"name": "水灵玉", "type": "material", "description": "水系灵玉"},
    {"name": "离火石", "type": "material", "description": "火系离火石"},
    {"name": "陨铁", "type": "material", "description": "天外陨铁"},
    {"name": "精金", "type": "material", "description": "精炼的黄金"},
    {"name": "秘银", "type": "material", "description": "秘银矿石"},
    {"name": "翡翠", "type": "material", "description": "翡翠玉石"},
    {"name": "玛瑙", "type": "material", "description": "玛瑙石"},
    {"name": "珊瑚", "type": "material", "description": "海底珊瑚"},
    {"name": "琥珀", "type": "material", "description": "远古琥珀"},
    {"name": "象牙", "type": "material", "description": "大象的牙齿"},
    {"name": "犀角", "type": "material", "description": "犀牛的角"},
    {"name": "麝香", "type": "material", "description": "麝香"},
    {"name": "虎骨", "type": "material", "description": "老虎的骨头"},
    {"name": "鹿茸", "type": "material", "description": "鹿茸"},
    {"name": "阿胶", "type": "material", "description": "阿胶"},
    {"name": "人参", "type": "material", "description": "人参"},
    {"name": "当归", "type": "material", "description": "当归"},
    {"name": "黄芪", "type": "material", "description": "黄芪"},
    {"name": "枸杞", "type": "material", "description": "枸杞"},
    {"name": "红枣", "type": "material", "description": "红枣"},
    {"name": "桂圆", "type": "material", "description": "桂圆"},
    {"name": "莲子", "type": "material", "description": "莲子"},
    {"name": "银耳", "type": "material", "description": "银耳"},
    {"name": "燕窝", "type": "material", "description": "燕窝"}
]
