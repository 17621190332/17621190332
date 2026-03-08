"""Xianxia (仙侠) Epic Story and Quest Expansion - 仙侠史诗剧情和任务扩展"""

# ============================================================
# XIANXIA EPIC MAIN STORY - 仙侠史诗主线剧情
# ============================================================
XIANXIA_MAIN_STORY = {
    "act_1": {
        "name": "第一章：凡尘仙缘",
        "name_en": "Act 1: Mortal Immortal Fate",
        "description": "你本是凡间一名普通少年，却意外卷入修仙世界",
        "quests": [
            {
                "quest_id": "xianxia_story_1_1",
                "name": "草庙村血案",
                "description": "草庙村被神秘人屠杀，你是唯一幸存者",
                "objectives": [
                    {"type": "talk", "target": "周半仙", "description": "向周半仙询问真相"},
                    {"type": "explore", "target": "草庙村废墟", "description": "探索草庙村寻找线索"},
                    {"type": "collect", "target": "神秘珠子", "count": 1, "description": "找到神秘的摄魂珠"}
                ],
                "rewards": {"exp": 500, "gold": 100, "items": ["新手剑", "初级炼气丹"]},
                "level_req": 1,
                "prerequisite": None
            },
            {
                "quest_id": "xianxia_story_1_2",
                "name": "拜师青云",
                "description": "被青云门收留，开始修仙之路",
                "objectives": [
                    {"type": "talk", "target": "田不易", "description": "拜见田不易师伯"},
                    {"type": "talk", "target": "苏茹", "description": "拜见苏茹师娘"},
                    {"type": "join_sect", "target": "青云门", "description": "加入青云门"},
                    {"type": "cultivate", "target": "炼气期一层", "description": "修炼到炼气期一层"}
                ],
                "rewards": {"exp": 800, "gold": 200, "items": ["青云道袍", "青云剑谱"]},
                "level_req": 3,
                "prerequisite": "xianxia_story_1_1"
            },
            {
                "quest_id": "xianxia_story_1_3",
                "name": "初识小凡",
                "description": "认识张小凡、林惊羽等同门",
                "objectives": [
                    {"type": "talk", "target": "张小凡", "description": "与张小凡交谈"},
                    {"type": "talk", "target": "林惊羽", "description": "与林惊羽交谈"},
                    {"type": "talk", "target": "陆雪琪", "description": "与陆雪琪交谈"},
                    {"type": "complete", "target": "入门考核", "description": "通过入门考核"}
                ],
                "rewards": {"exp": 600, "gold": 150, "items": ["养神丹", "清心符"]},
                "level_req": 5,
                "prerequisite": "xianxia_story_1_2"
            }
        ]
    },
    "act_2": {
        "name": "第二章：七脉会武",
        "name_en": "Act 2: Seven Peaks Tournament",
        "description": "青云门七脉会武，你将代表大竹峰出战",
        "quests": [
            {
                "quest_id": "xianxia_story_2_1",
                "name": "备战七脉",
                "description": "为七脉会武做准备",
                "objectives": [
                    {"type": "talk", "target": "田不易", "description": "接受田不易的指导"},
                    {"type": "kill", "target": "青云灵猴", "count": 10, "description": "击败10只青云灵猴"},
                    {"type": "collect", "target": "青云草", "count": 5, "description": "采集5株青云草"},
                    {"type": "craft", "target": "养神丹", "count": 3, "description": "炼制3颗养神丹"}
                ],
                "rewards": {"exp": 1500, "gold": 500, "items": ["御剑术入门", "中品灵石"]},
                "level_req": 10,
                "prerequisite": "xianxia_story_1_3"
            },
            {
                "quest_id": "xianxia_story_2_2",
                "name": "初战告捷",
                "description": "七脉会武开始，首轮比赛",
                "objectives": [
                    {"type": "talk", "target": "道玄真人", "description": "参加开幕式"},
                    {"type": "battle", "target": "风回峰弟子", "description": "击败风回峰弟子"},
                    {"type": "battle", "target": "朝阳峰弟子", "description": "击败朝阳峰弟子"},
                    {"type": "battle", "target": "落霞峰弟子", "description": "击败落霞峰弟子"}
                ],
                "rewards": {"exp": 2000, "gold": 800, "items": ["青玉剑", "筑基丹"]},
                "level_req": 12,
                "prerequisite": "xianxia_story_2_1"
            },
            {
                "quest_id": "xianxia_story_2_3",
                "name": "决战雪琪",
                "description": "决赛对阵陆雪琪",
                "objectives": [
                    {"type": "talk", "target": "张小凡", "description": "与张小凡交流"},
                    {"type": "battle", "target": "陆雪琪", "description": "与陆雪琪决战"},
                    {"type": "talk", "target": "道玄真人", "description": "接受道玄真人的评价"}
                ],
                "rewards": {"exp": 3000, "gold": 1500, "items": ["青云仙剑", "太极玄清道"]},
                "level_req": 15,
                "prerequisite": "xianxia_story_2_2"
            }
        ]
    },
    "act_3": {
        "name": "第三章：万蝠古窟",
        "name_en": "Act 3: Wanfu Ancient Cave",
        "description": "与小凡、雪琪一起下山历练，探索万蝠古窟",
        "quests": [
            {
                "quest_id": "xianxia_story_3_1",
                "name": "下山历练",
                "description": "与张小凡、陆雪琪一起下山",
                "objectives": [
                    {"type": "talk", "target": "田不易", "description": "辞别田不易"},
                    {"type": "talk", "target": "张小凡", "description": "与张小凡汇合"},
                    {"type": "talk", "target": "陆雪琪", "description": "与陆雪琪汇合"},
                    {"type": "travel", "target": "河阳城", "description": "前往河阳城"}
                ],
                "rewards": {"exp": 1200, "gold": 600, "items": ["传音符", "地图"]},
                "level_req": 18,
                "prerequisite": "xianxia_story_2_3"
            },
            {
                "quest_id": "xianxia_story_3_2",
                "name": "河阳奇遇",
                "description": "在河阳城遇到碧瑶",
                "objectives": [
                    {"type": "explore", "target": "河阳城", "description": "探索河阳城"},
                    {"type": "talk", "target": "王铁匠", "description": "拜访王铁匠"},
                    {"type": "talk", "target": "碧瑶", "description": "与碧瑶相遇"},
                    {"type": "complete", "target": "碧瑶的考验", "description": "完成碧瑶的考验"}
                ],
                "rewards": {"exp": 1800, "gold": 900, "items": ["合欢铃", "伤心花"]},
                "level_req": 20,
                "prerequisite": "xianxia_story_3_1"
            },
            {
                "quest_id": "xianxia_story_3_3",
                "name": "万蝠古窟",
                "description": "探索万蝠古窟",
                "objectives": [
                    {"type": "travel", "target": "万蝠古窟", "description": "前往万蝠古窟"},
                    {"type": "kill", "target": "吸血蝙蝠", "count": 20, "description": "消灭20只吸血蝙蝠"},
                    {"type": "kill", "target": "年老大", "description": "击败年老大"},
                    {"type": "explore", "target": "滴血洞", "description": "发现滴血洞"}
                ],
                "rewards": {"exp": 3500, "gold": 2000, "items": ["天书第一卷", "烧火棍"]},
                "level_req": 22,
                "prerequisite": "xianxia_story_3_2"
            }
        ]
    },
    "act_4": {
        "name": "第四章：空桑山",
        "name_en": "Act 4: Kongsang Mountain",
        "description": "空桑山历练，遭遇魔教",
        "quests": [
            {
                "quest_id": "xianxia_story_4_1",
                "name": "空桑山",
                "description": "前往空桑山调查",
                "objectives": [
                    {"type": "travel", "target": "空桑山", "description": "前往空桑山"},
                    {"type": "talk", "target": "法相", "description": "与法相相遇"},
                    {"type": "talk", "target": "曾书书", "description": "与曾书书相遇"},
                    {"type": "explore", "target": "空桑山", "description": "探索空桑山"}
                ],
                "rewards": {"exp": 2000, "gold": 1000, "items": ["佛门念珠", "大梵般若"]},
                "level_req": 25,
                "prerequisite": "xianxia_story_3_3"
            },
            {
                "quest_id": "xianxia_story_4_2",
                "name": "黑水玄蛇",
                "description": "遭遇黑水玄蛇",
                "objectives": [
                    {"type": "kill", "target": "魔教弟子", "count": 15, "description": "击败15名魔教弟子"},
                    {"type": "battle", "target": "黑水玄蛇", "description": "对抗黑水玄蛇"},
                    {"type": "escape", "target": "死灵渊", "description": "坠入死灵渊"},
                    {"type": "survive", "target": "死灵渊", "description": "在死灵渊求生"}
                ],
                "rewards": {"exp": 4000, "gold": 2500, "items": ["玄蛇胆", "避毒珠"]},
                "level_req": 28,
                "prerequisite": "xianxia_story_4_1"
            },
            {
                "quest_id": "xianxia_story_4_3",
                "name": "滴血洞重逢",
                "description": "在滴血洞与碧瑶重逢",
                "objectives": [
                    {"type": "explore", "target": "滴血洞", "description": "探索滴血洞"},
                    {"type": "talk", "target": "碧瑶", "description": "与碧瑶重逢"},
                    {"type": "collect", "target": "天书第二卷", "count": 1, "description": "找到天书第二卷"},
                    {"type": "escape", "target": "滴血洞", "description": "逃出滴血洞"}
                ],
                "rewards": {"exp": 5000, "gold": 3000, "items": ["天书第二卷", "合欢派秘术"]},
                "level_req": 30,
                "prerequisite": "xianxia_story_4_2"
            }
        ]
    },
    "act_5": {
        "name": "第五章：流波山",
        "name_en": "Act 5: Liubo Mountain",
        "description": "流波山大战，正魔冲突",
        "quests": [
            {
                "quest_id": "xianxia_story_5_1",
                "name": "流波山",
                "description": "前往流波山",
                "objectives": [
                    {"type": "travel", "target": "流波山", "description": "前往流波山"},
                    {"type": "talk", "target": "道玄真人", "description": "参加正道大会"},
                    {"type": "talk", "target": "普泓大师", "description": "拜见普泓大师"},
                    {"type": "talk", "target": "云易岚", "description": "拜见云易岚谷主"}
                ],
                "rewards": {"exp": 3000, "gold": 1500, "items": ["正道联盟令", "高级灵石"]},
                "level_req": 32,
                "prerequisite": "xianxia_story_4_3"
            },
            {
                "quest_id": "xianxia_story_5_2",
                "name": "正魔大战",
                "description": "正魔大战爆发",
                "objectives": [
                    {"type": "kill", "target": "魔教长老", "count": 3, "description": "击败3名魔教长老"},
                    {"type": "battle", "target": "鬼王", "description": "对抗鬼王"},
                    {"type": "protect", "target": "张小凡", "description": "保护张小凡"},
                    {"type": "battle", "target": "青龙", "description": "击败青龙"}
                ],
                "rewards": {"exp": 6000, "gold": 4000, "items": ["斩龙剑", "诛仙阵图碎片"]},
                "level_req": 35,
                "prerequisite": "xianxia_story_5_1"
            },
            {
                "quest_id": "xianxia_story_5_3",
                "name": "雨夜惊变",
                "description": "雨夜变故，小凡身世揭露",
                "objectives": [
                    {"type": "talk", "target": "普智", "description": "发现普智的秘密"},
                    {"type": "talk", "target": "道玄真人", "description": "面对道玄真人"},
                    {"type": "choice", "target": "去留", "description": "做出你的选择"},
                    {"type": "escape", "target": "青云山", "description": "离开青云山"}
                ],
                "rewards": {"exp": 8000, "gold": 5000, "items": ["天书第三卷", "噬魂"]},
                "level_req": 38,
                "prerequisite": "xianxia_story_5_2"
            }
        ]
    },
    "act_6": {
        "name": "第六章：鬼王宗",
        "name_en": "Act 6: Ghost King Sect",
        "description": "加入鬼王宗，成为鬼厉",
        "quests": [
            {
                "quest_id": "xianxia_story_6_1",
                "name": "投奔鬼王",
                "description": "投奔鬼王宗",
                "objectives": [
                    {"type": "travel", "target": "鬼王宗", "description": "前往鬼王宗"},
                    {"type": "talk", "target": "鬼王", "description": "拜见鬼王"},
                    {"type": "talk", "target": "碧瑶", "description": "与碧瑶重逢"},
                    {"type": "join_sect", "target": "鬼王宗", "description": "加入鬼王宗"}
                ],
                "rewards": {"exp": 5000, "gold": 3000, "items": ["鬼厉战袍", "魔教功法"]},
                "level_req": 40,
                "prerequisite": "xianxia_story_5_3"
            },
            {
                "quest_id": "xianxia_story_6_2",
                "name": "鬼厉之名",
                "description": "以鬼厉之名行走江湖",
                "objectives": [
                    {"type": "kill", "target": "正道叛徒", "count": 10, "description": "消灭10名正道叛徒"},
                    {"type": "collect", "target": "天书第四卷", "count": 1, "description": "找到天书第四卷"},
                    {"type": "battle", "target": "毒神", "description": "击败毒神"},
                    {"type": "complete", "target": "鬼王的任务", "description": "完成鬼王交代的任务"}
                ],
                "rewards": {"exp": 7000, "gold": 4500, "items": ["天书第四卷", "毒经"]},
                "level_req": 45,
                "prerequisite": "xianxia_story_6_1"
            },
            {
                "quest_id": "xianxia_story_6_3",
                "name": "南疆之行",
                "description": "前往南疆寻找救活碧瑶的方法",
                "objectives": [
                    {"type": "travel", "target": "南疆", "description": "前往南疆"},
                    {"type": "talk", "target": "小白", "description": "拜见小白"},
                    {"type": "explore", "target": "焚香谷", "description": "探索焚香谷"},
                    {"type": "collect", "target": "玄火鉴", "count": 1, "description": "找到玄火鉴"}
                ],
                "rewards": {"exp": 9000, "gold": 6000, "items": ["天书第五卷", "玄火鉴"]},
                "level_req": 50,
                "prerequisite": "xianxia_story_6_2"
            }
        ]
    },
    "act_7": {
        "name": "第七章：诛仙",
        "name_en": "Act 7: Zhu Xian",
        "description": "最终决战，诛仙剑阵",
        "quests": [
            {
                "quest_id": "xianxia_story_7_1",
                "name": "兽神之乱",
                "description": "兽神出世，天下大乱",
                "objectives": [
                    {"type": "talk", "target": "小白", "description": "了解兽神的来历"},
                    {"type": "kill", "target": "兽妖", "count": 30, "description": "消灭30只兽妖"},
                    {"type": "battle", "target": "饕餮", "description": "击败饕餮"},
                    {"type": "travel", "target": "青云山", "description": "前往青云山"}
                ],
                "rewards": {"exp": 10000, "gold": 7000, "items": ["饕餮内丹", "开天神斧碎片"]},
                "level_req": 55,
                "prerequisite": "xianxia_story_6_3"
            },
            {
                "quest_id": "xianxia_story_7_2",
                "name": "重返青云",
                "description": "重返青云山，面对过去",
                "objectives": [
                    {"type": "talk", "target": "陆雪琪", "description": "与陆雪琪重逢"},
                    {"type": "talk", "target": "田不易", "description": "拜见田不易"},
                    {"type": "talk", "target": "林惊羽", "description": "与林惊羽和解"},
                    {"type": "protect", "target": "青云山", "description": "保护青云山"}
                ],
                "rewards": {"exp": 12000, "gold": 8000, "items": ["天琊剑", "青云秘术"]},
                "level_req": 60,
                "prerequisite": "xianxia_story_7_1"
            },
            {
                "quest_id": "xianxia_story_7_3",
                "name": "诛仙剑阵",
                "description": "最终决战，诛仙剑阵",
                "objectives": [
                    {"type": "battle", "target": "兽神", "description": "击败兽神"},
                    {"type": "battle", "target": "道玄真人", "description": "阻止道玄真人"},
                    {"type": "collect", "target": "诛仙剑", "count": 1, "description": "得到诛仙剑"},
                    {"type": "choice", "target": "最终抉择", "description": "做出最终抉择"}
                ],
                "rewards": {"exp": 20000, "gold": 15000, "items": ["诛仙剑", "天书完整本", "噬魂棍"]},
                "level_req": 65,
                "prerequisite": "xianxia_story_7_2"
            }
        ]
    }
}

# ============================================================
# XIANXIA LOVE STORY QUESTS - 仙侠情缘任务
# ============================================================
XIANXIA_LOVE_QUESTS = {
    "bi_yao": {
        "name": "碧瑶线",
        "description": "与碧瑶的爱情故事",
        "quests": [
            {
                "quest_id": "love_bi_yao_1",
                "name": "初遇碧瑶",
                "description": "在河阳城初遇碧瑶",
                "objectives": [
                    {"type": "talk", "target": "碧瑶", "description": "与碧瑶交谈"},
                    {"type": "complete", "target": "碧瑶的小考验", "description": "完成碧瑶的小考验"}
                ],
                "rewards": {"exp": 500, "gold": 200, "affection": 10},
                "level_req": 15
            },
            {
                "quest_id": "love_bi_yao_2",
                "name": "滴血洞相守",
                "description": "在滴血洞与碧瑶共度时光",
                "objectives": [
                    {"type": "talk", "target": "碧瑶", "description": "与碧瑶深入交谈"},
                    {"type": "collect", "target": "疗伤草药", "count": 5, "description": "采集疗伤草药"},
                    {"type": "protect", "target": "碧瑶", "description": "保护碧瑶"}
                ],
                "rewards": {"exp": 1000, "gold": 500, "affection": 20},
                "level_req": 25
            },
            {
                "quest_id": "love_bi_yao_3",
                "name": "流波雨夜",
                "description": "流波山雨夜的约定",
                "objectives": [
                    {"type": "talk", "target": "碧瑶", "description": "雨夜与碧瑶交谈"},
                    {"type": "choice", "target": "心意", "description": "表达你的心意"}
                ],
                "rewards": {"exp": 1500, "gold": 800, "affection": 30},
                "level_req": 35
            },
            {
                "quest_id": "love_bi_yao_4",
                "name": "挡剑",
                "description": "碧瑶为你挡下诛仙剑",
                "objectives": [
                    {"type": "witness", "target": "挡剑", "description": "亲眼目睹"},
                    {"type": "collect", "target": "合欢铃", "count": 1, "description": "收好合欢铃"},
                    {"type": "vow", "target": "复活碧瑶", "description": "立下誓言"}
                ],
                "rewards": {"exp": 3000, "gold": 2000, "affection": 50},
                "level_req": 45
            },
            {
                "quest_id": "love_bi_yao_5",
                "name": "十年寻觅",
                "description": "十年寻觅复活碧瑶的方法",
                "objectives": [
                    {"type": "talk", "target": "小白", "description": "向小白请教"},
                    {"type": "collect", "target": "还魂秘术", "count": 1, "description": "找到还魂秘术"},
                    {"type": "travel", "target": "寒冰室", "description": "看望碧瑶"}
                ],
                "rewards": {"exp": 5000, "gold": 3000, "affection": 40},
                "level_req": 55
            },
            {
                "quest_id": "love_bi_yao_6",
                "name": "复活碧瑶",
                "description": "最终复活碧瑶",
                "objectives": [
                    {"type": "collect", "target": "四灵血阵", "count": 1, "description": "收集四灵血阵材料"},
                    {"type": "complete", "target": "复活仪式", "description": "完成复活仪式"},
                    {"type": "talk", "target": "碧瑶", "description": "与碧瑶重逢"}
                ],
                "rewards": {"exp": 10000, "gold": 8000, "affection": 100},
                "level_req": 70
            }
        ]
    },
    "lu_xue_qi": {
        "name": "陆雪琪线",
        "description": "与陆雪琪的爱情故事",
        "quests": [
            {
                "quest_id": "love_lu_xue_qi_1",
                "name": "小竹峰初见",
                "description": "在小竹峰初见陆雪琪",
                "objectives": [
                    {"type": "talk", "target": "陆雪琪", "description": "与陆雪琪交谈"},
                    {"type": "watch", "target": "舞剑", "description": "观看陆雪琪舞剑"}
                ],
                "rewards": {"exp": 500, "gold": 200, "affection": 10},
                "level_req": 12
            },
            {
                "quest_id": "love_lu_xue_qi_2",
                "name": "七脉会武",
                "description": "七脉会武与陆雪琪对决",
                "objectives": [
                    {"type": "battle", "target": "陆雪琪", "description": "与陆雪琪对决"},
                    {"type": "talk", "target": "陆雪琪", "description": "赛后交谈"}
                ],
                "rewards": {"exp": 1000, "gold": 500, "affection": 15},
                "level_req": 20
            },
            {
                "quest_id": "love_lu_xue_qi_3",
                "name": "死灵渊",
                "description": "死灵渊与陆雪琪共患难",
                "objectives": [
                    {"type": "protect", "target": "陆雪琪", "description": "保护陆雪琪"},
                    {"type": "talk", "target": "陆雪琪", "description": "深入交谈"}
                ],
                "rewards": {"exp": 1500, "gold": 800, "affection": 25},
                "level_req": 30
            },
            {
                "quest_id": "love_lu_xue_qi_4",
                "name": "流波山",
                "description": "流波山雨夜",
                "objectives": [
                    {"type": "talk", "target": "陆雪琪", "description": "雨夜交谈"},
                    {"type": "choice", "target": "去留", "description": "做出选择"}
                ],
                "rewards": {"exp": 2000, "gold": 1000, "affection": 30},
                "level_req": 40
            },
            {
                "quest_id": "love_lu_xue_qi_5",
                "name": "十年等待",
                "description": "陆雪琪十年等待",
                "objectives": [
                    {"type": "return", "target": "青云山", "description": "重返青云山"},
                    {"type": "talk", "target": "陆雪琪", "description": "与陆雪琪重逢"},
                    {"type": "battle", "target": "共同作战", "description": "与陆雪琪并肩作战"}
                ],
                "rewards": {"exp": 4000, "gold": 2500, "affection": 40},
                "level_req": 55
            },
            {
                "quest_id": "love_lu_xue_qi_6",
                "name": "终成眷属",
                "description": "最终与陆雪琪在一起",
                "objectives": [
                    {"type": "complete", "target": "最终决战", "description": "完成最终决战"},
                    {"type": "choice", "target": "归宿", "description": "选择归宿"},
                    {"type": "talk", "target": "陆雪琪", "description": "最终告白"}
                ],
                "rewards": {"exp": 10000, "gold": 8000, "affection": 100},
                "level_req": 70
            }
        ]
    },
    "xiao_bai": {
        "name": "小白线",
        "description": "与小白的爱情故事",
        "quests": [
            {
                "quest_id": "love_xiao_bai_1",
                "name": "南疆相遇",
                "description": "在南疆遇到小白",
                "objectives": [
                    {"type": "talk", "target": "小白", "description": "与小白交谈"},
                    {"type": "complete", "target": "小白的请求", "description": "帮助小白"}
                ],
                "rewards": {"exp": 800, "gold": 400, "affection": 15},
                "level_req": 35
            },
            {
                "quest_id": "love_xiao_bai_2",
                "name": "玄火坛",
                "description": "与小白探索玄火坛",
                "objectives": [
                    {"type": "travel", "target": "玄火坛", "description": "前往玄火坛"},
                    {"type": "battle", "target": "焚香谷长老", "description": "击败焚香谷长老"},
                    {"type": "collect", "target": "玄火鉴", "count": 1, "description": "取得玄火鉴"}
                ],
                "rewards": {"exp": 1500, "gold": 800, "affection": 25},
                "level_req": 45
            },
            {
                "quest_id": "love_xiao_bai_3",
                "name": "八荒火龙",
                "description": "与小白一起对付八荒火龙",
                "objectives": [
                    {"type": "battle", "target": "八荒火龙", "description": "击败八荒火龙"},
                    {"type": "protect", "target": "小白", "description": "保护小白"},
                    {"type": "talk", "target": "小白", "description": "深入交谈"}
                ],
                "rewards": {"exp": 2500, "gold": 1500, "affection": 35},
                "level_req": 55
            },
            {
                "quest_id": "love_xiao_bai_4",
                "name": "千年之恋",
                "description": "了解小白的过去",
                "objectives": [
                    {"type": "listen", "target": "小白的故事", "description": "听小白讲述过去"},
                    {"type": "choice", "target": "心意", "description": "表达心意"}
                ],
                "rewards": {"exp": 4000, "gold": 2500, "affection": 45},
                "level_req": 65
            }
        ]
    }
}

# ============================================================
# XIANXIA ADVENTURE QUESTS - 仙侠奇遇任务
# ============================================================
XIANXIA_ADVENTURE_QUESTS = [
    {
        "quest_id": "adventure_1",
        "name": "神秘老人",
        "description": "在山林中遇到一位神秘老人",
        "objectives": [
            {"type": "explore", "target": "后山", "description": "探索后山"},
            {"type": "talk", "target": "神秘老人", "description": "与神秘老人交谈"},
            {"type": "complete", "target": "考验", "description": "通过老人的考验"}
        ],
        "rewards": {"exp": 2000, "gold": 1000, "items": ["神秘功法", "无名宝剑"]},
        "level_req": 20,
        "random": True
    },
    {
        "quest_id": "adventure_2",
        "name": "上古遗迹",
        "description": "发现一处上古遗迹",
        "objectives": [
            {"type": "explore", "target": "上古遗迹", "description": "探索上古遗迹"},
            {"type": "solve", "target": "机关", "description": "解开机关谜题"},
            {"type": "collect", "target": "上古遗物", "count": 3, "description": "收集上古遗物"}
        ],
        "rewards": {"exp": 3500, "gold": 2000, "items": ["上古法宝", "传承玉"]},
        "level_req": 35,
        "random": True
    },
    {
        "quest_id": "adventure_3",
        "name": "天界碎片",
        "description": "发现天界碎片",
        "objectives": [
            {"type": "travel", "target": "天界废墟", "description": "前往天界废墟"},
            {"type": "kill", "target": "天界守卫", "count": 5, "description": "击败天界守卫"},
            {"type": "collect", "target": "天界碎片", "count": 1, "description": "取得天界碎片"}
        ],
        "rewards": {"exp": 5000, "gold": 3000, "items": ["天界秘法", "飞升丹"]},
        "level_req": 50,
        "random": True
    },
    {
        "quest_id": "adventure_4",
        "name": "龙族密宝",
        "description": "在东海发现龙族密宝",
        "objectives": [
            {"type": "travel", "target": "东海龙宫", "description": "前往东海龙宫"},
            {"type": "talk", "target": "东海龙王", "description": "与东海龙王交谈"},
            {"type": "complete", "target": "龙宫任务", "description": "完成龙宫的任务"}
        ],
        "rewards": {"exp": 4000, "gold": 2500, "items": ["龙珠", "龙族神通"]},
        "level_req": 40,
        "random": True
    },
    {
        "quest_id": "adventure_5",
        "name": "菩提祖师",
        "description": "有缘遇到菩提祖师",
        "objectives": [
            {"type": "explore", "target": "灵台方寸山", "description": "探索灵台方寸山"},
            {"type": "talk", "target": "菩提祖师", "description": "拜见菩提祖师"},
            {"type": "learn", "target": "七十二变", "description": "学习七十二变"}
        ],
        "rewards": {"exp": 6000, "gold": 4000, "items": ["七十二变", "筋斗云"]},
        "level_req": 55,
        "random": True
    },
    {
        "quest_id": "adventure_6",
        "name": "月宫仙子",
        "description": "在月宫遇到嫦娥",
        "objectives": [
            {"type": "travel", "target": "广寒宫", "description": "前往广寒宫"},
            {"type": "talk", "target": "嫦娥", "description": "与嫦娥交谈"},
            {"type": "complete", "target": "嫦娥的请求", "description": "帮助嫦娥"}
        ],
        "rewards": {"exp": 4500, "gold": 3000, "items": ["月光宝盒", "月宫仙法"]},
        "level_req": 45,
        "random": True
    }
]

# ============================================================
# XIANXIA HIDDEN QUESTS - 仙侠隐藏任务
# ============================================================
XIANXIA_HIDDEN_QUESTS = [
    {
        "quest_id": "hidden_1",
        "name": "普智的秘密",
        "description": "发现普智的真正秘密",
        "objectives": [
            {"type": "collect", "target": "普智的日记", "count": 1, "description": "找到普智的日记"},
            {"type": "talk", "target": "苍松道人", "description": "与苍松道人对质"},
            {"type": "discover", "target": "真相", "description": "发现全部真相"}
        ],
        "rewards": {"exp": 5000, "gold": 3000, "items": ["大梵般若全本", "嗜血珠"]},
        "level_req": 30,
        "trigger": "在草庙村废墟特定时间出现"
    },
    {
        "quest_id": "hidden_2",
        "name": "天书六卷",
        "description": "寻找传说中的天书第六卷",
        "objectives": [
            {"type": "collect", "target": "天书碎片", "count": 5, "description": "收集5块天书碎片"},
            {"type": "travel", "target": "混沌空间", "description": "前往混沌空间"},
            {"type": "obtain", "target": "天书第六卷", "description": "获得天书第六卷"}
        ],
        "rewards": {"exp": 15000, "gold": 10000, "items": ["天书第六卷", "盘古秘术"]},
        "level_req": 60,
        "trigger": "收集完前五卷天书后触发"
    },
    {
        "quest_id": "hidden_3",
        "name": "万剑一",
        "description": "在祖师祠堂遇到万剑一",
        "objectives": [
            {"type": "explore", "target": "祖师祠堂", "description": "探索祖师祠堂"},
            {"type": "talk", "target": "万剑一", "description": "与万剑一交谈"},
            {"type": "battle", "target": "万剑一", "description": "与万剑一比试"},
            {"type": "learn", "target": "斩鬼神", "description": "学习斩鬼神"}
        ],
        "rewards": {"exp": 8000, "gold": 5000, "items": ["斩鬼神真诀", "古剑诛仙"]},
        "level_req": 45,
        "trigger": "深夜独自前往祖师祠堂"
    },
    {
        "quest_id": "hidden_4",
        "name": "巫族秘术",
        "description": "在南疆发现巫族秘术",
        "objectives": [
            {"type": "explore", "target": "巫族祭坛", "description": "探索巫族祭坛"},
            {"type": "collect", "target": "巫族图腾", "count": 3, "description": "收集巫族图腾"},
            {"type": "learn", "target": "巫族巫术", "description": "学习巫族巫术"}
        ],
        "rewards": {"exp": 6000, "gold": 4000, "items": ["巫族秘法", "蚩尤魂"]},
        "level_req": 50,
        "trigger": "在巫族圣地特定仪式触发"
    },
    {
        "quest_id": "hidden_5",
        "name": "诛仙四剑",
        "description": "寻找诛仙四剑",
        "objectives": [
            {"type": "collect", "target": "诛仙剑", "count": 1, "description": "找到诛仙剑"},
            {"type": "collect", "target": "戮仙剑", "count": 1, "description": "找到戮仙剑"},
            {"type": "collect", "target": "陷仙剑", "count": 1, "description": "找到陷仙剑"},
            {"type": "collect", "target": "绝仙剑", "count": 1, "description": "找到绝仙剑"}
        ],
        "rewards": {"exp": 20000, "gold": 15000, "items": ["诛仙四剑", "诛仙剑阵"]},
        "level_req": 70,
        "trigger": "达到飞升境后触发"
    },
    {
        "quest_id": "hidden_6",
        "name": "轮回转世",
        "description": "发现轮回的秘密",
        "objectives": [
            {"type": "travel", "target": "地府", "description": "前往地府"},
            {"type": "talk", "target": "阎王", "description": "与阎王交谈"},
            {"type": "explore", "target": "轮回台", "description": "探索轮回台"},
            {"type": "discover", "target": "轮回秘密", "description": "发现轮回的秘密"}
        ],
        "rewards": {"exp": 12000, "gold": 8000, "items": ["轮回盘", "生死簿"]},
        "level_req": 65,
        "trigger": "在特定时间死亡触发"
    }
]

# ============================================================
# XIANXIA DAILY QUESTS - 仙侠日常任务
# ============================================================
XIANXIA_DAILY_QUESTS = [
    {
        "quest_id": "daily_cultivation",
        "name": "日常修炼",
        "description": "完成每日修炼任务",
        "objectives": [
            {"type": "cultivate", "target": "灵力", "amount": 100, "description": "修炼100点灵力"}
        ],
        "rewards": {"exp": 300, "gold": 100, "items": ["炼气丹"]},
        "level_req": 1
    },
    {
        "quest_id": "daily_monster_hunt",
        "name": "除魔卫道",
        "description": "消灭指定数量的妖魔",
        "objectives": [
            {"type": "kill", "target": "妖魔", "count": 20, "description": "消灭20只妖魔"}
        ],
        "rewards": {"exp": 500, "gold": 200, "items": ["降妖符"]},
        "level_req": 10
    },
    {
        "quest_id": "daily_herb_gathering",
        "name": "采集草药",
        "description": "采集指定草药",
        "objectives": [
            {"type": "collect", "target": "草药", "count": 10, "description": "采集10株草药"}
        ],
        "rewards": {"exp": 400, "gold": 150, "items": ["药锄"]},
        "level_req": 5
    },
    {
        "quest_id": "daily_sect_mission",
        "name": "门派任务",
        "description": "完成门派交代的任务",
        "objectives": [
            {"type": "complete", "target": "门派任务", "description": "完成门派任务"}
        ],
        "rewards": {"exp": 600, "gold": 300, "contribution": 50},
        "level_req": 15
    },
    {
        "quest_id": "daily_arena",
        "name": "竞技场挑战",
        "description": "在竞技场进行挑战",
        "objectives": [
            {"type": "battle", "target": "竞技场对手", "count": 5, "description": "进行5场竞技场战斗"}
        ],
        "rewards": {"exp": 800, "gold": 400, "items": ["竞技场令牌"]},
        "level_req": 20
    }
]

# ============================================================
# XIANXIA FACTION QUESTS - 仙侠阵营任务
# ============================================================
XIANXIA_FACTION_QUESTS = {
    "holy_light_alliance": [
        {
            "quest_id": "faction_zhengdao_1",
            "name": "护道任务",
            "description": "保护正道，消灭魔教",
            "objectives": [
                {"type": "kill", "target": "魔教弟子", "count": 30, "description": "消灭30名魔教弟子"},
                {"type": "protect", "target": "正道据点", "description": "保护正道据点"}
            ],
            "rewards": {"exp": 2000, "gold": 1000, "reputation": 100},
            "level_req": 30
        },
        {
            "quest_id": "faction_zhengdao_2",
            "name": "支援青云",
            "description": "支援青云门",
            "objectives": [
                {"type": "travel", "target": "青云山", "description": "前往青云山"},
                {"type": "talk", "target": "道玄真人", "description": "接受任务"},
                {"type": "complete", "target": "青云任务", "description": "完成任务"}
            ],
            "rewards": {"exp": 2500, "gold": 1500, "reputation": 150},
            "level_req": 35
        },
        {
            "quest_id": "faction_zhengdao_3",
            "name": "捍卫天音",
            "description": "捍卫天音寺",
            "objectives": [
                {"type": "travel", "target": "天音寺", "description": "前往天音寺"},
                {"type": "battle", "target": "魔教高手", "description": "击败魔教高手"},
                {"type": "protect", "target": "普泓大师", "description": "保护普泓大师"}
            ],
            "rewards": {"exp": 3000, "gold": 2000, "reputation": 200},
            "level_req": 40
        }
    ],
    "shadow_cult": [
        {
            "quest_id": "faction_modao_1",
            "name": "发展势力",
            "description": "发展魔教势力",
            "objectives": [
                {"type": "kill", "target": "正道弟子", "count": 30, "description": "消灭30名正道弟子"},
                {"type": "recruit", "target": "新成员", "description": "招募新成员"}
            ],
            "rewards": {"exp": 2000, "gold": 1000, "reputation": 100},
            "level_req": 30
        },
        {
            "quest_id": "faction_modao_2",
            "name": "鬼王宗任务",
            "description": "完成鬼王宗任务",
            "objectives": [
                {"type": "travel", "target": "鬼王宗", "description": "前往鬼王宗"},
                {"type": "talk", "target": "鬼王", "description": "接受任务"},
                {"type": "complete", "target": "鬼王任务", "description": "完成任务"}
            ],
            "rewards": {"exp": 2500, "gold": 1500, "reputation": 150},
            "level_req": 35
        },
        {
            "quest_id": "faction_modao_3",
            "name": "夺取天书",
            "description": "夺取天书",
            "objectives": [
                {"type": "infiltrate", "target": "焚香谷", "description": "潜入焚香谷"},
                {"type": "steal", "target": "天书", "description": "偷取天书"},
                {"type": "escape", "target": "焚香谷", "description": "逃离焚香谷"}
            ],
            "rewards": {"exp": 3000, "gold": 2000, "reputation": 200},
            "level_req": 40
        }
    ]
}

# ============================================================
# XIANXIA ACHIEVEMENTS - 仙侠成就
# ============================================================
XIANXIA_ACHIEVEMENTS = [
    {
        "achievement_id": "xianxia_first_cultivation",
        "name": "修仙之路",
        "description": "第一次开始修炼",
        "category": "修仙",
        "points": 10,
        "condition": "首次修炼灵力"
    },
    {
        "achievement_id": "xianxia_zhuji",
        "name": "筑基成功",
        "description": "成功筑基",
        "category": "修仙",
        "points": 30,
        "condition": "达到筑基期"
    },
    {
        "achievement_id": "xianxia_jindan",
        "name": "金丹大道",
        "description": "结成金丹",
        "category": "修仙",
        "points": 50,
        "condition": "达到金丹期"
    },
    {
        "achievement_id": "xianxia_yuanying",
        "name": "元婴出窍",
        "description": "修炼出元婴",
        "category": "修仙",
        "points": 80,
        "condition": "达到元婴期"
    },
    {
        "achievement_id": "xianxia_huashen",
        "name": "化神得道",
        "description": "达到化神期",
        "category": "修仙",
        "points": 120,
        "condition": "达到化神期"
    },
    {
        "achievement_id": "xianxia_dujie",
        "name": "渡劫飞升",
        "description": "成功渡劫飞升",
        "category": "修仙",
        "points": 200,
        "condition": "达到飞升境"
    },
    {
        "achievement_id": "xianxia_join_sect",
        "name": "初入仙门",
        "description": "加入一个门派",
        "category": "门派",
        "points": 20,
        "condition": "加入任意门派"
    },
    {
        "achievement_id": "xianxia_sect_elder",
        "name": "门派长老",
        "description": "成为门派长老",
        "category": "门派",
        "points": 100,
        "condition": "成为门派长老"
    },
    {
        "achievement_id": "xianxia_sect_leader",
        "name": "一派之主",
        "description": "成为门派掌门",
        "category": "门派",
        "points": 200,
        "condition": "成为门派掌门"
    },
    {
        "achievement_id": "xianxia_first_love",
        "name": "情窦初开",
        "description": "开启第一条情缘线",
        "category": "情缘",
        "points": 30,
        "condition": "开启任意情缘线"
    },
    {
        "achievement_id": "xianxia_bi_yao_ending",
        "name": "碧瑶结局",
        "description": "与碧瑶终成眷属",
        "category": "情缘",
        "points": 150,
        "condition": "完成碧瑶线"
    },
    {
        "achievement_id": "xianxia_lu_xue_qi_ending",
        "name": "雪琪结局",
        "description": "与陆雪琪终成眷属",
        "category": "情缘",
        "points": 150,
        "condition": "完成陆雪琪线"
    },
    {
        "achievement_id": "xianxia_main_story_complete",
        "name": "诛仙传说",
        "description": "完成主线剧情",
        "category": "剧情",
        "points": 300,
        "condition": "完成全部主线剧情"
    },
    {
        "achievement_id": "xianxia_collect_tianshu",
        "name": "天书全本",
        "description": "收集全部天书",
        "category": "收集",
        "points": 250,
        "condition": "收集全部六卷天书"
    },
    {
        "achievement_id": "xianxia_zhuxian_sword",
        "name": "诛仙在手",
        "description": "获得诛仙剑",
        "category": "装备",
        "points": 200,
        "condition": "获得诛仙剑"
    },
    {
        "achievement_id": "xianxia_kill_1000",
        "name": "斩妖除魔",
        "description": "击杀1000只妖魔",
        "category": "战斗",
        "points": 100,
        "condition": "击杀1000只妖魔"
    },
    {
        "achievement_id": "xianxia_kill_10000",
        "name": "万敌莫当",
        "description": "击杀10000只妖魔",
        "category": "战斗",
        "points": 300,
        "condition": "击杀10000只妖魔"
    },
    {
        "achievement_id": "xianxia_all_adventures",
        "name": "奇缘不断",
        "description": "完成所有奇遇任务",
        "category": "奇遇",
        "points": 200,
        "condition": "完成所有奇遇任务"
    },
    {
        "achievement_id": "xianxia_all_hidden",
        "name": "隐秘尽知",
        "description": "完成所有隐藏任务",
        "category": "隐藏",
        "points": 250,
        "condition": "完成所有隐藏任务"
    },
    {
        "achievement_id": "xianxia_max_reputation",
        "name": "德高望重",
        "description": "某个阵营声望达到最高",
        "category": "声望",
        "points": 150,
        "condition": "某个阵营声望达到最高"
    },
    {
        "achievement_id": "xianxia_wealthy",
        "name": "富可敌国",
        "description": "拥有100万金币",
        "category": "财富",
        "points": 100,
        "condition": "拥有100万金币"
    },
    {
        "achievement_id": "xianxia_master",
        "name": "修仙大师",
        "description": "达成所有修仙成就",
        "category": "综合",
        "points": 500,
        "condition": "达成所有修仙成就"
    }
]