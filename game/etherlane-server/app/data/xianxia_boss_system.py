"""Xianxia Boss Battle and Dungeon System - 修仙Boss战与副本系统"""

# ============================================================
# DUNGEON SCENE MODELING - 副本场景建模
# ============================================================
DUNGEON_SCENES = {
    "wanfu_cave": {
        "name": "万蝠古窟",
        "name_en": "Wanfu Ancient Cave",
        "type": "cave",
        "theme": "dark",
        "description": "古老的蝙蝠巢穴，阴暗潮湿，蝙蝠成群",
        "ambiance": {
            "lighting": "dim",
            "background_music": "eerie_cave",
            "weather_effect": "dripping_water",
            "fog": "heavy"
        },
        "geometry": {
            "floor": "rocky_moss",
            "walls": "ancient_stone",
            "ceiling": "stalactites",
            "props": ["ancient_altar", "broken_pillars", "bone_piles"]
        },
        "color_scheme": {
            "primary": "#1a0a2e",
            "secondary": "#4a0080",
            "accent": "#8b00ff",
            "ambient": "#0a0514"
        }
    },
    "qingyun_temple": {
        "name": "青云大殿",
        "name_en": "Qingyun Temple",
        "type": "temple",
        "theme": "holy",
        "description": "青云门的核心殿堂，仙气缭绕，庄严神圣",
        "ambiance": {
            "lighting": "divine",
            "background_music": "holy_chant",
            "weather_effect": "none",
            "fog": "light_spiritual"
        },
        "geometry": {
            "floor": "jade_tiles",
            "walls": "white_marble",
            "ceiling": "cloud_mosaic",
            "props": ["celestial_incense_burner", "jade_statues", "spirit_lanterns"]
        },
        "color_scheme": {
            "primary": "#00ff7f",
            "secondary": "#0a2e1a",
            "accent": "#7fff00",
            "ambient": "#05140a"
        }
    },
    "flaming_mountain": {
        "name": "火焰山",
        "name_en": "Flaming Mountain",
        "type": "volcanic",
        "theme": "fire",
        "description": "八百里火焰，岩浆流淌，酷热难耐",
        "ambiance": {
            "lighting": "inferno",
            "background_music": "burning_hell",
            "weather_effect": "ash_fall",
            "fog": "smoke"
        },
        "geometry": {
            "floor": "molten_rock",
            "walls": "charred_stone",
            "ceiling": "lava_cavern",
            "props": ["lava_fountains", "burning_trees", "charred_skeletons"]
        },
        "color_scheme": {
            "primary": "#ff4500",
            "secondary": "#8b0000",
            "accent": "#ffd700",
            "ambient": "#2e0a0a"
        }
    },
    "ghost_domain": {
        "name": "鬼域酆都",
        "name_en": "Ghost Domain Fengdu",
        "type": "underworld",
        "theme": "shadow",
        "description": "冥界入口，阴气森森，鬼怪横行",
        "ambiance": {
            "lighting": "ghostly",
            "background_music": "dirge",
            "weather_effect": "will_o_wisps",
            "fog": "soul_mist"
        },
        "geometry": {
            "floor": "bone_ash",
            "walls": "obsidian",
            "ceiling": "void",
            "props": ["river_styx", "blood_altar", "ghost_torches"]
        },
        "color_scheme": {
            "primary": "#4b0082",
            "secondary": "#0a001a",
            "accent": "#9932cc",
            "ambient": "#05000d"
        }
    }
}

# ============================================================
# BOSS MODELING & EFFECTS - Boss建模与特效
# ============================================================
BOSS_MODELS = {
    "black_water_snake": {
        "id": "black_water_snake",
        "name": "黑水玄蛇",
        "name_en": "Black Water Mystic Serpent",
        "level": 35,
        "type": "demon_beast",
        "faction": "demonic",
        "appearance": {
            "size": "colossal",
            "body_type": "serpentine",
            "skin": "iridescent_black_scales",
            "eyes": "glowing_yellow",
            "features": ["venom_fangs", "multiple_heads", "barbed_tail"]
        },
        "animations": {
            "idle": "serpent_coil",
            "attack": "strike_bite",
            "special": "poison_spray",
            "death": "dissolve_black_water"
        },
        "effects": {
            "aura": "toxic_mist",
            "attack_effect": "venom_strike",
            "special_effect": "black_water_tsunami",
            "death_effect": "soul_escape"
        }
    },
    "bull_demon_king": {
        "id": "bull_demon_king",
        "name": "牛魔王",
        "name_en": "Bull Demon King",
        "level": 65,
        "type": "demon_king",
        "faction": "demonic",
        "appearance": {
            "size": "gigantic",
            "body_type": "anthropomorphic_bull",
            "skin": "fire_red_fur",
            "eyes": "burning_orange",
            "features": ["giant_horns", "iron_armor", " flaming_hooves"]
        },
        "animations": {
            "idle": "stomp_ground",
            "attack": "mace_swing",
            "special": "earthquake_stomp",
            "death": "fall_back_crumble"
        },
        "effects": {
            "aura": "heat_shimmer",
            "attack_effect": "fire_tracer",
            "special_effect": "inferno_surge",
            "death_effect": "volcanic_eruption"
        }
    },
    "qingyun_zhangjiao": {
        "id": "qingyun_zhangjiao",
        "name": "道玄真人",
        "name_en": "Reverend Daoxuan",
        "level": 75,
        "type": "cultivator",
        "faction": "orthodox",
        "appearance": {
            "size": "tall",
            "body_type": "slim_elder",
            "skin": "pale_immortal",
            "eyes": "deep_wisdom",
            "features": ["white_beard", "immortal_robes", "floating_sword"]
        },
        "animations": {
            "idle": "meditation_float",
            "attack": "sword_art_cast",
            "special": "ancient_sword_formation",
            "death": "ascend_light"
        },
        "effects": {
            "aura": "jade_qi",
            "attack_effect": "sword_light",
            "special_effect": "thousand_swords_unleash",
            "death_effect": "immortal_transcend"
        }
    }
}

# ============================================================
# BOSS BATTLE MECHANICS - Boss战机制
# ============================================================
BOSS_MECHANICS = {
    "black_water_snake": {
        "phases": 3,
        "phase_transitions": [
            {"hp_percent": 70, "trigger": "summon_water_elementals"},
            {"hp_percent": 40, "trigger": "rage_venom"}
        ],
        "abilities": [
            {
                "name": "毒牙撕咬",
                "name_en": "Venom Bite",
                "type": "melee",
                "damage": 45,
                "effect": "poison_stack",
                "cooldown": 3
            },
            {
                "name": "黑水海啸",
                "name_en": "Black Water Tsunami",
                "type": "aoe",
                "damage": 35,
                "effect": "knockback",
                "cooldown": 8
            },
            {
                "name": "蜕皮再生",
                "name_en": "Shed Regeneration",
                "type": "heal",
                "heal_amount": 100,
                "cooldown": 15
            }
        ],
        "weak_points": ["head", "underbelly"],
        "resistances": {"poison": 0.9, "water": 0.8},
        "vulnerabilities": {"fire": 1.5, "lightning": 1.3}
    },
    "bull_demon_king": {
        "phases": 3,
        "phase_transitions": [
            {"hp_percent": 60, "trigger": "transform_true_form"},
            {"hp_percent": 30, "trigger": "call_brothers"}
        ],
        "abilities": [
            {
                "name": "混铁棍横扫",
                "name_en": "Mace Sweep",
                "type": "melee",
                "damage": 65,
                "effect": "stun",
                "cooldown": 4
            },
            {
                "name": "真火喷发",
                "name_en": "True Fire Eruption",
                "type": "aoe",
                "damage": 50,
                "effect": "burn_stack",
                "cooldown": 10
            },
            {
                "name": "法天象地",
                "name_en": "Giant Form",
                "type": "buff",
                "buff_stats": {"attack": 1.3, "defense": 1.2},
                "duration": 12,
                "cooldown": 20
            }
        ],
        "weak_points": ["eyes", "knees"],
        "resistances": {"fire": 0.9, "physical": 0.7},
        "vulnerabilities": {"water": 1.5, "ice": 1.3}
    },
    "qingyun_zhangjiao": {
        "phases": 4,
        "phase_transitions": [
            {"hp_percent": 75, "trigger": "summon_sword_servants"},
            {"hp_percent": 50, "trigger": "activate_zhuxian_sword"},
            {"hp_percent": 25, "trigger": "final_formation"}
        ],
        "abilities": [
            {
                "name": "太极玄清斩",
                "name_en": "Taiji Xuanqing Slash",
                "type": "ranged",
                "damage": 70,
                "effect": "defense_reduction",
                "cooldown": 3
            },
            {
                "name": "神剑御雷真诀",
                "name_en": "Divine Sword Lightning",
                "type": "aoe",
                "damage": 60,
                "effect": "paralyze",
                "cooldown": 12
            },
            {
                "name": "诛仙剑阵",
                "name_en": "Immortal Execution Formation",
                "type": "ultimate",
                "damage": 120,
                "effect": "piercing",
                "cooldown": 25
            },
            {
                "name": "仙气护体",
                "name_en": "Immortal Shield",
                "type": "shield",
                "shield_amount": 200,
                "cooldown": 18
            }
        ],
        "weak_points": ["back", "sword_hand"],
        "resistances": {"lightning": 0.9, "light": 0.8},
        "vulnerabilities": {"shadow": 1.4, "poison": 1.2}
    }
}

# ============================================================
# DUNGEON STORY & QUEST LINKS - 副本剧情与任务关联
# ============================================================
DUNGEON_STORIES = {
    "wanfu_cave": {
        "id": "wanfu_cave",
        "name": "万蝠古窟探险",
        "name_en": "Wanfu Cave Expedition",
        "main_story_link": "xianxia_story_3_3",
        "side_quests": ["search_for_burning_stick", "rescue_captured_cultivators"],
        "lore": "万蝠古窟相传是上古魔道修士的修炼之地，后被吸血蝙蝠占据，成为一处凶险之地。张小凡与陆雪琪曾在此历练，发现了滴血洞的秘密。",
        "intro_dialogue": [
            {"speaker": "张小凡", "text": "这里就是万蝠古窟了，感觉有一股强大的妖气..."},
            {"speaker": "陆雪琪", "text": "小心，这些蝙蝠似乎被什么东西控制着。"},
            {"speaker": "系统", "text": "突然，一只巨大的黑水玄蛇从古窟深处窜出！"}
        ],
        "victory_dialogue": [
            {"speaker": "陆雪琪", "text": "这玄蛇终于被击败了..."},
            {"speaker": "张小凡", "text": "看那边，好像有个洞口！"},
            {"speaker": "系统", "text": "你发现了通往滴血洞的入口！"}
        ]
    },
    "flaming_mountain": {
        "id": "flaming_mountain",
        "name": "火焰山借扇",
        "name_en": "Borrowing the Fan at Flaming Mountain",
        "main_story_link": "xianxia_story_6_1",
        "side_quests": ["find_land_god", "appease_iron_fan"],
        "lore": "火焰山八百里火焰，是当年孙悟空踢翻老君炼丹炉落下的火砖所化。唯有铁扇公主的芭蕉扇能熄灭这火焰。",
        "intro_dialogue": [
            {"speaker": "土地公", "text": "这火焰山的火，只有铁扇公主的芭蕉扇能灭啊！"},
            {"speaker": "孙悟空", "text": "待俺老孙去借扇一用！"},
            {"speaker": "系统", "text": "牛魔王出现在你面前，挡住了去路！"}
        ],
        "victory_dialogue": [
            {"speaker": "牛魔王", "text": "罢了罢了，这扇子你们拿去！"},
            {"speaker": "铁扇公主", "text": "只望你们熄灭火焰山后，归还此扇。"},
            {"speaker": "系统", "text": "你获得了芭蕉扇！火焰山的火焰可以熄灭了！"}
        ]
    },
    "qingyun_temple": {
        "id": "qingyun_temple",
        "name": "青云殿悟道",
        "name_en": "Enlightenment at Qingyun Temple",
        "main_story_link": "xianxia_story_8_2",
        "side_quests": ["prove_your_skill", "protect_temple"],
        "lore": "青云大殿是青云门的核心，道玄真人在此修炼多年。如今魔教来犯，你需与道玄真人一同守护青云山！",
        "intro_dialogue": [
            {"speaker": "道玄真人", "text": "小友，魔教来犯，你可愿与我一同守护青云山？"},
            {"speaker": "你", "text": "晚辈愿助一臂之力！"},
            {"speaker": "系统", "text": "突然，一股强大的气息出现！道玄真人要考验你的实力！"}
        ],
        "victory_dialogue": [
            {"speaker": "道玄真人", "text": "好！好！好！小友实力不凡！"},
            {"speaker": "道玄真人", "text": "这本《太极玄清道》就赠予你，望你勤加修炼！"},
            {"speaker": "系统", "text": "你获得了道玄真人的认可！"}
        ]
    }
}

# ============================================================
# BALANCED DUNGEON REWARDS - 平衡的副本奖励
# ============================================================
DUNGEON_REWARDS = {
    "wanfu_cave": {
        "exp_range": [5000, 8000],
        "gold_range": [2000, 3500],
        "guaranteed_items": [
            {"name": "玄蛇胆", "type": "material", "quality": "rare"},
            {"name": "避毒珠", "type": "accessory", "quality": "epic"}
        ],
        "loot_table": [
            {"item": "黑水剑", "type": "weapon", "quality": "epic", "chance": 0.15},
            {"item": "毒牙匕首", "type": "weapon", "quality": "rare", "chance": 0.25},
            {"item": "蛇鳞甲", "type": "armor", "quality": "epic", "chance": 0.12},
            {"item": "洗髓丹", "type": "pill", "quality": "rare", "chance": 0.35}
        ],
        "achievements": ["first_black_water_snake", "no_damage_clear"]
    },
    "flaming_mountain": {
        "exp_range": [15000, 22000],
        "gold_range": [6000, 9000],
        "guaranteed_items": [
            {"name": "牛魔王角", "type": "material", "quality": "epic"},
            {"name": "火焰丹", "type": "pill", "quality": "epic"}
        ],
        "loot_table": [
            {"item": "混铁棍", "type": "weapon", "quality": "legendary", "chance": 0.08},
            {"item": "焰鳞铠", "type": "armor", "quality": "epic", "chance": 0.18},
            {"item": "芭蕉扇碎片", "type": "material", "quality": "legendary", "chance": 0.10},
            {"item": "九转金丹", "type": "pill", "quality": "epic", "chance": 0.25}
        ],
        "achievements": ["defeat_bull_demon_king", "flawless_victory"]
    },
    "qingyun_temple": {
        "exp_range": [35000, 50000],
        "gold_range": [15000, 22000],
        "guaranteed_items": [
            {"name": "太极玄清道残卷", "type": "scroll", "quality": "legendary"},
            {"name": "青云仙剑", "type": "weapon", "quality": "legendary"}
        ],
        "loot_table": [
            {"item": "诛仙剑碎片", "type": "material", "quality": "mythic", "chance": 0.05},
            {"item": "道玄法袍", "type": "armor", "quality": "legendary", "chance": 0.10},
            {"item": "通天箓", "type": "scroll", "quality": "legendary", "chance": 0.08},
            {"item": "增寿丹", "type": "pill", "quality": "epic", "chance": 0.30}
        ],
        "achievements": ["defeat_daoxuan", "receive_immortal_blessing"]
    }
}
