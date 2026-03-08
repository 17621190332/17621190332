"""Xianxia (修仙武侠) dungeons and special events for Etherlane."""

# ============================================================
# XIANXIA DUNGEONS - 修仙副本
# ============================================================
XIANXIA_DUNGEONS = [
    {
        "id": "dungeon_huang_feng_ling",
        "name": "黄风岭",
        "name_en": "Yellow Wind Ridge",
        "level_range": [25, 35],
        "description": "黄风怪占据的山岭，三昧神风令人闻风丧胆",
        "boss": "huang_feng_guai",
        "boss_level": 35,
        "rewards": ["黄风丹", "定风珠", "三昧神风符"],
        "mechanics": ["风系伤害", "躲避风刃", "定风丹机制"]
    },
    {
        "id": "dungeon_liu_sha_he",
        "name": "流沙河",
        "name_en": "Liusha River",
        "level_range": [30, 40],
        "description": "流沙河底，沙僧曾经为妖的地方",
        "boss": "sha_seng",
        "boss_level": 40,
        "rewards": ["降妖宝杖", "流沙河底宝藏", "水龙珠"],
        "mechanics": ["水下战斗", "流沙陷阱", "水怪围攻"]
    },
    {
        "id": "dungeon_wan_yao_dong",
        "name": "万妖洞",
        "name_en": "Ten Thousand Demon Cave",
        "level_range": [35, 45],
        "description": "白骨夫人的洞穴，白骨累累，妖气森森",
        "boss": "bai_gu_furen",
        "boss_level": 45,
        "rewards": ["白骨鞭", "化形丹", "三昧白骨爪"],
        "mechanics": ["幻象变化", "白骨陷阱", "三次变化"]
    },
    {
        "id": "dungeon_huo_yun_dong",
        "name": "火云洞",
        "name_en": "Fire Cloud Cave",
        "level_range": [40, 50],
        "description": "红孩儿的火云洞，三昧真火熊熊燃烧",
        "boss": "hong_hai_er",
        "boss_level": 50,
        "rewards": ["火尖枪", "三昧真火符", "红缨"],
        "mechanics": ["火焰伤害", "避火罩", "火雨"]
    },
    {
        "id": "dungeon_hei_shan",
        "name": "黑风山",
        "name_en": "Black Wind Mountain",
        "level_range": [20, 30],
        "description": "黑熊精的黑风山，黑熊精偷了观音的袈裟",
        "boss": "hei_xiong_jing",
        "boss_level": 30,
        "rewards": ["黑缨枪", "锦襕袈裟碎片", "熊胆"],
        "mechanics": ["黑熊蛮力", "袈裟诱惑", "黑风"]
    },
    {
        "id": "dungeon_gao_lao_zhuang",
        "name": "高老庄",
        "name_en": "Gao Lao Zhuang",
        "level_range": [15, 25],
        "description": "高老庄，猪八戒娶亲的地方",
        "boss": "zhu_bajie",
        "boss_level": 25,
        "rewards": ["九齿钉耙", "猪妖丹", "高老庄美食"],
        "mechanics": ["猪八戒的懒惰", "美食诱惑", "变化"]
    },
    {
        "id": "dungeon_yin_cao_di_fu",
        "name": "阴曹地府",
        "name_en": "Underworld",
        "level_range": [55, 65],
        "description": "阴曹地府，阎王殿，奈何桥，轮回六道",
        "boss": "yan_wang",
        "boss_level": 65,
        "rewards": ["生死簿残页", "还魂丹", "孟婆汤"],
        "mechanics": ["死亡重生", "孟婆汤", "六道轮回"]
    },
    {
        "id": "dungeon_jin_ping_fu",
        "name": "金平府",
        "name_en": "Jinping Mansion",
        "level_range": [50, 60],
        "description": "金平府，三只犀牛精假扮佛祖吃灯油",
        "boss": "san_xi_jing",
        "boss_level": 60,
        "rewards": ["犀牛角", "辟寒丹", "佛衣碎片"],
        "mechanics": ["三只犀牛精", "灯油诱惑", "寒冰"]
    },
    {
        "id": "dungeon_da_tian_gong",
        "name": "大闹天宫",
        "name_en": "Havoc in Heaven",
        "level_range": [60, 70],
        "description": "天庭，大闹天宫的战场",
        "boss": "er_lang_shen",
        "boss_level": 70,
        "rewards": ["蟠桃", "金丹", "天庭法宝"],
        "mechanics": ["十万天兵天将", "二郎神", "太上老君"]
    },
    {
        "id": "dungeon_huo_yan_shan",
        "name": "火焰山",
        "name_en": "Flaming Mountain",
        "level_range": [55, 65],
        "description": "火焰山，八百里火焰，无法通过",
        "boss": "niu_mo_wang",
        "boss_level": 65,
        "rewards": ["芭蕉扇", "牛魔王的角", "火焰丹"],
        "mechanics": ["火焰伤害", "芭蕉扇", "牛魔王"]
    },
    {
        "id": "dungeon_pan_si_dong",
        "name": "盘丝洞",
        "name_en": "Spider Cave",
        "level_range": [45, 55],
        "description": "盘丝洞，七个蜘蛛精的巢穴",
        "boss": "qi_zhi_zhu_jing",
        "boss_level": 55,
        "rewards": ["蛛丝", "七情丹", "盘丝洞法宝"],
        "mechanics": ["蛛丝陷阱", "七个蜘蛛精", "多目怪"]
    },
    {
        "id": "dungeon_shi_tuo_ling",
        "name": "狮驼岭",
        "name_en": "Shituo Ridge",
        "level_range": [65, 75],
        "description": "狮驼岭，青狮、白象、大鹏三个妖王",
        "boss": "da_peng_diao",
        "boss_level": 75,
        "rewards": ["阴阳二气瓶", "狮驼岭宝藏", "妖王丹"],
        "mechanics": ["三个妖王", "阴阳二气瓶", "狮驼岭十万小妖"]
    },
    {
        "id": "dungeon_lei_yin_si",
        "name": "雷音寺",
        "name_en": "Leiyin Temple",
        "level_range": [70, 80],
        "description": "西天灵山雷音寺，取经的终点",
        "boss": "ru_lai",
        "boss_level": 80,
        "rewards": ["真经", "成佛丹", "金身"],
        "mechanics": ["如来佛祖", "真经", "九九八十一难"]
    },
    {
        "id": "dungeon_wu_zhuang_guan",
        "name": "五庄观",
        "name_en": "Wuzhuang Temple",
        "level_range": [40, 50],
        "description": "五庄观，人参果树的所在地",
        "boss": "zhen_yuan_da_xian",
        "boss_level": 50,
        "rewards": ["人参果", "镇元大仙的书", "长生不老丹"],
        "mechanics": ["人参果树", "镇元大仙", "袖里乾坤"]
    },
    {
        "id": "dungeon_tong_tian_he",
        "name": "通天河",
        "name_en": "Tongtian River",
        "level_range": [48, 58],
        "description": "通天河，灵感大王的老巢",
        "boss": "ling_gan_da_wang",
        "boss_level": 58,
        "rewards": ["鱼篮观音像", "通天河底宝藏", "冰魄"],
        "mechanics": ["冰封河面", "灵感大王", "童男童女"]
    },
    {
        "id": "dungeon_nan_shan",
        "name": "南山",
        "name_en": "Southern Mountain",
        "level_range": [38, 48],
        "description": "南山，南山大王豹子精的地盘",
        "boss": "nan_shan_da_wang",
        "boss_level": 48,
        "rewards": ["分瓣梅花计", "艾叶花皮豹", "豹骨"],
        "mechanics": ["分瓣梅花计", "假人头", "豹子精"]
    },
    {
        "id": "dungeon_qian_hua_dong",
        "name": "清华洞",
        "name_en": "Qinghua Cave",
        "level_range": [42, 52],
        "description": "清华洞，白鹿精和白面狐狸的巢穴",
        "boss": "bai_lu_jing",
        "boss_level": 52,
        "rewards": ["白鹿角", "狐狸心", "清华洞宝藏"],
        "mechanics": ["寿星的鹿", "白面狐狸", "国丈"]
    },
    {
        "id": "dungeon_yan_xia_dong",
        "name": "陷空山",
        "name_en": "Xiankong Mountain",
        "level_range": [52, 62],
        "description": "陷空山无底洞，金鼻白毛老鼠精的老巢",
        "boss": "jin_bai_lao_shu_jing",
        "boss_level": 62,
        "rewards": ["金鼻白毛", "白鼠丹", "无底洞宝藏"],
        "mechanics": ["无底洞", "托塔天王的义女", "老鼠精"]
    },
    {
        "id": "dungeon_yin_dong",
        "name": "隐雾山",
        "name_en": "Yinwu Mountain",
        "level_range": [58, 68],
        "description": "隐雾山折岳连环洞，艾叶花皮豹子精",
        "boss": "ai_ye_hua_pi_bao_zi_jing",
        "boss_level": 68,
        "rewards": ["分瓣梅花计", "豹皮", "连环洞宝藏"],
        "mechanics": ["分瓣梅花计", "假人头", "连环洞"]
    },
    {
        "id": "dungeon_jin_dou_dong",
        "name": "金兜洞",
        "name_en": "Jindou Cave",
        "level_range": [50, 60],
        "description": "金兜洞，太上老君的青牛精",
        "boss": "qing_niu_jing",
        "boss_level": 60,
        "rewards": ["金刚琢", "金兜洞宝藏", "牛丹"],
        "mechanics": ["金刚琢", "太上老君", "青牛精"]
    },
    {
        "id": "dungeon_du_er_si",
        "name": "毒敌山",
        "name_en": "Dudi Mountain",
        "level_range": [46, 56],
        "description": "毒敌山琵琶洞，蝎子精的老巢",
        "boss": "xie_zi_jing",
        "boss_level": 56,
        "rewards": ["蝎子毒", "琵琶", "毒敌山宝藏"],
        "mechanics": ["蝎子精", "倒马毒桩", "琵琶洞"]
    },
    {
        "id": "dungeon_ji_lei_shan",
        "name": "积雷山",
        "name_en": "Jilei Mountain",
        "level_range": [55, 65],
        "description": "积雷山摩云洞，牛魔王的老巢",
        "boss": "niu_mo_wang",
        "boss_level": 65,
        "rewards": ["混铁棍", "牛魔丹", "积雷山宝藏"],
        "mechanics": ["牛魔王", "玉面狐狸", "摩云洞"]
    },
    {
        "id": "dungeon_luo_si_zhuang",
        "name": "罗刹女的芭蕉洞",
        "name_en": "Princess Iron Fan's Cave",
        "level_range": [53, 63],
        "description": "芭蕉洞，铁扇公主的住所",
        "boss": "tie_shan_gong_zhu",
        "boss_level": 63,
        "rewards": ["芭蕉扇", "罗刹女丹", "芭蕉洞宝藏"],
        "mechanics": ["铁扇公主", "芭蕉扇", "火焰山"]
    },
    {
        "id": "dungeon_hao_shan",
        "name": "号山",
        "name_en": "Hao Mountain",
        "level_range": [38, 48],
        "description": "号山枯松涧火云洞，红孩儿的地盘",
        "boss": "hong_hai_er",
        "boss_level": 48,
        "rewards": ["火尖枪", "三昧真火", "火云洞宝藏"],
        "mechanics": ["红孩儿", "三昧真火", "火云洞"]
    },
    {
        "id": "dungeon_ying_chou_jian",
        "name": "鹰愁涧",
        "name_en": "Yingchou Stream",
        "level_range": [10, 20],
        "description": "鹰愁涧，小白龙的老巢",
        "boss": "xiao_bai_long",
        "boss_level": 20,
        "rewards": ["龙鳞", "龙珠", "鹰愁涧宝藏"],
        "mechanics": ["小白龙", "鹰愁涧", "龙宫"]
    },
    {
        "id": "dungeon_guan_yin_yuan",
        "name": "观音院",
        "name_en": "Guanyin Temple",
        "level_range": [18, 28],
        "description": "观音院，老院主觊觎锦襕袈裟",
        "boss": "jin_chi_zhang_lao",
        "boss_level": 28,
        "rewards": ["锦襕袈裟碎片", "观音院宝藏", "老院主的念珠"],
        "mechanics": ["老院主", "袈裟诱惑", "黑风山"]
    }
]

# ============================================================
# XIANXIA SPECIAL EVENTS - 修仙特殊事件
# ============================================================
XIANXIA_SPECIAL_EVENTS = [
    {
        "id": "event_pan_tao_hui",
        "name": "蟠桃盛会",
        "name_en": "Peach Banquet",
        "description": "王母娘娘的蟠桃盛会，各路神仙齐聚",
        "frequency": "weekly",
        "level_req": 40,
        "rewards": ["蟠桃", "仙桃", "瑶池玉液"],
        "mechanics": ["七仙女", "孙悟空大闹蟠桃会", "蟠桃"]
    },
    {
        "id": "event_zhong_qiu",
        "name": "中秋佳节",
        "name_en": "Mid-Autumn Festival",
        "description": "中秋节，嫦娥奔月的故事",
        "frequency": "annual",
        "level_req": 30,
        "rewards": ["月饼", "月光宝盒碎片", "月兔"],
        "mechanics": ["嫦娥", "吴刚伐桂", "玉兔捣药"]
    },
    {
        "id": "event_chun_jie",
        "name": "春节",
        "name_en": "Spring Festival",
        "description": "春节，年兽出没，放鞭炮驱逐年兽",
        "frequency": "annual",
        "level_req": 20,
        "rewards": ["红包", "春联", "年兽掉落"],
        "mechanics": ["年兽", "放鞭炮", "贴春联"]
    },
    {
        "id": "event_yuan_xiao",
        "name": "元宵节",
        "name_en": "Lantern Festival",
        "description": "元宵节，猜灯谜，看花灯",
        "frequency": "annual",
        "level_req": 25,
        "rewards": ["元宵", "花灯", "灯谜奖励"],
        "mechanics": ["猜灯谜", "看花灯", "舞龙舞狮"]
    },
    {
        "id": "event_qing_ming",
        "name": "清明节",
        "name_en": "Qingming Festival",
        "description": "清明节，扫墓祭祖，踏青",
        "frequency": "annual",
        "level_req": 35,
        "rewards": ["青团", "柳枝", "扫墓奖励"],
        "mechanics": ["扫墓", "祭祖", "踏青"]
    },
    {
        "id": "event_duan_wu",
        "name": "端午节",
        "name_en": "Dragon Boat Festival",
        "description": "端午节，赛龙舟，吃粽子，驱邪",
        "frequency": "annual",
        "level_req": 30,
        "rewards": ["粽子", "艾草", "龙舟赛奖励"],
        "mechanics": ["赛龙舟", "吃粽子", "驱邪"]
    },
    {
        "id": "event_qi_xi",
        "name": "七夕节",
        "name_en": "Qixi Festival",
        "description": "七夕节，牛郎织女鹊桥相会",
        "frequency": "annual",
        "level_req": 40,
        "rewards": ["同心结", "红线", "七夕礼物"],
        "mechanics": ["牛郎织女", "鹊桥", "许愿"]
    },
    {
        "id": "event_chong_yang",
        "name": "重阳节",
        "name_en": "Double Ninth Festival",
        "description": "重阳节，登高望远，赏菊花",
        "frequency": "annual",
        "level_req": 45,
        "rewards": ["菊花酒", "茱萸", "登高奖励"],
        "mechanics": ["登高", "赏菊花", "插茱萸"]
    },
    {
        "id": "event_da_nao_tian_gong",
        "name": "大闹天宫",
        "name_en": "Havoc in Heaven",
        "description": "孙悟空大闹天宫的重演",
        "frequency": "weekly",
        "level_req": 50,
        "rewards": ["金箍棒碎片", "蟠桃", "金丹"],
        "mechanics": ["孙悟空", "十万天兵天将", "如来佛祖"]
    },
    {
        "id": "event_san_da_bai_gu_jing",
        "name": "三打白骨精",
        "name_en": "Three Beatings of White Bone Demon",
        "description": "孙悟空三打白骨精的经典剧情",
        "frequency": "bi-weekly",
        "level_req": 40,
        "rewards": ["白骨鞭", "化形丹", "金箍棒碎片"],
        "mechanics": ["白骨精三次变化", "唐僧误解", "孙悟空回归"]
    },
    {
        "id": "event_huo_yan_shan_jie_shan",
        "name": "火焰山借扇",
        "name_en": "Borrowing the Fan at Flaming Mountain",
        "description": "孙悟空向铁扇公主借芭蕉扇",
        "frequency": "monthly",
        "level_req": 55,
        "rewards": ["芭蕉扇碎片", "火焰丹", "牛魔王角"],
        "mechanics": ["铁扇公主", "牛魔王", "三次借扇"]
    },
    {
        "id": "event_zhen_yuan_da_xian",
        "name": "五庄观人参果",
        "name_en": "Ginseng Fruit at Wuzhuang Temple",
        "frequency": "monthly",
        "level_req": 45,
        "rewards": ["人参果", "长生不老丹", "镇元大仙的书"],
        "mechanics": ["人参果树", "孙悟空推倒果树", "观音菩萨救活"]
    },
    {
        "id": "event_er_lang_shen_dou_sun_wu_kong",
        "name": "二郎神斗孙悟空",
        "name_en": "Erlang Shen vs Sun Wukong",
        "frequency": "bi-weekly",
        "level_req": 60,
        "rewards": ["三尖两刃刀碎片", "七十二变秘籍", "哮天犬"],
        "mechanics": ["二郎神", "七十二变", "太上老君偷袭"]
    },
    {
        "id": "event_ru_lai_fu_sun_wu_kong",
        "name": "如来佛祖压孙悟空",
        "name_en": "Tathagata Subduing Sun Wukong",
        "frequency": "monthly",
        "level_req": 65,
        "rewards": ["五指山符", "如来神掌", "真经碎片"],
        "mechanics": ["如来佛祖", "五指山", "孙悟空被压"]
    },
    {
        "id": "event_guan_yin_shou_hong_hai_er",
        "name": "观音收红孩儿",
        "name_en": "Guanyin Subduing Red Boy",
        "frequency": "monthly",
        "level_req": 48,
        "rewards": ["三昧真火符", "金箍", "净瓶杨柳"],
        "mechanics": ["红孩儿", "观音菩萨", "善财童子"]
    },
    {
        "id": "event_si_da_tian_wang",
        "name": "四大天王",
        "name_en": "Four Heavenly Kings",
        "frequency": "weekly",
        "level_req": 35,
        "rewards": ["四大天王法宝", "琵琶", "宝剑"],
        "mechanics": ["持国天王", "增长天王", "广目天王", "多闻天王"]
    },
    {
        "id": "event_ba_xian_guo_hai",
        "name": "八仙过海",
        "name_en": "Eight Immortals Crossing the Sea",
        "frequency": "quarterly",
        "level_req": 50,
        "rewards": ["八仙法宝", "仙桃", "仙酒"],
        "mechanics": ["铁拐李", "汉钟离", "张果老", "吕洞宾", "何仙姑", "蓝采和", "韩湘子", "曹国舅"]
    },
    {
        "id": "event_fu_lu_shou",
        "name": "福禄寿三星",
        "name_en": "Fu Lu Shou Three Stars",
        "frequency": "monthly",
        "level_req": 40,
        "rewards": ["福星高照", "禄星赐福", "寿星仙桃"],
        "mechanics": ["福星", "禄星", "寿星"]
    },
    {
        "id": "event_cai_shen_ye",
        "name": "财神到",
        "name_en": "God of Wealth Arrives",
        "frequency": "weekly",
        "level_req": 30,
        "rewards": ["金元宝", "聚宝盆", "财神符"],
        "mechanics": ["财神爷", "招财进宝", "五路财神"]
    },
    {
        "id": "event_wen_cai_shen",
        "name": "文昌帝君",
        "name_en": "Wenchang Emperor",
        "frequency": "monthly",
        "level_req": 45,
        "rewards": ["文昌笔", "状元帽", "金榜题名"],
        "mechanics": ["文昌帝君", "科举考试", "文曲星"]
    }
]
