"""Xianxia (修仙武侠) additional game zones for Etherlane."""

# ============================================================
# XIANXIA ADDITIONAL ZONES - 更多修仙场景
# ============================================================
XIANXIA_ADDITIONAL_ZONES = {
    "qingyun_mountain": {
        "name": "青云山",
        "name_en": "Qingyun Mountain",
        "description": "仙雾缭绕的仙山，上古剑修圣地，瀑布飞流，仙鹤栖息",
        "level_range": [15, 45],
        "faction": "neutral",
        "core_city": "青云殿",
        "color": "#4169E1",
        "bg_color": "#0a1a2a",
        "monsters": [
            {"name": "云兽", "level": 15, "hp": 120, "attack": 18, "defense": 10, "exp": 100, "gold": 50, "type": "normal"},
            {"name": "青鸾", "level": 25, "hp": 250, "attack": 30, "defense": 15, "exp": 220, "gold": 110, "type": "elite"},
            {"name": "青云子", "level": 42, "hp": 1500, "attack": 65, "defense": 40, "exp": 1400, "gold": 700, "type": "boss"}
        ],
        "npcs": ["青云掌门", "剑修弟子", "炼丹童子", "守山灵兽"],
        "resources": ["青云草", "云灵石", "仙鹤羽"]
    },
    "wandering_river": {
        "name": "流沙河",
        "name_en": "Wandering River",
        "description": "黄沙漫天的河流，河底藏有宝藏，水怪出没",
        "level_range": [20, 50],
        "faction": "neutral",
        "core_city": "沙河渡",
        "color": "#DEB887",
        "bg_color": "#2a2a0a",
        "monsters": [
            {"name": "河妖", "level": 20, "hp": 160, "attack": 22, "defense": 12, "exp": 140, "gold": 70, "type": "normal"},
            {"name": "流沙怪", "level": 30, "hp": 320, "attack": 35, "defense": 18, "exp": 280, "gold": 140, "type": "elite"},
            {"name": "沙和尚", "level": 48, "hp": 1800, "attack": 75, "defense": 45, "exp": 1700, "gold": 850, "type": "boss"}
        ],
        "npcs": ["摆渡人", "淘金客", "河神使者"],
        "resources": ["沙金", "河底石", "水龙珠"]
    },
    "peach_garden": {
        "name": "蟠桃园",
        "name_en": "Peach Garden",
        "description": "天界蟠桃园，千年蟠桃，仙乐飘飘，仙女看守",
        "level_range": [55, 75],
        "faction": "holy_light_alliance",
        "core_city": "桃园亭",
        "color": "#FF69B4",
        "bg_color": "#1a0a1a",
        "monsters": [
            {"name": "桃花妖", "level": 55, "hp": 460, "attack": 52, "defense": 26, "exp": 400, "gold": 200, "type": "normal"},
            {"name": "护园神将", "level": 65, "hp": 700, "attack": 68, "defense": 35, "exp": 620, "gold": 310, "type": "elite"},
            {"name": "王母娘娘", "level": 74, "hp": 3200, "attack": 115, "defense": 68, "exp": 2800, "gold": 1400, "type": "boss"}
        ],
        "npcs": ["仙女", "护园力士", "蟠桃园土地"],
        "resources": ["蟠桃", "仙桃花", "瑶池水"]
    },
    "flaming_mountain": {
        "name": "火焰山",
        "name_en": "Flaming Mountain",
        "description": "终年燃烧的火山，岩浆流淌，火精出没",
        "level_range": [40, 65],
        "faction": "neutral",
        "core_city": "火州城",
        "color": "#FF4500",
        "bg_color": "#1a0a00",
        "monsters": [
            {"name": "火精", "level": 40, "hp": 300, "attack": 40, "defense": 18, "exp": 260, "gold": 130, "type": "normal"},
            {"name": "炎魔", "level": 50, "hp": 550, "attack": 55, "defense": 28, "exp": 500, "gold": 250, "type": "elite"},
            {"name": "铁扇公主", "level": 63, "hp": 2200, "attack": 90, "defense": 52, "exp": 2000, "gold": 1000, "type": "boss"}
        ],
        "npcs": ["火焰山土地", "打铁铺老板", "商人"],
        "resources": ["火精石", "炎铁", "芭蕉叶"]
    },
    "skeleton_mountain": {
        "name": "白骨洞",
        "name_en": "Skeleton Cave",
        "description": "阴森恐怖的洞穴，白骨累累，妖气弥漫",
        "level_range": [30, 55],
        "faction": "shadow_cult",
        "core_city": "白骨殿",
        "color": "#F5F5F5",
        "bg_color": "#0a0a0a",
        "monsters": [
            {"name": "白骨精", "level": 30, "hp": 220, "attack": 28, "defense": 14, "exp": 180, "gold": 90, "type": "normal"},
            {"name": "骷髅王", "level": 42, "hp": 450, "attack": 45, "defense": 24, "exp": 400, "gold": 200, "type": "elite"},
            {"name": "白骨夫人", "level": 53, "hp": 1900, "attack": 82, "defense": 48, "exp": 1750, "gold": 875, "type": "boss"}
        ],
        "npcs": ["白骨洞主", "骷髅法师", "幽魂"],
        "resources": ["白骨", "幽魂草", "尸气珠"]
    },
    "water_curtain_cave": {
        "name": "水帘洞",
        "name_en": "Water Curtain Cave",
        "description": "花果山水帘洞，瀑布遮门，洞天福地",
        "level_range": [25, 50],
        "faction": "neutral",
        "core_city": "水帘洞",
        "color": "#00CED1",
        "bg_color": "#0a1a1a",
        "monsters": [
            {"name": "花果山猴兵", "level": 25, "hp": 180, "attack": 24, "defense": 13, "exp": 160, "gold": 80, "type": "normal"},
            {"name": "猴将", "level": 38, "hp": 400, "attack": 42, "defense": 22, "exp": 350, "gold": 175, "type": "elite"},
            {"name": "美猴王", "level": 49, "hp": 2000, "attack": 85, "defense": 50, "exp": 1850, "gold": 925, "type": "boss"}
        ],
        "npcs": ["老猴精", "花果山四健将", "通臂猿猴"],
        "resources": ["花果山桃", "水帘石", "猴儿酒"]
    },
    "dark_hell": {
        "name": "地府",
        "name_en": "Dark Hell",
        "description": "阴曹地府，阎王殿，奈何桥，轮回六道",
        "level_range": [60, 80],
        "faction": "neutral",
        "core_city": "阎罗殿",
        "color": "#4B0082",
        "bg_color": "#05050a",
        "monsters": [
            {"name": "牛头马面", "level": 60, "hp": 500, "attack": 58, "defense": 28, "exp": 450, "gold": 225, "type": "normal"},
            {"name": "黑白无常", "level": 70, "hp": 750, "attack": 70, "defense": 35, "exp": 680, "gold": 340, "type": "elite"},
            {"name": "阎王", "level": 79, "hp": 4200, "attack": 135, "defense": 78, "exp": 3800, "gold": 1900, "type": "boss"}
        ],
        "npcs": ["十殿阎罗", "判官", "孟婆", "鬼差"],
        "resources": ["断魂草", "忘川水", "轮回珠"]
    },
    "east_sea": {
        "name": "东海",
        "name_en": "East Sea",
        "description": "碧波万顷的大海，龙宫深藏，珊瑚林立",
        "level_range": [35, 65],
        "faction": "neutral",
        "core_city": "东海龙宫",
        "color": "#1E90FF",
        "bg_color": "#0a1a2a",
        "monsters": [
            {"name": "水母精", "level": 35, "hp": 260, "attack": 32, "defense": 16, "exp": 220, "gold": 110, "type": "normal"},
            {"name": "巡海夜叉", "level": 48, "hp": 480, "attack": 50, "defense": 26, "exp": 430, "gold": 215, "type": "elite"},
            {"name": "东海龙王三太子", "level": 64, "hp": 2300, "attack": 92, "defense": 54, "exp": 2100, "gold": 1050, "type": "boss"}
        ],
        "npcs": ["东海龙王", "龙女", "龟丞相", "虾兵蟹将"],
        "resources": ["珍珠", "珊瑚", "龙宫贝"]
    },
    "moon_palace": {
        "name": "广寒宫",
        "name_en": "Moon Palace",
        "description": "月宫仙境，嫦娥居住，玉兔捣药，桂树飘香",
        "level_range": [65, 80],
        "faction": "holy_light_alliance",
        "core_city": "广寒殿",
        "color": "#E6E6FA",
        "bg_color": "#0a0a1a",
        "monsters": [
            {"name": "月宫兔精", "level": 65, "hp": 550, "attack": 62, "defense": 30, "exp": 500, "gold": 250, "type": "normal"},
            {"name": "吴刚", "level": 72, "hp": 780, "attack": 75, "defense": 38, "exp": 700, "gold": 350, "type": "elite"},
            {"name": "嫦娥仙子", "level": 78, "hp": 3800, "attack": 125, "defense": 72, "exp": 3400, "gold": 1700, "type": "boss"}
        ],
        "npcs": ["嫦娥", "吴刚", "玉兔"],
        "resources": ["月桂子", "月宫玉", "嫦娥泪"]
    },
    "demon_subduing_monastery": {
        "name": "镇妖寺",
        "name_en": "Demon Subduing Monastery",
        "description": "千年古刹，镇压妖魔，佛光普照",
        "level_range": [45, 70],
        "faction": "holy_light_alliance",
        "core_city": "大雄宝殿",
        "color": "#FFD700",
        "bg_color": "#1a1a0a",
        "monsters": [
            {"name": "妖魂", "level": 45, "hp": 350, "attack": 42, "defense": 22, "exp": 320, "gold": 160, "type": "normal"},
            {"name": "伏魔罗汉", "level": 58, "hp": 600, "attack": 60, "defense": 32, "exp": 550, "gold": 275, "type": "elite"},
            {"name": "如来佛祖", "level": 69, "hp": 2800, "attack": 105, "defense": 62, "exp": 2500, "gold": 1250, "type": "boss"}
        ],
        "npcs": ["方丈", "住持", "武僧", "扫地僧"],
        "resources": ["佛珠", "舍利子", "袈裟布"]
    },
    "floating_island": {
        "name": "蓬莱仙岛",
        "name_en": "Floating Island",
        "description": "海外仙山，漂浮云海，仙人居住，奇花异草",
        "level_range": [50, 75],
        "faction": "neutral",
        "core_city": "蓬莱阁",
        "color": "#87CEEB",
        "bg_color": "#0a2a1a",
        "monsters": [
            {"name": "仙禽", "level": 50, "hp": 400, "attack": 48, "defense": 24, "exp": 360, "gold": 180, "type": "normal"},
            {"name": "守山仙翁", "level": 62, "hp": 650, "attack": 64, "defense": 34, "exp": 580, "gold": 290, "type": "elite"},
            {"name": "蓬莱岛主", "level": 73, "hp": 3000, "attack": 110, "defense": 66, "exp": 2700, "gold": 1350, "type": "boss"}
        ],
        "npcs": ["蓬莱仙人", "仙童", "仙女", "炼丹仙师"],
        "resources": ["蓬莱草", "仙果", "灵芝王"]
    },
    "ghost_valley": {
        "name": "鬼谷",
        "name_en": "Ghost Valley",
        "description": "神秘山谷，鬼谷子隐居之所，兵法圣地",
        "level_range": [35, 60],
        "faction": "neutral",
        "core_city": "鬼谷洞",
        "color": "#808080",
        "bg_color": "#0a0a1a",
        "monsters": [
            {"name": "山鬼", "level": 35, "hp": 250, "attack": 34, "defense": 17, "exp": 210, "gold": 105, "type": "normal"},
            {"name": "阴兵", "level": 48, "hp": 460, "attack": 48, "defense": 25, "exp": 420, "gold": 210, "type": "elite"},
            {"name": "鬼谷子", "level": 59, "hp": 2000, "attack": 88, "defense": 50, "exp": 1800, "gold": 900, "type": "boss"}
        ],
        "npcs": ["鬼谷子", "孙膑", "庞涓", "苏秦", "张仪"],
        "resources": ["鬼谷草", "兵法残卷", "纵横符"]
    },
    "nine_heavens": {
        "name": "九重天",
        "name_en": "Nine Heavens",
        "description": "天庭圣地，南天门，凌霄宝殿，众神云集",
        "level_range": [70, 80],
        "faction": "holy_light_alliance",
        "core_city": "凌霄宝殿",
        "color": "#FFD700",
        "bg_color": "#1a1a2e",
        "monsters": [
            {"name": "天兵", "level": 70, "hp": 580, "attack": 66, "defense": 32, "exp": 530, "gold": 265, "type": "normal"},
            {"name": "天将", "level": 76, "hp": 800, "attack": 78, "defense": 40, "exp": 720, "gold": 360, "type": "elite"},
            {"name": "玉皇大帝", "level": 80, "hp": 5000, "attack": 150, "defense": 85, "exp": 5000, "gold": 2500, "type": "world_boss"}
        ],
        "npcs": ["玉帝", "王母", "太上老君", "二郎神", "托塔天王"],
        "resources": ["仙桃", "仙丹", "仙灵石"]
    }
}
