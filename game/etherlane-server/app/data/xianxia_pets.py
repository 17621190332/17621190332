"""Xianxia (修仙武侠) pets and mounts for Etherlane."""

# ============================================================
# XIANXIA PETS - 修仙宠物
# ============================================================
XIANXIA_PETS = [
    {"id": "pet_xianhe", "name": "仙鹤", "name_en": "Fairy Crane", "type": "pet", "rarity": "common", "level_req": 1, "element": "wind", "description": "仙家仙鹤，能骑乘能战斗", "skills": ["鹤唳", "风刃", "治愈"], "model_3d": "pet_xianhe"},
    {"id": "pet_huagu", "name": "花狐", "name_en": "Flower Fox", "type": "pet", "rarity": "common", "level_req": 5, "element": "earth", "description": "可爱的花狐狸，能魅惑敌人", "skills": ["魅惑", "毒爪", "闪避"], "model_3d": "pet_huagu"},
    {"id": "pet_lingmao", "name": "灵猫", "name_en": "Spirit Cat", "type": "pet", "rarity": "common", "level_req": 8, "element": "dark", "description": "神秘的灵猫，擅长暗杀", "skills": ["潜行", "暗爪", "敏锐"], "model_3d": "pet_lingmao"},
    {"id": "pet_xianque", "name": "喜鹊", "name_en": "Magpie", "type": "pet", "rarity": "common", "level_req": 10, "element": "wind", "description": "报喜的喜鹊，能带来好运", "skills": ["报喜", "疾风", "幸运"], "model_3d": "pet_xianque"},
    {"id": "pet_linghou", "name": "灵猴", "name_en": "Spirit Monkey", "type": "pet", "rarity": "uncommon", "level_req": 15, "element": "earth", "description": "聪明的灵猴，擅长偷窃", "skills": ["偷窃", "跳跃", "灵巧"], "model_3d": "pet_linghou"},
    {"id": "pet_huoyan", "name": "火燕", "name_en": "Fire Swallow", "type": "pet", "rarity": "uncommon", "level_req": 18, "element": "fire", "description": "火焰般的燕子，能释放火焰", "skills": ["火焰冲击", "烈焰", "燃烧"], "model_3d": "pet_huoyan"},
    {"id": "pet_bingtu", "name": "冰兔", "name_en": "Ice Rabbit", "type": "pet", "rarity": "uncommon", "level_req": 20, "element": "water", "description": "可爱的冰兔，能冻结敌人", "skills": ["冰冻", "冰刺", "急速"], "model_3d": "pet_bingtu"},
    {"id": "pet_jinshe", "name": "金蛇", "name_en": "Golden Snake", "type": "pet", "rarity": "rare", "level_req": 25, "element": "earth", "description": "金色的灵蛇，剧毒无比", "skills": ["剧毒", "缠绕", "脱皮"], "model_3d": "pet_jinshe"},
    {"id": "pet_leiying", "name": "雷鹰", "name_en": "Thunder Eagle", "type": "pet", "rarity": "rare", "level_req": 30, "element": "thunder", "description": "雷电般的鹰，能释放雷电", "skills": ["雷电", "俯冲", "鹰眼"], "model_3d": "pet_leiying"},
    {"id": "pet_mulong", "name": "木龙", "name_en": "Wood Dragon", "type": "pet", "rarity": "rare", "level_req": 35, "element": "earth", "description": "树木化成的龙，能治愈", "skills": ["治愈", "缠绕", "再生"], "model_3d": "pet_mulong"},
    {"id": "pet_yanlong", "name": "炎龙", "name_en": "Fire Dragon", "type": "pet", "rarity": "epic", "level_req": 40, "element": "fire", "description": "火焰之龙，能喷吐龙息", "skills": ["龙息", "烈焰风暴", "龙威"], "model_3d": "pet_yanlong"},
    {"id": "pet_binglong", "name": "冰龙", "name_en": "Ice Dragon", "type": "pet", "rarity": "epic", "level_req": 45, "element": "water", "description": "寒冰之龙，能冻结一切", "skills": ["冰冻", "冰龙息", "龙威"], "model_3d": "pet_binglong"},
    {"id": "pet_huangfeng", "name": "凰凤", "name_en": "Phoenix", "type": "pet", "rarity": "epic", "level_req": 50, "element": "fire", "description": "不死鸟，能涅槃重生", "skills": ["涅槃", "火焰", "重生"], "model_3d": "pet_huangfeng"},
    {"id": "pet_kylin", "name": "麒麟", "name_en": "Qilin", "type": "pet", "rarity": "legendary", "level_req": 55, "element": "holy", "description": "仁兽麒麟，带来祥瑞", "skills": ["祥瑞", "治愈", "神圣"], "model_3d": "pet_kylin"},
    {"id": "pet_qinglong", "name": "青龙", "name_en": "Azure Dragon", "type": "pet", "rarity": "legendary", "level_req": 60, "element": "wind", "description": "四神兽之一，东方青龙", "skills": ["龙息", "风刃", "龙威"], "model_3d": "pet_qinglong"},
    {"id": "pet_baihu", "name": "白虎", "name_en": "White Tiger", "type": "pet", "rarity": "legendary", "level_req": 60, "element": "thunder", "description": "四神兽之一，西方白虎", "skills": ["虎啸", "雷电", "虎威"], "model_3d": "pet_baihu"},
    {"id": "pet_zhuque", "name": "朱雀", "name_en": "Vermilion Bird", "type": "pet", "rarity": "legendary", "level_req": 60, "element": "fire", "description": "四神兽之一，南方朱雀", "skills": ["火焰", "重生", "雀鸣"], "model_3d": "pet_zhuque"},
    {"id": "pet_xuanwu", "name": "玄武", "name_en": "Black Tortoise", "type": "pet", "rarity": "legendary", "level_req": 60, "element": "water", "description": "四神兽之一，北方玄武", "skills": ["防御", "治愈", "龟息"], "model_3d": "pet_xuanwu"},
    {"id": "pet_shendiao", "name": "神雕", "name_en": "Divine Eagle", "type": "pet", "rarity": "epic", "level_req": 58, "element": "wind", "description": "神雕，能载人飞行", "skills": ["飞行", "神眼", "利爪"], "model_3d": "pet_leiying"},
    {"id": "pet_jiutouzhi", "name": "九头雉", "name_en": "Nine-Headed Pheasant", "type": "pet", "rarity": "epic", "level_req": 52, "element": "fire", "description": "九头雉鸡精", "skills": ["九头攻击", "魅惑", "毒"], "model_3d": "pet_huangfeng"},
    {"id": "pet_suningxiang", "name": "狻猊", "name_en": "Suanni", "type": "pet", "rarity": "epic", "level_req": 56, "element": "fire", "description": "龙生九子之一，喜烟好坐", "skills": ["火焰", "威慑", "龙威"], "model_3d": "pet_yanlong"},
    {"id": "pet_baxia", "name": "霸下", "name_en": "Baxia", "type": "pet", "rarity": "epic", "level_req": 54, "element": "earth", "description": "龙生九子之一，好负重", "skills": ["负重", "防御", "龙威"], "model_3d": "pet_xuanwu"},
    {"id": "pet_chaofeng", "name": "嘲风", "name_en": "Chaofeng", "type": "pet", "rarity": "epic", "level_req": 53, "element": "wind", "description": "龙生九子之一，好险好望", "skills": ["跳跃", "侦查", "龙威"], "model_3d": "pet_qinglong"},
    {"id": "pet_pulao", "name": "蒲牢", "name_en": "Pulao", "type": "pet", "rarity": "epic", "level_req": 51, "element": "thunder", "description": "龙生九子之一，好鸣好吼", "skills": ["吼叫", "声波攻击", "龙威"], "model_3d": "pet_baihu"},
    {"id": "pet_suan_ni", "name": "狻猊", "name_en": "Suanni", "type": "pet", "rarity": "legendary", "level_req": 65, "element": "fire", "description": "龙生九子之一，喜烟好坐", "skills": ["火焰", "威慑", "龙威"], "model_3d": "pet_yanlong"},
    {"id": "pet_ya_zi", "name": "睚眦", "name_en": "Yazi", "type": "pet", "rarity": "legendary", "level_req": 68, "element": "dark", "description": "龙生九子之一，好杀好斗", "skills": ["狂暴", "嗜血", "龙威"], "model_3d": "pet_baihu"},
    {"id": "pet_bian", "name": "螭吻", "name_en": "Chiwen", "type": "pet", "rarity": "legendary", "level_req": 66, "element": "water", "description": "龙生九子之一，好吞好咽", "skills": ["吞噬", "喷水", "龙威"], "model_3d": "pet_binglong"},
    {"id": "pet_gongfu", "name": "蚣蝮", "name_en": "Gongfu", "type": "pet", "rarity": "legendary", "level_req": 64, "element": "water", "description": "龙生九子之一，好水好桥", "skills": ["潜水", "治愈", "龙威"], "model_3d": "pet_xuanwu"},
    {"id": "pet_jiaotu", "name": "椒图", "name_en": "Jiaotu", "type": "pet", "rarity": "legendary", "level_req": 62, "element": "earth", "description": "龙生九子之一，好闭好守", "skills": ["防御", "守护", "龙威"], "model_3d": "pet_mulong"},
    {"id": "pet_qin_niu", "name": "囚牛", "name_en": "Qiuniu", "type": "pet", "rarity": "legendary", "level_req": 61, "element": "holy", "description": "龙生九子之一，好音乐", "skills": ["音律", "治愈", "龙威"], "model_3d": "pet_kylin"}
]

# ============================================================
# XIANXIA MOUNTS - 修仙坐骑
# ============================================================
XIANXIA_MOUNTS = [
    {"id": "mount_baima", "name": "白马", "name_en": "White Horse", "type": "mount", "rarity": "common", "level_req": 10, "speed_bonus": 1.20, "description": "普通的白马，能骑乘", "model_3d": "mount_baima"},
    {"id": "mount_heimu", "name": "黑马", "name_en": "Black Horse", "type": "mount", "rarity": "common", "level_req": 12, "speed_bonus": 1.25, "description": "奔跑如飞的黑马", "model_3d": "mount_heimu"},
    {"id": "mount_congming", "name": "聪明白驴", "name_en": "Smart Donkey", "type": "mount", "rarity": "uncommon", "level_req": 15, "speed_bonus": 1.15, "description": "聪明的驴子，张果老的坐骑", "model_3d": "mount_congming"},
    {"id": "mount_qingniu", "name": "青牛", "name_en": "Green Ox", "type": "mount", "rarity": "uncommon", "level_req": 18, "speed_bonus": 1.10, "description": "太上老君的青牛", "model_3d": "mount_qingniu"},
    {"id": "mount_huoju", "name": "火驹", "name_en": "Fire Horse", "type": "mount", "rarity": "rare", "level_req": 25, "speed_bonus": 1.40, "description": "火焰般的马，燃烧一切", "model_3d": "mount_huoju"},
    {"id": "mount_bingma", "name": "冰马", "name_en": "Ice Horse", "type": "mount", "rarity": "rare", "level_req": 28, "speed_bonus": 1.35, "description": "寒冰般的马，冻结敌人", "model_3d": "mount_bingma"},
    {"id": "mount_feitian", "name": "飞天虎", "name_en": "Flying Tiger", "type": "mount", "rarity": "rare", "level_req": 30, "speed_bonus": 1.45, "description": "能飞行的老虎", "model_3d": "mount_feitian"},
    {"id": "mount_shenglong", "name": "神龙", "name_en": "Divine Dragon", "type": "mount", "rarity": "epic", "level_req": 40, "speed_bonus": 1.60, "description": "神龙，能呼风唤雨", "model_3d": "mount_shenglong"},
    {"id": "mount_huang", "name": "凤凰", "name_en": "Phoenix", "type": "mount", "rarity": "epic", "level_req": 45, "speed_bonus": 1.55, "description": "不死鸟，能涅槃重生", "model_3d": "mount_huang"},
    {"id": "mount_kylin", "name": "麒麟", "name_en": "Qilin", "type": "mount", "rarity": "legendary", "level_req": 50, "speed_bonus": 1.65, "description": "仁兽麒麟，带来祥瑞", "model_3d": "mount_kylin"},
    {"id": "mount_qinglong", "name": "青龙", "name_en": "Azure Dragon", "type": "mount", "rarity": "legendary", "level_req": 55, "speed_bonus": 1.70, "description": "四神兽之一，东方青龙", "model_3d": "mount_qinglong"},
    {"id": "mount_baihu", "name": "白虎", "name_en": "White Tiger", "type": "mount", "rarity": "legendary", "level_req": 55, "speed_bonus": 1.70, "description": "四神兽之一，西方白虎", "model_3d": "mount_baihu"},
    {"id": "mount_zhuque", "name": "朱雀", "name_en": "Vermilion Bird", "type": "mount", "rarity": "legendary", "level_req": 55, "speed_bonus": 1.70, "description": "四神兽之一，南方朱雀", "model_3d": "mount_zhuque"},
    {"id": "mount_xuanwu", "name": "玄武", "name_en": "Black Tortoise", "type": "mount", "rarity": "legendary", "level_req": 55, "speed_bonus": 1.50, "description": "四神兽之一，北方玄武", "model_3d": "mount_xuanwu"},
    {"id": "mount_shendiao", "name": "神雕", "name_en": "Divine Eagle", "type": "mount", "rarity": "epic", "level_req": 48, "speed_bonus": 1.60, "description": "神雕，能载人飞行", "model_3d": "mount_feitian"},
    {"id": "mount_bailongma", "name": "白龙马", "name_en": "White Dragon Horse", "type": "mount", "rarity": "epic", "level_req": 42, "speed_bonus": 1.50, "description": "西海龙王三太子，化为白马", "model_3d": "mount_shenglong"},
    {"id": "mount_jindouyun", "name": "筋斗云", "name_en": "Somersault Cloud", "type": "mount", "rarity": "legendary", "level_req": 60, "speed_bonus": 2.00, "description": "孙悟空的筋斗云，一个筋斗十万八千里", "model_3d": "mount_jindouyun"},
    {"id": "mount_moqi", "name": "墨麒麟", "name_en": "Dark Qilin", "type": "mount", "rarity": "legendary", "level_req": 65, "speed_bonus": 1.75, "description": "墨麒麟，闻仲的坐骑", "model_3d": "mount_kylin"},
    {"id": "mount_wuxing", "name": "五色神牛", "name_en": "Five-Colored Divine Ox", "type": "mount", "rarity": "epic", "level_req": 50, "speed_bonus": 1.45, "description": "黄飞虎的五色神牛", "model_3d": "mount_qingniu"},
    {"id": "mount_huoya", "name": "火眼金睛兽", "name_en": "Fire-Eyed Golden Beast", "type": "mount", "rarity": "epic", "level_req": 52, "speed_bonus": 1.55, "description": "崇黑虎的火眼金睛兽", "model_3d": "mount_feitian"},
    {"id": "mount_jiebao", "name": "独角乌烟兽", "name_en": "One-Horned Smoke Beast", "type": "mount", "rarity": "rare", "level_req": 38, "speed_bonus": 1.40, "description": "张奎的独角乌烟兽", "model_3d": "mount_feitian"},
    {"id": "mount_feihu", "name": "飞虎", "name_en": "Flying Tiger", "type": "mount", "rarity": "rare", "level_req": 35, "speed_bonus": 1.45, "description": "能飞行的老虎", "model_3d": "mount_feitian"},
    {"id": "mount_yunlong", "name": "云龙", "name_en": "Cloud Dragon", "type": "mount", "rarity": "epic", "level_req": 46, "speed_bonus": 1.58, "description": "云中的龙", "model_3d": "mount_shenglong"},
    {"id": "mount_shuidi", "name": "水麒麟", "name_en": "Water Qilin", "type": "mount", "rarity": "epic", "level_req": 44, "speed_bonus": 1.52, "description": "水中的麒麟", "model_3d": "mount_kylin"},
    {"id": "mount_yanma", "name": "焰马", "name_en": "Flame Horse", "type": "mount", "rarity": "rare", "level_req": 32, "speed_bonus": 1.42, "description": "燃烧的马", "model_3d": "mount_huoju"},
    {"id": "mount_lingniu", "name": "灵牛", "name_en": "Spirit Ox", "type": "mount", "rarity": "uncommon", "level_req": 22, "speed_bonus": 1.25, "description": "有灵性的牛", "model_3d": "mount_qingniu"},
    {"id": "mount_shenlu", "name": "神鹿", "name_en": "Divine Deer", "type": "mount", "rarity": "rare", "level_req": 28, "speed_bonus": 1.38, "description": "神仙的坐骑，鹿", "model_3d": "mount_baima"},
    {"id": "mount_xianhe", "name": "仙鹤", "name_en": "Fairy Crane", "type": "mount", "rarity": "uncommon", "level_req": 20, "speed_bonus": 1.30, "description": "仙家的仙鹤", "model_3d": "mount_baima"},
    {"id": "mount_fengfeng", "name": "风风神骏", "name_en": "Wind Horse", "type": "mount", "rarity": "rare", "level_req": 30, "speed_bonus": 1.48, "description": "如风般的马", "model_3d": "mount_baima"},
    {"id": "mount_guangming", "name": "光明圣狮", "name_en": "Light Holy Lion", "type": "mount", "rarity": "epic", "level_req": 50, "speed_bonus": 1.55, "description": "光明的狮子，文殊菩萨的坐骑", "model_3d": "mount_baihu"},
    {"id": "mount_baixiang", "name": "白象", "name_en": "White Elephant", "type": "mount", "rarity": "epic", "level_req": 48, "speed_bonus": 1.35, "description": "普贤菩萨的坐骑", "model_3d": "mount_xuanwu"},
    {"id": "mount_qingshi", "name": "青狮", "name_en": "Blue Lion", "type": "mount", "rarity": "epic", "level_req": 46, "speed_bonus": 1.50, "description": "文殊菩萨的坐骑", "model_3d": "mount_baihu"},
    {"id": "mount_jinmaohou", "name": "金毛犼", "name_en": "Golden Hou", "type": "mount", "rarity": "legendary", "level_req": 55, "speed_bonus": 1.60, "description": "观音菩萨的坐骑", "model_3d": "mount_huang"},
    {"id": "mount_siwuxiang", "name": "四不像", "name_en": "Four Unlikes", "type": "mount", "rarity": "legendary", "level_req": 58, "speed_bonus": 1.65, "description": "姜子牙的坐骑", "model_3d": "mount_kylin"},
    {"id": "mount_kui_niu", "name": "夔牛", "name_en": "Kui Ox", "type": "mount", "rarity": "legendary", "level_req": 60, "speed_bonus": 1.70, "description": "通天教主的坐骑", "model_3d": "mount_qingniu"},
    {"id": "mount_ban_ma", "name": "斑马", "name_en": "Zebra", "type": "mount", "rarity": "common", "level_req": 15, "speed_bonus": 1.28, "description": "黑白相间的马", "model_3d": "mount_baima"},
    {"id": "mount_huangniu", "name": "黄牛", "name_en": "Yellow Ox", "type": "mount", "rarity": "common", "level_req": 12, "speed_bonus": 1.12, "description": "普通的黄牛", "model_3d": "mount_qingniu"},
    {"id": "mount_lu", "name": "驴", "name_en": "Donkey", "type": "mount", "rarity": "common", "level_req": 10, "speed_bonus": 1.10, "description": "普通的驴子", "model_3d": "mount_congming"},
    {"id": "mount_mao", "name": "猫", "name_en": "Cat", "type": "mount", "rarity": "common", "level_req": 8, "speed_bonus": 1.05, "description": "可爱的猫咪，虽然小但能骑", "model_3d": "mount_baima"},
    {"id": "mount_gou", "name": "狗", "name_en": "Dog", "type": "mount", "rarity": "common", "level_req": 8, "speed_bonus": 1.08, "description": "忠诚的狗狗", "model_3d": "mount_baima"},
    {"id": "mount_zhu", "name": "猪", "name_en": "Pig", "type": "mount", "rarity": "common", "level_req": 10, "speed_bonus": 1.02, "description": "可爱的猪猪", "model_3d": "mount_qingniu"},
    {"id": "mount_yang", "name": "羊", "name_en": "Sheep", "type": "mount", "rarity": "common", "level_req": 10, "speed_bonus": 1.06, "description": "温顺的羊", "model_3d": "mount_baima"},
    {"id": "mount_ji", "name": "鸡", "name_en": "Chicken", "type": "mount", "rarity": "common", "level_req": 8, "speed_bonus": 1.03, "description": "公鸡中的战斗机", "model_3d": "mount_baima"},
    {"id": "mount_ya", "name": "鸭", "name_en": "Duck", "type": "mount", "rarity": "common", "level_req": 8, "speed_bonus": 1.04, "description": "可爱的鸭子", "model_3d": "mount_baima"},
    {"id": "mount_e", "name": "鹅", "name_en": "Goose", "type": "mount", "rarity": "common", "level_req": 9, "speed_bonus": 1.05, "description": "高傲的鹅", "model_3d": "mount_baima"},
    {"id": "mount_yu", "name": "鱼", "name_en": "Fish", "type": "mount", "rarity": "uncommon", "level_req": 15, "speed_bonus": 1.20, "description": "能在水中骑的鱼", "model_3d": "mount_xuanwu"},
    {"id": "mount_xie", "name": "蟹", "name_en": "Crab", "type": "mount", "rarity": "uncommon", "level_req": 18, "speed_bonus": 1.15, "description": "横着走的蟹", "model_3d": "mount_xuanwu"},
    {"id": "mount_xia", "name": "虾", "name_en": "Shrimp", "type": "mount", "rarity": "uncommon", "level_req": 16, "speed_bonus": 1.18, "description": "弹跳的虾", "model_3d": "mount_xuanwu"}
]

# ============================================================
# XIANXIA SPIRIT BEASTS - 修仙灵兽
# ============================================================
XIANXIA_SPIRIT_BEASTS = [
    {"id": "spirit_tianhu", "name": "天狐", "name_en": "Heavenly Fox", "type": "spirit_beast", "rarity": "legendary", "level_req": 70, "element": "dark", "description": "九尾天狐，魅惑众生", "skills": ["九尾天狐", "魅惑", "天狐之火"], "model_3d": "pet_huagu"},
    {"id": "spirit_long", "name": "真龙", "name_en": "True Dragon", "type": "spirit_beast", "rarity": "legendary", "level_req": 75, "element": "water", "description": "龙族至尊，掌控风雨", "skills": ["龙息", "龙威", "真龙之体"], "model_3d": "pet_qinglong"},
    {"id": "spirit_feng", "name": "真凤", "name_en": "True Phoenix", "type": "spirit_beast", "rarity": "legendary", "level_req": 75, "element": "fire", "description": "百鸟之王，浴火重生", "skills": ["涅槃", "凤凰之火", "百鸟朝凤"], "model_3d": "pet_zhuque"},
    {"id": "spirit_kylin", "name": "圣麒麟", "name_en": "Holy Qilin", "type": "spirit_beast", "rarity": "legendary", "level_req": 72, "element": "holy", "description": "仁兽至尊，祥瑞降临", "skills": ["祥瑞", "圣麟之光", "仁兽之护"], "model_3d": "pet_kylin"},
    {"id": "spirit_bai_ze", "name": "白泽", "name_en": "Bai Ze", "type": "spirit_beast", "rarity": "legendary", "level_req": 68, "element": "holy", "description": "知晓万鬼之名的神兽", "skills": ["万鬼通晓", "神圣之光", "趋吉避凶"], "model_3d": "pet_kylin"},
    {"id": "spirit_taotie", "name": "饕餮", "name_en": "Taotie", "type": "spirit_beast", "rarity": "legendary", "level_req": 70, "element": "dark", "description": "龙之九子，贪吃无比", "skills": ["吞噬", "暴食", "饕餮之力"], "model_3d": "pet_baihu"},
    {"id": "spirit_hun_dun", "name": "混沌", "name_en": "Hundun", "type": "spirit_beast", "rarity": "legendary", "level_req": 78, "element": "dark", "description": "四凶之一，混沌无序", "skills": ["混沌", "无序", "混沌之力"], "model_3d": "pet_xuanwu"},
    {"id": "spirit_qiong_qi", "name": "穷奇", "name_en": "Qiongqi", "type": "spirit_beast", "rarity": "legendary", "level_req": 76, "element": "dark", "description": "四凶之一，好恶善", "skills": ["邪恶", "混乱", "穷奇之力"], "model_3d": "pet_baihu"},
    {"id": "spirit_tao_wu", "name": "梼杌", "name_en": "Taowu", "type": "spirit_beast", "rarity": "legendary", "level_req": 74, "element": "dark", "description": "四凶之一，顽固不化", "skills": ["顽固", "不屈", "梼杌之力"], "model_3d": "pet_xuanwu"},
    {"id": "spirit_bi_fang", "name": "毕方", "name_en": "Bifang", "type": "spirit_beast", "rarity": "epic", "level_req": 65, "element": "fire", "description": "一足鸟，火灾之兆", "skills": ["火焰", "火灾预警", "毕方之火"], "model_3d": "pet_huoyan"},
    {"id": "spirit_ying_long", "name": "应龙", "name_en": "Yinglong", "type": "spirit_beast", "rarity": "epic", "level_req": 68, "element": "water", "description": "有翼的龙，助黄帝战蚩尤", "skills": ["云雨", "洪水", "应龙之翼"], "model_3d": "pet_qinglong"},
    {"id": "spirit_zhu_long", "name": "烛龙", "name_en": "Zhulong", "type": "spirit_beast", "rarity": "legendary", "level_req": 80, "element": "fire", "description": "钟山之神，睁眼为昼，闭眼为夜", "skills": ["昼夜", "时间", "烛龙之力"], "model_3d": "pet_yanlong"},
    {"id": "spirit_teng_she", "name": "螣蛇", "name_en": "Tengshe", "type": "spirit_beast", "rarity": "epic", "level_req": 62, "element": "dark", "description": "能飞的蛇，兴云吐雾", "skills": ["飞行", "毒雾", "螣蛇之毒"], "model_3d": "pet_jinshe"},
    {"id": "spirit_qing_niu", "name": "青牛", "name_en": "Green Ox", "type": "spirit_beast", "rarity": "epic", "level_req": 60, "element": "earth", "description": "太上老君的坐骑", "skills": ["金刚不坏", "太上之光", "青牛之力"], "model_3d": "pet_mulong"},
    {"id": "spirit_jiu_tou", "name": "九头虫", "name_en": "Nine-Headed Worm", "type": "spirit_beast", "rarity": "epic", "level_req": 64, "element": "water", "description": "九个头的妖怪", "skills": ["九头攻击", "毒液", "九头再生"], "model_3d": "pet_huangfeng"},
    {"id": "spirit_jin_mu", "name": "金毛犼", "name_en": "Golden Hou", "type": "spirit_beast", "rarity": "legendary", "level_req": 72, "element": "holy", "description": "观音菩萨的坐骑", "skills": ["金光", "紫金铃", "金毛吼啸"], "model_3d": "pet_kylin"}
]
