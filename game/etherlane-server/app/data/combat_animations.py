"""Combat animations and skill effects for all characters, classes, and monsters."""

# ============================================================
# COMBAT ANIMATION SYSTEM - 战斗动画系统
# ============================================================

# Animation presets
ANIMATION_TYPES = {
    "attack_basic": "基础攻击动画",
    "attack_heavy": "重击动画",
    "attack_combo": "连击动画",
    "spell_cast": "施法动画",
    "skill_prepare": "技能准备动画",
    "skill_release": "技能释放动画",
    "buff_apply": "增益动画",
    "debuff_apply": "减益动画",
    "hit_reaction": "受击动画",
    "death_animation": "死亡动画",
    "victory_pose": "胜利姿势",
    "idle_combat": "战斗待机动画"
}

# Effect colors by element
ELEMENT_COLORS = {
    "fire": "#FF4500",
    "ice": "#00BFFF",
    "lightning": "#FFD700",
    "earth": "#8B4513",
    "wind": "#98FB98",
    "light": "#FFFACD",
    "dark": "#4B0082",
    "poison": "#32CD32",
    "holy": "#FFD700",
    "shadow": "#2F4F4F",
    "star": "#E6E6FA",
    "blood": "#8B0000",
    "sword": "#C0C0C0",
    "alchemy": "#FF6347"
}

# ============================================================
# CLASS COMBAT ANIMATIONS - 职业战斗动画
# ============================================================

CLASS_ANIMATIONS = {
    "warrior": {
        "name": "战士",
        "basic_attack": {
            "animation": "attack_basic",
            "effects": [
                {"type": "sword_slash", "color": "#C0C0C0", "duration": 0.3},
                {"type": "impact_particles", "color": "#FFD700", "count": 8}
            ],
            "sound": "sword_swing"
        },
        "skills": {
            "heroic_strike": {
                "name": "英勇打击",
                "prepare_animation": "skill_prepare",
                "prepare_effects": [
                    {"type": "aura", "color": "#FFD700", "radius": 50, "duration": 0.5}
                ],
                "release_animation": "attack_heavy",
                "release_effects": [
                    {"type": "sword_slash_heavy", "color": "#FFD700", "duration": 0.4},
                    {"type": "shockwave", "color": "#FFD700", "width": 80, "distance": 150},
                    {"type": "impact_explosion", "color": "#FFA500", "radius": 60}
                ],
                "camera_shake": 0.3,
                "sound": "heroic_strike"
            },
            "whirlwind": {
                "name": "旋风斩",
                "prepare_animation": "skill_prepare",
                "prepare_effects": [
                    {"type": "wind_spin", "color": "#98FB98", "radius": 60, "duration": 0.6}
                ],
                "release_animation": "attack_combo",
                "release_effects": [
                    {"type": "whirlwind", "color": "#C0C0C0", "radius": 120, "duration": 1.2, "slices": 8},
                    {"type": "debris_particles", "color": "#8B4513", "count": 20}
                ],
                "camera_shake": 0.2,
                "sound": "whirlwind"
            },
            "shield_wall": {
                "name": "盾墙",
                "animation": "buff_apply",
                "effects": [
                    {"type": "shield_bubble", "color": "#4169E1", "radius": 80, "duration": 5.0},
                    {"type": "shield_sparkles", "color": "#87CEEB", "count": 15}
                ],
                "sound": "shield_up"
            },
            "execute": {
                "name": "斩杀",
                "prepare_animation": "skill_prepare",
                "prepare_effects": [
                    {"type": "dark_aura", "color": "#8B0000", "radius": 70, "duration": 0.8},
                    {"type": "blood_drip", "color": "#8B0000", "count": 10}
                ],
                "release_animation": "attack_heavy",
                "release_effects": [
                    {"type": "execution_slash", "color": "#8B0000", "duration": 0.6},
                    {"type": "blood_burst", "color": "#8B0000", "radius": 100},
                    {"type": "screen_flash", "color": "#8B0000", "duration": 0.2}
                ],
                "camera_shake": 0.5,
                "sound": "execute"
            },
            "battle_shout": {
                "name": "战吼",
                "animation": "skill_release",
                "effects": [
                    {"type": "shout_wave", "color": "#FFD700", "radius": 200, "duration": 0.8},
                    {"type": "buff_icon", "icon": "attack_up", "target": "all_allies"}
                ],
                "sound": "battle_shout"
            }
        },
        "hit_reaction": {
            "animation": "hit_reaction",
            "effects": [
                {"type": "hit_flash", "color": "#FFFFFF", "duration": 0.1},
                {"type": "damage_number", "position": "top"}
            ]
        },
        "death_animation": {
            "animation": "death_animation",
            "effects": [
                {"type": "fall_down", "duration": 0.8},
                {"type": "dust_cloud", "color": "#8B4513", "radius": 60}
            ]
        }
    },
    
    "paladin": {
        "name": "圣骑士",
        "basic_attack": {
            "animation": "attack_basic",
            "effects": [
                {"type": "holy_slash", "color": "#FFD700", "duration": 0.3},
                {"type": "holy_particles", "color": "#FFFACD", "count": 6}
            ],
            "sound": "holy_swing"
        },
        "skills": {
            "holy_strike": {
                "name": "圣光打击",
                "prepare_animation": "skill_prepare",
                "prepare_effects": [
                    {"type": "holy_aura", "color": "#FFD700", "radius": 40, "duration": 0.4}
                ],
                "release_animation": "attack_basic",
                "release_effects": [
                    {"type": "holy_slash_heavy", "color": "#FFD700", "duration": 0.4},
                    {"type": "holy_explosion", "color": "#FFFACD", "radius": 50},
                    {"type": "cross_light", "color": "#FFD700", "size": 80}
                ],
                "sound": "holy_strike"
            },
            "holy_shield": {
                "name": "圣光护盾",
                "animation": "buff_apply",
                "effects": [
                    {"type": "holy_shield_bubble", "color": "#FFD700", "radius": 70, "duration": 4.0},
                    {"type": "holy_runes", "color": "#FFFACD", "count": 8, "orbit": True}
                ],
                "sound": "holy_shield"
            },
            "lay_on_hands": {
                "name": "圣疗术",
                "animation": "spell_cast",
                "effects": [
                    {"type": "holy_beam", "color": "#FFD700", "target": "ally", "duration": 1.0},
                    {"type": "heal_particles", "color": "#90EE90", "count": 30},
                    {"type": "heal_number", "position": "top"}
                ],
                "sound": "heal"
            },
            "judgment": {
                "name": "审判",
                "prepare_animation": "skill_prepare",
                "prepare_effects": [
                    {"type": "holy_light_from_above", "color": "#FFD700", "duration": 0.6}
                ],
                "release_animation": "skill_release",
                "release_effects": [
                    {"type": "judgment_hammer", "color": "#FFD700", "size": 100, "duration": 0.5},
                    {"type": "holy_explosion_massive", "color": "#FFFACD", "radius": 120},
                    {"type": "screen_flash", "color": "#FFD700", "duration": 0.15}
                ],
                "camera_shake": 0.4,
                "sound": "judgment"
            },
            "divine_protection": {
                "name": "神圣守护",
                "animation": "buff_apply",
                "effects": [
                    {"type": "invincible_aura", "color": "#FFD700", "radius": 90, "duration": 3.0},
                    {"type": "wings_holy", "color": "#FFFACD", "size": 120},
                    {"type": "holy_crown", "color": "#FFD700", "position": "head"}
                ],
                "sound": "divine_protection"
            }
        },
        "hit_reaction": {
            "animation": "hit_reaction",
            "effects": [
                {"type": "holy_resist", "color": "#FFD700", "duration": 0.15},
                {"type": "damage_number", "position": "top"}
            ]
        },
        "death_animation": {
            "animation": "death_animation",
            "effects": [
                {"type": "kneel_down", "duration": 0.6},
                {"type": "holy_particles_rise", "color": "#FFFACD", "count": 40},
                {"type": "light_fade", "duration": 1.0}
            ]
        }
    },
    
    "assassin": {
        "name": "刺客",
        "basic_attack": {
            "animation": "attack_basic",
            "effects": [
                {"type": "dagger_slash", "color": "#808080", "duration": 0.2},
                {"type": "shadow_trail", "color": "#2F4F4F", "length": 30}
            ],
            "sound": "dagger_swing"
        },
        "skills": {
            "backstab": {
                "name": "背刺",
                "prepare_animation": "shadow_step",
                "prepare_effects": [
                    {"type": "shadow_teleport", "color": "#4B0082", "duration": 0.3},
                    {"type": "shadow_particles", "color": "#2F4F4F", "count": 15}
                ],
                "release_animation": "attack_heavy",
                "release_effects": [
                    {"type": "backstab_slash", "color": "#8B0000", "duration": 0.35},
                    {"type": "blood_spurt", "color": "#8B0000", "count": 12},
                    {"type": "critical_effect", "color": "#FF0000", "size": 50}
                ],
                "sound": "backstab"
            },
            "stealth": {
                "name": "潜行",
                "animation": "buff_apply",
                "effects": [
                    {"type": "stealth_cloak", "color": "#2F4F4F", "opacity": 0.3, "duration": 12.0},
                    {"type": "shadow_smoke", "color": "#1a1a1a", "radius": 40}
                ],
                "sound": "stealth"
            },
            "blade_flurry": {
                "name": "剑刃乱舞",
                "prepare_animation": "skill_prepare",
                "prepare_effects": [
                    {"type": "shadow_spin", "color": "#4B0082", "radius": 50, "duration": 0.4}
                ],
                "release_animation": "attack_combo",
                "release_effects": [
                    {"type": "dagger_flurry", "color": "#808080", "count": 12, "duration": 0.8},
                    {"type": "shadow_cuts", "color": "#2F4F4F", "count": 8},
                    {"type": "blood_splatter", "color": "#8B0000", "count": 20}
                ],
                "sound": "blade_flurry"
            },
            "eviscerate": {
                "name": "剔骨",
                "prepare_animation": "skill_prepare",
                "prepare_effects": [
                    {"type": "combo_points", "color": "#FF4500", "count": 5, "position": "above"}
                ],
                "release_animation": "attack_heavy",
                "release_effects": [
                    {"type": "eviscerate_strike", "color": "#8B0000", "duration": 0.5},
                    {"type": "blood_explosion", "color": "#8B0000", "radius": 80},
                    {"type": "bone_shards", "color": "#F5F5DC", "count": 10}
                ],
                "camera_shake": 0.3,
                "sound": "eviscerate"
            },
            "shadow_step": {
                "name": "暗影步",
                "animation": "skill_release",
                "effects": [
                    {"type": "shadow_teleport_long", "color": "#4B0082", "duration": 0.4, "distance": 200},
                    {"type": "shadow_portal", "color": "#2F4F4F", "radius": 30},
                    {"type": "shadow_particles_trail", "color": "#1a1a1a", "count": 25}
                ],
                "sound": "shadow_step"
            }
        },
        "hit_reaction": {
            "animation": "hit_reaction",
            "effects": [
                {"type": "shadow_dodge", "color": "#2F4F4F", "duration": 0.1},
                {"type": "damage_number", "position": "top"}
            ]
        },
        "death_animation": {
            "animation": "death_animation",
            "effects": [
                {"type": "collapse_shadow", "duration": 0.7},
                {"type": "shadow_dissolve", "color": "#1a1a1a", "duration": 1.0},
                {"type": "shadow_particles_fade", "color": "#2F4F4F", "count": 30}
            ]
        }
    },
    
    "mage": {
        "name": "法师",
        "basic_attack": {
            "animation": "spell_cast",
            "effects": [
                {"type": "magic_bolt", "color": "#9370DB", "size": 20, "speed": "fast"},
                {"type": "magic_sparkles", "color": "#E6E6FA", "count": 5}
            ],
            "sound": "magic_bolt"
        },
        "skills": {
            "fireball": {
                "name": "火球术",
                "prepare_animation": "spell_cast",
                "prepare_effects": [
                    {"type": "fire_gather", "color": "#FF4500", "radius": 30, "duration": 0.5},
                    {"type": "fire_sparks", "color": "#FFA500", "count": 10}
                ],
                "release_animation": "skill_release",
                "release_effects": [
                    {"type": "fireball_projectile", "color": "#FF4500", "size": 45, "trail": "#FFA500", "duration": 0.4},
                    {"type": "fire_explosion", "color": "#FF4500", "radius": 70, "duration": 0.5},
                    {"type": "fire_ring", "color": "#FF6347", "radius": 90},
                    {"type": "smoke_cloud", "color": "#696969", "radius": 50}
                ],
                "camera_shake": 0.25,
                "sound": "fireball"
            },
            "blizzard": {
                "name": "暴风雪",
                "prepare_animation": "spell_cast",
                "prepare_effects": [
                    {"type": "ice_cloud", "color": "#B0E0E6", "radius": 150, "duration": 0.6}
                ],
                "release_animation": "skill_release",
                "release_effects": [
                    {"type": "snowfall", "color": "#FFFFFF", "count": 80, "duration": 2.0},
                    {"type": "ice_shards", "color": "#00BFFF", "count": 25, "size": 20},
                    {"type": "ice_ground", "color": "#B0E0E6", "radius": 140, "duration": 3.0},
                    {"type": "cold_breath", "color": "#E0FFFF", "count": 15}
                ],
                "sound": "blizzard"
            },
            "ice_barrier": {
                "name": "寒冰屏障",
                "animation": "buff_apply",
                "effects": [
                    {"type": "ice_bubble", "color": "#00BFFF", "radius": 75, "duration": 5.0, "opacity": 0.7},
                    {"type": "ice_crystals", "color": "#B0E0E6", "count": 12, "orbit": True},
                    {"type": "frost_aura", "color": "#E0FFFF", "radius": 60}
                ],
                "sound": "ice_barrier"
            },
            "star_burst": {
                "name": "星爆术",
                "prepare_animation": "spell_cast",
                "prepare_effects": [
                    {"type": "star_gather", "color": "#E6E6FA", "radius": 50, "duration": 0.8},
                    {"type": "constellation_pattern", "color": "#FFD700", "size": 80}
                ],
                "release_animation": "skill_release",
                "release_effects": [
                    {"type": "star_explosion", "color": "#E6E6FA", "radius": 100, "duration": 0.6},
                    {"type": "star_shower", "color": "#FFD700", "count": 30, "duration": 1.0},
                    {"type": "light_flash", "color": "#FFFFFF", "duration": 0.2},
                    {"type": "screen_flash", "color": "#E6E6FA", "duration": 0.15}
                ],
                "camera_shake": 0.35,
                "sound": "star_burst"
            },
            "blink": {
                "name": "闪现",
                "animation": "skill_release",
                "effects": [
                    {"type": "magic_teleport", "color": "#9370DB", "duration": 0.25, "distance": 180},
                    {"type": "magic_poof", "color": "#E6E6FA", "radius": 35},
                    {"type": "sparkle_trail", "color": "#FFD700", "count": 20}
                ],
                "sound": "blink"
            }
        },
        "hit_reaction": {
            "animation": "hit_reaction",
            "effects": [
                {"type": "magic_flinch", "color": "#9370DB", "duration": 0.15},
                {"type": "damage_number", "position": "top"}
            ]
        },
        "death_animation": {
            "animation": "death_animation",
            "effects": [
                {"type": "collapse_magic", "duration": 0.6},
                {"type": "magic_dissolve", "color": "#9370DB", "duration": 1.0},
                {"type": "star_particles_rise", "color": "#E6E6FA", "count": 35}
            ]
        }
    },
    
    "priest": {
        "name": "祭司",
        "basic_attack": {
            "animation": "spell_cast",
            "effects": [
                {"type": "holy_bolt", "color": "#FFD700", "size": 18, "speed": "medium"},
                {"type": "holy_sparkles", "color": "#FFFACD", "count": 4}
            ],
            "sound": "holy_bolt"
        },
        "skills": {
            "heal": {
                "name": "治疗术",
                "animation": "spell_cast",
                "effects": [
                    {"type": "heal_beam", "color": "#90EE90", "target": "ally", "duration": 0.8},
                    {"type": "heal_circle", "color": "#98FB98", "radius": 50, "target": "ally"},
                    {"type": "heal_particles", "color": "#90EE90", "count": 25, "target": "ally"},
                    {"type": "heal_number", "position": "top", "target": "ally"}
                ],
                "sound": "heal"
            },
            "renew": {
                "name": "恢复",
                "animation": "buff_apply",
                "effects": [
                    {"type": "renew_aura", "color": "#90EE90", "radius": 40, "duration": 6.0, "target": "ally"},
                    {"type": "heal_leaves", "color": "#98FB98", "count": 15, "target": "ally"}
                ],
                "sound": "renew"
            },
            "power_word_shield": {
                "name": "真言术·盾",
                "animation": "buff_apply",
                "effects": [
                    {"type": "discipline_shield", "color": "#4169E1", "radius": 65, "duration": 4.0, "target": "ally"},
                    {"type": "shield_runes", "color": "#87CEEB", "count": 6, "orbit": True, "target": "ally"},
                    {"type": "absorb_effect", "color": "#4169E1", "target": "ally"}
                ],
                "sound": "power_word_shield"
            },
            "shadow_word_pain": {
                "name": "暗影词术·痛",
                "prepare_animation": "spell_cast",
                "prepare_effects": [
                    {"type": "shadow_gather", "color": "#4B0082", "radius": 25, "duration": 0.4}
                ],
                "release_animation": "skill_release",
                "release_effects": [
                    {"type": "shadow_bolt", "color": "#4B0082", "size": 30, "duration": 0.3},
                    {"type": "shadow_dot", "color": "#2F4F4F", "duration": 8.0, "target": "enemy"},
                    {"type": "pain_particles", "color": "#8B0000", "count": 8, "target": "enemy"}
                ],
                "sound": "shadow_word_pain"
            },
            "resurrection": {
                "name": "复活",
                "prepare_animation": "spell_cast",
                "prepare_effects": [
                    {"type": "resurrection_light", "color": "#FFD700", "duration": 2.0, "target": "dead_ally"},
                    {"type": "holy_circle_large", "color": "#FFFACD", "radius": 100, "target": "dead_ally"}
                ],
                "release_animation": "skill_release",
                "release_effects": [
                    {"type": "resurrection_beam", "color": "#FFD700", "target": "dead_ally", "duration": 1.5},
                    {"type": "wings_holy_small", "color": "#FFFACD", "target": "dead_ally"},
                    {"type": "revive_particles", "color": "#FFD700", "count": 50, "target": "dead_ally"}
                ],
                "sound": "resurrection"
            }
        },
        "hit_reaction": {
            "animation": "hit_reaction",
            "effects": [
                {"type": "holy_flinch", "color": "#FFD700", "duration": 0.12},
                {"type": "damage_number", "position": "top"}
            ]
        },
        "death_animation": {
            "animation": "death_animation",
            "effects": [
                {"type": "kneel_prayer", "duration": 0.7},
                {"type": "holy_light_ascend", "color": "#FFFACD", "duration": 1.5},
                {"type": "holy_particles_rise", "color": "#FFD700", "count": 45}
            ]
        }
    },
    
    "ranger": {
        "name": "游侠",
        "basic_attack": {
            "animation": "attack_basic",
            "effects": [
                {"type": "arrow_shot", "color": "#8B4513", "trail": "#D2B48C", "speed": "very_fast"},
                {"type": "bow_string_vibrate", "color": "#8B4513"}
            ],
            "sound": "arrow_shot"
        },
        "skills": {
            "aimed_shot": {
                "name": "瞄准射击",
                "prepare_animation": "skill_prepare",
                "prepare_effects": [
                    {"type": "aim_zoom", "duration": 0.8},
                    {"type": "crosshair_target", "color": "#FF0000", "size": 40},
                    {"type": "focus_aura", "color": "#90EE90", "radius": 30}
                ],
                "release_animation": "attack_basic",
                "release_effects": [
                    {"type": "arrow_aimed", "color": "#FFD700", "trail": "#FFA500", "size": 30, "speed": "extreme"},
                    {"type": "impact_heavy", "color": "#FFD700", "radius": 45},
                    {"type": "pierce_effect", "color": "#FFD700"}
                ],
                "sound": "aimed_shot"
            },
            "multi_shot": {
                "name": "多重射击",
                "prepare_animation": "skill_prepare",
                "prepare_effects": [
                    {"type": "multiple_arrows_load", "color": "#8B4513", "count": 5}
                ],
                "release_animation": "attack_basic",
                "release_effects": [
                    {"type": "arrow_barrage", "color": "#8B4513", "count": 7, "spread": 45, "duration": 0.3},
                    {"type": "multiple_impacts", "color": "#D2B48C", "count": 7},
                    {"type": "debris_wood", "color": "#8B4513", "count": 15}
                ],
                "sound": "multi_shot"
            },
            "trap": {
                "name": "陷阱",
                "animation": "skill_release",
                "effects": [
                    {"type": "trap_place", "color": "#8B4513", "duration": 0.4},
                    {"type": "trap_markers", "color": "#FF4500", "radius": 50, "duration": 10.0},
                    {"type": "bear_trap_model", "color": "#696969"}
                ],
                "sound": "trap_place"
            },
            "rapid_fire": {
                "name": "急速射击",
                "prepare_animation": "skill_prepare",
                "prepare_effects": [
                    {"type": "speed_aura", "color": "#00BFFF", "radius": 35, "duration": 0.5}
                ],
                "release_animation": "attack_combo",
                "release_effects": [
                    {"type": "arrow_rapid", "color": "#00BFFF", "count": 15, "duration": 1.2, "interval": 0.08},
                    {"type": "rapid_fire_muzzle", "color": "#87CEEB", "count": 15},
                    {"type": "wind_trail", "color": "#98FB98", "duration": 1.0}
                ],
                "sound": "rapid_fire"
            },
            "disengage": {
                "name": "脱离",
                "animation": "skill_release",
                "effects": [
                    {"type": "back_flip", "color": "#98FB98", "distance": 120, "duration": 0.5},
                    {"type": "leaves_throw", "color": "#90EE90", "count": 20},
                    {"type": "smoke_bomb_small", "color": "#696969", "radius": 30}
                ],
                "sound": "disengage"
            }
        },
        "hit_reaction": {
            "animation": "hit_reaction",
            "effects": [
                {"type": "hit_stagger", "color": "#D2B48C", "duration": 0.1},
                {"type": "damage_number", "position": "top"}
            ]
        },
        "death_animation": {
            "animation": "death_animation",
            "effects": [
                {"type": "fall_back", "duration": 0.6},
                {"type": "bow_drop", "color": "#8B4513"},
                {"type": "leaves_scatter", "color": "#90EE90", "count": 25}
            ]
        }
    },
    
    "monk": {
        "name": "武僧",
        "basic_attack": {
            "animation": "attack_basic",
            "effects": [
                {"type": "punch_fast", "color": "#F5DEB3", "duration": 0.15},
                {"type": "chi_trail", "color": "#FFD700", "length": 20}
            ],
            "sound": "punch"
        },
        "skills": {
            "tiger_palm": {
                "name": "虎掌",
                "prepare_animation": "skill_prepare",
                "prepare_effects": [
                    {"type": "tiger_aura", "color": "#FF8C00", "radius": 40, "duration": 0.4},
                    {"type": "tiger_paws", "color": "#FF8C00", "size": 35}
                ],
                "release_animation": "attack_heavy",
                "release_effects": [
                    {"type": "tiger_strike", "color": "#FF8C00", "duration": 0.35},
                    {"type": "shockwave_tiger", "color": "#FF8C00", "width": 70, "distance": 100},
                    {"type": "impact_heavy", "color": "#FFD700", "radius": 50}
                ],
                "camera_shake": 0.2,
                "sound": "tiger_palm"
            },
            "rising_sun_kick": {
                "name": "旭日东升踢",
                "prepare_animation": "skill_prepare",
                "prepare_effects": [
                    {"type": "spin_prepare", "color": "#FFD700", "radius": 30, "duration": 0.3}
                ],
                "release_animation": "attack_combo",
                "release_effects": [
                    {"type": "kick_spinning", "color": "#FFD700", "duration": 0.6},
                    {"type": "sun_flare", "color": "#FFD700", "size": 80, "duration": 0.4},
                    {"type": "rising_energy", "color": "#FFA500", "height": 120},
                    {"type": "light_flash", "color": "#FFFFFF", "duration": 0.15}
                ],
                "camera_shake": 0.25,
                "sound": "rising_sun_kick"
            },
            "keg_smash": {
                "name": "醉酒猛击",
                "prepare_animation": "skill_prepare",
                "prepare_effects": [
                    {"type": "drunk_sway", "color": "#CD853F", "duration": 0.5},
                    {"type": "beer_bottle", "color": "#FFD700"}
                ],
                "release_animation": "attack_heavy",
                "release_effects": [
                    {"type": "keg_swing", "color": "#8B4513", "duration": 0.4},
                    {"type": "beer_splash", "color": "#FFD700", "count": 20},
                    {"type": "impact_wet", "color": "#CD853F", "radius": 55},
                    {"type": "slow_debuff", "color": "#87CEEB", "duration": 3.0, "target": "enemy"}
                ],
                "sound": "keg_smash"
            },
            "chi_wave": {
                "name": "真气波",
                "prepare_animation": "spell_cast",
                "prepare_effects": [
                    {"type": "chi_gather", "color": "#FFD700", "radius": 45, "duration": 0.6},
                    {"type": "chi_orbs", "color": "#FFFACD", "count": 5}
                ],
                "release_animation": "skill_release",
                "release_effects": [
                    {"type": "chi_wave_release", "color": "#FFD700", "width": 100, "distance": 180, "duration": 0.5},
                    {"type": "heal_aoe", "color": "#90EE90", "radius": 80, "target": "allies"},
                    {"type": "damage_aoe", "color": "#FF8C00", "radius": 80, "target": "enemies"}
                ],
                "sound": "chi_wave"
            },
            "fortifying_brew": {
                "name": "壮胆酒",
                "animation": "buff_apply",
                "effects": [
                    {"type": "drink_animation", "duration": 0.5},
                    {"type": "fortify_aura", "color": "#CD853F", "radius": 50, "duration": 10.0},
                    {"type": "beer_bubbles", "color": "#FFD700", "count": 15},
                    {"type": "damage_reduction_icon", "color": "#8B4513"}
                ],
                "sound": "drink"
            }
        },
        "hit_reaction": {
            "animation": "hit_reaction",
            "effects": [
                {"type": "chi_block", "color": "#FFD700", "duration": 0.1},
                {"type": "damage_number", "position": "top"}
            ]
        },
        "death_animation": {
            "animation": "death_animation",
            "effects": [
                {"type": "cross_leg_fall", "duration": 0.8},
                {"type": "chi_release", "color": "#FFD700", "radius": 60},
                {"type": "peaceful_fade", "duration": 1.2}
            ]
        }
    },
    
    "shadow_mage": {
        "name": "暗影法师",
        "basic_attack": {
            "animation": "spell_cast",
            "effects": [
                {"type": "shadow_bolt_small", "color": "#4B0082", "size": 18, "speed": "medium"},
                {"type": "shadow_sparkles", "color": "#2F4F4F", "count": 4}
            ],
            "sound": "shadow_bolt"
        },
        "skills": {
            "shadow_bolt": {
                "name": "暗影箭",
                "prepare_animation": "spell_cast",
                "prepare_effects": [
                    {"type": "shadow_gather_hands", "color": "#4B0082", "radius": 25, "duration": 0.4}
                ],
                "release_animation": "skill_release",
                "release_effects": [
                    {"type": "shadow_bolt_large", "color": "#4B0082", "size": 40, "trail": "#2F4F4F", "duration": 0.35},
                    {"type": "shadow_impact", "color": "#4B0082", "radius": 50},
                    {"type": "shadow_tendrils", "color": "#2F4F4F", "count": 8}
                ],
                "sound": "shadow_bolt_heavy"
            },
            "corruption": {
                "name": "腐蚀术",
                "prepare_animation": "spell_cast",
                "prepare_effects": [
                    {"type": "corruption_seed", "color": "#32CD32", "size": 20, "duration": 0.3}
                ],
                "release_animation": "skill_release",
                "release_effects": [
                    {"type": "corruption_apply", "color": "#32CD32", "duration": 10.0, "target": "enemy"},
                    {"type": "poison_drips", "color": "#32CD32", "count": 10, "target": "enemy"},
                    {"type": "corrosion_particles", "color": "#228B22", "count": 15, "target": "enemy"}
                ],
                "sound": "corruption"
            },
            "fear": {
                "name": "恐惧",
                "prepare_animation": "spell_cast",
                "prepare_effects": [
                    {"type": "skull_appear", "color": "#FFFFFF", "size": 50, "duration": 0.5}
                ],
                "release_animation": "skill_release",
                "release_effects": [
                    {"type": "fear_wave", "color": "#4B0082", "radius": 120, "duration": 0.8},
                    {"type": "fear_effect", "color": "#8B0000", "duration": 4.0, "target": "enemy"},
                    {"type": "terror_particles", "color": "#2F4F4F", "count": 25, "target": "enemy"},
                    {"type": "screen_distort", "color": "#4B0082", "duration": 0.3}
                ],
                "sound": "fear"
            },
            "shadow_burst": {
                "name": "暗影爆发",
                "prepare_animation": "skill_prepare",
                "prepare_effects": [
                    {"type": "shadow_marks_glow", "color": "#4B0082", "count": 5, "target": "enemy"}
                ],
                "release_animation": "skill_release",
                "release_effects": [
                    {"type": "shadow_explosion_chain", "color": "#4B0082", "radius": 70, "duration": 0.6},
                    {"type": "void_particles", "color": "#1a1a1a", "count": 40},
                    {"type": "screen_flash_dark", "color": "#2F4F4F", "duration": 0.2}
                ],
                "camera_shake": 0.3,
                "sound": "shadow_burst"
            },
            "drain_life": {
                "name": "生命汲取",
                "animation": "spell_cast",
                "effects": [
                    {"type": "drain_beam", "color": "#8B0000", "target": "enemy", "duration": 1.5},
                    {"type": "blood_particles_transfer", "color": "#8B0000", "count": 30, "from": "enemy", "to": "self"},
                    {"type": "heal_number", "position": "top", "target": "self"},
                    {"type": "damage_number", "position": "top", "target": "enemy"}
                ],
                "sound": "drain_life"
            }
        },
        "hit_reaction": {
            "animation": "hit_reaction",
            "effects": [
                {"type": "shadow_absorb", "color": "#2F4F4F", "duration": 0.12},
                {"type": "damage_number", "position": "top"}
            ]
        },
        "death_animation": {
            "animation": "death_animation",
            "effects": [
                {"type": "shadow_implode", "duration": 0.8},
                {"type": "void_swallow", "color": "#1a1a1a", "radius": 80},
                {"type": "shadow_particles_suck", "color": "#2F4F4F", "count": 50}
            ]
        }
    },
    
    "necromancer": {
        "name": "死灵师",
        "basic_attack": {
            "animation": "spell_cast",
            "effects": [
                {"type": "bone_shard_small", "color": "#F5F5DC", "size": 15, "speed": "fast"},
                {"type": "bone_dust", "color": "#D3D3D3", "count": 5}
            ],
            "sound": "bone_shard"
        },
        "skills": {
            "summon_skeleton": {
                "name": "召唤骷髅",
                "prepare_animation": "spell_cast",
                "prepare_effects": [
                    {"type": "summon_circle", "color": "#8B4513", "radius": 50, "duration": 0.6},
                    {"type": "grave_dirt", "color": "#8B4513", "count": 20}
                ],
                "release_animation": "skill_release",
                "release_effects": [
                    {"type": "skeleton_rise", "color": "#F5F5DC", "duration": 1.0},
                    {"type": "ground_crack", "color": "#8B4513", "radius": 40},
                    {"type": "summon_flourish", "color": "#4B0082", "radius": 60}
                ],
                "sound": "summon_skeleton"
            },
            "bone_spear": {
                "name": "骨矛",
                "prepare_animation": "spell_cast",
                "prepare_effects": [
                    {"type": "bone_gather", "color": "#F5F5DC", "count": 8, "duration": 0.5}
                ],
                "release_animation": "skill_release",
                "release_effects": [
                    {"type": "bone_spear_projectile", "color": "#F5F5DC", "size": 60, "trail": "#D3D3D3", "duration": 0.35},
                    {"type": "bone_pierce", "color": "#F5F5DC", "duration": 0.2},
                    {"type": "bone_shards_explode", "color": "#F5F5DC", "count": 15, "radius": 45}
                ],
                "sound": "bone_spear"
            },
            "plague": {
                "name": "瘟疫",
                "prepare_animation": "spell_cast",
                "prepare_effects": [
                    {"type": "plague_cloud_gather", "color": "#556B2F", "radius": 60, "duration": 0.6}
                ],
                "release_animation": "skill_release",
                "release_effects": [
                    {"type": "plague_cloud", "color": "#556B2F", "radius": 140, "duration": 3.0},
                    {"type": "plague_bubbles", "color": "#6B8E23", "count": 30},
                    {"type": "disease_debuff", "color": "#556B2F", "duration": 8.0, "target": "all_enemies"},
                    {"type": "poison_damage_over_time", "color": "#228B22", "target": "all_enemies"}
                ],
                "sound": "plague"
            },
            "life_tap": {
                "name": "生命分流",
                "animation": "skill_release",
                "effects": [
                    {"type": "blood_from_self", "color": "#8B0000", "count": 15},
                    {"type": "mana_gain", "color": "#9370DB", "size": 30, "target": "self"},
                    {"type": "damage_self", "color": "#8B0000", "position": "top"},
                    {"type": "mana_number", "color": "#9370DB", "position": "top", "target": "self"}
                ],
                "sound": "life_tap"
            },
            "army_of_dead": {
                "name": "亡灵大军",
                "prepare_animation": "spell_cast",
                "prepare_effects": [
                    {"type": "necromantic_aura", "color": "#4B0082", "radius": 200, "duration": 1.0},
                    {"type": "skulls_circle", "color": "#F5F5DC", "count": 12, "radius": 150},
                    {"type": "ground_shake_pre", "duration": 0.8}
                ],
                "release_animation": "skill_release",
                "release_effects": [
                    {"type": "skeletons_army_rise", "color": "#F5F5DC", "count": 8, "duration": 2.0},
                    {"type": "ground_crack_multiple", "color": "#8B4513", "count": 10, "radius": 30},
                    {"type": "death_wave", "color": "#4B0082", "radius": 180, "duration": 1.0},
                    {"type": "screen_flash_dark", "color": "#2F4F4F", "duration": 0.3}
                ],
                "camera_shake": 0.5,
                "sound": "army_of_dead"
            }
        },
        "hit_reaction": {
            "animation": "hit_reaction",
            "effects": [
                {"type": "bone_rattle", "color": "#D3D3D3", "duration": 0.1},
                {"type": "damage_number", "position": "top"}
            ]
        },
        "death_animation": {
            "animation": "death_animation",
            "effects": [
                {"type": "collapse_bones", "duration": 0.7},
                {"type": "bone_disassemble", "color": "#F5F5DC", "count": 25},
                {"type": "grave_dirt_burst", "color": "#8B4513", "radius": 50}
            ]
        }
    },
    
    "astrologer": {
        "name": "星术师",
        "basic_attack": {
            "animation": "spell_cast",
            "effects": [
                {"type": "star_bolt_small", "color": "#E6E6FA", "size": 16, "speed": "medium"},
                {"type": "star_sparkles", "color": "#FFD700", "count": 6}
            ],
            "sound": "star_bolt"
        },
        "skills": {
            "star_ray": {
                "name": "星穹射线",
                "prepare_animation": "spell_cast",
                "prepare_effects": [
                    {"type": "star_gather_single", "color": "#E6E6FA", "radius": 25, "duration": 0.4}
                ],
                "release_animation": "skill_release",
                "release_effects": [
                    {"type": "star_beam", "color": "#E6E6FA", "width": 25, "duration": 0.5},
                    {"type": "star_impact", "color": "#FFD700", "radius": 40},
                    {"type": "mini_constellation", "color": "#FFD700", "size": 50}
                ],
                "sound": "star_ray"
            },
            "constellation_blast": {
                "name": "星座爆发",
                "prepare_animation": "spell_cast",
                "prepare_effects": [
                    {"type": "constellation_form", "color": "#FFD700", "size": 100, "duration": 0.7},
                    {"type": "star_lines", "color": "#E6E6FA", "count": 8}
                ],
                "release_animation": "skill_release",
                "release_effects": [
                    {"type": "constellation_explode", "color": "#E6E6FA", "radius": 90, "duration": 0.6},
                    {"type": "star_shower_small", "color": "#FFD700", "count": 20, "duration": 0.8},
                    {"type": "light_flash", "color": "#FFFFFF", "duration": 0.2}
                ],
                "camera_shake": 0.25,
                "sound": "constellation_blast"
            },
            "star_blessing": {
                "name": "星象祝福",
                "animation": "buff_apply",
                "effects": [
                    {"type": "star_aura_buff", "color": "#E6E6FA", "radius": 150, "duration": 0.8},
                    {"type": "star_buff_icon", "color": "#FFD700", "target": "all_allies"},
                    {"type": "blessing_particles", "color": "#E6E6FA", "count": 40, "target": "all_allies"},
                    {"type": "zodiac_rings", "color": "#FFD700", "count": 3, "target": "all_allies"}
                ],
                "sound": "star_blessing"
            },
            "fate_vision": {
                "name": "命运预见",
                "animation": "buff_apply",
                "effects": [
                    {"type": "third_eye_open", "color": "#9370DB", "position": "forehead"},
                    {"type": "fate_aura", "color": "#9370DB", "radius": 50, "duration": 5.0},
                    {"type": "future_images", "color": "#E6E6FA", "opacity": 0.3, "duration": 5.0},
                    {"type": "dodge_buff_icon", "color": "#9370DB"}
                ],
                "sound": "fate_vision"
            },
            "celestial_storm": {
                "name": "星穹风暴",
                "prepare_animation": "spell_cast",
                "prepare_effects": [
                    {"type": "sky_darken", "duration": 1.2},
                    {"type": "star_cloud_massive", "color": "#1a1a3e", "radius": 300, "duration": 1.0},
                    {"type": "lightning_pre", "color": "#FFD700", "count": 5}
                ],
                "release_animation": "skill_release",
                "release_effects": [
                    {"type": "meteor_shower", "color": "#FF4500", "count": 15, "duration": 2.5, "size": 40},
                    {"type": "lightning_strikes_multiple", "color": "#FFD700", "count": 10, "duration": 2.0},
                    {"type": "star_explosions", "color": "#E6E6FA", "count": 15, "radius": 60},
                    {"type": "cosmic_wave", "color": "#1a1a3e", "radius": 200, "duration": 1.5},
                    {"type": "screen_shake_continuous", "duration": 2.0}
                ],
                "camera_shake": 0.6,
                "sound": "celestial_storm"
            }
        },
        "hit_reaction": {
            "animation": "hit_reaction",
            "effects": [
                {"type": "star_distort", "color": "#E6E6FA", "duration": 0.12},
                {"type": "damage_number", "position": "top"}
            ]
        },
        "death_animation": {
            "animation": "death_animation",
            "effects": [
                {"type": "constellation_fade", "duration": 1.0},
                {"type": "stars_rise", "color": "#E6E6FA", "count": 50},
                {"type": "become_constellation", "color": "#FFD700", "duration": 2.0}
            ]
        }
    }
}

# ============================================================
# XIANXIA CLASS ANIMATIONS - 修仙职业动画
# ============================================================

XIANXIA_CLASS_ANIMATIONS = {
    "sword_immortal": {
        "name": "剑修",
        "basic_attack": {
            "animation": "attack_basic",
            "effects": [
                {"type": "flying_sword_slash", "color": "#C0C0C0", "duration": 0.25},
                {"type": "sword_intent_trail", "color": "#E6E6FA", "length": 40}
            ],
            "sound": "flying_sword"
        },
        "skills": {
            "sword_draw": {
                "name": "拔剑式",
                "prepare_animation": "skill_prepare",
                "prepare_effects": [
                    {"type": "sword_draw_aura", "color": "#C0C0C0", "duration": 0.4},
                    {"type": "sword_glow", "color": "#E6E6FA", "size": 50}
                ],
                "release_animation": "attack_heavy",
                "release_effects": [
                    {"type": "iaijutsu_slash", "color": "#C0C0C0", "duration": 0.3},
                    {"type": "sword_wave", "color": "#E6E6FA", "width": 60, "distance": 120},
                    {"type": "lightning_sword", "color": "#FFD700", "count": 5}
                ],
                "sound": "sword_draw"
            },
            "flying_sword": {
                "name": "御剑术",
                "prepare_animation": "spell_cast",
                "prepare_effects": [
                    {"type": "sword_float", "color": "#C0C0C0", "duration": 0.5},
                    {"type": "sword_seal", "color": "#FFD700", "size": 30}
                ],
                "release_animation": "skill_release",
                "release_effects": [
                    {"type": "flying_sword_projectile", "color": "#C0C0C0", "size": 45, "trail": "#E6E6FA", "duration": 0.4},
                    {"type": "sword_pierce", "color": "#C0C0C0", "duration": 0.2},
                    {"type": "sword_return", "color": "#E6E6FA", "duration": 0.3}
                ],
                "sound": "flying_sword_cast"
            },
            "sword_barrier": {
                "name": "剑盾",
                "animation": "buff_apply",
                "effects": [
                    {"type": "swords_orbit", "color": "#C0C0C0", "count": 7, "radius": 60, "duration": 8.0},
                    {"type": "sword_intent_shield", "color": "#E6E6FA", "radius": 70, "duration": 8.0},
                    {"type": "sword_sparkles_shield", "color": "#FFD700", "count": 15}
                ],
                "sound": "sword_barrier"
            },
            "ten_thousand_swords": {
                "name": "万剑归宗",
                "prepare_animation": "skill_prepare",
                "prepare_effects": [
                    {"type": "swords_gather_sky", "color": "#C0C0C0", "count": 50, "duration": 1.2},
                    {"type": "sword_intent_domain", "color": "#E6E6FA", "radius": 200, "duration": 1.0}
                ],
                "release_animation": "skill_release",
                "release_effects": [
                    {"type": "sword_rain", "color": "#C0C0C0", "count": 100, "duration": 2.0, "radius": 150},
                    {"type": "sword_explosions", "color": "#E6E6FA", "count": 30, "radius": 40},
                    {"type": "sword_wave_massive", "color": "#C0C0C0", "radius": 180, "duration": 1.0},
                    {"type": "screen_flash_silver", "color": "#C0C0C0", "duration": 0.2}
                ],
                "camera_shake": 0.5,
                "sound": "ten_thousand_swords"
            },
            "sword_intent": {
                "name": "剑意领域",
                "animation": "skill_release",
                "effects": [
                    {"type": "sword_intent_expand", "color": "#E6E6FA", "radius": 200, "duration": 1.0},
                    {"type": "sword_symbols", "color": "#FFD700", "count": 12, "radius": 150, "orbit": True},
                    {"type": "attack_buff_all", "color": "#FFD700", "target": "all_allies", "duration": 15.0}
                ],
                "sound": "sword_intent"
            }
        },
        "hit_reaction": {
            "animation": "hit_reaction",
            "effects": [
                {"type": "sword_intent_resist", "color": "#E6E6FA", "duration": 0.1},
                {"type": "damage_number", "position": "top"}
            ]
        },
        "death_animation": {
            "animation": "death_animation",
            "effects": [
                {"type": "sword_fall", "duration": 0.6},
                {"type": "sword_intent_dissipate", "color": "#E6E6FA", "count": 40},
                {"type": "peaceful_fade_silver", "duration": 1.2}
            ]
        }
    },
    
    "alchemist": {
        "name": "丹修",
        "basic_attack": {
            "animation": "spell_cast",
            "effects": [
                {"type": "pill_shot", "color": "#FF6347", "size": 18, "speed": "medium"},
                {"type": "pill_sparkles", "color": "#FFD700", "count": 5}
            ],
            "sound": "pill_throw"
        },
        "skills": {
            "pill_heal": {
                "name": "疗伤丹",
                "animation": "spell_cast",
                "effects": [
                    {"type": "healing_pill_throw", "color": "#90EE90", "target": "ally", "duration": 0.4},
                    {"type": "pill_burst_heal", "color": "#98FB98", "radius": 50, "target": "ally"},
                    {"type": "heal_pills_particles", "color": "#90EE90", "count": 25, "target": "ally"},
                    {"type": "heal_number", "position": "top", "target": "ally"}
                ],
                "sound": "heal_pill"
            },
            "dan_fire": {
                "name": "丹火术",
                "prepare_animation": "spell_cast",
                "prepare_effects": [
                    {"type": "alchemy_furnace_flame", "color": "#FF4500", "radius": 30, "duration": 0.5}
                ],
                "release_animation": "skill_release",
                "release_effects": [
                    {"type": "dan_fire_blast", "color": "#FF4500", "size": 50, "trail": "#FFA500", "duration": 0.35},
                    {"type": "alchemy_fire_explosion", "color": "#FF6347", "radius": 60},
                    {"type": "fire_sparks_alchemy", "color": "#FFD700", "count": 20}
                ],
                "sound": "dan_fire"
            },
            "poison_pill": {
                "name": "毒丹",
                "prepare_animation": "spell_cast",
                "prepare_effects": [
                    {"type": "poison_pill_form", "color": "#32CD32", "size": 25, "duration": 0.4}
                ],
                "release_animation": "skill_release",
                "release_effects": [
                    {"type": "poison_pill_throw", "color": "#32CD32", "target": "enemy", "duration": 0.3},
                    {"type": "poison_cloud_pill", "color": "#228B22", "radius": 70, "duration": 3.0, "target": "enemy"},
                    {"type": "poison_dot_pill", "color": "#32CD32", "duration": 10.0, "target": "enemy"},
                    {"type": "poison_drips_pill", "color": "#228B22", "count": 15, "target": "enemy"}
                ],
                "sound": "poison_pill"
            },
            "power_pill": {
                "name": "增功丹",
                "animation": "buff_apply",
                "effects": [
                    {"type": "power_pill_consume", "duration": 0.5},
                    {"type": "power_aura_pill", "color": "#FFD700", "radius": 150, "duration": 0.8},
                    {"type": "attack_buff_all_pill", "color": "#FFD700", "target": "all_allies", "duration": 12.0}
                ],
                "sound": "power_pill"
            },
            "alchemy_blast": {
                "name": "丹爆术",
                "prepare_animation": "skill_prepare",
                "prepare_effects": [
                    {"type": "multiple_pills_gather", "color": "#FF4500", "count": 10, "duration": 0.6}
                ],
                "release_animation": "skill_release",
                "release_effects": [
                    {"type": "pills_barrage", "color": "#FF4500", "count": 15, "duration": 0.5},
                    {"type": "chain_explosions", "color": "#FF6347", "count": 10, "radius": 45},
                    {"type": "smoke_cloud_massive", "color": "#696969", "radius": 120},
                    {"type": "debris_fire", "color": "#FF4500", "count": 25}
                ],
                "camera_shake": 0.35,
                "sound": "alchemy_blast"
            }
        },
        "hit_reaction": {
            "animation": "hit_reaction",
            "effects": [
                {"type": "alchemy_resist", "color": "#FF6347", "duration": 0.12},
                {"type": "damage_number", "position": "top"}
            ]
        },
        "death_animation": {
            "animation": "death_animation",
            "effects": [
                {"type": "furnace_fall", "duration": 0.7},
                {"type": "pills_scatter", "color": "#FFD700", "count": 30},
                {"type": "smoke_fade", "color": "#696969", "duration": 1.2}
            ]
        }
    },
    
    "artifact_master": {
        "name": "器修",
        "basic_attack": {
            "animation": "attack_basic",
            "effects": [
                {"type": "artifact_strike_basic", "color": "#B8860B", "duration": 0.25},
                {"type": "artifact_glow_trail", "color": "#FFD700", "length": 35}
            ],
            "sound": "artifact_strike"
        },
        "skills": {
            "artifact_strike": {
                "name": "法宝击",
                "prepare_animation": "skill_prepare",
                "prepare_effects": [
                    {"type": "artifact_float", "color": "#B8860B", "duration": 0.4},
                    {"type": "artifact_runes", "color": "#FFD700", "count": 6}
                ],
                "release_animation": "attack_heavy",
                "release_effects": [
                    {"type": "artifact_smash", "color": "#B8860B", "duration": 0.35},
                    {"type": "shockwave_artifact", "color": "#FFD700", "width": 65, "distance": 110},
                    {"type": "impact_metal", "color": "#B8860B", "radius": 55}
                ],
                "camera_shake": 0.25,
                "sound": "artifact_strike_heavy"
            },
            "artifact_shield": {
                "name": "法宝护盾",
                "animation": "buff_apply",
                "effects": [
                    {"type": "artifact_shield_bubble", "color": "#B8860B", "radius": 75, "duration": 7.0},
                    {"type": "artifacts_orbit_shield", "color": "#FFD700", "count": 9, "radius": 65},
                    {"type": "metal_sparkles", "color": "#B8860B", "count": 20}
                ],
                "sound": "artifact_shield"
            },
            "multi_artifact": {
                "name": "多宝齐发",
                "prepare_animation": "skill_prepare",
                "prepare_effects": [
                    {"type": "multiple_artifacts_gather", "color": "#B8860B", "count": 8, "duration": 0.7}
                ],
                "release_animation": "skill_release",
                "release_effects": [
                    {"type": "artifacts_barrage", "color": "#B8860B", "count": 12, "duration": 0.6},
                    {"type": "multiple_impacts_artifact", "color": "#FFD700", "count": 12},
                    {"type": "debris_metal", "color": "#B8860B", "count": 25}
                ],
                "sound": "multi_artifact"
            },
            "artifact_enhance": {
                "name": "法宝增幅",
                "animation": "buff_apply",
                "effects": [
                    {"type": "enhance_aura_artifact", "color": "#FFD700", "radius": 160, "duration": 0.9},
                    {"type": "artifact_glow_all", "color": "#FFD700", "target": "all_allies"},
                    {"type": "attack_buff_artifact", "color": "#B8860B", "target": "all_allies", "duration": 14.0}
                ],
                "sound": "artifact_enhance"
            },
            "supreme_artifact": {
                "name": "至宝降临",
                "prepare_animation": "spell_cast",
                "prepare_effects": [
                    {"type": "portal_golden", "color": "#FFD700", "radius": 100, "duration": 1.0},
                    {"type": "supreme_artifact_form", "color": "#B8860B", "size": 120, "duration": 1.2}
                ],
                "release_animation": "skill_release",
                "release_effects": [
                    {"type": "supreme_artifact_strike", "color": "#FFD700", "duration": 0.8},
                    {"type": "massive_explosion_golden", "color": "#FFD700", "radius": 160},
                    {"type": "light_flash_blind", "color": "#FFFFFF", "duration": 0.3},
                    {"type": "screen_flash_golden", "color": "#FFD700", "duration": 0.2}
                ],
                "camera_shake": 0.55,
                "sound": "supreme_artifact"
            }
        },
        "hit_reaction": {
            "animation": "hit_reaction",
            "effects": [
                {"type": "metal_resist", "color": "#B8860B", "duration": 0.1},
                {"type": "damage_number", "position": "top"}
            ]
        },
        "death_animation": {
            "animation": "death_animation",
            "effects": [
                {"type": "artifacts_fall", "duration": 0.7},
                {"type": "metal_scatter", "color": "#B8860B", "count": 35},
                {"type": "golden_fade", "duration": 1.3}
            ]
        }
    }
}

# ============================================================
# BOSS & CHARACTER ANIMATIONS - Boss和特殊角色动画
# ============================================================

BOSS_ANIMATIONS = {
    "sun_wukong": {
        "name": "孙悟空",
        "basic_attack": {
            "animation": "attack_basic",
            "effects": [
                {"type": "staff_strike", "color": "#FFD700", "duration": 0.2},
                {"type": "golden_trail", "color": "#FFD700", "length": 50}
            ],
            "sound": "staff_strike"
        },
        "skills": {
            "golden_cudgel": {
                "name": "金箍棒",
                "prepare_animation": "skill_prepare",
                "prepare_effects": [
                    {"type": "staff_grow", "color": "#FFD700", "duration": 0.5},
                    {"type": "golden_aura", "color": "#FFD700", "radius": 60}
                ],
                "release_animation": "attack_heavy",
                "release_effects": [
                    {"type": "staff_smash_massive", "color": "#FFD700", "duration": 0.4},
                    {"type": "shockwave_golden", "color": "#FFD700", "width": 100, "distance": 200},
                    {"type": "ground_crack_massive", "color": "#8B4513", "radius": 100}
                ],
                "camera_shake": 0.5,
                "sound": "golden_cudgel"
            },
            "seventy_two_transformations": {
                "name": "七十二变",
                "animation": "skill_release",
                "effects": [
                    {"type": "transformation_smoke", "color": "#FFD700", "radius": 80, "duration": 0.8},
                    {"type": "clone_spawn", "color": "#FFD700", "count": 3},
                    {"type": "mischief_laugh", "duration": 0.5}
                ],
                "sound": "transformations"
            },
            "cloud_soar": {
                "name": "筋斗云",
                "animation": "skill_release",
                "effects": [
                    {"type": "cloud_form", "color": "#FFFACD", "duration": 0.5},
                    {"type": "cloud_soar_move", "color": "#FFFACD", "distance": 300, "duration": 0.6},
                    {"type": "cloud_trail", "color": "#FFFACD", "length": 100}
                ],
                "sound": "cloud_soar"
            },
            "fiery_eyes": {
                "name": "火眼金睛",
                "animation": "buff_apply",
                "effects": [
                    {"type": "eyes_glow_fire", "color": "#FF4500", "duration": 0.5},
                    {"type": "truth_reveal", "color": "#FFD700", "radius": 200, "duration": 8.0},
                    {"type": "perception_buff", "color": "#FF4500"}
                ],
                "sound": "fiery_eyes"
            },
            "monkey_army": {
                "name": "猴子猴孙",
                "prepare_animation": "spell_cast",
                "prepare_effects": [
                    {"type": "hair_pull", "duration": 0.3},
                    {"type": "hairs_gather", "color": "#8B4513", "count": 50, "duration": 0.6}
                ],
                "release_animation": "skill_release",
                "release_effects": [
                    {"type": "monkeys_spawn", "color": "#8B4513", "count": 20, "duration": 1.5},
                    {"type": "monkey_attack_wave", "color": "#FFD700", "radius": 180, "duration": 1.0},
                    {"type": "chaos_particles", "color": "#8B4513", "count": 50}
                ],
                "camera_shake": 0.4,
                "sound": "monkey_army"
            }
        },
        "hit_reaction": {
            "animation": "hit_reaction",
            "effects": [
                {"type": "golden_flinch", "color": "#FFD700", "duration": 0.1},
                {"type": "damage_number", "position": "top"}
            ]
        },
        "death_animation": {
            "animation": "death_animation",
            "effects": [
                {"type": "golden_fade", "duration": 1.5},
                {"type": "ascend_to_heaven", "color": "#FFD700", "duration": 2.0},
                {"type": "stars_rise", "color": "#FFD700", "count": 100}
            ]
        }
    }
}

# ============================================================
# MONSTER ANIMATIONS - 怪物动画
# ============================================================

MONSTER_ANIMATIONS = {
    "wolf_demon": {
        "name": "狼妖",
        "basic_attack": {
            "animation": "attack_basic",
            "effects": [
                {"type": "claw_slash", "color": "#8B4513", "duration": 0.25},
                {"type": "fur_particles", "color": "#696969", "count": 5}
            ],
            "sound": "wolf_attack"
        },
        "skills": {
            "wolf_bite": {
                "name": "狼咬",
                "prepare_animation": "skill_prepare",
                "prepare_effects": [
                    {"type": "snarl", "duration": 0.3},
                    {"type": "fangs_glow", "color": "#FFFFFF", "duration": 0.2}
                ],
                "release_animation": "attack_heavy",
                "release_effects": [
                    {"type": "bite_attack", "color": "#8B4513", "duration": 0.3},
                    {"type": "blood_spurt_small", "color": "#8B0000", "count": 5}
                ],
                "sound": "wolf_bite"
            },
            "howl": {
                "name": "狼嚎",
                "animation": "skill_release",
                "effects": [
                    {"type": "howl_animation", "duration": 0.8},
                    {"type": "sound_wave", "color": "#696969", "radius": 150, "duration": 0.6},
                    {"type": "fear_effect", "color": "#696969", "duration": 2.0, "target": "enemies"}
                ],
                "sound": "wolf_howl"
            }
        },
        "hit_reaction": {
            "animation": "hit_reaction",
            "effects": [
                {"type": "fur_flinch", "color": "#696969", "duration": 0.1},
                {"type": "damage_number", "position": "top"}
            ]
        },
        "death_animation": {
            "animation": "death_animation",
            "effects": [
                {"type": "wolf_collapse", "duration": 0.6},
                {"type": "fur_scatter", "color": "#696969", "count": 20},
                {"type": "dust_cloud_small", "color": "#8B4513", "radius": 40}
            ]
        }
    }
}

# ============================================================
# EFFECT CATALOG - 特效类型目录
# ============================================================

EFFECT_CATALOG = {
    "slash_effects": ["sword_slash", "dagger_slash", "claw_slash"],
    "explosion_effects": ["fire_explosion", "holy_explosion", "shadow_explosion"],
    "aura_effects": ["holy_aura", "shadow_aura", "sword_intent_aura"],
    "projectile_effects": ["fireball_projectile", "arrow_shot", "flying_sword_projectile"],
    "buff_effects": ["shield_bubble", "power_aura", "heal_aura"],
    "environmental_effects": ["snowfall", "plague_cloud", "ground_crack"]
}

# ============================================================
# COMBO SYSTEM - 连击系统
# ============================================================

COMBO_ANIMATIONS = {
    "combo_2": {
        "name": "双重连击",
        "trigger": "consecutive_hits_2",
        "bonus_damage": 1.15,
        "animation": {
            "type": "combo_flash",
            "effects": [
                {"type": "combo_counter", "count": 2, "color": "#FFD700", "duration": 0.5},
                {"type": "speed_lines", "color": "#FFFFFF", "count": 4, "angle": 45},
                {"type": "impact_burst", "color": "#FFD700", "radius": 40}
            ],
            "sound": "combo_hit"
        }
    },
    "combo_3": {
        "name": "三连击",
        "trigger": "consecutive_hits_3",
        "bonus_damage": 1.30,
        "animation": {
            "type": "combo_flash",
            "effects": [
                {"type": "combo_counter", "count": 3, "color": "#FFA500", "duration": 0.6},
                {"type": "speed_lines", "color": "#FFA500", "count": 6, "angle": 30},
                {"type": "impact_burst", "color": "#FFA500", "radius": 50},
                {"type": "screen_shake", "intensity": 0.15, "duration": 0.2}
            ],
            "sound": "combo_hit_2"
        }
    },
    "combo_5": {
        "name": "五连击",
        "trigger": "consecutive_hits_5",
        "bonus_damage": 1.50,
        "animation": {
            "type": "combo_flash",
            "effects": [
                {"type": "combo_counter", "count": 5, "color": "#FF4500", "duration": 0.7},
                {"type": "speed_lines", "color": "#FF4500", "count": 8, "angle": 20},
                {"type": "impact_burst", "color": "#FF4500", "radius": 60},
                {"type": "combo_fire_trail", "color": "#FF6347", "duration": 0.3},
                {"type": "screen_shake", "intensity": 0.25, "duration": 0.3}
            ],
            "sound": "combo_hit_3"
        }
    },
    "combo_10": {
        "name": "十连击·狂风",
        "trigger": "consecutive_hits_10",
        "bonus_damage": 2.0,
        "animation": {
            "type": "combo_flash",
            "effects": [
                {"type": "combo_counter", "count": 10, "color": "#FF0000", "duration": 1.0},
                {"type": "speed_lines", "color": "#FF0000", "count": 12, "angle": 15},
                {"type": "impact_burst", "color": "#FF0000", "radius": 80},
                {"type": "combo_fire_trail", "color": "#FF4500", "duration": 0.5},
                {"type": "combo_wind_vortex", "color": "#FFD700", "radius": 100, "duration": 0.8},
                {"type": "screen_shake", "intensity": 0.4, "duration": 0.5},
                {"type": "combo_text_popup", "text": "十连击！", "color": "#FF0000", "size": 48}
            ],
            "sound": "combo_ultimate"
        }
    }
}

# ============================================================
# CRITICAL HIT EFFECTS - 暴击特效增强
# ============================================================

CRITICAL_EFFECTS = {
    "normal_crit": {
        "name": "普通暴击",
        "multiplier": 1.5,
        "animation": {
            "effects": [
                {"type": "crit_flash", "color": "#FFD700", "duration": 0.15},
                {"type": "crit_text", "text": "暴击!", "color": "#FFD700", "size": 32},
                {"type": "impact_sparks", "color": "#FFD700", "count": 12}
            ],
            "sound": "critical_hit"
        }
    },
    "super_crit": {
        "name": "超级暴击",
        "multiplier": 2.0,
        "trigger": "crit_rate_over_30",
        "animation": {
            "effects": [
                {"type": "crit_flash", "color": "#FF4500", "duration": 0.2},
                {"type": "crit_text", "text": "超级暴击!", "color": "#FF4500", "size": 40},
                {"type": "impact_explosion", "color": "#FF4500", "radius": 60},
                {"type": "screen_shake", "intensity": 0.3, "duration": 0.2},
                {"type": "shockwave_ring", "color": "#FF6347", "radius": 80}
            ],
            "sound": "critical_hit_super"
        }
    },
    "devastating_crit": {
        "name": "毁灭暴击",
        "multiplier": 3.0,
        "trigger": "crit_rate_over_50",
        "animation": {
            "effects": [
                {"type": "crit_flash", "color": "#FF0000", "duration": 0.3},
                {"type": "crit_text", "text": "毁灭暴击!", "color": "#FF0000", "size": 48},
                {"type": "impact_explosion_massive", "color": "#FF0000", "radius": 100},
                {"type": "screen_shake", "intensity": 0.5, "duration": 0.4},
                {"type": "shockwave_ring", "color": "#FF4500", "radius": 120},
                {"type": "blood_splatter", "color": "#8B0000", "count": 20},
                {"type": "slow_motion", "duration": 0.3, "scale": 0.3}
            ],
            "sound": "critical_hit_devastating"
        }
    },
    "legendary_crit": {
        "name": "传说暴击",
        "multiplier": 5.0,
        "trigger": "crit_rate_over_80",
        "animation": {
            "effects": [
                {"type": "crit_flash", "color": "#FFD700", "duration": 0.4},
                {"type": "crit_text", "text": "传说暴击!", "color": "#FFD700", "size": 56},
                {"type": "legendary_explosion", "color": "#FFD700", "radius": 150},
                {"type": "screen_shake", "intensity": 0.7, "duration": 0.6},
                {"type": "shockwave_ring_multiple", "color": "#FFD700", "count": 3, "radius": 150},
                {"type": "golden_particles_burst", "color": "#FFD700", "count": 50},
                {"type": "slow_motion", "duration": 0.5, "scale": 0.2},
                {"type": "screen_flash", "color": "#FFFFFF", "duration": 0.1}
            ],
            "sound": "critical_hit_legendary"
        }
    }
}

# ============================================================
# ENVIRONMENTAL EFFECTS - 环境特效
# ============================================================

ENVIRONMENTAL_EFFECTS = {
    "forest_ambience": {
        "name": "森林氛围",
        "zone": ["silver_moon_forest", "wind_whisper_prairie"],
        "effects": [
            {"type": "falling_leaves", "color": "#228B22", "count": 15, "duration": "continuous"},
            {"type": "light_rays", "color": "#90EE90", "intensity": 0.3},
            {"type": "fireflies", "color": "#FFFF00", "count": 8},
            {"type": "ambient_particles", "color": "#98FB98", "count": 10}
        ],
        "sounds": ["forest_ambient", "bird_chirp"]
    },
    "desert_ambience": {
        "name": "沙漠氛围",
        "zone": ["star_fallen_desert"],
        "effects": [
            {"type": "sand_particles", "color": "#DEB887", "count": 20, "duration": "continuous"},
            {"type": "heat_wave", "color": "#FFA500", "intensity": 0.2},
            {"type": "dust_devil", "color": "#D2B48C", "radius": 60, "interval": 10},
            {"type": "sun_glow", "color": "#FFD700", "intensity": 0.4}
        ],
        "sounds": ["desert_wind", "sand_shift"]
    },
    "ice_ambience": {
        "name": "冰霜氛围",
        "zone": ["frozen_canyon"],
        "effects": [
            {"type": "snowfall_light", "color": "#FFFFFF", "count": 30, "duration": "continuous"},
            {"type": "ice_crystals_float", "color": "#00BFFF", "count": 5},
            {"type": "frost_breath", "color": "#E0FFFF", "interval": 5},
            {"type": "ice_glow", "color": "#87CEEB", "intensity": 0.3}
        ],
        "sounds": ["ice_wind", "ice_crackle"]
    },
    "volcanic_ambience": {
        "name": "火山氛围",
        "zone": ["iron_forge_mountains"],
        "effects": [
            {"type": "ember_particles", "color": "#FF4500", "count": 15, "duration": "continuous"},
            {"type": "smoke_rise", "color": "#696969", "count": 5},
            {"type": "lava_glow", "color": "#FF6347", "intensity": 0.4},
            {"type": "heat_distortion", "interval": 3}
        ],
        "sounds": ["volcano_rumble", "lava_bubble"]
    },
    "shadow_ambience": {
        "name": "暗影氛围",
        "zone": ["shadow_canyon", "abyss_rift"],
        "effects": [
            {"type": "shadow_mist", "color": "#4B0082", "density": 0.5, "duration": "continuous"},
            {"type": "dark_particles", "color": "#2F4F4F", "count": 20},
            {"type": "shadow_tendrils_ground", "color": "#1a1a1a", "count": 3, "interval": 8},
            {"type": "evil_glow", "color": "#8B008B", "intensity": 0.3}
        ],
        "sounds": ["shadow_whisper", "dark_ambient"]
    },
    "star_dome_ambience": {
        "name": "星穹氛围",
        "zone": ["star_dome_hub", "ancient_ruins"],
        "effects": [
            {"type": "star_particles", "color": "#E6E6FA", "count": 25, "duration": "continuous"},
            {"type": "constellation_lines", "color": "#FFD700", "interval": 15},
            {"type": "cosmic_glow", "color": "#9370DB", "intensity": 0.3},
            {"type": "meteor_shower", "color": "#FFD700", "count": 3, "interval": 20}
        ],
        "sounds": ["cosmic_hum", "star_chime"]
    }
}

# ============================================================
# WEATHER SYSTEM - 天气系统
# ============================================================

WEATHER_EFFECTS = {
    "clear": {
        "name": "晴朗",
        "effects": [
            {"type": "sun_rays", "color": "#FFD700", "intensity": 0.5},
            {"type": "light_particles", "color": "#FFFFFF", "count": 5}
        ],
        "modifiers": {"attack": 1.0, "defense": 1.0, "speed": 1.0}
    },
    "rain": {
        "name": "雨天",
        "effects": [
            {"type": "rain_fall", "color": "#87CEEB", "count": 100, "duration": "continuous"},
            {"type": "water_splash", "color": "#00BFFF", "interval": 2},
            {"type": "fog_light", "color": "#B0C4DE", "density": 0.2}
        ],
        "modifiers": {"attack": 0.95, "defense": 1.0, "speed": 0.9, "fire_damage": 0.8},
        "sounds": ["rain_ambient", "thunder_distant"]
    },
    "storm": {
        "name": "暴风雨",
        "effects": [
            {"type": "rain_heavy", "color": "#4682B4", "count": 200, "duration": "continuous"},
            {"type": "lightning_flash", "color": "#FFFFFF", "interval": 10},
            {"type": "thunder_shake", "intensity": 0.3, "interval": 10},
            {"type": "wind_particles", "color": "#708090", "count": 30}
        ],
        "modifiers": {"attack": 0.9, "defense": 0.95, "speed": 0.85, "lightning_damage": 1.2},
        "sounds": ["storm_ambient", "thunder_close"]
    },
    "snow": {
        "name": "雪天",
        "effects": [
            {"type": "snowfall_heavy", "color": "#FFFFFF", "count": 80, "duration": "continuous"},
            {"type": "frost_ground", "color": "#E0FFFF", "radius": "full"},
            {"type": "ice_crystals_air", "color": "#B0E0E6", "count": 10}
        ],
        "modifiers": {"attack": 0.95, "defense": 1.05, "speed": 0.85, "ice_damage": 1.3, "fire_damage": 0.7},
        "sounds": ["snow_wind", "ice_crackle"]
    },
    "fog": {
        "name": "浓雾",
        "effects": [
            {"type": "fog_heavy", "color": "#D3D3D3", "density": 0.7},
            {"type": "visibility_reduction", "range": 0.5},
            {"type": "mist_particles", "color": "#C0C0C0", "count": 15}
        ],
        "modifiers": {"attack": 1.0, "defense": 1.0, "speed": 0.9, "accuracy": 0.8, "crit_rate": 1.2},
        "sounds": ["fog_ambient"]
    },
    "sandstorm": {
        "name": "沙尘暴",
        "effects": [
            {"type": "sand_particles_heavy", "color": "#D2B48C", "count": 150, "duration": "continuous"},
            {"type": "wind_sand", "color": "#DEB887", "intensity": 0.6},
            {"type": "visibility_reduction", "range": 0.4}
        ],
        "modifiers": {"attack": 0.9, "defense": 0.9, "speed": 0.8, "accuracy": 0.7},
        "sounds": ["sandstorm_wind"]
    },
    "blood_moon": {
        "name": "血月",
        "effects": [
            {"type": "red_moon_glow", "color": "#8B0000", "intensity": 0.6},
            {"type": "blood_mist", "color": "#DC143C", "density": 0.3},
            {"type": "dark_particles", "color": "#4B0082", "count": 20}
        ],
        "modifiers": {"attack": 1.15, "defense": 0.9, "crit_damage": 1.3, "shadow_damage": 1.5},
        "sounds": ["blood_moon_ambient", "evil_whisper"]
    },
    "aurora": {
        "name": "极光",
        "effects": [
            {"type": "aurora_wave", "colors": ["#00FF00", "#00BFFF", "#FF00FF"], "duration": "continuous"},
            {"type": "star_particles", "color": "#FFFFFF", "count": 30},
            {"type": "cosmic_glow", "color": "#9370DB", "intensity": 0.4}
        ],
        "modifiers": {"attack": 1.0, "defense": 1.1, "magic_attack": 1.2, "healing": 1.3},
        "sounds": ["aurora_hum"]
    }
}

# ============================================================
# BATTLE STATE EFFECTS - 战斗状态特效
# ============================================================

BATTLE_STATE_EFFECTS = {
    "berserk": {
        "name": "狂暴",
        "trigger": "hp_below_30",
        "effects": [
            {"type": "rage_aura", "color": "#FF4500", "radius": 80, "duration": "while_active"},
            {"type": "steam_breath", "color": "#FF6347", "interval": 3},
            {"type": "eye_glow_red", "color": "#FF0000", "intensity": 0.8}
        ],
        "modifiers": {"attack": 1.5, "defense": 0.7, "speed": 1.2},
        "sound": "berserk_activate"
    },
    "last_stand": {
        "name": "背水一战",
        "trigger": "hp_below_10",
        "effects": [
            {"type": "golden_aura", "color": "#FFD700", "radius": 100, "duration": "while_active"},
            {"type": "determination_particles", "color": "#FFD700", "count": 20},
            {"type": "shield_flicker", "color": "#FFFFFF", "interval": 2}
        ],
        "modifiers": {"attack": 2.0, "defense": 1.5, "crit_rate": 0.3},
        "sound": "last_stand_activate"
    },
    "poisoned": {
        "name": "中毒",
        "effects": [
            {"type": "poison_bubbles", "color": "#32CD32", "count": 8, "target": "self"},
            {"type": "poison_drip", "color": "#228B22", "interval": 2, "target": "self"},
            {"type": "green_tint", "intensity": 0.3, "target": "self"}
        ],
        "modifiers": {"attack": 0.9, "speed": 0.9},
        "dot": {"damage": 5, "interval": 3},
        "sound": "poison_tick"
    },
    "burning": {
        "name": "燃烧",
        "effects": [
            {"type": "fire_particles_body", "color": "#FF4500", "count": 15, "target": "self"},
            {"type": "smoke_rise_body", "color": "#696969", "count": 5, "target": "self"},
            {"type": "heat_distortion_body", "target": "self"}
        ],
        "modifiers": {"defense": 0.85},
        "dot": {"damage": 8, "interval": 2},
        "sound": "burn_tick"
    },
    "frozen": {
        "name": "冻结",
        "effects": [
            {"type": "ice_crystals_body", "color": "#00BFFF", "count": 12, "target": "self"},
            {"type": "frost_aura_body", "color": "#E0FFFF", "radius": 50, "target": "self"},
            {"type": "blue_tint", "intensity": 0.5, "target": "self"}
        ],
        "modifiers": {"speed": 0.5, "attack": 0.7},
        "sound": "frozen_state"
    },
    "stunned": {
        "name": "眩晕",
        "effects": [
            {"type": "stars_circle", "color": "#FFD700", "count": 5, "target": "head"},
            {"type": "dizzy_particles", "color": "#FFFFFF", "count": 8, "target": "head"},
            {"type": "confusion_aura", "color": "#DDA0DD", "radius": 40, "target": "self"}
        ],
        "modifiers": {"action": False},
        "duration": 2,
        "sound": "stun_hit"
    },
    "shielded": {
        "name": "护盾",
        "effects": [
            {"type": "shield_bubble", "color": "#4169E1", "radius": 70, "duration": "while_active"},
            {"type": "shield_sparkles", "color": "#87CEEB", "count": 10},
            {"type": "rune_circle", "color": "#4169E1", "radius": 80}
        ],
        "modifiers": {"defense": 1.5},
        "absorb": True,
        "sound": "shield_up"
    },
    "invisible": {
        "name": "隐身",
        "effects": [
            {"type": "transparency", "opacity": 0.3, "target": "self"},
            {"type": "shadow_particles", "color": "#2F4F4F", "count": 5, "target": "self"},
            {"type": "distortion_aura", "color": "#1a1a1a", "radius": 50, "target": "self"}
        ],
        "modifiers": {"evade_rate": 0.5, "crit_rate": 0.3},
        "sound": "stealth_on"
    }
}

# ============================================================
# SKILL CHAIN SYSTEM - 技能连锁系统
# ============================================================

SKILL_CHAINS = {
    "warrior_chain": {
        "name": "战士连招",
        "skills": ["heroic_strike", "whirlwind", "execute"],
        "bonus": {
            "damage_multiplier": 1.5,
            "animation": {
                "effects": [
                    {"type": "chain_flash", "color": "#FFD700", "duration": 0.5},
                    {"type": "combo_text", "text": "连招完成!", "color": "#FFD700"}
                ],
                "sound": "skill_chain_complete"
            }
        }
    },
    "mage_chain": {
        "name": "法师连招",
        "skills": ["fireball", "blizzard", "star_burst"],
        "bonus": {
            "damage_multiplier": 1.8,
            "animation": {
                "effects": [
                    {"type": "elemental_explosion", "colors": ["#FF4500", "#00BFFF", "#E6E6FA"], "radius": 120},
                    {"type": "combo_text", "text": "元素融合!", "color": "#9370DB"}
                ],
                "sound": "elemental_fusion"
            }
        }
    },
    "assassin_chain": {
        "name": "刺客连招",
        "skills": ["stealth", "backstab", "eviscerate"],
        "bonus": {
            "damage_multiplier": 2.5,
            "animation": {
                "effects": [
                    {"type": "shadow_explosion", "color": "#4B0082", "radius": 100},
                    {"type": "blood_splatter", "color": "#8B0000", "count": 30},
                    {"type": "combo_text", "text": "暗影刺杀!", "color": "#8B0000"}
                ],
                "sound": "assassination"
            }
        }
    }
}

