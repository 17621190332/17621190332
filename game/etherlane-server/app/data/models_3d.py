"""3D models and optimizations for Etherlane pets, mounts, and characters."""

# ============================================================
# 3D MODEL STRUCTURE DEFINITIONS - 3D模型结构定义
# ============================================================

# 3D模型基础属性
MODEL_3D_BASE = {
    "model_path": "",
    "texture_path": "",
    "scale": 1.0,
    "rotation": {"x": 0, "y": 0, "z": 0},
    "position": {"x": 0, "y": 0, "z": 0},
    "material": "default",
    "quality": "high",
    "animations": [],
    "particles": [],
    "special_effects": [],
    "lod_levels": 3,
    "poly_count": 0,
    "optimized": False
}

# ============================================================
# PET 3D MODELS - 宠物3D模型
# ============================================================
PET_3D_MODELS = {
    "pet_xianhe": {
        "model_path": "/models/pets/xianhe.fbx",
        "texture_path": "/textures/pets/xianhe.png",
        "scale": 1.2,
        "rotation": {"x": 0, "y": 0, "z": 0},
        "material": "feather_shader",
        "quality": "high",
        "animations": ["idle", "fly", "attack", "heal"],
        "particles": ["wind_glow"],
        "special_effects": ["floating_fur"],
        "lod_levels": 3,
        "poly_count": 8500,
        "optimized": True
    },
    "pet_huagu": {
        "model_path": "/models/pets/huagu.fbx",
        "texture_path": "/textures/pets/huagu.png",
        "scale": 0.9,
        "rotation": {"x": 0, "y": 0, "z": 0},
        "material": "fur_shader",
        "quality": "high",
        "animations": ["idle", "run", "attack", "charm"],
        "particles": ["flower_sparkle"],
        "special_effects": [],
        "lod_levels": 3,
        "poly_count": 7200,
        "optimized": True
    },
    "pet_lingmao": {
        "model_path": "/models/pets/lingmao.fbx",
        "texture_path": "/textures/pets/lingmao.png",
        "scale": 0.8,
        "rotation": {"x": 0, "y": 0, "z": 0},
        "material": "shadow_fur",
        "quality": "high",
        "animations": ["idle", "stealth", "attack", "pounce"],
        "particles": ["shadow_essence"],
        "special_effects": ["glowing_eyes"],
        "lod_levels": 3,
        "poly_count": 6800,
        "optimized": True
    },
    "pet_xianque": {
        "model_path": "/models/pets/xianque.fbx",
        "texture_path": "/textures/pets/xianque.png",
        "scale": 0.7,
        "rotation": {"x": 0, "y": 0, "z": 0},
        "material": "feather_shader",
        "quality": "high",
        "animations": ["idle", "fly", "hop", "sing"],
        "particles": ["lucky_sparkles"],
        "special_effects": [],
        "lod_levels": 2,
        "poly_count": 4500,
        "optimized": True
    },
    "pet_linghou": {
        "model_path": "/models/pets/linghou.fbx",
        "texture_path": "/textures/pets/linghou.png",
        "scale": 1.0,
        "rotation": {"x": 0, "y": 0, "z": 0},
        "material": "fur_shader",
        "quality": "high",
        "animations": ["idle", "climb", "jump", "steal"],
        "particles": ["leaf_trail"],
        "special_effects": [],
        "lod_levels": 3,
        "poly_count": 7800,
        "optimized": True
    },
    "pet_huoyan": {
        "model_path": "/models/pets/huoyan.fbx",
        "texture_path": "/textures/pets/huoyan.png",
        "scale": 0.85,
        "rotation": {"x": 0, "y": 0, "z": 0},
        "material": "fire_shader",
        "quality": "high",
        "animations": ["idle", "fly", "dive", "fire_breath"],
        "particles": ["fire_trail", "embers"],
        "special_effects": ["flaming_wings"],
        "lod_levels": 3,
        "poly_count": 8200,
        "optimized": True
    },
    "pet_bingtu": {
        "model_path": "/models/pets/bingtu.fbx",
        "texture_path": "/textures/pets/bingtu.png",
        "scale": 0.75,
        "rotation": {"x": 0, "y": 0, "z": 0},
        "material": "ice_shader",
        "quality": "high",
        "animations": ["idle", "hop", "freeze_attack", "spin"],
        "particles": ["ice_crystals", "frost_trail"],
        "special_effects": ["icy_aura"],
        "lod_levels": 3,
        "poly_count": 6500,
        "optimized": True
    },
    "pet_jinshe": {
        "model_path": "/models/pets/jinshe.fbx",
        "texture_path": "/textures/pets/jinshe.png",
        "scale": 1.1,
        "rotation": {"x": 0, "y": 0, "z": 0},
        "material": "golden_scale",
        "quality": "high",
        "animations": ["idle", "slither", "strike", "coil"],
        "particles": ["poison_drip"],
        "special_effects": ["golden_shimmer"],
        "lod_levels": 3,
        "poly_count": 7500,
        "optimized": True
    },
    "pet_leiying": {
        "model_path": "/models/pets/leiying.fbx",
        "texture_path": "/textures/pets/leiying.png",
        "scale": 1.3,
        "rotation": {"x": 0, "y": 0, "z": 0},
        "material": "thunder_shader",
        "quality": "high",
        "animations": ["idle", "soar", "dive", "lightning"],
        "particles": ["electric_sparks", "thunder_cloud"],
        "special_effects": ["lightning_aura"],
        "lod_levels": 3,
        "poly_count": 9000,
        "optimized": True
    },
    "pet_mulong": {
        "model_path": "/models/pets/mulong.fbx",
        "texture_path": "/textures/pets/mulong.png",
        "scale": 1.5,
        "rotation": {"x": 0, "y": 0, "z": 0},
        "material": "wood_bark",
        "quality": "high",
        "animations": ["idle", "grow", "vine_attack", "heal"],
        "particles": ["leaf_spawn", "nature_energy"],
        "special_effects": ["bark_armor"],
        "lod_levels": 3,
        "poly_count": 9500,
        "optimized": True
    },
    "pet_yanlong": {
        "model_path": "/models/pets/yanlong.fbx",
        "texture_path": "/textures/pets/yanlong.png",
        "scale": 2.0,
        "rotation": {"x": 0, "y": 0, "z": 0},
        "material": "dragon_scale_fire",
        "quality": "epic",
        "animations": ["idle", "fly", "fire_breath", "roar", "tail_swipe"],
        "particles": ["inferno", "lava_drip"],
        "special_effects": ["dragon_aura", "heat_distortion"],
        "lod_levels": 4,
        "poly_count": 15000,
        "optimized": True
    },
    "pet_binglong": {
        "model_path": "/models/pets/binglong.fbx",
        "texture_path": "/textures/pets/binglong.png",
        "scale": 2.0,
        "rotation": {"x": 0, "y": 0, "z": 0},
        "material": "dragon_scale_ice",
        "quality": "epic",
        "animations": ["idle", "fly", "ice_breath", "roar", "tail_swipe"],
        "particles": ["blizzard", "frost_spikes"],
        "special_effects": ["frozen_aura", "ice_refraction"],
        "lod_levels": 4,
        "poly_count": 15000,
        "optimized": True
    },
    "pet_huangfeng": {
        "model_path": "/models/pets/huangfeng.fbx",
        "texture_path": "/textures/pets/huangfeng.png",
        "scale": 1.8,
        "rotation": {"x": 0, "y": 0, "z": 0},
        "material": "phoenix_feather",
        "quality": "epic",
        "animations": ["idle", "soar", "fire_burst", "rebirth", "screech"],
        "particles": ["solar_flare", "rebirth_flame"],
        "special_effects": ["phoenix_glow", "incineration_trail"],
        "lod_levels": 4,
        "poly_count": 14500,
        "optimized": True
    },
    "pet_kylin": {
        "model_path": "/models/pets/kylin.fbx",
        "texture_path": "/textures/pets/kylin.png",
        "scale": 2.2,
        "rotation": {"x": 0, "y": 0, "z": 0},
        "material": "holy_scales",
        "quality": "legendary",
        "animations": ["idle", "walk", "holy_blast", "bless", "trample"],
        "particles": ["holy_light", "blessing_rings"],
        "special_effects": ["qilin_aura", "purification_field"],
        "lod_levels": 4,
        "poly_count": 18000,
        "optimized": True
    },
    "pet_qinglong": {
        "model_path": "/models/pets/qinglong.fbx",
        "texture_path": "/textures/pets/qinglong.png",
        "scale": 3.0,
        "rotation": {"x": 0, "y": 0, "z": 0},
        "material": "azure_dragon",
        "quality": "legendary",
        "animations": ["idle", "fly", "wind_breath", "dragon_roar", "coil"],
        "particles": ["tempest", "clouds"],
        "special_effects": ["celestial_dragon_aura", "sky_particles"],
        "lod_levels": 4,
        "poly_count": 20000,
        "optimized": True
    },
    "pet_baihu": {
        "model_path": "/models/pets/baihu.fbx",
        "texture_path": "/textures/pets/baihu.png",
        "scale": 2.5,
        "rotation": {"x": 0, "y": 0, "z": 0},
        "material": "white_tiger_fur",
        "quality": "legendary",
        "animations": ["idle", "prowl", "lightning_claw", "tiger_roar", "pounce"],
        "particles": ["thunder_claws", "steel_sparkles"],
        "special_effects": ["tiger_aura", "metal_shimmer"],
        "lod_levels": 4,
        "poly_count": 19000,
        "optimized": True
    },
    "pet_zhuque": {
        "model_path": "/models/pets/zhuque.fbx",
        "texture_path": "/textures/pets/zhuque.png",
        "scale": 2.8,
        "rotation": {"x": 0, "y": 0, "z": 0},
        "material": "vermilion_bird",
        "quality": "legendary",
        "animations": ["idle", "soar", "solar_flare", "bird_screech", "rebirth"],
        "particles": ["solar_winds", "flame_feathers"],
        "special_effects": ["vermilion_aura", "sun_corona"],
        "lod_levels": 4,
        "poly_count": 19500,
        "optimized": True
    },
    "pet_xuanwu": {
        "model_path": "/models/pets/xuanwu.fbx",
        "texture_path": "/textures/pets/xuanwu.png",
        "scale": 2.8,
        "rotation": {"x": 0, "y": 0, "z": 0},
        "material": "black_tortoise",
        "quality": "legendary",
        "animations": ["idle", "walk", "water_blast", "defense_stance", "tail_slam"],
        "particles": ["water_shield", "turtle_aura"],
        "special_effects": ["xuanwu_barrier", "ocean_depth"],
        "lod_levels": 4,
        "poly_count": 18500,
        "optimized": True
    }
}

# ============================================================
# MOUNT 3D MODELS - 坐骑3D模型
# ============================================================
MOUNT_3D_MODELS = {
    "mount_baima": {
        "model_path": "/models/mounts/baima.fbx",
        "texture_path": "/textures/mounts/baima.png",
        "scale": 1.0,
        "rotation": {"x": 0, "y": 0, "z": 0},
        "material": "horse_hair",
        "quality": "common",
        "animations": ["idle", "walk", "trot", "gallop"],
        "particles": [],
        "special_effects": [],
        "lod_levels": 2,
        "poly_count": 5000,
        "optimized": True
    },
    "mount_heimu": {
        "model_path": "/models/mounts/heimu.fbx",
        "texture_path": "/textures/mounts/heimu.png",
        "scale": 1.05,
        "rotation": {"x": 0, "y": 0, "z": 0},
        "material": "horse_hair",
        "quality": "common",
        "animations": ["idle", "walk", "trot", "gallop"],
        "particles": ["dust_trail"],
        "special_effects": [],
        "lod_levels": 2,
        "poly_count": 5200,
        "optimized": True
    },
    "mount_congming": {
        "model_path": "/models/mounts/congming.fbx",
        "texture_path": "/textures/mounts/congming.png",
        "scale": 0.9,
        "rotation": {"x": 0, "y": 0, "z": 0},
        "material": "donkey_fur",
        "quality": "uncommon",
        "animations": ["idle", "walk", "trot", "bray"],
        "particles": ["wisdom_sparkles"],
        "special_effects": [],
        "lod_levels": 2,
        "poly_count": 4800,
        "optimized": True
    },
    "mount_qingniu": {
        "model_path": "/models/mounts/qingniu.fbx",
        "texture_path": "/textures/mounts/qingniu.png",
        "scale": 1.2,
        "rotation": {"x": 0, "y": 0, "z": 0},
        "material": "ox_hide",
        "quality": "uncommon",
        "animations": ["idle", "walk", "trot", "low"],
        "particles": ["taoist_energy"],
        "special_effects": [],
        "lod_levels": 3,
        "poly_count": 6000,
        "optimized": True
    },
    "mount_huoju": {
        "model_path": "/models/mounts/huoju.fbx",
        "texture_path": "/textures/mounts/huoju.png",
        "scale": 1.1,
        "rotation": {"x": 0, "y": 0, "z": 0},
        "material": "fire_horse",
        "quality": "rare",
        "animations": ["idle", "walk", "trot", "gallop", "rear"],
        "particles": ["fire_mane", "embers", "flame_trail"],
        "special_effects": ["heat_distortion"],
        "lod_levels": 3,
        "poly_count": 8000,
        "optimized": True
    },
    "mount_bingma": {
        "model_path": "/models/mounts/bingma.fbx",
        "texture_path": "/textures/mounts/bingma.png",
        "scale": 1.1,
        "rotation": {"x": 0, "y": 0, "z": 0},
        "material": "ice_horse",
        "quality": "rare",
        "animations": ["idle", "walk", "trot", "gallop", "rear"],
        "particles": ["frost_mane", "ice_crystals", "frost_trail"],
        "special_effects": ["ice_refraction"],
        "lod_levels": 3,
        "poly_count": 8000,
        "optimized": True
    },
    "mount_feitian": {
        "model_path": "/models/mounts/feitian.fbx",
        "texture_path": "/textures/mounts/feitian.png",
        "scale": 1.3,
        "rotation": {"x": 0, "y": 0, "z": 0},
        "material": "flying_tiger",
        "quality": "rare",
        "animations": ["idle", "walk", "prowl", "fly", "roar"],
        "particles": ["wind_trail", "cloud_puffs"],
        "special_effects": ["wings_flap"],
        "lod_levels": 3,
        "poly_count": 9500,
        "optimized": True
    },
    "mount_shenglong": {
        "model_path": "/models/mounts/shenglong.fbx",
        "texture_path": "/textures/mounts/shenglong.png",
        "scale": 2.5,
        "rotation": {"x": 0, "y": 0, "z": 0},
        "material": "divine_dragon",
        "quality": "epic",
        "animations": ["idle", "fly", "soar", "dragon_roar", "weather_control"],
        "particles": ["clouds", "rain_drops", "lightning"],
        "special_effects": ["dragon_aura", "celestial_glow"],
        "lod_levels": 4,
        "poly_count": 16000,
        "optimized": True
    },
    "mount_huang": {
        "model_path": "/models/mounts/huang.fbx",
        "texture_path": "/textures/mounts/huang.png",
        "scale": 2.3,
        "rotation": {"x": 0, "y": 0, "z": 0},
        "material": "phoenix_mount",
        "quality": "epic",
        "animations": ["idle", "soar", "fly", "rebirth", "screech"],
        "particles": ["flame_trail", "rebirth_embers", "solar_flare"],
        "special_effects": ["phoenix_aura", "incineration_field"],
        "lod_levels": 4,
        "poly_count": 15500,
        "optimized": True
    },
    "mount_kylin": {
        "model_path": "/models/mounts/kylin.fbx",
        "texture_path": "/textures/mounts/kylin.png",
        "scale": 2.5,
        "rotation": {"x": 0, "y": 0, "z": 0},
        "material": "holy_qilin",
        "quality": "legendary",
        "animations": ["idle", "walk", "trot", "gallop", "bless"],
        "particles": ["holy_light_trail", "blessing_rings", "auspicious_clouds"],
        "special_effects": ["qilin_aura", "purification"],
        "lod_levels": 4,
        "poly_count": 18000,
        "optimized": True
    },
    "mount_qinglong": {
        "model_path": "/models/mounts/qinglong.fbx",
        "texture_path": "/textures/mounts/qinglong.png",
        "scale": 3.5,
        "rotation": {"x": 0, "y": 0, "z": 0},
        "material": "azure_dragon_mount",
        "quality": "legendary",
        "animations": ["idle", "fly", "soar", "wind_blast", "dragon_roar"],
        "particles": ["tempest_winds", "cloud_sea", "storm_clouds"],
        "special_effects": ["celestial_dragon_aura", "sky_dominion"],
        "lod_levels": 4,
        "poly_count": 22000,
        "optimized": True
    },
    "mount_baihu": {
        "model_path": "/models/mounts/baihu.fbx",
        "texture_path": "/textures/mounts/baihu.png",
        "scale": 3.0,
        "rotation": {"x": 0, "y": 0, "z": 0},
        "material": "white_tiger_mount",
        "quality": "legendary",
        "animations": ["idle", "prowl", "gallop", "roar", "lightning_strike"],
        "particles": ["thunder_paws", "metal_sparkles", "shockwave"],
        "special_effects": ["tiger_aura", "metal_dominion"],
        "lod_levels": 4,
        "poly_count": 21000,
        "optimized": True
    },
    "mount_zhuque": {
        "model_path": "/models/mounts/zhuque.fbx",
        "texture_path": "/textures/mounts/zhuque.png",
        "scale": 3.2,
        "rotation": {"x": 0, "y": 0, "z": 0},
        "material": "vermilion_bird_mount",
        "quality": "legendary",
        "animations": ["idle", "soar", "fly", "solar_burst", "screech"],
        "particles": ["solar_flames", "sun_corona", "fire_rain"],
        "special_effects": ["vermilion_aura", "fire_dominion"],
        "lod_levels": 4,
        "poly_count": 21500,
        "optimized": True
    },
    "mount_xuanwu": {
        "model_path": "/models/mounts/xuanwu.fbx",
        "texture_path": "/textures/mounts/xuanwu.png",
        "scale": 3.2,
        "rotation": {"x": 0, "y": 0, "z": 0},
        "material": "black_tortoise_mount",
        "quality": "legendary",
        "animations": ["idle", "walk", "swim", "dive", "water_shield"],
        "particles": ["ocean_waves", "water_shield_particles", "abyss_energy"],
        "special_effects": ["xuanwu_aura", "water_dominion"],
        "lod_levels": 4,
        "poly_count": 20500,
        "optimized": True
    },
    "mount_jindouyun": {
        "model_path": "/models/mounts/jindouyun.fbx",
        "texture_path": "/textures/mounts/jindouyun.png",
        "scale": 2.0,
        "rotation": {"x": 0, "y": 0, "z": 0},
        "material": "somersault_cloud",
        "quality": "legendary",
        "animations": ["idle", "float", "fly", "dash", "spin"],
        "particles": ["golden_clouds", "sparkles", "speed_trail"],
        "special_effects": ["cloud_warp", "instant_move"],
        "lod_levels": 4,
        "poly_count": 12000,
        "optimized": True
    }
}

# ============================================================
# MODEL OPTIMIZATION SETTINGS - 模型优化设置
# ============================================================
OPTIMIZATION_SETTINGS = {
    "lod_distances": [10, 30, 60, 100],
    "poly_reduction_rates": [1.0, 0.6, 0.3, 0.15],
    "texture_resolutions": ["2048x2048", "1024x1024", "512x512", "256x256"],
    "culling_distance": 500,
    "shadow_distance": 150,
    "animation_compression": True,
    "mesh_optimization": True,
    "texture_compression": "BC7",
    "instancing_enabled": True,
    "occlusion_culling": True,
    "frustum_culling": True
}

# ============================================================
# MATERIAL SHADERS - 材质着色器
# ============================================================
MATERIAL_SHADERS = {
    "default": {
        "vertex_shader": "standard_vs",
        "pixel_shader": "standard_ps",
        "features": ["albedo", "normal", "roughness", "metallic"]
    },
    "feather_shader": {
        "vertex_shader": "feather_vs",
        "pixel_shader": "feather_ps",
        "features": ["albedo", "normal", "roughness", "subsurface_scattering", "anisotropy"]
    },
    "fur_shader": {
        "vertex_shader": "fur_vs",
        "pixel_shader": "fur_ps",
        "features": ["albedo", "normal", "roughness", "fur_length", "fur_density"]
    },
    "shadow_fur": {
        "vertex_shader": "shadow_fur_vs",
        "pixel_shader": "shadow_fur_ps",
        "features": ["albedo", "normal", "roughness", "fur_length", "shadow_essence"]
    },
    "fire_shader": {
        "vertex_shader": "fire_vs",
        "pixel_shader": "fire_ps",
        "features": ["albedo", "normal", "emission", "fire_intensity", "distortion"]
    },
    "ice_shader": {
        "vertex_shader": "ice_vs",
        "pixel_shader": "ice_ps",
        "features": ["albedo", "normal", "roughness", "refraction", "ice_clearity"]
    },
    "golden_scale": {
        "vertex_shader": "scale_vs",
        "pixel_shader": "scale_ps",
        "features": ["albedo", "normal", "roughness", "metallic", "golden_shimmer"]
    },
    "thunder_shader": {
        "vertex_shader": "thunder_vs",
        "pixel_shader": "thunder_ps",
        "features": ["albedo", "normal", "emission", "electric_intensity", "arc_effect"]
    },
    "wood_bark": {
        "vertex_shader": "wood_vs",
        "pixel_shader": "wood_ps",
        "features": ["albedo", "normal", "roughness", "bark_detail", "sap_glow"]
    },
    "dragon_scale_fire": {
        "vertex_shader": "dragon_scale_vs",
        "pixel_shader": "dragon_scale_fire_ps",
        "features": ["albedo", "normal", "roughness", "metallic", "scale_pattern", "fire_glow"]
    },
    "dragon_scale_ice": {
        "vertex_shader": "dragon_scale_vs",
        "pixel_shader": "dragon_scale_ice_ps",
        "features": ["albedo", "normal", "roughness", "metallic", "scale_pattern", "ice_glow"]
    },
    "phoenix_feather": {
        "vertex_shader": "phoenix_feather_vs",
        "pixel_shader": "phoenix_feather_ps",
        "features": ["albedo", "normal", "roughness", "subsurface_scattering", "fire_emission", "iridescence"]
    },
    "holy_scales": {
        "vertex_shader": "holy_scales_vs",
        "pixel_shader": "holy_scales_ps",
        "features": ["albedo", "normal", "roughness", "metallic", "holy_glow", "blessing_effect"]
    },
    "azure_dragon": {
        "vertex_shader": "azure_dragon_vs",
        "pixel_shader": "azure_dragon_ps",
        "features": ["albedo", "normal", "roughness", "metallic", "scale_pattern", "celestial_glow", "wind_effect"]
    },
    "white_tiger_fur": {
        "vertex_shader": "white_tiger_fur_vs",
        "pixel_shader": "white_tiger_fur_ps",
        "features": ["albedo", "normal", "roughness", "fur_length", "metal_shimmer", "thunder_effect"]
    },
    "vermilion_bird": {
        "vertex_shader": "vermilion_bird_vs",
        "pixel_shader": "vermilion_bird_ps",
        "features": ["albedo", "normal", "roughness", "subsurface_scattering", "solar_emission", "iridescence"]
    },
    "black_tortoise": {
        "vertex_shader": "black_tortoise_vs",
        "pixel_shader": "black_tortoise_ps",
        "features": ["albedo", "normal", "roughness", "shell_detail", "water_effect", "depth_effect"]
    },
    "horse_hair": {
        "vertex_shader": "horse_hair_vs",
        "pixel_shader": "horse_hair_ps",
        "features": ["albedo", "normal", "roughness", "fur_detail"]
    },
    "donkey_fur": {
        "vertex_shader": "donkey_fur_vs",
        "pixel_shader": "donkey_fur_ps",
        "features": ["albedo", "normal", "roughness", "fur_detail", "wisdom_glow"]
    },
    "ox_hide": {
        "vertex_shader": "ox_hide_vs",
        "pixel_shader": "ox_hide_ps",
        "features": ["albedo", "normal", "roughness", "hide_detail", "taoist_energy"]
    },
    "fire_horse": {
        "vertex_shader": "fire_horse_vs",
        "pixel_shader": "fire_horse_ps",
        "features": ["albedo", "normal", "roughness", "emission", "fire_mane", "heat_distortion"]
    },
    "ice_horse": {
        "vertex_shader": "ice_horse_vs",
        "pixel_shader": "ice_horse_ps",
        "features": ["albedo", "normal", "roughness", "refraction", "frost_mane", "ice_clearity"]
    },
    "flying_tiger": {
        "vertex_shader": "flying_tiger_vs",
        "pixel_shader": "flying_tiger_ps",
        "features": ["albedo", "normal", "roughness", "fur_length", "wings_detail", "wind_effect"]
    },
    "divine_dragon": {
        "vertex_shader": "divine_dragon_vs",
        "pixel_shader": "divine_dragon_ps",
        "features": ["albedo", "normal", "roughness", "metallic", "scale_pattern", "celestial_glow", "weather_effect"]
    },
    "phoenix_mount": {
        "vertex_shader": "phoenix_mount_vs",
        "pixel_shader": "phoenix_mount_ps",
        "features": ["albedo", "normal", "roughness", "subsurface_scattering", "flame_emission", "rebirth_effect"]
    },
    "holy_qilin": {
        "vertex_shader": "holy_qilin_vs",
        "pixel_shader": "holy_qilin_ps",
        "features": ["albedo", "normal", "roughness", "metallic", "scale_pattern", "holy_aura", "blessing_field"]
    },
    "azure_dragon_mount": {
        "vertex_shader": "azure_dragon_mount_vs",
        "pixel_shader": "azure_dragon_mount_ps",
        "features": ["albedo", "normal", "roughness", "metallic", "scale_pattern", "celestial_aura", "wind_dominion"]
    },
    "white_tiger_mount": {
        "vertex_shader": "white_tiger_mount_vs",
        "pixel_shader": "white_tiger_mount_ps",
        "features": ["albedo", "normal", "roughness", "fur_length", "metal_shimmer", "thunder_aura", "metal_dominion"]
    },
    "vermilion_bird_mount": {
        "vertex_shader": "vermilion_bird_mount_vs",
        "pixel_shader": "vermilion_bird_mount_ps",
        "features": ["albedo", "normal", "roughness", "subsurface_scattering", "solar_emission", "fire_aura", "fire_dominion"]
    },
    "black_tortoise_mount": {
        "vertex_shader": "black_tortoise_mount_vs",
        "pixel_shader": "black_tortoise_mount_ps",
        "features": ["albedo", "normal", "roughness", "shell_detail", "water_effect", "water_aura", "water_dominion"]
    },
    "somersault_cloud": {
        "vertex_shader": "somersault_cloud_vs",
        "pixel_shader": "somersault_cloud_ps",
        "features": ["albedo", "normal", "emission", "cloud_density", "golden_glow", "warp_effect"]
    }
}

# ============================================================
# PARTICLE EFFECTS - 粒子效果
# ============================================================
PARTICLE_EFFECTS = {
    "wind_glow": {
        "name": "风之光晕",
        "duration": -1,
        "loop": True,
        "particles_per_second": 20,
        "color": "#87CEEB",
        "size": 0.1,
        "lifetime": 2.0,
        "speed": 1.0
    },
    "flower_sparkle": {
        "name": "花瓣闪烁",
        "duration": -1,
        "loop": True,
        "particles_per_second": 15,
        "color": "#FF69B4",
        "size": 0.08,
        "lifetime": 1.5,
        "speed": 0.8
    },
    "shadow_essence": {
        "name": "暗影精华",
        "duration": -1,
        "loop": True,
        "particles_per_second": 25,
        "color": "#4B0082",
        "size": 0.12,
        "lifetime": 1.8,
        "speed": 1.2
    },
    "lucky_sparkles": {
        "name": "幸运星光",
        "duration": -1,
        "loop": True,
        "particles_per_second": 10,
        "color": "#FFD700",
        "size": 0.15,
        "lifetime": 2.5,
        "speed": 0.6
    },
    "leaf_trail": {
        "name": "落叶轨迹",
        "duration": -1,
        "loop": True,
        "particles_per_second": 18,
        "color": "#228B22",
        "size": 0.1,
        "lifetime": 2.0,
        "speed": 0.9
    },
    "fire_trail": {
        "name": "火焰轨迹",
        "duration": -1,
        "loop": True,
        "particles_per_second": 40,
        "color": "#FF4500",
        "size": 0.15,
        "lifetime": 1.2,
        "speed": 2.0
    },
    "embers": {
        "name": "余烬",
        "duration": -1,
        "loop": True,
        "particles_per_second": 30,
        "color": "#FF6347",
        "size": 0.08,
        "lifetime": 1.5,
        "speed": 1.5
    },
    "ice_crystals": {
        "name": "冰晶",
        "duration": -1,
        "loop": True,
        "particles_per_second": 25,
        "color": "#87CEFA",
        "size": 0.12,
        "lifetime": 2.0,
        "speed": 0.8
    },
    "frost_trail": {
        "name": "霜雾轨迹",
        "duration": -1,
        "loop": True,
        "particles_per_second": 35,
        "color": "#E0FFFF",
        "size": 0.1,
        "lifetime": 1.8,
        "speed": 1.0
    },
    "poison_drip": {
        "name": "毒液滴落",
        "duration": -1,
        "loop": True,
        "particles_per_second": 12,
        "color": "#32CD32",
        "size": 0.06,
        "lifetime": 1.0,
        "speed": 2.5
    },
    "electric_sparks": {
        "name": "电火花",
        "duration": -1,
        "loop": True,
        "particles_per_second": 50,
        "color": "#00FFFF",
        "size": 0.05,
        "lifetime": 0.5,
        "speed": 3.0
    },
    "thunder_cloud": {
        "name": "雷云",
        "duration": -1,
        "loop": True,
        "particles_per_second": 20,
        "color": "#483D8B",
        "size": 0.3,
        "lifetime": 3.0,
        "speed": 0.5
    },
    "leaf_spawn": {
        "name": "树叶生成",
        "duration": -1,
        "loop": True,
        "particles_per_second": 15,
        "color": "#90EE90",
        "size": 0.12,
        "lifetime": 2.5,
        "speed": 0.7
    },
    "nature_energy": {
        "name": "自然能量",
        "duration": -1,
        "loop": True,
        "particles_per_second": 22,
        "color": "#00FF7F",
        "size": 0.08,
        "lifetime": 2.0,
        "speed": 1.1
    },
    "inferno": {
        "name": "地狱火",
        "duration": -1,
        "loop": True,
        "particles_per_second": 80,
        "color": "#FF0000",
        "size": 0.2,
        "lifetime": 1.5,
        "speed": 2.5
    },
    "lava_drip": {
        "name": "熔岩滴落",
        "duration": -1,
        "loop": True,
        "particles_per_second": 18,
        "color": "#FF4500",
        "size": 0.15,
        "lifetime": 1.2,
        "speed": 3.0
    },
    "blizzard": {
        "name": "暴风雪",
        "duration": -1,
        "loop": True,
        "particles_per_second": 60,
        "color": "#FFFFFF",
        "size": 0.08,
        "lifetime": 2.5,
        "speed": 2.0
    },
    "frost_spikes": {
        "name": "霜刺",
        "duration": -1,
        "loop": True,
        "particles_per_second": 25,
        "color": "#B0E0E6",
        "size": 0.1,
        "lifetime": 1.8,
        "speed": 1.5
    },
    "solar_flare": {
        "name": "太阳耀斑",
        "duration": -1,
        "loop": True,
        "particles_per_second": 70,
        "color": "#FFD700",
        "size": 0.25,
        "lifetime": 2.0,
        "speed": 2.2
    },
    "rebirth_flame": {
        "name": "重生火焰",
        "duration": -1,
        "loop": True,
        "particles_per_second": 50,
        "color": "#FF6347",
        "size": 0.18,
        "lifetime": 1.5,
        "speed": 1.8
    },
    "holy_light": {
        "name": "圣光",
        "duration": -1,
        "loop": True,
        "particles_per_second": 40,
        "color": "#FFFFE0",
        "size": 0.2,
        "lifetime": 2.0,
        "speed": 1.2
    },
    "blessing_rings": {
        "name": "祝福光环",
        "duration": -1,
        "loop": True,
        "particles_per_second": 15,
        "color": "#FFE4B5",
        "size": 0.3,
        "lifetime": 3.0,
        "speed": 0.8
    },
    "tempest": {
        "name": "暴风",
        "duration": -1,
        "loop": True,
        "particles_per_second": 100,
        "color": "#87CEEB",
        "size": 0.1,
        "lifetime": 1.0,
        "speed": 4.0
    },
    "clouds": {
        "name": "云雾",
        "duration": -1,
        "loop": True,
        "particles_per_second": 30,
        "color": "#F0F8FF",
        "size": 0.4,
        "lifetime": 4.0,
        "speed": 0.6
    },
    "thunder_claws": {
        "name": "雷电爪",
        "duration": -1,
        "loop": True,
        "particles_per_second": 45,
        "color": "#00CED1",
        "size": 0.08,
        "lifetime": 0.8,
        "speed": 2.5
    },
    "steel_sparkles": {
        "name": "钢铁闪光",
        "duration": -1,
        "loop": True,
        "particles_per_second": 20,
        "color": "#C0C0C0",
        "size": 0.12,
        "lifetime": 1.5,
        "speed": 1.0
    },
    "solar_winds": {
        "name": "太阳风",
        "duration": -1,
        "loop": True,
        "particles_per_second": 80,
        "color": "#FFA500",
        "size": 0.15,
        "lifetime": 1.8,
        "speed": 3.0
    },
    "flame_feathers": {
        "name": "火焰羽毛",
        "duration": -1,
        "loop": True,
        "particles_per_second": 35,
        "color": "#FF4500",
        "size": 0.1,
        "lifetime": 2.0,
        "speed": 1.5
    },
    "water_shield": {
        "name": "水之护盾",
        "duration": -1,
        "loop": True,
        "particles_per_second": 50,
        "color": "#1E90FF",
        "size": 0.15,
        "lifetime": 1.5,
        "speed": 1.2
    },
    "turtle_aura": {
        "name": "玄武光环",
        "duration": -1,
        "loop": True,
        "particles_per_second": 25,
        "color": "#2F4F4F",
        "size": 0.25,
        "lifetime": 2.5,
        "speed": 0.8
    },
    "dust_trail": {
        "name": "尘土轨迹",
        "duration": -1,
        "loop": True,
        "particles_per_second": 30,
        "color": "#D2B48C",
        "size": 0.1,
        "lifetime": 1.2,
        "speed": 1.0
    },
    "wisdom_sparkles": {
        "name": "智慧星光",
        "duration": -1,
        "loop": True,
        "particles_per_second": 12,
        "color": "#9370DB",
        "size": 0.08,
        "lifetime": 2.0,
        "speed": 0.7
    },
    "taoist_energy": {
        "name": "道家能量",
        "duration": -1,
        "loop": True,
        "particles_per_second": 18,
        "color": "#3CB371",
        "size": 0.12,
        "lifetime": 2.2,
        "speed": 0.9
    },
    "fire_mane": {
        "name": "火焰鬃毛",
        "duration": -1,
        "loop": True,
        "particles_per_second": 45,
        "color": "#FF6347",
        "size": 0.15,
        "lifetime": 1.0,
        "speed": 2.0
    },
    "flame_trail": {
        "name": "火焰轨迹",
        "duration": -1,
        "loop": True,
        "particles_per_second": 50,
        "color": "#FF4500",
        "size": 0.12,
        "lifetime": 1.2,
        "speed": 1.8
    },
    "frost_mane": {
        "name": "冰霜鬃毛",
        "duration": -1,
        "loop": True,
        "particles_per_second": 40,
        "color": "#E0FFFF",
        "size": 0.15,
        "lifetime": 1.2,
        "speed": 1.5
    },
    "wind_trail": {
        "name": "风之轨迹",
        "duration": -1,
        "loop": True,
        "particles_per_second": 35,
        "color": "#87CEEB",
        "size": 0.08,
        "lifetime": 1.0,
        "speed": 2.5
    },
    "cloud_puffs": {
        "name": "云朵",
        "duration": -1,
        "loop": True,
        "particles_per_second": 15,
        "color": "#F5F5F5",
        "size": 0.3,
        "lifetime": 3.0,
        "speed": 0.6
    },
    "rain_drops": {
        "name": "雨滴",
        "duration": -1,
        "loop": True,
        "particles_per_second": 60,
        "color": "#1E90FF",
        "size": 0.05,
        "lifetime": 1.5,
        "speed": 3.0
    },
    "lightning": {
        "name": "闪电",
        "duration": -1,
        "loop": True,
        "particles_per_second": 8,
        "color": "#00FFFF",
        "size": 0.5,
        "lifetime": 0.3,
        "speed": 5.0
    },
    "rebirth_embers": {
        "name": "重生育烬",
        "duration": -1,
        "loop": True,
        "particles_per_second": 40,
        "color": "#FFD700",
        "size": 0.1,
        "lifetime": 1.8,
        "speed": 1.5
    },
    "holy_light_trail": {
        "name": "圣光轨迹",
        "duration": -1,
        "loop": True,
        "particles_per_second": 45,
        "color": "#FFFFE0",
        "size": 0.15,
        "lifetime": 1.5,
        "speed": 1.2
    },
    "auspicious_clouds": {
        "name": "祥云",
        "duration": -1,
        "loop": True,
        "particles_per_second": 20,
        "color": "#FFE4B5",
        "size": 0.4,
        "lifetime": 4.0,
        "speed": 0.5
    },
    "tempest_winds": {
        "name": "暴风",
        "duration": -1,
        "loop": True,
        "particles_per_second": 120,
        "color": "#87CEEB",
        "size": 0.12,
        "lifetime": 0.8,
        "speed": 5.0
    },
    "cloud_sea": {
        "name": "云海",
        "duration": -1,
        "loop": True,
        "particles_per_second": 40,
        "color": "#F0F8FF",
        "size": 0.5,
        "lifetime": 5.0,
        "speed": 0.4
    },
    "storm_clouds": {
        "name": "暴风云",
        "duration": -1,
        "loop": True,
        "particles_per_second": 25,
        "color": "#483D8B",
        "size": 0.4,
        "lifetime": 3.5,
        "speed": 0.7
    },
    "thunder_paws": {
        "name": "雷电爪",
        "duration": -1,
        "loop": True,
        "particles_per_second": 50,
        "color": "#00CED1",
        "size": 0.1,
        "lifetime": 0.7,
        "speed": 2.8
    },
    "shockwave": {
        "name": "冲击波",
        "duration": -1,
        "loop": True,
        "particles_per_second": 30,
        "color": "#C0C0C0",
        "size": 0.2,
        "lifetime": 1.0,
        "speed": 2.0
    },
    "solar_flames": {
        "name": "太阳火焰",
        "duration": -1,
        "loop": True,
        "particles_per_second": 90,
        "color": "#FFA500",
        "size": 0.2,
        "lifetime": 1.5,
        "speed": 2.8
    },
    "sun_corona": {
        "name": "日冕",
        "duration": -1,
        "loop": True,
        "particles_per_second": 35,
        "color": "#FFD700",
        "size": 0.35,
        "lifetime": 2.5,
        "speed": 0.8
    },
    "fire_rain": {
        "name": "火雨",
        "duration": -1,
        "loop": True,
        "particles_per_second": 55,
        "color": "#FF4500",
        "size": 0.08,
        "lifetime": 2.0,
        "speed": 3.5
    },
    "ocean_waves": {
        "name": "海浪",
        "duration": -1,
        "loop": True,
        "particles_per_second": 70,
        "color": "#1E90FF",
        "size": 0.18,
        "lifetime": 1.8,
        "speed": 2.0
    },
    "water_shield_particles": {
        "name": "水盾粒子",
        "duration": -1,
        "loop": True,
        "particles_per_second": 55,
        "color": "#4169E1",
        "size": 0.12,
        "lifetime": 1.5,
        "speed": 1.3
    },
    "abyss_energy": {
        "name": "深渊能量",
        "duration": -1,
        "loop": True,
        "particles_per_second": 28,
        "color": "#191970",
        "size": 0.15,
        "lifetime": 2.2,
        "speed": 1.0
    },
    "golden_clouds": {
        "name": "金色云",
        "duration": -1,
        "loop": True,
        "particles_per_second": 30,
        "color": "#FFD700",
        "size": 0.45,
        "lifetime": 4.0,
        "speed": 0.5
    },
    "sparkles": {
        "name": "闪光",
        "duration": -1,
        "loop": True,
        "particles_per_second": 25,
        "color": "#FFFF00",
        "size": 0.1,
        "lifetime": 1.5,
        "speed": 1.0
    },
    "speed_trail": {
        "name": "速度轨迹",
        "duration": -1,
        "loop": True,
        "particles_per_second": 80,
        "color": "#FFD700",
        "size": 0.08,
        "lifetime": 0.8,
        "speed": 4.0
    }
}

# ============================================================
# OPTIMIZED MODEL DATA - 优化后的建模数据
# ============================================================

# 宠物优化数据
OPTIMIZED_PET_MODELS = {
    "pet_xianhe": {
        "poly_count_reduced": 6800,
        "texture_compressed": "BC7",
        "lod_optimized": True,
        "animation_optimized": True,
        "draw_distance_optimized": 120,
        "collision_mesh_simplified": True,
        "performance_improvement": 0.25
    },
    "pet_huagu": {
        "poly_count_reduced": 5760,
        "texture_compressed": "BC7",
        "lod_optimized": True,
        "animation_optimized": True,
        "draw_distance_optimized": 100,
        "collision_mesh_simplified": True,
        "performance_improvement": 0.20
    },
    "pet_lingmao": {
        "poly_count_reduced": 5440,
        "texture_compressed": "BC7",
        "lod_optimized": True,
        "animation_optimized": True,
        "draw_distance_optimized": 90,
        "collision_mesh_simplified": True,
        "performance_improvement": 0.20
    },
    "pet_xianque": {
        "poly_count_reduced": 3600,
        "texture_compressed": "BC7",
        "lod_optimized": True,
        "animation_optimized": True,
        "draw_distance_optimized": 80,
        "collision_mesh_simplified": True,
        "performance_improvement": 0.20
    },
    "pet_linghou": {
        "poly_count_reduced": 6240,
        "texture_compressed": "BC7",
        "lod_optimized": True,
        "animation_optimized": True,
        "draw_distance_optimized": 110,
        "collision_mesh_simplified": True,
        "performance_improvement": 0.20
    },
    "pet_huoyan": {
        "poly_count_reduced": 6560,
        "texture_compressed": "BC7",
        "lod_optimized": True,
        "animation_optimized": True,
        "draw_distance_optimized": 130,
        "collision_mesh_simplified": True,
        "performance_improvement": 0.20
    },
    "pet_bingtu": {
        "poly_count_reduced": 5200,
        "texture_compressed": "BC7",
        "lod_optimized": True,
        "animation_optimized": True,
        "draw_distance_optimized": 100,
        "collision_mesh_simplified": True,
        "performance_improvement": 0.20
    },
    "pet_jinshe": {
        "poly_count_reduced": 6000,
        "texture_compressed": "BC7",
        "lod_optimized": True,
        "animation_optimized": True,
        "draw_distance_optimized": 140,
        "collision_mesh_simplified": True,
        "performance_improvement": 0.20
    },
    "pet_leiying": {
        "poly_count_reduced": 7200,
        "texture_compressed": "BC7",
        "lod_optimized": True,
        "animation_optimized": True,
        "draw_distance_optimized": 150,
        "collision_mesh_simplified": True,
        "performance_improvement": 0.20
    },
    "pet_mulong": {
        "poly_count_reduced": 7600,
        "texture_compressed": "BC7",
        "lod_optimized": True,
        "animation_optimized": True,
        "draw_distance_optimized": 160,
        "collision_mesh_simplified": True,
        "performance_improvement": 0.20
    },
    "pet_yanlong": {
        "poly_count_reduced": 12000,
        "texture_compressed": "BC7",
        "lod_optimized": True,
        "animation_optimized": True,
        "draw_distance_optimized": 180,
        "collision_mesh_simplified": True,
        "performance_improvement": 0.30
    },
    "pet_binglong": {
        "poly_count_reduced": 12000,
        "texture_compressed": "BC7",
        "lod_optimized": True,
        "animation_optimized": True,
        "draw_distance_optimized": 180,
        "collision_mesh_simplified": True,
        "performance_improvement": 0.30
    },
    "pet_huangfeng": {
        "poly_count_reduced": 11600,
        "texture_compressed": "BC7",
        "lod_optimized": True,
        "animation_optimized": True,
        "draw_distance_optimized": 190,
        "collision_mesh_simplified": True,
        "performance_improvement": 0.30
    },
    "pet_kylin": {
        "poly_count_reduced": 14400,
        "texture_compressed": "BC7",
        "lod_optimized": True,
        "animation_optimized": True,
        "draw_distance_optimized": 220,
        "collision_mesh_simplified": True,
        "performance_improvement": 0.35
    },
    "pet_qinglong": {
        "poly_count_reduced": 16000,
        "texture_compressed": "BC7",
        "lod_optimized": True,
        "animation_optimized": True,
        "draw_distance_optimized": 250,
        "collision_mesh_simplified": True,
        "performance_improvement": 0.35
    },
    "pet_baihu": {
        "poly_count_reduced": 15200,
        "texture_compressed": "BC7",
        "lod_optimized": True,
        "animation_optimized": True,
        "draw_distance_optimized": 240,
        "collision_mesh_simplified": True,
        "performance_improvement": 0.35
    },
    "pet_zhuque": {
        "poly_count_reduced": 15600,
        "texture_compressed": "BC7",
        "lod_optimized": True,
        "animation_optimized": True,
        "draw_distance_optimized": 245,
        "collision_mesh_simplified": True,
        "performance_improvement": 0.35
    },
    "pet_xuanwu": {
        "poly_count_reduced": 14800,
        "texture_compressed": "BC7",
        "lod_optimized": True,
        "animation_optimized": True,
        "draw_distance_optimized": 235,
        "collision_mesh_simplified": True,
        "performance_improvement": 0.35
    }
}

# 坐骑优化数据
OPTIMIZED_MOUNT_MODELS = {
    "mount_baima": {
        "poly_count_reduced": 4000,
        "texture_compressed": "BC7",
        "lod_optimized": True,
        "animation_optimized": True,
        "draw_distance_optimized": 150,
        "collision_mesh_simplified": True,
        "performance_improvement": 0.20
    },
    "mount_huoju": {
        "poly_count_reduced": 6400,
        "texture_compressed": "BC7",
        "lod_optimized": True,
        "animation_optimized": True,
        "draw_distance_optimized": 180,
        "collision_mesh_simplified": True,
        "performance_improvement": 0.25
    },
    "mount_shenglong": {
        "poly_count_reduced": 12800,
        "texture_compressed": "BC7",
        "lod_optimized": True,
        "animation_optimized": True,
        "draw_distance_optimized": 220,
        "collision_mesh_simplified": True,
        "performance_improvement": 0.30
    },
    "mount_qinglong": {
        "poly_count_reduced": 17600,
        "texture_compressed": "BC7",
        "lod_optimized": True,
        "animation_optimized": True,
        "draw_distance_optimized": 280,
        "collision_mesh_simplified": True,
        "performance_improvement": 0.35
    },
    "mount_jindouyun": {
        "poly_count_reduced": 9600,
        "texture_compressed": "BC7",
        "lod_optimized": True,
        "animation_optimized": True,
        "draw_distance_optimized": 300,
        "collision_mesh_simplified": True,
        "performance_improvement": 0.25
    }
}

# 全局模型优化配置
GLOBAL_MODEL_OPTIMIZATION = {
    "enable_lod": True,
    "enable_texture_streaming": True,
    "enable_occlusion_culling": True,
    "enable_frustum_culling": True,
    "enable_instance_rendering": True,
    "target_framerate": 60,
    "quality_presets": {
        "ultra": {
            "lod_bias": 1.0,
            "texture_quality": 1.0,
            "shadow_quality": 1.0,
            "particle_quality": 1.0
        },
        "high": {
            "lod_bias": 0.8,
            "texture_quality": 0.8,
            "shadow_quality": 0.8,
            "particle_quality": 0.8
        },
        "medium": {
            "lod_bias": 0.6,
            "texture_quality": 0.6,
            "shadow_quality": 0.5,
            "particle_quality": 0.6
        },
        "low": {
            "lod_bias": 0.4,
            "texture_quality": 0.4,
            "shadow_quality": 0.3,
            "particle_quality": 0.4
        }
    },
    "auto_optimization": {
        "enabled": True,
        "dynamic_lod": True,
        "adaptive_textures": True,
        "performance_monitoring": True,
        "quality_adjustment_threshold": 0.85
    }
}

# 模型优化最佳实践
MODEL_OPTIMIZATION_BEST_PRACTICES = {
    "polygon_reduction": {
        "common": 0.2,
        "uncommon": 0.15,
        "rare": 0.1,
        "epic": 0.08,
        "legendary": 0.05
    },
    "texture_resolution": {
        "common": "1024x1024",
        "uncommon": "1024x1024",
        "rare": "2048x2048",
        "epic": "2048x2048",
        "legendary": "4096x4096"
    },
    "lod_levels": {
        "common": 2,
        "uncommon": 2,
        "rare": 3,
        "epic": 4,
        "legendary": 4
    },
    "draw_distances": {
        "common": 100,
        "uncommon": 120,
        "rare": 150,
        "epic": 200,
        "legendary": 300
    }
}

