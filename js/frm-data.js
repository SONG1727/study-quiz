(function (root) {
  'use strict';
  var StudyApp = (root.StudyApp = root.StudyApp || {});
  StudyApp.BuiltinPacks = StudyApp.BuiltinPacks || [];
  StudyApp.BuiltinPacks.push({
  "id": "frm_merged_v5",
  "label": "金融风险管理（两套题库合集）",
  "subjects": [
    {
      "id": "sub_frm",
      "name": "金融风险管理",
      "description": "金融风险管理完整题库（整合两份PDF，覆盖第1-5、7-8章，已自动去重）",
      "color": "#8b5cf6",
      "icon": "🛡️",
      "createdAt": 1796396174571,
      "updatedAt": 1797850529753
    }
  ],
  "questions": [
    {
      "id": "q_frm_1",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "RAROC的计算过程中都涉及到哪些变量（）",
      "options": [
        {
          "key": "A",
          "text": "CaR"
        },
        {
          "key": "B",
          "text": "VaR"
        },
        {
          "key": "C",
          "text": "R"
        },
        {
          "key": "D",
          "text": "EC"
        }
      ],
      "answer": [
        "A",
        "C",
        "D"
      ],
      "explanation": "RAROC是风险调整后资本收益率，等于收益R除以风险资本，风险资本可用CaR或经济资本EC表示，反映单位资本所获收益。VaR是最大损失的度量指标，不直接进入该公式，注意别把VaR与CaR混淆。",
      "tags": [
        "第一章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396172691
    },
    {
      "id": "q_frm_2",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "金融体系风险的宏观经济因素包括（）",
      "options": [
        {
          "key": "A",
          "text": "经济增长率"
        },
        {
          "key": "B",
          "text": "国际收支状况"
        },
        {
          "key": "C",
          "text": "民间金融"
        },
        {
          "key": "D",
          "text": "经济结构"
        }
      ],
      "answer": [
        "A",
        "B",
        "D"
      ],
      "explanation": "课件把经济增长率、通货膨胀率、经济效益水平、经济结构、国际收支状况、财政收支状况列为宏观经济因素。民间金融属于非正式金融体系的影响，是另一类外部因素，不归入宏观经济因素清单。",
      "tags": [
        "第一章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396172701
    },
    {
      "id": "q_frm_3",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "金融体系风险的外部因素()。",
      "options": [
        {
          "key": "A",
          "text": "宏观经济因素"
        },
        {
          "key": "B",
          "text": "社会性因素"
        },
        {
          "key": "C",
          "text": "非经济因素"
        },
        {
          "key": "D",
          "text": "非正式金融体系对金融体系的影响"
        }
      ],
      "answer": [
        "A",
        "C",
        "D"
      ],
      "explanation": "金融体系风险的外部因素只有三类：宏观经济因素、非经济因素（如政局变化、战争、自然灾害）、非正式金融体系的影响。“社会性因素”不在清单内，是凑数的干扰项，记住“宏、非经、非正式”。",
      "tags": [
        "第一章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396172711
    },
    {
      "id": "q_frm_4",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "金融体系的脆弱性取决于（）",
      "options": [
        {
          "key": "A",
          "text": "金融体系结构的问题"
        },
        {
          "key": "B",
          "text": "金融体系各组成部分相对强弱"
        },
        {
          "key": "C",
          "text": "金融活动主体对经济活动的敏感程度"
        },
        {
          "key": "D",
          "text": "还有金融体系具有传染性"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "脆弱性取决于四点：金融活动主体对经济活动的敏感程度、金融体系结构的问题、各组成部分相对强弱以及传染性。四项都在课件原句中，缺一不可，记“敏感、结构、强弱、传染”。",
      "tags": [
        "第一章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396172721
    },
    {
      "id": "q_frm_5",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "金融体系主体缺陷包括（）",
      "options": [
        {
          "key": "A",
          "text": "金融主体无限理性"
        },
        {
          "key": "B",
          "text": "金融主体有限理性"
        },
        {
          "key": "C",
          "text": "内部人控制"
        },
        {
          "key": "D",
          "text": "金融主体理性投机"
        }
      ],
      "answer": [
        "B",
        "C"
      ],
      "explanation": "金融体系主体缺陷包括金融主体的有限理性和内部人控制两项。有限理性指既自利又缺乏理性；“无限理性”正好说反，“理性投机”也不在清单中，注意否定式偷换。",
      "tags": [
        "第一章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396172731
    },
    {
      "id": "q_frm_6",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "金融风险的宏观经济效应包括",
      "options": [
        {
          "key": "A",
          "text": "影响一国的国际收支，危及国家经济安全。"
        },
        {
          "key": "B",
          "text": "破坏经济运行基础，造成产业结构畸形发展"
        },
        {
          "key": "C",
          "text": "导致社会投资水平下降，致使经济增长速度放慢甚至出现负增长"
        },
        {
          "key": "D",
          "text": "不利于动员国内外储蓄，容易造成财政政策和货币政策的扭曲"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "宏观经济效应共四条：投资下降、增长放慢甚至负增长；不利于动员储蓄并扭曲财政货币政策；破坏经济运行基础、产业结构畸形；影响国际收支、危及经济安全。四个选项与课件逐条对应。",
      "tags": [
        "第一章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396172741
    },
    {
      "id": "q_frm_7",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "金融风险的微观经济效应包括（）",
      "options": [
        {
          "key": "A",
          "text": "降低资金利用率"
        },
        {
          "key": "B",
          "text": "增大金融交易成本"
        },
        {
          "key": "C",
          "text": "影响投资者或存款人的信心和预期"
        },
        {
          "key": "D",
          "text": "给经济主体造成经济损失，甚至威胁其生存发展"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "微观经济效应共四条：给经济主体造成损失甚至威胁生存发展、影响投资者或存款人的信心和预期、增大金融交易成本、降低资金利用率。四项全是课件清单，指向单个主体而非整个经济。",
      "tags": [
        "第一章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396172751
    },
    {
      "id": "q_frm_8",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "金融风险的经济效应包括（）",
      "options": [
        {
          "key": "A",
          "text": "宏观经济效应"
        },
        {
          "key": "B",
          "text": "国民经济效应"
        },
        {
          "key": "C",
          "text": "微观经济效应"
        },
        {
          "key": "D",
          "text": "世界经济效应"
        }
      ],
      "answer": [
        "A",
        "C"
      ],
      "explanation": "金融风险的经济效应只分宏观经济效应和微观经济效应两类。“国民经济效应”“世界经济效应”是自创说法，不在分类内；记住“宏、微”二分即可。",
      "tags": [
        "第一章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396172761
    },
    {
      "id": "q_frm_9",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "在（）情况下，经营者利用在信息和管理上的优势，偏离所有者的利益目标，为获得自身最大利益而损害所有者利益的行为。",
      "options": [
        {
          "key": "A",
          "text": "市场失灵"
        },
        {
          "key": "B",
          "text": "财产所有权与使用权分离"
        },
        {
          "key": "C",
          "text": "财产所有权与经营权分离"
        },
        {
          "key": "D",
          "text": "政府失灵"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "题干正是内部人控制的定义：财产所有权与经营权分离时，经营者凭信息和管理优势偏离所有者目标、损害所有者利益。关键配对是“所有权—经营权”，不是使用权。",
      "tags": [
        "第一章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396172771
    },
    {
      "id": "q_frm_10",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "金融风险孕育于金融活动中，哪里有金融活动哪里就会有金融风险，这说明（）",
      "options": [
        {
          "key": "A",
          "text": "金融风险的普遍性"
        },
        {
          "key": "B",
          "text": "金融风险不可控制"
        },
        {
          "key": "C",
          "text": "金融风险具有传染性"
        },
        {
          "key": "D",
          "text": "金融风险的发生是不确定的"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "“哪里有金融活动哪里就有金融风险”强调风险无处不在，对应普遍性（社会性）。传染性讲风险扩散蔓延，不确定性讲结果不可知，都不是题干的着眼点。",
      "tags": [
        "第一章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396172781
    },
    {
      "id": "q_frm_11",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "贝塔系数越大，风险（）。",
      "options": [
        {
          "key": "A",
          "text": "越小"
        },
        {
          "key": "B",
          "text": "越大"
        },
        {
          "key": "C",
          "text": "先大后小"
        },
        {
          "key": "D",
          "text": "先小后大"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "贝塔系数是度量系统性风险的重要指标，贝塔系数越大，系统性风险就越大，二者同方向变化。记住“β大、风险大”，没有先大后小的拐弯关系。",
      "tags": [
        "第一章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396172791
    },
    {
      "id": "q_frm_12",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "标准差越大，风险（）。",
      "options": [
        {
          "key": "A",
          "text": "越小"
        },
        {
          "key": "B",
          "text": "越大"
        },
        {
          "key": "C",
          "text": "先大后小"
        },
        {
          "key": "D",
          "text": "先小后大"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "标准差度量收益的离散程度，标准差越大，收益波动越剧烈、偏离期望越远，风险越大。记住“σ大、波动大、风险大”，与贝塔系数一样是同向关系。",
      "tags": [
        "第一章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396172801
    },
    {
      "id": "q_frm_13",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "国家风险的大小取决于（）。",
      "options": [
        {
          "key": "A",
          "text": "借款国偿还外债的能力"
        },
        {
          "key": "B",
          "text": "借款国的经济实力"
        },
        {
          "key": "C",
          "text": "借款国其他外债的多少"
        },
        {
          "key": "D",
          "text": "借款国偿还外债的意愿"
        }
      ],
      "answer": [
        "A",
        "D"
      ],
      "explanation": "国家风险大小只取决于两点：借款国偿还外债的能力和偿还外债的意愿。经济实力、其他外债多少只是影响能力的背景因素，不单列；记“能还＋愿还”。",
      "tags": [
        "第一章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396172811
    },
    {
      "id": "q_frm_14",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "微观金融风险的参与者主要有（）。",
      "options": [
        {
          "key": "A",
          "text": "居民"
        },
        {
          "key": "B",
          "text": "企业"
        },
        {
          "key": "C",
          "text": "金融机构"
        },
        {
          "key": "D",
          "text": "政府"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "微观金融风险是金融活动参与者面临的风险，课件列举居民、企业、金融机构。政府对应的是国家、整个国民经济层面的宏观金融风险，不属于微观参与者。",
      "tags": [
        "第一章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396172821
    },
    {
      "id": "q_frm_15",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "金融风险的特征（ ）。",
      "options": [
        {
          "key": "A",
          "text": "不确定性"
        },
        {
          "key": "B",
          "text": "扩散性"
        },
        {
          "key": "C",
          "text": "隐蔽性"
        },
        {
          "key": "D",
          "text": "可控性"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "金融风险特征包括不确定性、普遍性、扩散性、隐蔽性和突发性、可管理性（可控性）、双重性。四个选项都在清单内，其中“可控性”即课件所说的可管理性。",
      "tags": [
        "第一章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396172831
    },
    {
      "id": "q_frm_16",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "金融风险的双重性是指（ ）。",
      "options": [
        {
          "key": "A",
          "text": "可能存在损失"
        },
        {
          "key": "B",
          "text": "可能存在收益"
        },
        {
          "key": "C",
          "text": "一定有损失，没有收益"
        },
        {
          "key": "D",
          "text": "一定有收益，没有损失"
        }
      ],
      "answer": [
        "A",
        "B"
      ],
      "explanation": "双重性指金融风险是投机风险，结果既可能存在损失，也可能存在收益，两种可能并存。“一定有损失”或“一定有收益”都把可能性说成必然性，与双重性相悖。",
      "tags": [
        "第一章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396172841
    },
    {
      "id": "q_frm_17",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "金融风险控制的“内部人控制”会出现（ ）。",
      "options": [
        {
          "key": "A",
          "text": "正向选择"
        },
        {
          "key": "B",
          "text": "逆向选择"
        },
        {
          "key": "C",
          "text": "信用风险"
        },
        {
          "key": "D",
          "text": "道德风险"
        }
      ],
      "answer": [
        "B",
        "D"
      ],
      "explanation": "内部人控制会带来逆向选择和道德风险：选代理人时选到不符合要求者是逆向选择，经营中以自身利益最大化行事是道德风险。没有“正向选择”这一说法，信用风险也不在此列。",
      "tags": [
        "第一章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396172851
    },
    {
      "id": "q_frm_18",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "有关金融体系客体的缺陷说法正确的是（ ）。",
      "options": [
        {
          "key": "A",
          "text": "金融产品客观存在性"
        },
        {
          "key": "B",
          "text": "金融产品具有不确定性"
        },
        {
          "key": "C",
          "text": "金融产品完全性"
        },
        {
          "key": "D",
          "text": "金融产品是一项高度复杂的合同"
        }
      ],
      "answer": [
        "B",
        "D"
      ],
      "explanation": "客体缺陷包括金融产品具有不确定性、是高度复杂的合同、定价困难、不完全性、虚拟性。C把“不完全性”偷换成“完全性”，A“客观存在性”不在清单内，故只选B、D。",
      "tags": [
        "第一章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396172861
    },
    {
      "id": "q_frm_19",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "金融体系运作方式和组织结构上的缺陷包括（ ）。",
      "options": [
        {
          "key": "A",
          "text": "风险补偿机制不健全"
        },
        {
          "key": "B",
          "text": "过度竞争"
        },
        {
          "key": "C",
          "text": "宏观经济因素"
        },
        {
          "key": "D",
          "text": "脆弱性"
        }
      ],
      "answer": [
        "A",
        "B",
        "D"
      ],
      "explanation": "运作方式和组织结构缺陷包括风险补偿机制不健全、过度竞争、金融体系的脆弱性三项。宏观经济因素属于外部因素，是概念串位，不能算作体系内部的运作缺陷。",
      "tags": [
        "第一章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396172871
    },
    {
      "id": "q_frm_20",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "金融欺诈多属于（）。",
      "options": [
        {
          "key": "A",
          "text": "正向选择"
        },
        {
          "key": "B",
          "text": "逆向选择"
        },
        {
          "key": "C",
          "text": "信用风险"
        },
        {
          "key": "D",
          "text": "道德风险"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "课件明确指出金融欺诈是逆向选择的极端例子。逆向选择发生在选择交易对象或代理人阶段，欺诈者隐藏真实情况混入交易；道德风险则是签约后行为走样，两者时点不同。",
      "tags": [
        "第一章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396172881
    },
    {
      "id": "q_frm_21",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "下列哪些风险无法通过资产组合将其分散（）。",
      "options": [
        {
          "key": "A",
          "text": "市场风险"
        },
        {
          "key": "B",
          "text": "信用风险"
        },
        {
          "key": "C",
          "text": "系统性风险"
        },
        {
          "key": "D",
          "text": "非系统性风险"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "系统性风险涉及整个金融体系，不能通过资产多样化分散和回避，又称不可分散风险。非系统性风险只影响个别主体，可用分散化投资规避；题问“无法分散”，锁定系统性风险。",
      "tags": [
        "第一章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396172891
    },
    {
      "id": "q_frm_22",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "按金融风险的形态划分，金融风险分为（）。",
      "options": [
        {
          "key": "A",
          "text": "信用风险"
        },
        {
          "key": "B",
          "text": "操作风险"
        },
        {
          "key": "C",
          "text": "系统性风险"
        },
        {
          "key": "D",
          "text": "汇率风险"
        }
      ],
      "answer": [
        "A",
        "B",
        "D"
      ],
      "explanation": "按形态划分有九种：信用、流动性、利率、汇率、操作、法律、通货膨胀、环境、国家风险。系统性风险是按性质划分的类别，属于分类标准串位，故不选C。",
      "tags": [
        "第一章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396172901
    },
    {
      "id": "q_frm_23",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "金融风险与保险学中的风险的主要区别（）。",
      "options": [
        {
          "key": "A",
          "text": "金融风险可控"
        },
        {
          "key": "B",
          "text": "金融风险可测量"
        },
        {
          "key": "C",
          "text": "金融风险是纯粹风险"
        },
        {
          "key": "D",
          "text": "金融风险是投机风险"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "金融风险是投机风险，可能有收益也可能有损失；保险学中的风险是纯粹风险，只有损失没有收益。核心区别在“投机对纯粹”，C正好把两者说反。",
      "tags": [
        "第一章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396172911
    },
    {
      "id": "q_frm_24",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "（）提出风险不等于不确定性。",
      "options": [
        {
          "key": "A",
          "text": "凯恩斯"
        },
        {
          "key": "B",
          "text": "奈特"
        },
        {
          "key": "C",
          "text": "蒙代尔"
        },
        {
          "key": "D",
          "text": "瓦格纳"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "奈特在《风险、不确定性与利润》中不承认“风险＝不确定性”：风险是有概率分布的随机性，不确定性是不可有概率分布的随机性。记“奈特分风险与不确定性”。",
      "tags": [
        "第一章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396172921
    },
    {
      "id": "q_frm_25",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "下列哪个风险是由于债务人不能或不愿履行债务而给债权人造成损失的可能性。",
      "options": [
        {
          "key": "A",
          "text": "信用风险"
        },
        {
          "key": "B",
          "text": "流动性风险"
        },
        {
          "key": "C",
          "text": "利率风险"
        },
        {
          "key": "D",
          "text": "操作风险"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "债务人不能或不愿履行债务、给债权人造成损失的可能性，就是信用风险，又称违约风险。流动性风险讲变现与筹资能力，利率、操作风险的成因也都与违约无关。",
      "tags": [
        "第一章",
        "第七章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396172931
    },
    {
      "id": "q_frm_26",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "VaR有两个重要的参数()。",
      "options": [
        {
          "key": "A",
          "text": "业绩评估"
        },
        {
          "key": "B",
          "text": "持有期"
        },
        {
          "key": "C",
          "text": "置信水平"
        },
        {
          "key": "D",
          "text": "风险控制"
        }
      ],
      "answer": [
        "B",
        "C"
      ],
      "explanation": "VaR的定义包含两个关键参数：持有期（未来特定的一段时间）和置信水平（给定的置信水平）。业绩评估、风险控制是VaR的用途，不是参数，注意“参数”与“用途”串位。",
      "tags": [
        "第一章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396172941
    },
    {
      "id": "q_frm_27",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "VaR用于（）。",
      "options": [
        {
          "key": "A",
          "text": "风险控制"
        },
        {
          "key": "B",
          "text": "持有期大小测量"
        },
        {
          "key": "C",
          "text": "业绩评估"
        },
        {
          "key": "D",
          "text": "风险性资本的估算"
        }
      ],
      "answer": [
        "A",
        "C",
        "D"
      ],
      "explanation": "VaR模型的用途有三项：风险控制、业绩评估、风险性资本估算。“持有期大小测量”不是用途，持有期只是计算VaR时的参数，故不选B。",
      "tags": [
        "第一章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396172951
    },
    {
      "id": "q_frm_28",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "RAROC方法用于：（）。",
      "options": [
        {
          "key": "A",
          "text": "置信水平管理"
        },
        {
          "key": "B",
          "text": "风险管理"
        },
        {
          "key": "C",
          "text": "绩效评估"
        },
        {
          "key": "D",
          "text": "风险性资本的估算"
        }
      ],
      "answer": [
        "B",
        "C"
      ],
      "explanation": "RAROC模型的用途是风险管理和绩效评估，它描述单位资本所获得的收益。置信水平是VaR的参数，风险性资本估算是VaR的用途，两项都是与VaR串位的干扰项。",
      "tags": [
        "第一章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396172961
    },
    {
      "id": "q_frm_29",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "金融危机的形式：（）。",
      "options": [
        {
          "key": "A",
          "text": "货币危机"
        },
        {
          "key": "B",
          "text": "债务危机"
        },
        {
          "key": "C",
          "text": "系统性危机"
        },
        {
          "key": "D",
          "text": "银行危机"
        }
      ],
      "answer": [
        "A",
        "B",
        "D"
      ],
      "explanation": "金融危机一般有三种形式：货币危机、债务危机、银行危机。“系统性危机”不在这份三形式清单内，记“货币、债务、银行”三危机即可。",
      "tags": [
        "第一章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396172971
    },
    {
      "id": "q_frm_30",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "VaR是在某一给定的置信水平下，资产组合在未来特定的一段时间内可能遭受的（）。",
      "options": [
        {
          "key": "A",
          "text": "最小损失"
        },
        {
          "key": "B",
          "text": "最大损失"
        },
        {
          "key": "C",
          "text": "不确定性"
        },
        {
          "key": "D",
          "text": "损失"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "VaR的定义就是在某一给定的置信水平下，资产组合在未来特定的一段时间内可能遭受的最大损失。关键词是“最大”，不是最小损失，也不是泛指损失。",
      "tags": [
        "第一章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396172981
    },
    {
      "id": "q_frm_31",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "金融监管失灵是指（ ）。",
      "options": [
        {
          "key": "A",
          "text": "监管低效率"
        },
        {
          "key": "B",
          "text": "监管出现道德风险"
        },
        {
          "key": "C",
          "text": "监管者是经济人"
        },
        {
          "key": "D",
          "text": "监管行为非理想化"
        }
      ],
      "answer": [
        "A",
        "C",
        "D"
      ],
      "explanation": "监管失灵论包括三点：监管者也是经济人、监管行为的非理想化、监管的低效率。“监管出现道德风险”不在清单内；记“经济人、非理想化、低效率”。",
      "tags": [
        "第一章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396172991
    },
    {
      "id": "q_frm_32",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "金融风险监管的原则（）。",
      "options": [
        {
          "key": "A",
          "text": "效率原则"
        },
        {
          "key": "B",
          "text": "适度原则"
        },
        {
          "key": "C",
          "text": "合理原则"
        },
        {
          "key": "D",
          "text": "静态原则"
        }
      ],
      "answer": [
        "A",
        "B"
      ],
      "explanation": "监管原则有六项：独立、适度、法治、公正公平公开、效率、动态。选项中只有效率原则和适度原则在内；“合理原则”不存在，“静态原则”与动态原则正好说反。",
      "tags": [
        "第一章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173001
    },
    {
      "id": "q_frm_33",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "金融风险监管的主体有（）。",
      "options": [
        {
          "key": "A",
          "text": "商业银行"
        },
        {
          "key": "B",
          "text": "行业自律组织"
        },
        {
          "key": "C",
          "text": "政府监管机构"
        },
        {
          "key": "D",
          "text": "中央银行"
        }
      ],
      "answer": [
        "B",
        "C",
        "D"
      ],
      "explanation": "监管主体是监管的实施者，包括政府监管机构、中央银行和行业自律组织，外部管理即政府监管加行业自律。商业银行是被监管的客体，主体与客体不能混淆。",
      "tags": [
        "第一章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173011
    },
    {
      "id": "q_frm_34",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "金融风险监管的手段（）。",
      "options": [
        {
          "key": "A",
          "text": "政治手段"
        },
        {
          "key": "B",
          "text": "经济手段"
        },
        {
          "key": "C",
          "text": "行政手段"
        },
        {
          "key": "D",
          "text": "法律手段"
        }
      ],
      "answer": [
        "B",
        "C",
        "D"
      ],
      "explanation": "金融风险监管的手段是行政手段、法律手段、经济手段三类。“政治手段”不在清单内；记“行、法、经”三手段。",
      "tags": [
        "第一章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173021
    },
    {
      "id": "q_frm_35",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "监管的间接成本包括（）。",
      "options": [
        {
          "key": "A",
          "text": "行政成本"
        },
        {
          "key": "B",
          "text": "福利水平下降"
        },
        {
          "key": "C",
          "text": "耗用的资源"
        },
        {
          "key": "D",
          "text": "奉行成本"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "监管成本分直接资源成本和间接效率损失：行政成本、奉行成本是直接耗用的资源，间接成本是效率损失，表现为社会整体福利水平下降。故间接成本选福利水平下降。",
      "tags": [
        "第一章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173031
    },
    {
      "id": "q_frm_36",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "金融风险的（）特征会出现“多米诺骨牌”现象。",
      "options": [
        {
          "key": "A",
          "text": "不确定性"
        },
        {
          "key": "B",
          "text": "普遍性"
        },
        {
          "key": "C",
          "text": "扩散性"
        },
        {
          "key": "D",
          "text": "可控性"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "扩散性指风险会连锁蔓延，课件直接以“多米诺骨牌”现象作注。普遍性讲无处不在，不确定性讲结果不可知，可控性讲可管理，都不对应连锁倒塌的画面。",
      "tags": [
        "第一章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173041
    },
    {
      "id": "q_frm_37",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "操作风险产生于（）。",
      "options": [
        {
          "key": "A",
          "text": "技术层面"
        },
        {
          "key": "B",
          "text": "管理层面"
        },
        {
          "key": "C",
          "text": "组织层面"
        },
        {
          "key": "D",
          "text": "控制层面"
        }
      ],
      "answer": [
        "A",
        "C"
      ],
      "explanation": "操作风险主要产生于两个层面：技术层面（信息系统不完善）和组织层面（法律法规不健全）。管理层面、控制层面不在这份二层面清单内，记“技术＋组织”。",
      "tags": [
        "第一章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173051
    },
    {
      "id": "q_frm_38",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "银行的非预期损失需要（）资本弥补。",
      "options": [
        {
          "key": "A",
          "text": "经营资本"
        },
        {
          "key": "B",
          "text": "经济资本"
        },
        {
          "key": "C",
          "text": "会计资本"
        },
        {
          "key": "D",
          "text": "监管资本"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "银行损失分预期与非预期：非预期损失要用经济资本弥补，经济资本就是为弥补非预期损失而持有的资本数量。记“非预期—经济资本”，与下一题的配对正好互换。",
      "tags": [
        "第一章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173061
    },
    {
      "id": "q_frm_39",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "银行的预期损失需要（）资本弥补。",
      "options": [
        {
          "key": "A",
          "text": "经营资本"
        },
        {
          "key": "B",
          "text": "经济资本"
        },
        {
          "key": "C",
          "text": "会计资本"
        },
        {
          "key": "D",
          "text": "监管资本"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "预期损失用经营资本弥补，非预期损失才用经济资本。两题选项相同、答案互换，是典型的配对偷换陷阱；记“预期—经营，非预期—经济”。",
      "tags": [
        "第一章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173071
    },
    {
      "id": "q_frm_40",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "金融风险管理的目的主要应该包括以下几点：（）。",
      "options": [
        {
          "key": "A",
          "text": "保证各金融机构和整个金融体系的稳健安全"
        },
        {
          "key": "B",
          "text": "保证国际货币的可兑换性和可接受性"
        },
        {
          "key": "C",
          "text": "监督金融机构稳健经营"
        },
        {
          "key": "D",
          "text": "防止系统危机和市场崩溃"
        },
        {
          "key": "E",
          "text": "维护社会公众的利益"
        }
      ],
      "answer": [
        "A",
        "C",
        "D",
        "E"
      ],
      "explanation": "监管目标是维护金融体系的稳定和安全、保护社会公众利益，具体包括保证机构与体系稳健安全、监督金融机构稳健经营、防止系统危机和市场崩溃、维护公众利益。货币可兑换性不在目标清单内。",
      "tags": [
        "第一章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173081
    },
    {
      "id": "q_frm_41",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "（）是整个金融风险管理系统的核心。",
      "options": [
        {
          "key": "A",
          "text": "监控系统"
        },
        {
          "key": "B",
          "text": "预警系统"
        },
        {
          "key": "C",
          "text": "决策系统"
        },
        {
          "key": "D",
          "text": "衡量系统"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "课件原话：决策系统是整个金融风险管理系统的核心，负责统筹规划、制定规则与最佳策略。衡量只提供依据，预警只发信号，监控只查执行，都不是核心。",
      "tags": [
        "第二章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173091
    },
    {
      "id": "q_frm_42",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "金融机构风险管理组织结构设计的总体原则（ ）。",
      "options": [
        {
          "key": "A",
          "text": "垂直管理原则"
        },
        {
          "key": "B",
          "text": "集中管理原则"
        },
        {
          "key": "C",
          "text": "全面风险管理原则"
        },
        {
          "key": "D",
          "text": "协调与效率结合"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "组织结构设计的总体原则是协调与效率结合：既要部门权责明确、信息沟通快捷，又要保证高效运作。垂直、集中、全面风险管理都是其下的基本原则，别把层级弄反。",
      "tags": [
        "第二章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173101
    },
    {
      "id": "q_frm_43",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "金融机构风险管理组织结构设计的基本原则（）",
      "options": [
        {
          "key": "A",
          "text": "垂直管理原则"
        },
        {
          "key": "B",
          "text": "集中管理原则"
        },
        {
          "key": "C",
          "text": "全面风险管理原则"
        },
        {
          "key": "D",
          "text": "协调与效率结合"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "基本原则包括全面风险管理、集中管理、垂直管理（另有独立性、程序性原则，选项未列）。协调与效率结合是总体原则，层级更高，不能混入基本原则清单。",
      "tags": [
        "第二章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173111
    },
    {
      "id": "q_frm_44",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "（）是流动性风险管理的最高决策机构。",
      "options": [
        {
          "key": "A",
          "text": "风险管理执行委员会"
        },
        {
          "key": "B",
          "text": "董事会"
        },
        {
          "key": "C",
          "text": "股东大会"
        },
        {
          "key": "D",
          "text": "高级管理层"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "课件明确：董事会是流动性风险管理的最高决策机构，负责确定风险偏好、能承受的流动性风险水平及战略政策。风险管理委员会和高管层都在其下执行。",
      "tags": [
        "第二章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173121
    },
    {
      "id": "q_frm_45",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "下列哪个组织结构模式实行双线报告与负责的原则（ ）。",
      "options": [
        {
          "key": "A",
          "text": "事业部模式"
        },
        {
          "key": "B",
          "text": "职能型模式"
        },
        {
          "key": "C",
          "text": "矩阵型模式"
        },
        {
          "key": "D",
          "text": "网络型模式"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "矩阵型模式实行双线报告与负责：纵向按业务或地区划分，横向按职能控制，风险人员既向事业部又向总部职能部门报告。职能型、事业部型都是单线领导。",
      "tags": [
        "第二章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173131
    },
    {
      "id": "q_frm_46",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "下列属于金融风险管理的一般程序().",
      "options": [
        {
          "key": "A",
          "text": "风险监控"
        },
        {
          "key": "B",
          "text": "风险识别"
        },
        {
          "key": "C",
          "text": "风险评估"
        },
        {
          "key": "D",
          "text": "建立风险管理框架"
        }
      ],
      "answer": [
        "B",
        "C"
      ],
      "explanation": "一般程序是识别与分析、风险评估、对策选择与方案设计、方案实施、风险报告、风险管理评估、风险确认和审计。风险监控、建立风险管理框架不在这份清单内。",
      "tags": [
        "第二章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173141
    },
    {
      "id": "q_frm_47",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "中国人民银行指定的《加强金融机构内部控制的指导原则》要求金融机构建立顺序递进的监控防线有（）。",
      "options": [
        {
          "key": "A",
          "text": "岗位制约"
        },
        {
          "key": "B",
          "text": "行业制约"
        },
        {
          "key": "C",
          "text": "部门制约"
        },
        {
          "key": "D",
          "text": "内部稽核"
        }
      ],
      "answer": [
        "A",
        "C",
        "D"
      ],
      "explanation": "三道顺序递进的监控防线是岗位制约、部门制约、内部稽核，由岗位到部门再到稽核部全面监督。行业制约是机构外部的事，不属于内部控制防线。",
      "tags": [
        "第二章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173151
    },
    {
      "id": "q_frm_48",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "金融风险分析主要包括：（）。",
      "options": [
        {
          "key": "A",
          "text": "金融风险识别"
        },
        {
          "key": "B",
          "text": "金融风险的影响"
        },
        {
          "key": "C",
          "text": "金融风险的诱因"
        },
        {
          "key": "D",
          "text": "金融风险的评估"
        }
      ],
      "answer": [
        "B",
        "C"
      ],
      "explanation": "风险分析专指分析金融风险的影响和诱因，即后果有多大、由什么引起。风险识别是认清面临什么风险，风险评估是量化概率与程度，都是相邻但独立的环节。",
      "tags": [
        "第二章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173161
    },
    {
      "id": "q_frm_49",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "金融风险评估的内容（）。",
      "options": [
        {
          "key": "A",
          "text": "风险概率"
        },
        {
          "key": "B",
          "text": "风险因素"
        },
        {
          "key": "C",
          "text": "风险程度"
        },
        {
          "key": "D",
          "text": "风险状态"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "风险评估内容四项全有：风险概率（发生可能性）、风险状态（可能结果）、风险因素（影响因素）、风险程度（相对重要性与缓急）。记成概率、状态、因素、程度。",
      "tags": [
        "第二章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173171
    },
    {
      "id": "q_frm_50",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "外汇风险管理中，出口或发生对外债权时，应争取采取（）。",
      "options": [
        {
          "key": "A",
          "text": "软货币"
        },
        {
          "key": "B",
          "text": "硬货币"
        },
        {
          "key": "C",
          "text": "软硬货币均可"
        },
        {
          "key": "D",
          "text": "黄金"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "出口或对外债权是将来要收钱，应争取硬货币，即币值稳定、有升值趋势的货币，避免收款时贬值缩水。口诀：收硬付软，收款一方要硬。",
      "tags": [
        "第二章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173181
    },
    {
      "id": "q_frm_51",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "外汇风险管理中，进口或发生对外债务时，应争取采取（）。",
      "options": [
        {
          "key": "A",
          "text": "软货币"
        },
        {
          "key": "B",
          "text": "硬货币"
        },
        {
          "key": "C",
          "text": "软硬货币均可"
        },
        {
          "key": "D",
          "text": "黄金"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "进口或对外债务是将来要付钱，应争取软货币，即有贬值趋势的货币，付款时实际负担更轻。与出口收硬正好相反，记收硬付软即可。",
      "tags": [
        "第二章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173191
    },
    {
      "id": "q_frm_52",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "在外汇市场上同时做两笔交易，一笔是买进，另一笔是卖出，这两笔交易币种相同，金额相同，但期限不同，此交易是（ ）。",
      "options": [
        {
          "key": "A",
          "text": "远期交易"
        },
        {
          "key": "B",
          "text": "掉期交易"
        },
        {
          "key": "C",
          "text": "期货交易"
        },
        {
          "key": "D",
          "text": "期权交易"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "掉期交易就是在外汇市场上同时做两笔币种相同、金额相当、期限不同、一买一卖的交易。远期只有一笔，期货、期权是标准化合约或权利，都不符合双笔特征。",
      "tags": [
        "第二章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173201
    },
    {
      "id": "q_frm_53",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "套期保值策略的主要形式（）。",
      "options": [
        {
          "key": "A",
          "text": "远期交易"
        },
        {
          "key": "B",
          "text": "金融期货交易"
        },
        {
          "key": "C",
          "text": "互换交易"
        },
        {
          "key": "D",
          "text": "股票交易"
        }
      ],
      "answer": [
        "A",
        "B"
      ],
      "explanation": "课件把套期保值的主要形式定为远期交易和金融期货交易，靠在远期、期货市场建立与现货相反的头寸对冲。互换、股票交易不在这一清单内，股票本身还是风险来源。",
      "tags": [
        "第二章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173211
    },
    {
      "id": "q_frm_54",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "金融机构风险管理的程序性原则包括（）。",
      "options": [
        {
          "key": "A",
          "text": "事前授权"
        },
        {
          "key": "B",
          "text": "事中执行"
        },
        {
          "key": "C",
          "text": "事后审计监督"
        },
        {
          "key": "D",
          "text": "事后评价"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "程序性原则要求严格遵循事前授权、事中执行、事后审计监督三道程序。事后评价听起来顺，但课件第三道是审计监督，评价属于评估环节，别被偷换。",
      "tags": [
        "第二章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173221
    },
    {
      "id": "q_frm_55",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "金融风险管理业绩评估体系包括（ ）。",
      "options": [
        {
          "key": "A",
          "text": "业绩控制系统"
        },
        {
          "key": "B",
          "text": "RAROC模型考评"
        },
        {
          "key": "C",
          "text": "业绩的考评制度"
        },
        {
          "key": "D",
          "text": "奖励办法"
        }
      ],
      "answer": [
        "C",
        "D"
      ],
      "explanation": "课件说金融风险管理业绩评估包括业绩的考评制度和奖励办法，即怎么考、怎么奖。业绩控制系统、RAROC模型考评都不是课件给出的构成项。",
      "tags": [
        "第二章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173231
    },
    {
      "id": "q_frm_56",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "金融风险管理中发挥统筹调控作用的系统是（ ）。",
      "options": [
        {
          "key": "A",
          "text": "衡量系统"
        },
        {
          "key": "B",
          "text": "决策系统"
        },
        {
          "key": "C",
          "text": "预警系统"
        },
        {
          "key": "D",
          "text": "监控系统"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "决策系统在风险管理系统中发挥统筹调控作用，负责设计运用整个系统、制定规则方针和最佳策略。衡量算大小、预警发信号、监控查执行，都不统筹全局。",
      "tags": [
        "第二章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173241
    },
    {
      "id": "q_frm_57",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "我国商业银行风险管理使用哪种结构模式（）。",
      "options": [
        {
          "key": "A",
          "text": "事业部模式"
        },
        {
          "key": "B",
          "text": "职能型模式"
        },
        {
          "key": "C",
          "text": "矩阵型模式"
        },
        {
          "key": "D",
          "text": "网络型模式"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "课件以我国国有商业银行为例：总行建矩阵型风险管理组织结构，支行采用矩阵式报告线路，风险人员双线负责。所以我国商业银行用的是矩阵型模式。",
      "tags": [
        "第二章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173251
    },
    {
      "id": "q_frm_58",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "买入套期保值者担心现货价格（）。",
      "options": [
        {
          "key": "A",
          "text": "上涨"
        },
        {
          "key": "B",
          "text": "下跌"
        },
        {
          "key": "C",
          "text": "先涨后跌"
        },
        {
          "key": "D",
          "text": "先跌后涨"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "买入套期保值是将来要在现货市场买入，先在期货市场买入锁定价格，怕的是现货价格上涨推高成本。记：买入保值怕涨，卖出保值怕跌。",
      "tags": [
        "第二章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173261
    },
    {
      "id": "q_frm_59",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "套期保值的原理（）。",
      "options": [
        {
          "key": "A",
          "text": "同种商品的期货价格走势与现货价格走势一致"
        },
        {
          "key": "B",
          "text": "期货价格走势与现货价格走势一致"
        },
        {
          "key": "C",
          "text": "现货市场与期货市场价格随期货合约到期日的临近，两者趋于一致"
        },
        {
          "key": "D",
          "text": "同种商品现货市场与期货市场价格随期货合约到期日的临近，两者趋于一致"
        }
      ],
      "answer": [
        "A",
        "D"
      ],
      "explanation": "套期保值两大原理都带同种商品限定：同种商品期货与现货价格走势一致；临近到期日两者价格趋于一致。B、C漏掉同种商品，表述不完整，故不选。",
      "tags": [
        "第二章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173271
    },
    {
      "id": "q_frm_60",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "补偿策略在外汇管理方面，（ ）来补偿货币贬值的损失。",
      "options": [
        {
          "key": "A",
          "text": "提高进口价格"
        },
        {
          "key": "B",
          "text": "降低进口价格"
        },
        {
          "key": "C",
          "text": "提高出口价格"
        },
        {
          "key": "D",
          "text": "降低出口价格"
        }
      ],
      "answer": [
        "B",
        "C"
      ],
      "explanation": "补偿策略在外汇方面靠价格调整弥补贬值损失：出口提高出口价格，进口压低进口价格。提高进口价、降低出口价方向正好反了，只会放大损失。",
      "tags": [
        "第二章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173281
    },
    {
      "id": "q_frm_61",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "补偿策略在信用风险管理方面，信用风险管理采取（）方式。",
      "options": [
        {
          "key": "A",
          "text": "担保"
        },
        {
          "key": "B",
          "text": "抵押"
        },
        {
          "key": "C",
          "text": "套期保值"
        },
        {
          "key": "D",
          "text": "远期"
        }
      ],
      "answer": [
        "A",
        "B"
      ],
      "explanation": "信用风险的补偿靠担保和抵押，借款人违约时可向担保人追偿或处置抵押物弥补损失。套期保值、远期是对冲价格风险的工具，管不了对方不还钱。",
      "tags": [
        "第二章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173291
    },
    {
      "id": "q_frm_62",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "补偿策略在利率风险管理方面，采取（）措施。",
      "options": [
        {
          "key": "A",
          "text": "降低利率"
        },
        {
          "key": "B",
          "text": "提高利率"
        },
        {
          "key": "C",
          "text": "购买利率上限"
        },
        {
          "key": "D",
          "text": "购买利率下限"
        }
      ],
      "answer": [
        "C",
        "D"
      ],
      "explanation": "利率风险补偿是购买利率上限或利率下限，用期权式工具把利率波动的损失封顶或托底。单纯提高或降低利率不是补偿措施，还可能适得其反。",
      "tags": [
        "第二章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173301
    },
    {
      "id": "q_frm_63",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "卖出套期保值者担心现货价格（）。",
      "options": [
        {
          "key": "A",
          "text": "上涨"
        },
        {
          "key": "B",
          "text": "下跌"
        },
        {
          "key": "C",
          "text": "先涨后跌"
        },
        {
          "key": "D",
          "text": "先跌后涨"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "卖出套期保值是将来要在现货市场卖出，先在期货市场卖出锁定售价，怕的是现货价格下跌减少收入。与买入保值怕涨正好成对记。",
      "tags": [
        "第二章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173311
    },
    {
      "id": "q_frm_64",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "对冲策略的主要交易方式（）。",
      "options": [
        {
          "key": "A",
          "text": "远期交易"
        },
        {
          "key": "B",
          "text": "期货交易"
        },
        {
          "key": "C",
          "text": "期权交易"
        },
        {
          "key": "D",
          "text": "互换交易"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "对冲策略主要交易形式是远期、掉期、期货、期权，选项中远期、期货、期权在列。互换与掉期名字相近但课件清单里是掉期，互换不在列，这是偷换陷阱。",
      "tags": [
        "第二章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173321
    },
    {
      "id": "q_frm_65",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "专家策略中，出口商预计外币将贬值，采取（）策略。",
      "options": [
        {
          "key": "A",
          "text": "推迟付款"
        },
        {
          "key": "B",
          "text": "提前收款"
        },
        {
          "key": "C",
          "text": "推迟收款"
        },
        {
          "key": "D",
          "text": "提前付款"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "期限调整法：出口商预计外币将贬值，应提前收款，赶在贬值前把外币收进来。推迟收款会让贬值吃掉更多收入，付款选项与出口商身份也不符。",
      "tags": [
        "第二章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173331
    },
    {
      "id": "q_frm_66",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "下列哪种策略既可以防范系统性风险，又可以防范非系统性风险。（）",
      "options": [
        {
          "key": "A",
          "text": "预防策略"
        },
        {
          "key": "B",
          "text": "规避策略"
        },
        {
          "key": "C",
          "text": "分散策略"
        },
        {
          "key": "D",
          "text": "转嫁策略"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "转嫁策略把风险转移给保险公司、交易对手等其他主体，系统性与非系统性风险都能转。分散策略只能减少非系统性风险，对系统性风险无能为力。",
      "tags": [
        "第二章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173341
    },
    {
      "id": "q_frm_67",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "有关规避策略说法正确的是（）。",
      "options": [
        {
          "key": "A",
          "text": "出口收软币"
        },
        {
          "key": "B",
          "text": "出口收硬币"
        },
        {
          "key": "C",
          "text": "进口付软币"
        },
        {
          "key": "D",
          "text": "进口付硬币"
        }
      ],
      "answer": [
        "B",
        "C"
      ],
      "explanation": "规避策略在外汇上就是收硬付软：出口收硬币防贬值缩水，进口付软币减轻付款负担。出口收软、进口付硬方向全反，是最常见的偷换。",
      "tags": [
        "第二章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173351
    },
    {
      "id": "q_frm_68",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "有效的资产组合就是（）。",
      "options": [
        {
          "key": "A",
          "text": "要寻找彼此间相关关系较强的资产加以组合"
        },
        {
          "key": "B",
          "text": "要寻找彼此间相关关系较弱的资产加以组合"
        },
        {
          "key": "C",
          "text": "寻找相关关系为1的资产加以组合"
        },
        {
          "key": "D",
          "text": "要寻找彼此间有相关关系的资产加以组合"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "马科维茨组合原理：资产间相关系数小于1时组合风险才会被分散，有效组合要找相关关系较弱的资产。相关性越强、越接近1，分散效果越差。",
      "tags": [
        "第二章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173361
    },
    {
      "id": "q_frm_69",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "分散策略可以用于（）。",
      "options": [
        {
          "key": "A",
          "text": "管理证券"
        },
        {
          "key": "B",
          "text": "管理汇率风险"
        },
        {
          "key": "C",
          "text": "管理操作风险"
        },
        {
          "key": "D",
          "text": "管理信贷风险"
        }
      ],
      "answer": [
        "A",
        "B",
        "D"
      ],
      "explanation": "课件列明分散策略可用于管理证券、汇率风险及银行的信贷风险。操作风险靠内控、流程和稽核防范，不在分散策略的应用清单内。",
      "tags": [
        "第二章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173371
    },
    {
      "id": "q_frm_70",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "金融风险管理的决策系统的职能有（）。",
      "options": [
        {
          "key": "A",
          "text": "统筹规划职责"
        },
        {
          "key": "B",
          "text": "制定授权制度"
        },
        {
          "key": "C",
          "text": "制定决策制度"
        },
        {
          "key": "D",
          "text": "制定支持制度"
        }
      ],
      "answer": [
        "A",
        "B",
        "D"
      ],
      "explanation": "决策系统职能三项：统筹规划职责、制定授权制度、制定支持制度。制定决策制度是把支持制度偷换成决策制度，课件没有这一项，看清一字之差。",
      "tags": [
        "第二章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173381
    },
    {
      "id": "q_frm_71",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "从哪些方面建立预警系统（）。",
      "options": [
        {
          "key": "A",
          "text": "进行部门分析"
        },
        {
          "key": "B",
          "text": "进行行业分析"
        },
        {
          "key": "C",
          "text": "进行宏观分析"
        },
        {
          "key": "D",
          "text": "根据本机构的历史经验，来建立相应的预警信号"
        }
      ],
      "answer": [
        "B",
        "C",
        "D"
      ],
      "explanation": "预警系统从三方面建立：根据本机构历史经验建预警信号、进行行业分析、进行宏观分析。部门分析不在清单内，课件是行业与宏观两个层面的分析。",
      "tags": [
        "第二章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173391
    },
    {
      "id": "q_frm_72",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "金融风险管理的监控系统的职能有（）。",
      "options": [
        {
          "key": "A",
          "text": "设置一系列的监控指标"
        },
        {
          "key": "B",
          "text": "进行稽核，检查各种风险管理措施的实施情况"
        },
        {
          "key": "C",
          "text": "对董事会制定的经营方针和重大决策、规定和制度及其执行的情况进行检查"
        },
        {
          "key": "D",
          "text": "建立准备金制度"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "监控系统职能：设置一系列监控指标、进行稽核检查措施实施情况、检查董事会方针决策及制度执行情况。建立准备金制度是补救措施的职能，串位了。",
      "tags": [
        "第二章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173401
    },
    {
      "id": "q_frm_73",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "金融风险管理的补救措施的职能有（）。",
      "options": [
        {
          "key": "A",
          "text": "建立应急基金"
        },
        {
          "key": "B",
          "text": "建立准备金制度"
        },
        {
          "key": "C",
          "text": "建立基础设施发生故障的防范和及时处理的系统"
        },
        {
          "key": "D",
          "text": "建立预警信号"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "补救措施职能：建立应急基金、建立准备金制度、建立基础设施故障的防范和及时处理系统。建立预警信号属于预警系统，风险已显露时靠的是补救而非预警。",
      "tags": [
        "第二章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173411
    },
    {
      "id": "q_frm_74",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "金融风险管理的评估系统的职能有（）。",
      "options": [
        {
          "key": "A",
          "text": "金融风险管理业绩评估"
        },
        {
          "key": "B",
          "text": "内控系统的评估"
        },
        {
          "key": "C",
          "text": "金融风险管理模型的评"
        },
        {
          "key": "D",
          "text": "金融风险指标评估"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "评估系统职能三项：内控系统评估、金融风险管理模型评估、金融风险管理业绩评估。金融风险指标评估不在清单内，指标衡量更接近衡量系统，别串位。",
      "tags": [
        "第二章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173421
    },
    {
      "id": "q_frm_75",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "金融风险管理的辅助系统的职能有（）。",
      "options": [
        {
          "key": "A",
          "text": "完善交易凭证的保管"
        },
        {
          "key": "B",
          "text": "加强内部稽核"
        },
        {
          "key": "C",
          "text": "建立信息库"
        },
        {
          "key": "D",
          "text": "加强职能部门间的协作"
        }
      ],
      "answer": [
        "A",
        "C",
        "D"
      ],
      "explanation": "辅助系统职能：建立信息库、完善交易凭证保管、加强职能部门间协作，为各核心系统提供帮助。加强内部稽核属于监控系统和第三道防线，不归辅助系统。",
      "tags": [
        "第二章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173431
    },
    {
      "id": "q_frm_76",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "业务系统的构成有（）。",
      "options": [
        {
          "key": "A",
          "text": "风险管理部门"
        },
        {
          "key": "B",
          "text": "董事会"
        },
        {
          "key": "C",
          "text": "总经理"
        },
        {
          "key": "D",
          "text": "职能部门"
        }
      ],
      "answer": [
        "C",
        "D"
      ],
      "explanation": "业务系统由总经理和职能部门构成：总经理是具体操作中管理金融风险的最终责任人，职能部门负责本部门风险管理的具体操作。董事会、风险管理部门是另外的核心环节。",
      "tags": [
        "第二章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173441
    },
    {
      "id": "q_frm_77",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "职能型组织结构模式的优点（）。",
      "options": [
        {
          "key": "A",
          "text": "确保部门内规模经济的实现"
        },
        {
          "key": "B",
          "text": "促进组织深层次的技能提高"
        },
        {
          "key": "C",
          "text": "能够促进金融机构组织实现职能目标"
        },
        {
          "key": "D",
          "text": "金融机构风险管理部门对外界环境变化反应较快"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "职能型模式优点是实现职能目标、确保部门内规模经济、促进深层次技能提高。它对外部环境变化反应较慢是缺点，D把较慢偷换成较快，故不选。",
      "tags": [
        "第二章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173451
    },
    {
      "id": "q_frm_78",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "事业部型组织结构模式的优点（）。",
      "options": [
        {
          "key": "A",
          "text": "能够实现跨职能部门的高度协调"
        },
        {
          "key": "B",
          "text": "有利于各个事业部有针对性地对本部门所面临的风险及时监督和控制"
        },
        {
          "key": "C",
          "text": "有利于决策的分权化"
        },
        {
          "key": "D",
          "text": "整个组织能够快速适应外界环境的变化"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "事业部型优点全有：跨职能部门高度协调、快速适应外界变化、决策分权化，且风险部门设在各事业部内能针对性地及时监督控制本部门风险。",
      "tags": [
        "第二章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173461
    },
    {
      "id": "q_frm_79",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "金融风险的识别与分析包括（）。",
      "options": [
        {
          "key": "A",
          "text": "明确风险的业务类别"
        },
        {
          "key": "B",
          "text": "识别关键风险诱因"
        },
        {
          "key": "C",
          "text": "确定风险事件"
        },
        {
          "key": "D",
          "text": "建立关键风险指标体"
        },
        {
          "key": "E",
          "text": "确定风险敞口"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "explanation": "金融风险的识别与分析包括五项：明确风险的业务类别、识别关键风险诱因、确定风险事件、建立关键风险指标体系、确定风险敞口，五项全选。",
      "tags": [
        "第二章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173471
    },
    {
      "id": "q_frm_80",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "规避策略的应用于（）。",
      "options": [
        {
          "key": "A",
          "text": "信贷风险管理严格的贷款调查、审查、审批和贷后管理制度"
        },
        {
          "key": "B",
          "text": "尽量选择风险小的项目"
        },
        {
          "key": "C",
          "text": "资产结构短期化策略"
        },
        {
          "key": "D",
          "text": "在外汇风险管理中，持有硬货币"
        }
      ],
      "answer": [
        "B",
        "C",
        "D"
      ],
      "explanation": "注：另一份题库参考答案为「在外汇风险管理中；资产结构短期化策略；尽量选择风险小的项目」。",
      "tags": [
        "第二章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173481
    },
    {
      "id": "q_frm_81",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "如果证券市场处于上升时期，市场利率()。",
      "options": [
        {
          "key": "A",
          "text": "下降"
        },
        {
          "key": "B",
          "text": "上升"
        },
        {
          "key": "C",
          "text": "不变"
        },
        {
          "key": "D",
          "text": "不确定"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "证券价格与市场利率反向变动：利率下降时债券等证券的折现率降低、价格上升，市场走强；反之利率上升会压低证券价格。故上升市对应利率下降，记“价涨息跌”。",
      "tags": [
        "第三章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173491
    },
    {
      "id": "q_frm_82",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "下列哪种风险是各类金融风险中最基本的风险（）",
      "options": [
        {
          "key": "A",
          "text": "市场风险"
        },
        {
          "key": "B",
          "text": "信用风险"
        },
        {
          "key": "C",
          "text": "利率风险"
        },
        {
          "key": "D",
          "text": "非系统性风险"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "利率是资金的价格，几乎所有金融资产的定价、银行存贷款利差都受其波动影响，课件亦称利率风险是银行最难对付、最具潜在杀伤性的风险，故为最基本风险；市场、信用风险范围或成因都更具体。",
      "tags": [
        "第三章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173501
    },
    {
      "id": "q_frm_83",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "巴塞尔银行监管委员会把利率风险分为（）",
      "options": [
        {
          "key": "A",
          "text": "重新定价风险"
        },
        {
          "key": "B",
          "text": "基差风险"
        },
        {
          "key": "C",
          "text": "系统性风险"
        },
        {
          "key": "D",
          "text": "选择权风险"
        }
      ],
      "answer": [
        "A",
        "B",
        "D"
      ],
      "explanation": "利率风险分类包括重新定价风险、基差风险、收益率曲线风险和选择权风险（课件另列缺口风险）。系统性风险是按能否分散划分的另一维度，不属于这一清单，故不选C。",
      "tags": [
        "第三章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173511
    },
    {
      "id": "q_frm_84",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "（）风险是最主要的利率风险。",
      "options": [
        {
          "key": "A",
          "text": "缺口风险"
        },
        {
          "key": "B",
          "text": "选择权风险"
        },
        {
          "key": "C",
          "text": "收益率曲线风险"
        },
        {
          "key": "D",
          "text": "重新定价风险"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "重新定价风险源于资产与负债到期日不同（固定利率）或重定价时间不同（浮动利率），课件称其为利率风险最基本、最常见的表现形式，故是最主要的利率风险。",
      "tags": [
        "第三章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173521
    },
    {
      "id": "q_frm_85",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "缺口是（）。",
      "options": [
        {
          "key": "A",
          "text": "利率敏感性负债-利率敏感性资产"
        },
        {
          "key": "B",
          "text": "利率敏感性资产-利率敏感性负债"
        },
        {
          "key": "C",
          "text": "资产-负债"
        },
        {
          "key": "D",
          "text": "负债-资产"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "利率敏感性缺口=利率敏感性资产−利率敏感性负债，只统计一定时期内到期或重新定价的那部分，而非全部资产负债。A把减法方向写反，C、D漏了“利率敏感性”限定。",
      "tags": [
        "第三章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173531
    },
    {
      "id": "q_frm_86",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "银行处于正缺口状态时，随着利率上升，银行的收益（ ）。",
      "options": [
        {
          "key": "A",
          "text": "增加"
        },
        {
          "key": "B",
          "text": "减少"
        },
        {
          "key": "C",
          "text": "先增加后减少"
        },
        {
          "key": "D",
          "text": "先减少后增加"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "正缺口即利率敏感性资产大于负债，利率上升时资产利息收入的增加超过负债利息支出，净利息收入增加。记口诀：正缺口怕降息、喜升息。",
      "tags": [
        "第三章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173541
    },
    {
      "id": "q_frm_87",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "影响利率风险的因素（）。",
      "options": [
        {
          "key": "A",
          "text": "宏观经济环境"
        },
        {
          "key": "B",
          "text": "微观经济主体"
        },
        {
          "key": "C",
          "text": "央行政策"
        },
        {
          "key": "D",
          "text": "价格水平"
        }
      ],
      "answer": [
        "A",
        "C",
        "D"
      ],
      "explanation": "课件列的影响因素有宏观经济环境、央行政策、价格水平、股票和债券市场、国际经济形势。微观经济主体不在清单内，故选A、C、D，属清单范围题。",
      "tags": [
        "第三章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173551
    },
    {
      "id": "q_frm_88",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "金融机构在进行信贷时，存在（）风险。",
      "options": [
        {
          "key": "A",
          "text": "道德风险"
        },
        {
          "key": "B",
          "text": "信用风险"
        },
        {
          "key": "C",
          "text": "逆向选择风险"
        },
        {
          "key": "D",
          "text": "操作风险"
        }
      ],
      "answer": [
        "B",
        "C"
      ],
      "explanation": "信贷中信息不对称使银行事前难以甄别借款人，易招来高风险客户（逆向选择），且借款人可能违约（信用风险）。道德风险是放款后行为问题、操作风险源于内部流程，均非本题所指。",
      "tags": [
        "第三章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173561
    },
    {
      "id": "q_frm_89",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "债券的久期越大（）。",
      "options": [
        {
          "key": "A",
          "text": "风险越大"
        },
        {
          "key": "B",
          "text": "利率变化对债券价格的影响越大"
        },
        {
          "key": "C",
          "text": "风险越小"
        },
        {
          "key": "D",
          "text": "价格对收益率变动的敏感性就越强"
        }
      ],
      "answer": [
        "A",
        "B",
        "D"
      ],
      "explanation": "由ΔP/P=−[D/(1+r)]Δr，久期越大，同等收益率变动引起的价格变动百分比越大，即价格对收益率越敏感、利率风险越大。C方向说反，故选A、B、D。",
      "tags": [
        "第三章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173571
    },
    {
      "id": "q_frm_90",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "凸性越大（）。",
      "options": [
        {
          "key": "A",
          "text": "利率风险越大"
        },
        {
          "key": "B",
          "text": "利率风险越小"
        },
        {
          "key": "C",
          "text": "利率变化对债券价格的影响越大"
        },
        {
          "key": "D",
          "text": "价格对收益率变动的敏感性就越强"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "凸度越大，价格—收益率曲线弯曲越明显：收益率下降时价格涨得更多、上升时跌得更少，对持有者越有利，利率风险越小。这与久期越大风险越大方向相反，别混淆。",
      "tags": [
        "第三章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173581
    },
    {
      "id": "q_frm_91",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "利率敏感性缺口为负，利率增加，则银行净利息收入（）。",
      "options": [
        {
          "key": "A",
          "text": "增加"
        },
        {
          "key": "B",
          "text": "减少"
        },
        {
          "key": "C",
          "text": "不变"
        },
        {
          "key": "D",
          "text": "为0"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "负缺口即利率敏感性资产小于负债，利率上升时利息支出增加的幅度大于利息收入，净利息收入减少。记口诀：负缺口怕升息、喜降息，与正缺口正好相反。",
      "tags": [
        "第三章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173591
    },
    {
      "id": "q_frm_92",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "基差等于（）。",
      "options": [
        {
          "key": "A",
          "text": "现货价格-期货价格"
        },
        {
          "key": "B",
          "text": "期货价格-现货价格"
        },
        {
          "key": "C",
          "text": "现货价格"
        },
        {
          "key": "D",
          "text": "期货价格"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "按本章口径，基差=期货价格−现货价格，基差风险即两者变动不一致带来的风险。A把减法方向写反，C、D只是单个价格而非差额。",
      "tags": [
        "第三章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173601
    },
    {
      "id": "q_frm_93",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "利率互换都存在（）风险。",
      "options": [
        {
          "key": "A",
          "text": "信用风险"
        },
        {
          "key": "B",
          "text": "基础风险"
        },
        {
          "key": "C",
          "text": "经济风险"
        },
        {
          "key": "D",
          "text": "期限风险"
        }
      ],
      "answer": [
        "A",
        "B",
        "D"
      ],
      "explanation": "课件列利率互换的风险为信用风险、基础风险和期限风险：场外交易对手可能违约、双方参照利率变动不一致、期限不匹配都会造成损失。经济风险不在清单内，故不选C。",
      "tags": [
        "第三章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173611
    },
    {
      "id": "q_frm_94",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "多头套期保值通常应用于投资者预期市场利率将要（）。",
      "options": [
        {
          "key": "A",
          "text": "上升"
        },
        {
          "key": "B",
          "text": "下降"
        },
        {
          "key": "C",
          "text": "不变"
        },
        {
          "key": "D",
          "text": "不确定"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "利率期货多头（买入）套期保值适用于预期利率下降、债券价格上升的情形，靠期货多头盈利对冲现货损失；预期利率上升则应用空头保值。记“多头盼降息”。",
      "tags": [
        "第三章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173621
    },
    {
      "id": "q_frm_95",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "有关远期利率协议说法正确的是（ ）。",
      "options": [
        {
          "key": "A",
          "text": "场外交易"
        },
        {
          "key": "B",
          "text": "买方报价"
        },
        {
          "key": "C",
          "text": "报价利率前小后大"
        },
        {
          "key": "D",
          "text": "报价利率中，小的利率是银行买入价，大的是银行卖出价"
        }
      ],
      "answer": [
        "A",
        "C",
        "D"
      ],
      "explanation": "远期利率协议是场外交易，由银行报价而非买方报价；报价前小后大，小的是银行买入价、大的是银行卖出价，如8.05%—8.10%。B把报价主体偷换了，故不选。",
      "tags": [
        "第三章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173631
    },
    {
      "id": "q_frm_96",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "在1*4的远期率协议中，1*4是指（ ）。",
      "options": [
        {
          "key": "A",
          "text": "贷款期限是3个月"
        },
        {
          "key": "B",
          "text": "1个月后开始贷款"
        },
        {
          "key": "C",
          "text": "贷款期限是6个月"
        },
        {
          "key": "D",
          "text": "3个月后贷款"
        }
      ],
      "answer": [
        "A",
        "B"
      ],
      "explanation": "“1×4”读作1对4：1个月后起算（开始贷款），到第4个月结束，贷款期限为4−1=3个月。前一个数字是等待期、两数之差才是期限，C、D均误读。",
      "tags": [
        "第三章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173641
    },
    {
      "id": "q_frm_97",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "下列哪个变量是对债券价格曲线弯曲程度的度量（ ）。",
      "options": [
        {
          "key": "A",
          "text": "利率"
        },
        {
          "key": "B",
          "text": "久期"
        },
        {
          "key": "C",
          "text": "缺口"
        },
        {
          "key": "D",
          "text": "凸度"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "凸度（凸性）是对债券价格—收益率曲线弯曲程度即曲率的度量；久期度量的是价格对利率变动的敏感性（斜率），缺口度量资产负债差额，概念不要串位。",
      "tags": [
        "第三章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173651
    },
    {
      "id": "q_frm_98",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "正收益率曲线表示长期债券的收益率（ ）短期债券的收益率。",
      "options": [
        {
          "key": "A",
          "text": "高于"
        },
        {
          "key": "B",
          "text": "低于"
        },
        {
          "key": "C",
          "text": "等于"
        },
        {
          "key": "D",
          "text": "不确定"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "正收益率曲线即向上倾斜的曲线，期限越长收益率越高，长期债券收益率高于短期债券；向下倾斜的才是反转曲线。看曲线斜率方向即可判断。",
      "tags": [
        "第三章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173661
    },
    {
      "id": "q_frm_99",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "利率风险管理的重点是（ ）。",
      "options": [
        {
          "key": "A",
          "text": "利率风险意识问题"
        },
        {
          "key": "B",
          "text": "金融产品定价问题"
        },
        {
          "key": "C",
          "text": "国家利率政策问题"
        },
        {
          "key": "D",
          "text": "利率风险管理机构问题"
        }
      ],
      "answer": [
        "A",
        "B",
        "D"
      ],
      "explanation": "课件列利率风险管理的重点为利率风险意识、金融产品定价、利率风险管理机构和人员培训问题。国家利率政策是外部环境而非管理重点，故不选C，属清单范围题。",
      "tags": [
        "第三章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173671
    },
    {
      "id": "q_frm_100",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "利率风险管理的方法（）。",
      "options": [
        {
          "key": "A",
          "text": "RAROC"
        },
        {
          "key": "B",
          "text": "表内管理方法"
        },
        {
          "key": "C",
          "text": "VAR"
        },
        {
          "key": "D",
          "text": "表外管理方法"
        }
      ],
      "answer": [
        "B",
        "D"
      ],
      "explanation": "利率风险管理方法分表内管理（如缺口管理、持续期管理，调整资产负债本身）和表外管理（如远期利率协议、互换、期货、期权）。VaR、RAROC是风险度量指标，不是管理方法。",
      "tags": [
        "第三章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173681
    },
    {
      "id": "q_frm_101",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "远期利率协议中，包括（ ）要素。",
      "options": [
        {
          "key": "A",
          "text": "时间"
        },
        {
          "key": "B",
          "text": "买方"
        },
        {
          "key": "C",
          "text": "参照利率"
        },
        {
          "key": "D",
          "text": "合同利率"
        }
      ],
      "answer": [
        "A",
        "C",
        "D"
      ],
      "explanation": "远期利率协议的基本要素是协议（合同）利率、参照利率、本金和期限（时间）。买方是交易主体而非合约要素，故不选B，选A、C、D。",
      "tags": [
        "第三章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173691
    },
    {
      "id": "q_frm_102",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "下列哪种衍生工具存在较大的信用风险（）。",
      "options": [
        {
          "key": "A",
          "text": "远期利率协议"
        },
        {
          "key": "B",
          "text": "利率期货"
        },
        {
          "key": "C",
          "text": "利率期权"
        },
        {
          "key": "D",
          "text": "利率上限"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "远期利率协议是场外交易、无交易所担保和保证金制度，课件明确其缺陷之一是信用风险较大；利率期货在交易所内交易，期权买方风险限于权利金，信用风险相对小。",
      "tags": [
        "第三章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173701
    },
    {
      "id": "q_frm_103",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "利率上限是用来保护（）。",
      "options": [
        {
          "key": "A",
          "text": "固定利率交易"
        },
        {
          "key": "B",
          "text": "浮动利率交易"
        },
        {
          "key": "C",
          "text": "借款人"
        },
        {
          "key": "D",
          "text": "贷款人"
        }
      ],
      "answer": [
        "B",
        "C"
      ],
      "explanation": "利率上限是为拥有浮动利率债务的借款人设计的：参考利率超过上限时卖方向买方支付差额，把借款成本封顶。固定利率交易和贷款人（怕利率下跌）都不是其保护对象。",
      "tags": [
        "第三章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173711
    },
    {
      "id": "q_frm_104",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "麦考莱久期是考察（）。",
      "options": [
        {
          "key": "A",
          "text": "利率对价格变动的敏感程度的指标"
        },
        {
          "key": "B",
          "text": "价格对利率变动的敏感程度的指标"
        },
        {
          "key": "C",
          "text": "利率对收益率变动的敏感程度的指标"
        },
        {
          "key": "D",
          "text": "收益率对利率变动的敏感程度的指标"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "久期反映债券价格对利率（收益率）变动的敏感性，ΔP/P=−[D/(1+r)]Δr，因变量是价格、自变量是利率。A把两者方向颠倒，其余选项偷换了变量。",
      "tags": [
        "第三章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173721
    },
    {
      "id": "q_frm_105",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "当利率敏感性资产小于利率敏感性负债时，金融机构的重定价缺口为（ ）。",
      "options": [
        {
          "key": "A",
          "text": "正"
        },
        {
          "key": "B",
          "text": "负"
        },
        {
          "key": "C",
          "text": "0"
        },
        {
          "key": "D",
          "text": "不确定"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "重定价缺口=利率敏感性资产−利率敏感性负债，资产小于负债时差额为负，即负缺口。先写公式再比大小，符号不会错。",
      "tags": [
        "第三章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173731
    },
    {
      "id": "q_frm_106",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "利率风险的产生取决于两个条件：",
      "options": [
        {
          "key": "A",
          "text": "市场利率发生波动"
        },
        {
          "key": "B",
          "text": "汇率发生波动"
        },
        {
          "key": "C",
          "text": "银行的资产和负债期限不匹配"
        },
        {
          "key": "D",
          "text": "银行的资产和负债期限匹配"
        }
      ],
      "answer": [
        "A",
        "C"
      ],
      "explanation": "课件明确利率风险产生取决于两个条件：市场利率发生波动，且银行资产与负债期限不匹配，两者缺一不可。汇率波动是汇率风险的成因，期限匹配恰恰不会产生该风险。",
      "tags": [
        "第三章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173741
    },
    {
      "id": "q_frm_107",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "下列有关久期的说法正确的是（）",
      "options": [
        {
          "key": "A",
          "text": "当到期收益率为零时，麦考莱久期等于平均到期期限"
        },
        {
          "key": "B",
          "text": "当只有未来一次付款，即到期一次还本付息时，就是等于到期期限"
        },
        {
          "key": "C",
          "text": "当有两次及两次以上未来付息，久期小于到期期限"
        },
        {
          "key": "D",
          "text": "久期是到期收益率的减函数，息票率越高，久期越短"
        },
        {
          "key": "E",
          "text": "债券的到期期限与久期呈负向关系"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "久期性质：收益率为零时久期等于平均到期期限；只有一次付款时等于到期期限；多次付息时小于到期期限；久期是收益率的减函数、息票率越高久期越短。E说反了，期限与久期是正向关系。",
      "tags": [
        "第三章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173751
    },
    {
      "id": "q_frm_108",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "直线的凸度为()",
      "options": [
        {
          "key": "A",
          "text": "1"
        },
        {
          "key": "B",
          "text": "0"
        },
        {
          "key": "C",
          "text": "-1"
        },
        {
          "key": "D",
          "text": "不确定"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "凸度度量价格曲线的弯曲程度，直线没有弯曲，课件明确“直线的凸度为零”。这也是久期（直线近似）需要凸性修正的原因。",
      "tags": [
        "第三章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173761
    },
    {
      "id": "q_frm_109",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "下列有关债券凸性的说法正确的是（）",
      "options": [
        {
          "key": "A",
          "text": "若其他条件相同，到期期限越长，久期越长，凸度越大"
        },
        {
          "key": "B",
          "text": "给定收益率和到期期限，息票率越低，债券凸度越大"
        },
        {
          "key": "C",
          "text": "给定到期收益率和修正久期，息票率越大，凸度越大"
        },
        {
          "key": "D",
          "text": "久期增加时，债券的凸度以增速度增长"
        },
        {
          "key": "E",
          "text": "久期增加时，债券的凸度以一定速度增长"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "凸性特性：期限越长久期越长、凸度越大；给定收益率和期限，息票率越低凸度越大；给定收益率和修正久期，息票率越大凸度越大；久期增加时凸度以增速度增长。E的“一定速度”偷换了“增速度”。",
      "tags": [
        "第三章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173771
    },
    {
      "id": "q_frm_110",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "利率风险管理的必要性有（）",
      "options": [
        {
          "key": "A",
          "text": "利率市场化"
        },
        {
          "key": "B",
          "text": "资产负债管理"
        },
        {
          "key": "C",
          "text": "资本充足率监管"
        },
        {
          "key": "D",
          "text": "官定利率"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "课件列利率风险管理的必要性为利率市场化、资产负债管理和资本充足率监管。官定利率是利率管制状态，恰恰使利率风险不突出，故不选D。",
      "tags": [
        "第三章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173781
    },
    {
      "id": "q_frm_111",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "当久期缺口为正，市场利率上升，银行净利息收入（）",
      "options": [
        {
          "key": "A",
          "text": "增加"
        },
        {
          "key": "B",
          "text": "减少"
        },
        {
          "key": "C",
          "text": "不变"
        },
        {
          "key": "D",
          "text": "为0"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "久期缺口为正时，资产市值对利率更敏感，利率上升使资产价值跌幅大于负债，银行净值（净利息收入）减少，即dE=−(DA−K·DL)A·dr<0。注意与敏感性正缺口喜升息方向相反。",
      "tags": [
        "第三章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173791
    },
    {
      "id": "q_frm_112",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "在FRA中，贷款从哪个时点开始（）",
      "options": [
        {
          "key": "A",
          "text": "交易日"
        },
        {
          "key": "B",
          "text": "起算日"
        },
        {
          "key": "C",
          "text": "确定日"
        },
        {
          "key": "D",
          "text": "结算日"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "远期利率协议时间轴为交易日→起算日→确定日→结算日→到期日，名义贷款从结算日开始计息，确定日只是确定参照利率。别把确定日和结算日混淆。",
      "tags": [
        "第三章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173801
    },
    {
      "id": "q_frm_113",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "市场利率大于合同利率，（）支付利差额",
      "options": [
        {
          "key": "A",
          "text": "买方向卖方"
        },
        {
          "key": "B",
          "text": "卖方向买方"
        },
        {
          "key": "C",
          "text": "银行向客户"
        },
        {
          "key": "D",
          "text": "客户向银行"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "交割额L=(市场参照利率−合同利率)×本金×天数比例，市场利率大于合同利率时L为正，卖方向买方支付利差，补偿买方多付的利息。买方锁定的正是防利率上升。",
      "tags": [
        "第三章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173811
    },
    {
      "id": "q_frm_114",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "市场利率小于合同利率，（）支付利差额",
      "options": [
        {
          "key": "A",
          "text": "买方向卖方"
        },
        {
          "key": "B",
          "text": "卖方向买方"
        },
        {
          "key": "C",
          "text": "银行向客户"
        },
        {
          "key": "D",
          "text": "客户向银行"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "市场利率小于合同利率时，买方实际借款成本低于约定水平，需向卖方支付利差额，方向与上一题正好相反。记：谁占便宜谁付钱，利率低时买方付。",
      "tags": [
        "第三章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173821
    },
    {
      "id": "q_frm_229",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "下列哪个案例存在重新定价风险（ ）",
      "options": [
        {
          "key": "A",
          "text": "美国储贷协会危机"
        },
        {
          "key": "B",
          "text": "97年东南亚金融危机"
        },
        {
          "key": "C",
          "text": "2007年次贷危机"
        },
        {
          "key": "D",
          "text": "巴林银行倒闭"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "美国储贷协会以短期存款支持长期固定利率抵押贷款，利率上升后筹资成本大涨、资产负债期限与利率不匹配，是课件中重新定价风险的典型案例；其余危机成因不同。",
      "tags": [
        "第三章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174981
    },
    {
      "id": "q_frm_230",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "以防范（ ）风险为目标的利率定价机制存在的缺陷会形成利率风险",
      "options": [
        {
          "key": "A",
          "text": "利率风险"
        },
        {
          "key": "B",
          "text": "信用风险"
        },
        {
          "key": "C",
          "text": "市场风险"
        },
        {
          "key": "D",
          "text": "价格风险"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "课件成因分析列有“以防范信用风险为目标的利率定价机制存在的缺陷”：为防违约而定价过高或一刀切，反而形成利率风险。注意目标是信用风险而非利率风险本身。",
      "tags": [
        "第三章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174991
    },
    {
      "id": "q_frm_231",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "给定收益率和到期期限，息票率越低，债券（ ）。",
      "options": [
        {
          "key": "A",
          "text": "久期不变"
        },
        {
          "key": "B",
          "text": "价格越大"
        },
        {
          "key": "C",
          "text": "凸度越小"
        },
        {
          "key": "D",
          "text": "凸度越大"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "给定收益率和到期期限，息票率越低，现金流越集中于到期本金，久期越长、凸度越大。注意与“给定修正久期时息票率越大凸度越大”的条件区分，别记串。",
      "tags": [
        "第三章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396175001
    },
    {
      "id": "q_frm_232",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "当到期收益率为零时，麦考莱久期（ ）",
      "options": [
        {
          "key": "A",
          "text": "等于到期期限"
        },
        {
          "key": "B",
          "text": "小于平均到期期限"
        },
        {
          "key": "C",
          "text": "小于到期期限"
        },
        {
          "key": "D",
          "text": "等于平均到期期限"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "到期收益率为零时折现权重消失，麦考莱久期等于各期付款时间的简单平均，即平均到期期限，而非到期期限本身。D与A只差“平均”二字，是本题陷阱。",
      "tags": [
        "第三章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396175011
    },
    {
      "id": "q_frm_233",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "当只有未来一次付款，即到期一次还本付息时，就是（ ）",
      "options": [
        {
          "key": "A",
          "text": "小于到期期限"
        },
        {
          "key": "B",
          "text": "等于到期期限"
        },
        {
          "key": "C",
          "text": "小于平均到期期限"
        },
        {
          "key": "D",
          "text": "等于平均到期期限"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "只有未来一次付款（到期一次还本付息，如零息债券）时，加权平均时间就是该付款时点，久期等于到期期限；有多次付息时久期才小于到期期限。",
      "tags": [
        "第三章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396175021
    },
    {
      "id": "q_frm_234",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "预期利率下降，商业银行为获得更多收益，将（ ）",
      "options": [
        {
          "key": "A",
          "text": "通过增加敏感性资产或减少敏感性负债"
        },
        {
          "key": "B",
          "text": "将利率敏感性缺口调整为正值"
        },
        {
          "key": "C",
          "text": "将利率敏感性缺口调整为负值"
        },
        {
          "key": "D",
          "text": "通过减少敏感性资产或减少敏感性负债"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "预期利率下降时，负缺口银行利息支出降幅大于收入降幅、净利息收入增加，故应把缺口调整为负值。A、B是预期利率上升时的做法，方向正好相反。",
      "tags": [
        "第三章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396175031
    },
    {
      "id": "q_frm_115",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "汇率风险敞口又称（）。",
      "options": [
        {
          "key": "A",
          "text": "在险价值"
        },
        {
          "key": "B",
          "text": "外汇风险"
        },
        {
          "key": "C",
          "text": "受险部分"
        },
        {
          "key": "D",
          "text": "汇率缺口"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "课件将面临汇率风险的那部分外币资产负债称为风险头寸、敞口或受险部分，故汇率风险敞口又称受险部分。外汇风险是风险本身，在险价值是度量工具，别串位。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173831
    },
    {
      "id": "q_frm_116",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "在单一汇率法下，以现行汇率进行折算的有（）。",
      "options": [
        {
          "key": "A",
          "text": "资产"
        },
        {
          "key": "B",
          "text": "负债"
        },
        {
          "key": "C",
          "text": "所有者权益"
        },
        {
          "key": "D",
          "text": "费用"
        }
      ],
      "answer": [
        "A",
        "B",
        "D"
      ],
      "explanation": "单一汇率法又称现行汇率法或期末汇率法：除所有者权益按历史汇率折算外，资产、负债及费用等项目均按现行汇率折算。记住唯一的例外是所有者权益。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173841
    },
    {
      "id": "q_frm_117",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "对于（）管理人员来说，愿意采取主动进攻性政策。",
      "options": [
        {
          "key": "A",
          "text": "风险厌恶者"
        },
        {
          "key": "B",
          "text": "风险偏好者"
        },
        {
          "key": "C",
          "text": "风险中性者"
        },
        {
          "key": "D",
          "text": "任何投资者"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "风险偏好者愿意为高收益承担汇率波动，倾向主动的进攻性政策；风险厌恶者选低风险的防御性政策，中性者则不刻意追逐风险收益。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173851
    },
    {
      "id": "q_frm_118",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "在企业有外汇应付款时，使用BSI法（ ）。",
      "options": [
        {
          "key": "A",
          "text": "借本币"
        },
        {
          "key": "B",
          "text": "借外币"
        },
        {
          "key": "C",
          "text": "还本币"
        },
        {
          "key": "D",
          "text": "借本币还本币"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "注：另一份题库参考答案为「借本币还本币」。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173861
    },
    {
      "id": "q_frm_119",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "买方期权是为了避免汇率()风险，可购买外汇买方期权。",
      "options": [
        {
          "key": "A",
          "text": "下降"
        },
        {
          "key": "B",
          "text": "上升"
        },
        {
          "key": "C",
          "text": "贬值"
        },
        {
          "key": "D",
          "text": "不变"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "买方期权即看涨期权，赋予按约定汇率买入外汇的权利，汇率上升时行权可锁定较低成本，故防的是汇率上升风险；防下跌应用卖方（看跌）期权。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173871
    },
    {
      "id": "q_frm_120",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "如果某一种货币的交易记录表中，存在着（）不匹配，银行就存在外汇风险。",
      "options": [
        {
          "key": "A",
          "text": "数量"
        },
        {
          "key": "B",
          "text": "币种"
        },
        {
          "key": "C",
          "text": "金额"
        },
        {
          "key": "D",
          "text": "期限"
        }
      ],
      "answer": [
        "C",
        "D"
      ],
      "explanation": "注：另一份题库参考答案为「币种；金额；期限」。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173881
    },
    {
      "id": "q_frm_121",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "汇率风险的成因（）。",
      "options": [
        {
          "key": "A",
          "text": "利率敞口"
        },
        {
          "key": "B",
          "text": "经济主体原因"
        },
        {
          "key": "C",
          "text": "外汇供求变化的因素"
        },
        {
          "key": "D",
          "text": "企业生产经营状况"
        }
      ],
      "answer": [
        "B",
        "C"
      ],
      "explanation": "课件把成因归为影响外汇供求变化的因素与经济主体自身原因（如外币资产负债存在敞口、跨币种交易）两大类。利率敞口是另一类风险，企业经营状况是受影响的结果而非成因清单。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173891
    },
    {
      "id": "q_frm_122",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "汇率风险的影响（）。",
      "options": [
        {
          "key": "A",
          "text": "企业经营战略"
        },
        {
          "key": "B",
          "text": "业务安排"
        },
        {
          "key": "C",
          "text": "会计记账"
        },
        {
          "key": "D",
          "text": "企业信用"
        }
      ],
      "answer": [
        "A",
        "B",
        "D"
      ],
      "explanation": "课件列明汇率风险影响企业经营战略、业务安排和企业信用三方面。会计记账是会计风险的表现环节，不在这份影响清单内，注意清单范围。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173901
    },
    {
      "id": "q_frm_123",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "国际收支逆差意味着（）。",
      "options": [
        {
          "key": "A",
          "text": "外汇供给增加"
        },
        {
          "key": "B",
          "text": "外汇需求增加"
        },
        {
          "key": "C",
          "text": "本币供给增加"
        },
        {
          "key": "D",
          "text": "本币汇率上升"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "国际收支逆差意味着对外支付大于收入，需要更多外汇去弥补缺口，外汇需求增加，进而给本币带来贬值压力；说外汇供给增加或本币升值方向都反了。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173911
    },
    {
      "id": "q_frm_124",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "本国利率上升，本币（）。",
      "options": [
        {
          "key": "A",
          "text": "贬值"
        },
        {
          "key": "B",
          "text": "升值"
        },
        {
          "key": "C",
          "text": "先大后小"
        },
        {
          "key": "D",
          "text": "先小后大"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "注：另一份题库参考答案为「贬值」。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173921
    },
    {
      "id": "q_frm_125",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "汇率风险是由经济主体以（）表示的资产与负债存在“敞口”部分。",
      "options": [
        {
          "key": "A",
          "text": "本币"
        },
        {
          "key": "B",
          "text": "外币"
        },
        {
          "key": "C",
          "text": "可能是本币，也可能是外币"
        },
        {
          "key": "D",
          "text": "不确定"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "汇率风险源于以外币计值的资产与负债存在未抵消的敞口，汇率变动时其本币价值随之变化。本币计值部分不存在这种折算不确定性。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173931
    },
    {
      "id": "q_frm_126",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "当一国货币贬值，会促进本国（）增加。",
      "options": [
        {
          "key": "A",
          "text": "进口"
        },
        {
          "key": "B",
          "text": "进出口都增加"
        },
        {
          "key": "C",
          "text": "进口-出口差额变小"
        },
        {
          "key": "D",
          "text": "出口"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "本币贬值使本国商品以外币表示的价格下降、竞争力增强，从而促进出口增加；同时进口商品变贵，进口一般受抑制，不会进出口都增加。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173941
    },
    {
      "id": "q_frm_127",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "由于外汇汇率变动是企业在将来特定时期的收益发生变化的可能性是（）。",
      "options": [
        {
          "key": "A",
          "text": "交易风险"
        },
        {
          "key": "B",
          "text": "会计风险"
        },
        {
          "key": "C",
          "text": "经济风险"
        },
        {
          "key": "D",
          "text": "外汇买卖风险"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "经济风险是预料之外的汇率波动通过影响生产数量、价格、成本，使企业未来一定时期内收益发生变化的潜在风险。关键词是“将来收益”，区别于已签约的交易风险和账面的会计风险。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173951
    },
    {
      "id": "q_frm_128",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "如果外汇风险敞口为正数，则当外汇对本币的币值下降时，银行将面临外汇()。",
      "options": [
        {
          "key": "A",
          "text": "盈利"
        },
        {
          "key": "B",
          "text": "亏损"
        },
        {
          "key": "C",
          "text": "无影响"
        },
        {
          "key": "D",
          "text": "取决于敞口数值"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "净外汇风险敞口为正数表示外币资产（多头）占优，外币对本币贬值时这部分资产的本币价值缩水，银行面临外汇亏损。记“正敞口怕外币跌”。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173961
    },
    {
      "id": "q_frm_129",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "银行在某一外币上存在的净风险敞口越大，他的潜在的以本币计价的亏损或盈利（ ）。",
      "options": [
        {
          "key": "A",
          "text": "越大"
        },
        {
          "key": "B",
          "text": "越小"
        },
        {
          "key": "C",
          "text": "无影响"
        },
        {
          "key": "D",
          "text": "取决于正负敞口"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "以本币计价的盈亏等于净外汇风险敞口乘以汇率变动值，敞口绝对值越大，同等汇率变动带来的潜在亏损或盈利越大。正负只决定方向，不决定大小。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173971
    },
    {
      "id": "q_frm_130",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "VaR方法假定金金融资产收益率服从于（ ）。",
      "options": [
        {
          "key": "A",
          "text": "泊松分布"
        },
        {
          "key": "B",
          "text": "正态分布"
        },
        {
          "key": "C",
          "text": "离散分布"
        },
        {
          "key": "D",
          "text": "偏态分布"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "课件明确指出，VaR是在险价值，是量化市场风险的重要工具，该方法假定金融资产收益率服从正态分布。泊松、偏态等都不是这一假定。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173981
    },
    {
      "id": "q_frm_131",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "订立保值条款有（ ）。",
      "options": [
        {
          "key": "A",
          "text": "用“一揽子”货币保值"
        },
        {
          "key": "B",
          "text": "用硬货币保值"
        },
        {
          "key": "C",
          "text": "用黄金保值"
        },
        {
          "key": "D",
          "text": "调整价格保值"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "订立保值条款包括用“一揽子”货币保值、用硬货币保值、用黄金保值三类。调整价格保值是单独的内部管理方法，不属于保值条款，别混入清单。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396173991
    },
    {
      "id": "q_frm_132",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "金融交易管理方法（ ）。",
      "options": [
        {
          "key": "A",
          "text": "即期外汇交易"
        },
        {
          "key": "B",
          "text": "远期外汇交易"
        },
        {
          "key": "C",
          "text": "订立保值条款"
        },
        {
          "key": "D",
          "text": "掉期外汇交易"
        }
      ],
      "answer": [
        "A",
        "B",
        "D"
      ],
      "explanation": "金融交易管理方法靠市场交易对冲，包括即期、远期、掉期外汇交易等；订立保值条款属于合同内部管理方法，不是金融交易，属概念串位。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174001
    },
    {
      "id": "q_frm_133",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "对于出口商或债权人来说，当预测计价结算货币汇率趋跌时，应设法（）。",
      "options": [
        {
          "key": "A",
          "text": "提前付汇"
        },
        {
          "key": "B",
          "text": "推后付汇"
        },
        {
          "key": "C",
          "text": "提前收汇"
        },
        {
          "key": "D",
          "text": "推后收汇"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "出口商或债权人将来要收外汇，计价货币趋跌时应提前收汇，赶在贬值前按较高汇率结汇。付汇是进口商、债务人的动作，主体先别弄反。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174011
    },
    {
      "id": "q_frm_134",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "软货币利率（ ）。",
      "options": [
        {
          "key": "A",
          "text": "高"
        },
        {
          "key": "B",
          "text": "低"
        },
        {
          "key": "C",
          "text": "可能高，可能低"
        },
        {
          "key": "D",
          "text": "先高后低"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "软货币有贬值趋势，持有者要求更高利息作为补偿，因此软货币利率通常较高。记“软币高息、硬币低息”，这是综合考虑汇率与利率的常见搭配。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174021
    },
    {
      "id": "q_frm_135",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "硬货币利率（）。",
      "options": [
        {
          "key": "A",
          "text": "高"
        },
        {
          "key": "B",
          "text": "低"
        },
        {
          "key": "C",
          "text": "可能高，可能低"
        },
        {
          "key": "D",
          "text": "先高后低"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "硬货币币值坚挺、有升值预期，借入者愿意接受较低利率，持有者也以升值收益弥补低息，故硬货币利率通常较低，与软货币正好相反。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174031
    },
    {
      "id": "q_frm_136",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "选择计价货币时应遵循（）。",
      "options": [
        {
          "key": "A",
          "text": "“收软付硬”原则"
        },
        {
          "key": "B",
          "text": "“收硬付软”原则"
        },
        {
          "key": "C",
          "text": "进出货币一致原则"
        },
        {
          "key": "D",
          "text": "进出货币不一致原则"
        }
      ],
      "answer": [
        "B",
        "C"
      ],
      "explanation": "选择计价货币遵循“收硬付软”原则：收款用趋升的硬货币、付款用趋跌的软货币；同时进出货币一致可使收支敞口相互抵消。“收软付硬”方向完全反了。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174041
    },
    {
      "id": "q_frm_137",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "汇率风险管理的原则（）。",
      "options": [
        {
          "key": "A",
          "text": "风险最小化原则"
        },
        {
          "key": "B",
          "text": "收益最大化原则"
        },
        {
          "key": "C",
          "text": "全面重视原则"
        },
        {
          "key": "D",
          "text": "管理多样化原则"
        }
      ],
      "answer": [
        "B",
        "C",
        "D"
      ],
      "explanation": "课件列明的汇率风险管理原则是收益最大化、全面重视和管理多样化三项。风险最小化听起来合理，但不在清单内——管理目标是在风险与收益间权衡而非单纯压到最小。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174051
    },
    {
      "id": "q_frm_138",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "采用全面避险的管理战略的企业，属于（）。",
      "options": [
        {
          "key": "A",
          "text": "风险偏好者"
        },
        {
          "key": "B",
          "text": "风险厌恶者"
        },
        {
          "key": "C",
          "text": "风险中性者"
        },
        {
          "key": "D",
          "text": "都有可能"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "全面避险、选择低风险属于消极的防御性战略，对应风险厌恶者；风险偏好者才选择主动进攻、追求高收益。按对风险的态度对号入座即可。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174061
    },
    {
      "id": "q_frm_139",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "会计风险表现的方式（）。",
      "options": [
        {
          "key": "A",
          "text": "流动资产"
        },
        {
          "key": "B",
          "text": "存量"
        },
        {
          "key": "C",
          "text": "长期债务"
        },
        {
          "key": "D",
          "text": "固定资产"
        },
        {
          "key": "E",
          "text": "短期债务"
        }
      ],
      "answer": [
        "B",
        "C",
        "D"
      ],
      "explanation": "课件列明会计风险表现主要有三类：存量会计风险、固定资产会计风险和长期债务会计风险。流动资产、短期债务不在这份三类清单内，注意清单范围。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174071
    },
    {
      "id": "q_frm_140",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "美国某商业银行某日持有的加元外币资产22279万，负债20531万，加元对美元贬值，则（）。",
      "options": [
        {
          "key": "A",
          "text": "银行盈利"
        },
        {
          "key": "B",
          "text": "银行损失"
        },
        {
          "key": "C",
          "text": "可能盈利可能损失"
        },
        {
          "key": "D",
          "text": "盈亏相抵"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "加元资产22279万大于负债20531万，净敞口为正（多头），加元对美元贬值时资产的美元价值缩水超过负债减少，银行遭受损失。先算敞口正负，再看汇率方向。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174081
    },
    {
      "id": "q_frm_141",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "银行为了避免汇率风险，可以（）。",
      "options": [
        {
          "key": "A",
          "text": "外币资产总额同该币种外币负债总额完全匹配"
        },
        {
          "key": "B",
          "text": "购入和售出的这种外币数额完全匹配"
        },
        {
          "key": "C",
          "text": "净外汇敞口风险等于零"
        },
        {
          "key": "D",
          "text": "外币盈亏不相抵"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "避免汇率风险的实质是使该币种净外汇敞口等于零。仅资产负债匹配或仅购售匹配都只堵住一头，另一头仍可能留敞口，净敞口为零才是完整表述。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174091
    },
    {
      "id": "q_frm_142",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "某美国银行拥有德国马克1.6百万风险敞口，现货汇价为USD0.625/DEM1，假设预期马克汇率变动幅度为-0.932%，预期美元汇率变动幅度是0.890%，则以美元计价的马克亏损（ ）。",
      "options": [
        {
          "key": "A",
          "text": "-USD9320"
        },
        {
          "key": "B",
          "text": "USD9320"
        },
        {
          "key": "C",
          "text": "-USD8900"
        },
        {
          "key": "D",
          "text": "USD8900"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "先把敞口折成美元：DEM1.6百万×USD0.625/DEM1＝USD1百万，再乘马克预期变动幅度－0.932％，得－USD9320。美元自身0.890％的变动是干扰项，不要代入。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174101
    },
    {
      "id": "q_frm_143",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "减少经济风险暴露的控制方法有（）。",
      "options": [
        {
          "key": "A",
          "text": "营销战略"
        },
        {
          "key": "B",
          "text": "定价战略"
        },
        {
          "key": "C",
          "text": "促销战略"
        },
        {
          "key": "D",
          "text": "产品战略"
        },
        {
          "key": "E",
          "text": "生产调整战略"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "explanation": "减少经济风险暴露靠经营层面调整：营销战略下含定价、促销、产品等子战略，再加上生产调整战略，五项都在课件清单内，故全选。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174111
    },
    {
      "id": "q_frm_144",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "仅替换与己不利的风险，对己有利的风险留下的金融衍生工具是（）。",
      "options": [
        {
          "key": "A",
          "text": "远期"
        },
        {
          "key": "B",
          "text": "期货"
        },
        {
          "key": "C",
          "text": "期权"
        },
        {
          "key": "D",
          "text": "互换"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "期权买方付费只取得权利、无履约义务，不利时可放弃行权，有利时仍可获益；远期、期货、互换则把未来结果锁定，好坏都得承受。记：期权是“可选择”，其余是“必须履约”。",
      "tags": [
        "第五章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174121
    },
    {
      "id": "q_frm_145",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "金融衍生工具的基本特征（）。",
      "options": [
        {
          "key": "A",
          "text": "跨期性"
        },
        {
          "key": "B",
          "text": "杠杆性"
        },
        {
          "key": "C",
          "text": "确定性"
        },
        {
          "key": "D",
          "text": "高风险性"
        }
      ],
      "answer": [
        "A",
        "B",
        "D"
      ],
      "explanation": "课件基本特征是跨期性、“以小博大”的杠杆性、联动性、不确定性或高风险性。C把“不确定性”偷换成反义的“确定性”，故排除；看到“确定”二字先警惕方向反了。",
      "tags": [
        "第五章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174131
    },
    {
      "id": "q_frm_146",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "多头是指远期合约中同意在将来（ ）标的资产的一方。",
      "options": [
        {
          "key": "A",
          "text": "先卖后买"
        },
        {
          "key": "B",
          "text": "减少"
        },
        {
          "key": "C",
          "text": "卖出"
        },
        {
          "key": "D",
          "text": "购买"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "多头是同意在将来购买标的资产的一方，空头才是将来出售的一方。记方向：多头等于买入、盼涨，空头等于卖出、盼跌，C正好与空头串位。",
      "tags": [
        "第五章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174141
    },
    {
      "id": "q_frm_147",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "S表示基础资产的市场价格，F表示合约价格，当（）时，多头盈利，空头损失；",
      "options": [
        {
          "key": "A",
          "text": "S<F"
        },
        {
          "key": "B",
          "text": "S>F"
        },
        {
          "key": "C",
          "text": "S=F"
        },
        {
          "key": "D",
          "text": "二者无关"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "多头按合约价F买入，市价S高于F时低买而盈利，空头按低于市价的F卖出而损失；S=F时不盈不亏。记多头收益看S-F，大于0才赚。",
      "tags": [
        "第五章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174151
    },
    {
      "id": "q_frm_148",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "下列哪个合约违约风险大（）。",
      "options": [
        {
          "key": "A",
          "text": "远期"
        },
        {
          "key": "B",
          "text": "期货"
        },
        {
          "key": "C",
          "text": "期权"
        },
        {
          "key": "D",
          "text": "互换"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "远期是场外非标准化合约，没有固定场所，也没有履约保证，对方可能无力或不愿履约，违约风险较高；期货有保证金和清算制度兜底。记：越“私人定制”，违约风险越大。",
      "tags": [
        "第五章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174161
    },
    {
      "id": "q_frm_149",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "金融工具包括()。",
      "options": [
        {
          "key": "A",
          "text": "存款"
        },
        {
          "key": "B",
          "text": "基础金融工具"
        },
        {
          "key": "C",
          "text": "衍生金融工具"
        },
        {
          "key": "D",
          "text": "贷款"
        }
      ],
      "answer": [
        "B",
        "C"
      ],
      "explanation": "按课件的顶层分类，金融工具只分基础金融工具和衍生金融工具两类；存款、贷款即便可归入基础工具的具体品种，也不是与两大类并列的类别，属层级串位。",
      "tags": [
        "第五章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174171
    },
    {
      "id": "q_frm_150",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "关于金融远期合约说法正确的是（）。",
      "options": [
        {
          "key": "A",
          "text": "标准化合约"
        },
        {
          "key": "B",
          "text": "场内交易"
        },
        {
          "key": "C",
          "text": "没有固定交易场所"
        },
        {
          "key": "D",
          "text": "没有履约保证"
        }
      ],
      "answer": [
        "C",
        "D"
      ],
      "explanation": "远期是非标准化合约、场外交易，没有固定集中的交易场所，履约也没有保证；A、B正是期货的特征，被串到了远期上。记：远期等于定制加场外加靠信用。",
      "tags": [
        "第五章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174181
    },
    {
      "id": "q_frm_151",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "金融期货实行（）制度。",
      "options": [
        {
          "key": "A",
          "text": "标准化合约"
        },
        {
          "key": "B",
          "text": "场内交易"
        },
        {
          "key": "C",
          "text": "没有固定交易场所"
        },
        {
          "key": "D",
          "text": "没有履约保证"
        }
      ],
      "answer": [
        "A",
        "B"
      ],
      "explanation": "期货采用标准化合约并在交易所场内交易，另有保证金与逐日结算制度；C、D描述的是远期。记对照：期货是“标准加场内”，远期是“定制加场外”。",
      "tags": [
        "第五章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174191
    },
    {
      "id": "q_frm_152",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "只有在到期日那天才可以行使的期权（）。",
      "options": [
        {
          "key": "A",
          "text": "看涨期权"
        },
        {
          "key": "B",
          "text": "看跌期权"
        },
        {
          "key": "C",
          "text": "欧式期权"
        },
        {
          "key": "D",
          "text": "美式期权"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "按行权时限分，欧式期权只有在到期日当天才能行使，美式在有效期内任一交易日都可；看涨、看跌是按买方权利方向分的另一维度，别串位。记欧式“只等到期”。",
      "tags": [
        "第五章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174201
    },
    {
      "id": "q_frm_153",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "看涨期权执行价格越低，期权价值越大，期权费（）。",
      "options": [
        {
          "key": "A",
          "text": "越小"
        },
        {
          "key": "B",
          "text": "越大"
        },
        {
          "key": "C",
          "text": "先大后小"
        },
        {
          "key": "D",
          "text": "先小后大"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "看涨期权是按执行价格买入的权利，执行价格越低买得越便宜，内在价值max(S-K,0)越大，期权费越高。记看涨与执行价反向：执行价低、期权费高。",
      "tags": [
        "第五章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174211
    },
    {
      "id": "q_frm_154",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "基础资产的市场价格越高，看涨期权的价值越大，期权费（）。",
      "options": [
        {
          "key": "A",
          "text": "越小"
        },
        {
          "key": "B",
          "text": "越大"
        },
        {
          "key": "C",
          "text": "先大后小"
        },
        {
          "key": "D",
          "text": "先小后大"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "基础资产市价S越高，看涨期权以较低执行价买入越划算，内在价值max(S-K,0)越大，期权费越高。记看涨与市价同向：市价涨、期权费涨，与执行价的方向正相反。",
      "tags": [
        "第五章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174221
    },
    {
      "id": "q_frm_155",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "衍生金融工具市场微观功能（）。",
      "options": [
        {
          "key": "A",
          "text": "投机"
        },
        {
          "key": "B",
          "text": "价格发现"
        },
        {
          "key": "C",
          "text": "资源配置"
        },
        {
          "key": "D",
          "text": "降低交易成本"
        }
      ],
      "answer": [
        "A",
        "B",
        "D"
      ],
      "explanation": "微观功能包括规避保值、投机、价格发现、降低交易成本，着眼于单个参与者；资源配置属于宏观功能。记微观四项“保值、投机、发现价格、降成本”，C是宏观串位。",
      "tags": [
        "第五章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174231
    },
    {
      "id": "q_frm_156",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "金融期货合约的保证金制度有（）。",
      "options": [
        {
          "key": "A",
          "text": "初始保证金"
        },
        {
          "key": "B",
          "text": "维持保证金"
        },
        {
          "key": "C",
          "text": "变动保证金"
        },
        {
          "key": "D",
          "text": "增加保证金"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "保证金分为初始、维持、变动三种：先交初始保证金，余额下限看维持保证金，跌破维持水平时补足到初始水平的部分叫变动保证金；“增加保证金”只是动作描述，不是正式类别。",
      "tags": [
        "第五章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174241
    },
    {
      "id": "q_frm_157",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "衍生金融工具包括（ ）。",
      "options": [
        {
          "key": "A",
          "text": "远期"
        },
        {
          "key": "B",
          "text": "期货"
        },
        {
          "key": "C",
          "text": "期权"
        },
        {
          "key": "D",
          "text": "互换"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "基本的金融衍生工具就四种：远期、期货、期权、互换，四个选项恰好全在清单内。记四件套“远期、期货、期权、互换”，少选任何一个都不完整。",
      "tags": [
        "第五章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174251
    },
    {
      "id": "q_frm_158",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "金融衍生工具的基本特征（ ）。",
      "options": [
        {
          "key": "A",
          "text": "以小博大"
        },
        {
          "key": "B",
          "text": "高杠杆性"
        },
        {
          "key": "C",
          "text": "风险小"
        },
        {
          "key": "D",
          "text": "收益小"
        }
      ],
      "answer": [
        "A",
        "B"
      ],
      "explanation": "杠杆性就是“以小博大”，用少量保证金撬动大额合约，A、B同指这一特征；杠杆同时放大风险与收益，C“风险小”、D“收益小”的方向都反了。",
      "tags": [
        "第五章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174261
    },
    {
      "id": "q_frm_159",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "用确定性来代替风险的金融衍生工具包括（ ）。",
      "options": [
        {
          "key": "A",
          "text": "远期"
        },
        {
          "key": "B",
          "text": "期货"
        },
        {
          "key": "C",
          "text": "期权"
        },
        {
          "key": "D",
          "text": "互换"
        }
      ],
      "answer": [
        "A",
        "B",
        "D"
      ],
      "explanation": "远期、期货、互换都把未来价格或现金流事先锁定，用确定性来代替风险，好坏结果都得接受；期权保留选择权，只去掉不利风险，故不选。",
      "tags": [
        "第五章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174271
    },
    {
      "id": "q_frm_160",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "衍生金融工具市场宏观功能（ ）。",
      "options": [
        {
          "key": "A",
          "text": "投机"
        },
        {
          "key": "B",
          "text": "容纳社会游资"
        },
        {
          "key": "C",
          "text": "资源配置"
        },
        {
          "key": "D",
          "text": "降低交易成本"
        }
      ],
      "answer": [
        "B",
        "C"
      ],
      "explanation": "宏观功能包括资源配置、降低国家风险、容纳社会游资，着眼于整个市场；投机、降低交易成本属于微观功能。记宏观关键词“配置、国家、游资”。",
      "tags": [
        "第五章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174281
    },
    {
      "id": "q_frm_161",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "利用金融互换，可以管理资产负债组合中的（ ）。",
      "options": [
        {
          "key": "A",
          "text": "利率风险"
        },
        {
          "key": "B",
          "text": "信用风险"
        },
        {
          "key": "C",
          "text": "道德风险"
        },
        {
          "key": "D",
          "text": "汇率风险"
        }
      ],
      "answer": [
        "A",
        "D"
      ],
      "explanation": "互换交换的是利率或货币现金流，课件明确它可管理资产负债组合中的利率风险和汇率风险；信用风险、道德风险不是互换直接对冲的对象。记互换只管“利率加汇率”。",
      "tags": [
        "第五章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174291
    },
    {
      "id": "q_frm_162",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "（）期货市场最主要的功能，也是期货市场产生的最根本原因。",
      "options": [
        {
          "key": "A",
          "text": "价格发现"
        },
        {
          "key": "B",
          "text": "投机"
        },
        {
          "key": "C",
          "text": "套利"
        },
        {
          "key": "D",
          "text": "套期保值"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "课件原话是：套期保值是期货市场最主要的功能，也是期货市场产生的最根本原因；价格发现、投机套利重要但次一级。题干出现“最主要、最根本”就锁定套期保值。",
      "tags": [
        "第五章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174301
    },
    {
      "id": "q_frm_163",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "金融衍生工具都有哪些风险（）。",
      "options": [
        {
          "key": "A",
          "text": "信用风险"
        },
        {
          "key": "B",
          "text": "政策风险"
        },
        {
          "key": "C",
          "text": "市场风险"
        },
        {
          "key": "D",
          "text": "结算风险"
        }
      ],
      "answer": [
        "A",
        "C",
        "D"
      ],
      "explanation": "衍生工具面临对方不履约的信用风险、价格变动带来的市场风险，以及交割清算环节的结算风险；政策风险不在本题所列类型中。记先查“对手、价格、结算”三处。",
      "tags": [
        "第五章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174311
    },
    {
      "id": "q_frm_164",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "期货合约的初始保证金（）。",
      "options": [
        {
          "key": "A",
          "text": "一般占成交额的1%～3%"
        },
        {
          "key": "B",
          "text": "一般占成交额的5%～20%"
        },
        {
          "key": "C",
          "text": "一般占成交额的30%～50%"
        },
        {
          "key": "D",
          "text": "一般占成交额的60%～75%"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "期货合约的初始保证金一般占成交额的5%～20%（维持保证金通常为初始保证金的75%）。",
      "tags": [
        "第五章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174321
    },
    {
      "id": "q_frm_165",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "期权的价值由()组成。",
      "options": [
        {
          "key": "A",
          "text": "外在价值"
        },
        {
          "key": "B",
          "text": "内在价值"
        },
        {
          "key": "C",
          "text": "期限价值"
        },
        {
          "key": "D",
          "text": "时间价值"
        }
      ],
      "answer": [
        "B",
        "D"
      ],
      "explanation": "期权价值等于内在价值加时间价值：内在价值是立即行权能获得的收益，时间价值是距离到期日所剩余的价值；“外在价值”“期限价值”是近义偷换，不是正式构成。",
      "tags": [
        "第五章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174331
    },
    {
      "id": "q_frm_166",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "期货市场的功能（）。",
      "options": [
        {
          "key": "A",
          "text": "套汇"
        },
        {
          "key": "B",
          "text": "套期保值"
        },
        {
          "key": "C",
          "text": "价格发现"
        },
        {
          "key": "D",
          "text": "投机套利"
        }
      ],
      "answer": [
        "B",
        "C",
        "D"
      ],
      "explanation": "期货市场功能有三项：套期保值、价格发现、投机套利；“套汇”是利用汇率差价的交易行为，不在功能清单内，属于形近词干扰。",
      "tags": [
        "第五章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174341
    },
    {
      "id": "q_frm_167",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "在有效期内任一交易日都可以行使的期权（）。",
      "options": [
        {
          "key": "A",
          "text": "看涨期权"
        },
        {
          "key": "B",
          "text": "看跌期权"
        },
        {
          "key": "C",
          "text": "欧式期权"
        },
        {
          "key": "D",
          "text": "美式期权"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "美式期权在有效期内任一交易日都可以行使，欧式只能在到期日行使；看涨、看跌按权利方向划分，与行权时限无关。记美式“随时”，欧式“到期”。",
      "tags": [
        "第五章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174351
    },
    {
      "id": "q_frm_168",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "流动性实质（）",
      "options": [
        {
          "key": "A",
          "text": "以会计成本为代价的支付能力的大小"
        },
        {
          "key": "B",
          "text": "以经济成本为代价的支付能力的大小"
        },
        {
          "key": "C",
          "text": "以机会成本为代价的支付能力的大小"
        },
        {
          "key": "D",
          "text": "以机会成本为代价的收入能力的大小"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "课件原话：流动性实质是一种以机会成本为代价的支付能力的大小。保持流动性要放弃把资金投向更高收益用途的机会，故是机会成本而非会计、经济成本；落点是支付能力，不是收入能力，D后半句偷换。",
      "tags": [
        "第七章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174361
    },
    {
      "id": "q_frm_169",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "流动性包括的要素（）。",
      "options": [
        {
          "key": "A",
          "text": "资金数量"
        },
        {
          "key": "B",
          "text": "时间"
        },
        {
          "key": "C",
          "text": "价格"
        },
        {
          "key": "D",
          "text": "成本"
        }
      ],
      "answer": [
        "A",
        "B",
        "D"
      ],
      "explanation": "流动性三要素是资金数量、成本、时间：能拿到多少资金、付出多大代价、多快拿到，三者缺一不可。价格不是单列要素，它已体现在成本里，故不选C。记“量、价（成本）、时”。",
      "tags": [
        "第七章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174371
    },
    {
      "id": "q_frm_170",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "（）筹措现金的能力有限，主要依靠短期资产满足流动性需要。",
      "options": [
        {
          "key": "A",
          "text": "证券公司"
        },
        {
          "key": "B",
          "text": "保险公司"
        },
        {
          "key": "C",
          "text": "大银行"
        },
        {
          "key": "D",
          "text": "小银行"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "小银行筹措现金的能力有限，难以像大银行那样靠负债从市场借入资金，主要依靠短期资产变现满足流动性需要。大银行正相反，靠负债筹资，别把大小银行记反。",
      "tags": [
        "第七章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174381
    },
    {
      "id": "q_frm_171",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "流动性越强，风险越（）。",
      "options": [
        {
          "key": "A",
          "text": "越大"
        },
        {
          "key": "B",
          "text": "越小"
        },
        {
          "key": "C",
          "text": "可能大可能小"
        },
        {
          "key": "D",
          "text": "不变"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "流动性与风险是反向关系：流动性越强，越能及时、低成本地满足支付和提款，风险越小；流动性越差，风险越大。记“流动性↑、风险↓”。",
      "tags": [
        "第七章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174391
    },
    {
      "id": "q_frm_172",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "商业银行的流动性().",
      "options": [
        {
          "key": "A",
          "text": "货币的流动性"
        },
        {
          "key": "B",
          "text": "资产的流动性"
        },
        {
          "key": "C",
          "text": "负债的流动性"
        },
        {
          "key": "D",
          "text": "风险的流动性"
        }
      ],
      "answer": [
        "B",
        "C"
      ],
      "explanation": "商业银行的流动性表现在两个方面：资产的流动性（资产不发生损失迅速变现）和负债的流动性（以较低成本通过负债获得资金）。货币、风险的流动性都不是这组划分，故选B、C。",
      "tags": [
        "第七章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174401
    },
    {
      "id": "q_frm_173",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "流动性风险的特征（）。",
      "options": [
        {
          "key": "A",
          "text": "客观性"
        },
        {
          "key": "B",
          "text": "确定性"
        },
        {
          "key": "C",
          "text": "扩散性"
        },
        {
          "key": "D",
          "text": "加速性"
        }
      ],
      "answer": [
        "A",
        "C",
        "D"
      ],
      "explanation": "课件列出的流动性风险特征包括客观性、扩散性、加速性（还有可控性、隐蔽性）。风险发生与否、程度如何本就不确定，“确定性”与风险本质相悖，是干扰项。",
      "tags": [
        "第七章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174411
    },
    {
      "id": "q_frm_174",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "流动性风险的作用（）。",
      "options": [
        {
          "key": "A",
          "text": "降低银行借入资金所需支付的风险溢价"
        },
        {
          "key": "B",
          "text": "增进市场信心"
        },
        {
          "key": "C",
          "text": "绩效评估"
        },
        {
          "key": "D",
          "text": "使银行在不利的市场环境下出售其流动性资产，避免资本亏损"
        }
      ],
      "answer": [
        "A",
        "B",
        "D"
      ],
      "explanation": "保持良好流动性的作用包括增进市场信心、保证债权人得到偿付，降低借入资金的风险溢价，并在不利环境下出售流动性资产、避免资本亏损。绩效评估不在此列，故不选C。",
      "tags": [
        "第七章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174421
    },
    {
      "id": "q_frm_175",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "央行实行紧缩的货币政策，下列说法正确的是（）。",
      "options": [
        {
          "key": "A",
          "text": "流动性强"
        },
        {
          "key": "B",
          "text": "存在流动性风险"
        },
        {
          "key": "C",
          "text": "不存在流动性风险"
        },
        {
          "key": "D",
          "text": "流动性差"
        }
      ],
      "answer": [
        "B",
        "D"
      ],
      "explanation": "央行实行紧缩货币政策，市场资金供给减少、融资成本上升，银行流动性变差，更容易出现流动性不足，即存在流动性风险。方向记反就会误选A、C。",
      "tags": [
        "第七章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174431
    },
    {
      "id": "q_frm_176",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "商业银行经营最直接、最经常性的风险来自于（）业务。",
      "options": [
        {
          "key": "A",
          "text": "负债业务"
        },
        {
          "key": "B",
          "text": "资产业务"
        },
        {
          "key": "C",
          "text": "存款业务"
        },
        {
          "key": "D",
          "text": "贴现业务"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "20世纪60年代，商业银行经营最直接、最经常性的风险来自于资产业务，因此当时风险管理侧重资产业务、强调资产流动性。存款、贴现只是具体业务名称，不是课件的概括说法。",
      "tags": [
        "第七章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174441
    },
    {
      "id": "q_frm_177",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "大银行主要不是通过资产，而是通过（）获取为满足流动性所需要的资金。",
      "options": [
        {
          "key": "A",
          "text": "资产"
        },
        {
          "key": "B",
          "text": "负债"
        },
        {
          "key": "C",
          "text": "表外业务"
        },
        {
          "key": "D",
          "text": "表内业务"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "大银行信誉和市场筹资能力强，主要不是通过出售资产，而是通过负债（借入资金）获取满足流动性所需的资金；小银行才主要依靠短期资产，两者正好对照。",
      "tags": [
        "第七章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174451
    },
    {
      "id": "q_frm_178",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "商业贷款理论是指（）。",
      "options": [
        {
          "key": "A",
          "text": "自偿性贷款"
        },
        {
          "key": "B",
          "text": "真实票据作抵押"
        },
        {
          "key": "C",
          "text": "中长期贷款"
        },
        {
          "key": "D",
          "text": "消费贷款"
        }
      ],
      "answer": [
        "A",
        "B"
      ],
      "explanation": "商业贷款理论又称真实票据论、自动偿还贷款理论：只发放短期自偿性贷款，并以真实商业票据作抵押，靠商品周转的销售收入自动清偿。中长期贷款、消费贷款超出其范围。",
      "tags": [
        "第七章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174461
    },
    {
      "id": "q_frm_179",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "下列哪个理论是资产管理理论（）。",
      "options": [
        {
          "key": "A",
          "text": "商业贷款理论"
        },
        {
          "key": "B",
          "text": "转换理论"
        },
        {
          "key": "C",
          "text": "存款理论"
        },
        {
          "key": "D",
          "text": "超货币供给理论"
        }
      ],
      "answer": [
        "A",
        "B",
        "D"
      ],
      "explanation": "资产管理理论包括商业贷款理论、转换理论、预期收入理论、超货币供给理论和资产结构理论。存款理论属于负债管理理论，是概念串位的干扰项，故选A、B、D。",
      "tags": [
        "第七章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174471
    },
    {
      "id": "q_frm_180",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "下列哪个理论是通过金融资产的变现来保证流动性（ ）。",
      "options": [
        {
          "key": "A",
          "text": "商业贷款理论"
        },
        {
          "key": "B",
          "text": "转换理论"
        },
        {
          "key": "C",
          "text": "超货币供给理论"
        },
        {
          "key": "D",
          "text": "资产结构理论"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "转换理论（资产变现理论）认为，只要资产能在存款人提现时随时转换为现金且不受损失，就能维持流动性，关键在金融资产变现。商业贷款理论靠短期自偿，超货币供给讲拓展服务。",
      "tags": [
        "第七章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174481
    },
    {
      "id": "q_frm_181",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "资产结构理论包括（ ）。",
      "options": [
        {
          "key": "A",
          "text": "证券组合"
        },
        {
          "key": "B",
          "text": "世界状态"
        },
        {
          "key": "C",
          "text": "确定性"
        },
        {
          "key": "D",
          "text": "不确定性"
        }
      ],
      "answer": [
        "B",
        "D"
      ],
      "explanation": "资产结构理论的两个关键词是“世界状态”和“不确定性”：未来会出现哪种世界状态并不确定，资产收益随之而变，据此设计资产结构。确定性正好说反，证券组合不是课件列的构成项。",
      "tags": [
        "第七章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174491
    },
    {
      "id": "q_frm_182",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "（ ）是银行最重要的资金来源，是银行各项业务经营活动的基础。。",
      "options": [
        {
          "key": "A",
          "text": "贷款"
        },
        {
          "key": "B",
          "text": "存款"
        },
        {
          "key": "C",
          "text": "资产"
        },
        {
          "key": "D",
          "text": "负债"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "存款是银行最重要的资金来源，是银行各项业务经营活动的基础，存款理论也以此为核心。贷款是资金运用，资产、负债是更宽泛的类别，都不如存款贴合题干原话。",
      "tags": [
        "第七章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174501
    },
    {
      "id": "q_frm_183",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "存贷款比率越大，流动性风险（ ）。",
      "options": [
        {
          "key": "A",
          "text": "越大"
        },
        {
          "key": "B",
          "text": "越小"
        },
        {
          "key": "C",
          "text": "不确定"
        },
        {
          "key": "D",
          "text": "先大后小"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "存贷款比率=贷款/存款，该比率越大，存款中被贷款占用的比例越高，可随时动用的资金越少，流动性越差，流动性风险越大。注意与“流动性越强风险越小”方向一致。",
      "tags": [
        "第七章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174511
    },
    {
      "id": "q_frm_184",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "流动性缺口是指（ ）。",
      "options": [
        {
          "key": "A",
          "text": "资产总和"
        },
        {
          "key": "B",
          "text": "负债总和"
        },
        {
          "key": "C",
          "text": "负债-资产"
        },
        {
          "key": "D",
          "text": "资产-负债"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "流动性缺口指银行组合资产和负债的差额，即资产-负债。缺口为正说明资产需外部资金支持；写成负债-资产方向就反了，故选D。",
      "tags": [
        "第七章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174521
    },
    {
      "id": "q_frm_185",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "当银行的负债大于资产（ ）。",
      "options": [
        {
          "key": "A",
          "text": "资金过剩"
        },
        {
          "key": "B",
          "text": "资金短缺"
        },
        {
          "key": "C",
          "text": "不存在流动性风险"
        },
        {
          "key": "D",
          "text": "流动性较强"
        }
      ],
      "answer": [
        "A",
        "C",
        "D"
      ],
      "explanation": "当银行负债大于资产时，出现资金过剩，不构成流动性风险，流动性较强；反之资产大于负债才需要从外部寻找资金来源。资金短缺是说反的干扰项。",
      "tags": [
        "第七章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174531
    },
    {
      "id": "q_frm_186",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "流动性缺口产生的原因（）。",
      "options": [
        {
          "key": "A",
          "text": "资产和负债之间不匹配的余额"
        },
        {
          "key": "B",
          "text": "资产和负债不断变化"
        },
        {
          "key": "C",
          "text": "资产和负债匹配"
        },
        {
          "key": "D",
          "text": "资产负债没有变化"
        }
      ],
      "answer": [
        "A",
        "B"
      ],
      "explanation": "流动性缺口产生的原因主要有两个：一是资产和负债之间不匹配的余额，二是资产和负债不断变化。C、D把“不匹配、不断变化”改成反义，正是偷换否定方向。",
      "tags": [
        "第七章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174541
    },
    {
      "id": "q_frm_187",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "某商业银行的资产500万，资产加权平均久期为4年，负债为450万，负债加权平均久期3年，根据久期分析法，如果市场利率下降，则其流动性（）。",
      "options": [
        {
          "key": "A",
          "text": "减弱"
        },
        {
          "key": "B",
          "text": "不变"
        },
        {
          "key": "C",
          "text": "增强"
        },
        {
          "key": "D",
          "text": "无法判断"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "久期缺口=4-(450/500)×3=1.3，为正值。市场利率下降时，资产价值增加幅度大于负债价值增加幅度，流动性随之增强；利率上升则相反。",
      "tags": [
        "第七章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174551
    },
    {
      "id": "q_frm_188",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "商业银行将大量的短期负债用于长期贷款最有可能产生（）。",
      "options": [
        {
          "key": "A",
          "text": "流动性风险"
        },
        {
          "key": "B",
          "text": "市场风险"
        },
        {
          "key": "C",
          "text": "声誉风险"
        },
        {
          "key": "D",
          "text": "信用风险"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "大量短期负债用于长期贷款是典型的期限错配：负债到期要偿付，长期贷款却收不回来，银行容易无力支付，产生流动性风险。这是流动性风险而非信用、市场或声誉风险。",
      "tags": [
        "第七章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174561
    },
    {
      "id": "q_frm_189",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "下列商业银行资产中，通常最具流动性的资产是（）。",
      "options": [
        {
          "key": "A",
          "text": "抵押给第三方的资产"
        },
        {
          "key": "B",
          "text": "同业拆借"
        },
        {
          "key": "C",
          "text": "国债"
        },
        {
          "key": "D",
          "text": "股票"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "国债信用等级高、市场活跃，能迅速低成本变现，通常最具流动性，课件也把短期政府债券列入流动性资产。抵押给第三方的资产已受限，股票价格波动大，都不如国债。",
      "tags": [
        "第七章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174571
    },
    {
      "id": "q_frm_190",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "净流动资产是指（）。",
      "options": [
        {
          "key": "A",
          "text": "银行非流动性资产和不稳定负债之间的差值"
        },
        {
          "key": "B",
          "text": "银行流动性资产和稳定负债之间的差值"
        },
        {
          "key": "C",
          "text": "银行流动性资产和不稳定负债之间的差值"
        },
        {
          "key": "D",
          "text": "银行非流动性资产和稳定负债之间的差值"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "净流动资产就是银行流动性资产和不稳定负债之间的差值，看流动性资产能否覆盖随时可能流出的不稳定负债。A、D把流动性资产偷换成非流动性资产，B把不稳定偷换成稳定。",
      "tags": [
        "第七章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174581
    },
    {
      "id": "q_frm_235",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "下列哪个是流动性风险的特有特征（ ）。",
      "options": [
        {
          "key": "A",
          "text": "客观性"
        },
        {
          "key": "B",
          "text": "确定性"
        },
        {
          "key": "C",
          "text": "扩散性"
        },
        {
          "key": "D",
          "text": "加速性"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "加速性是流动性风险的特有特征：一旦出现流动性不足，提款和融资困难会迅速放大、自我加速，形成挤兑式恶化。客观性、扩散性是多种金融风险共有的，确定性根本不成立。",
      "tags": [
        "第七章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396175041
    },
    {
      "id": "q_frm_236",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "小银行主要不是通过资产，而是通过（ ）获取为满足流动性所需要的资金。",
      "options": [
        {
          "key": "A",
          "text": "短期资产"
        },
        {
          "key": "B",
          "text": "负债"
        },
        {
          "key": "C",
          "text": "长期资产"
        },
        {
          "key": "D",
          "text": "表内业务"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "小银行筹措现金的能力有限，主要依靠短期资产变现来满足流动性需要，这是与大银行靠负债筹资的对照点。长期资产变现慢，负债筹资是小银行的短板，故选短期资产。",
      "tags": [
        "第七章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396175051
    },
    {
      "id": "q_frm_237",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "根据历史数据研究，剩余资本金额与总资产之比小于（ ）时，对商业银行的流动性风险是一个预警。",
      "options": [
        {
          "key": "A",
          "text": "1%～3%"
        },
        {
          "key": "B",
          "text": "3%～5%"
        },
        {
          "key": "C",
          "text": "5%～8%"
        },
        {
          "key": "D",
          "text": "8%～10%"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "根据历史数据研究，流动性剩余额与总资产之比小于3%～5%时，对商业银行的流动性风险是一个预警。剩余额太薄，缓冲不足；记准这个3%～5%的区间，别与资本充足率混淆。",
      "tags": [
        "第七章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396175061
    },
    {
      "id": "q_frm_238",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "下列关于现金流分析的说法，不正确的是（ ）。",
      "options": [
        {
          "key": "A",
          "text": "现金流分析有助于真实、准确地反映商业银行在未来短期内的流动性状况"
        },
        {
          "key": "B",
          "text": "根据历史数据研究，流动性剩余额与总资产之比小于3%～5%时，对商业银行的流动性风险是一个预警"
        },
        {
          "key": "C",
          "text": "商业银行的规模越大，业务越复杂，现金流分析的可信赖越强"
        },
        {
          "key": "D",
          "text": "应当将商业银行的流动性“剩余”或“赤字”与融资需求在不同的时间段内进行比较，以合理预估商业银行的流动性需求"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "本题选不正确的。银行规模越大、业务越复杂，现金流入流出越难预测，现金流分析的可信赖程度越弱，C说反了。其余关于短期流动性状况、3%～5%预警、分时段比较的说法都成立。",
      "tags": [
        "第七章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396175071
    },
    {
      "id": "q_frm_239",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "商业银行进行资产负债综合管理应遵循（ ）原则。",
      "options": [
        {
          "key": "A",
          "text": "规模对称原则"
        },
        {
          "key": "B",
          "text": "结构对称原则"
        },
        {
          "key": "C",
          "text": "资产分散原则"
        },
        {
          "key": "D",
          "text": "目标互补原则"
        },
        {
          "key": "E",
          "text": "速度对称原则"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "explanation": "资产负债综合管理应遵循五个原则：规模对称、结构对称、速度对称、目标互补、资产分散。五项全在课件清单内，记“三对称＋互补＋分散”，故全选。",
      "tags": [
        "第七章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396175081
    },
    {
      "id": "q_frm_191",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "下列哪些金融衍生工具存在信用风险（）",
      "options": [
        {
          "key": "A",
          "text": "远期合约"
        },
        {
          "key": "B",
          "text": "期货合约"
        },
        {
          "key": "C",
          "text": "期权合约"
        },
        {
          "key": "D",
          "text": "互换合约"
        }
      ],
      "answer": [
        "A",
        "D"
      ],
      "explanation": "远期和互换多为场外双边合约，没有清算所担保，对手到期不履约就直接造成损失，信用风险明显。期货、期权经交易所清算并缴保证金、逐日结算，对手信用风险被清算机制隔离。记：场外双边怕对手，场内清算有隔离。",
      "tags": [
        "第八章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174591
    },
    {
      "id": "q_frm_192",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "下列哪些风险属于信用风险（）",
      "options": [
        {
          "key": "A",
          "text": "信用等级变化"
        },
        {
          "key": "B",
          "text": "借款人不按时还本付息"
        },
        {
          "key": "C",
          "text": "存款人提前提现"
        },
        {
          "key": "D",
          "text": "交易对手违约"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "现代信用风险不只看违约：信用等级变动会改变债务市值，借款人不还本付息、交易对手违约是直接违约；广义口径下存款人大量提前提现形成挤兑也属负债业务的信用风险，故四项全选。",
      "tags": [
        "第八章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174601
    },
    {
      "id": "q_frm_193",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "下列哪种风险被称为信贷风险（）",
      "options": [
        {
          "key": "A",
          "text": "信用风险"
        },
        {
          "key": "B",
          "text": "广义的信用风险"
        },
        {
          "key": "C",
          "text": "广义或狭义的信用风险"
        },
        {
          "key": "D",
          "text": "狭义的信用风险"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "狭义信用风险只盯信贷领域，即借款人不按约还本付息，所以又叫信贷风险；广义的还包括任何合同一方不履约、信用等级变动等，范围大得多，不能混称。记：狭义等于信贷。",
      "tags": [
        "第八章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174611
    },
    {
      "id": "q_frm_194",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "贷款越分散，信用风险越（）。",
      "options": [
        {
          "key": "A",
          "text": "大"
        },
        {
          "key": "B",
          "text": "小"
        },
        {
          "key": "C",
          "text": "先大后小"
        },
        {
          "key": "D",
          "text": "先小后大"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "贷款集中程度与信用风险正相关：越集中于少数客户或行业，单个违约的冲击越大；越分散，单个违约被组合摊薄，风险越小。这正是分散化原则，方向不要记反。",
      "tags": [
        "第八章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174621
    },
    {
      "id": "q_frm_195",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "下列哪些风险概率分布的可偏性，明显不服从正态分布，而是向左倾斜，在左侧呈现厚尾特征。（）",
      "options": [
        {
          "key": "A",
          "text": "信用风险"
        },
        {
          "key": "B",
          "text": "流动性风险"
        },
        {
          "key": "C",
          "text": "利率风险"
        },
        {
          "key": "D",
          "text": "操作风险"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "违约是小概率事件，但一旦发生损失远大于利息收益，收益与损失不对称，使信用风险分布明显偏离正态、向左倾斜并在左侧呈厚尾。市场类风险的分布则大致对称、呈钟形。",
      "tags": [
        "第八章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174631
    },
    {
      "id": "q_frm_196",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "信用风险的来源().",
      "options": [
        {
          "key": "A",
          "text": "违约风险"
        },
        {
          "key": "B",
          "text": "追偿风险"
        },
        {
          "key": "C",
          "text": "敞口风险"
        },
        {
          "key": "D",
          "text": "利率变化"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "课件把信用风险来源分为三项：违约风险、追偿风险（抵押物、第三方担保、法律风险）和敞口风险。利率变化属于市场风险的来源，不在这张清单里。记：违约、追偿、敞口。",
      "tags": [
        "第八章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174641
    },
    {
      "id": "q_frm_197",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "信用风险的类型（）。",
      "options": [
        {
          "key": "A",
          "text": "违约风险"
        },
        {
          "key": "B",
          "text": "收入风险"
        },
        {
          "key": "C",
          "text": "市场风险"
        },
        {
          "key": "D",
          "text": "购买力风险"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "信用风险的类型共四项：违约风险、收入风险、市场风险、购买力风险，四项都在清单内。这里的市场风险是信用风险的一个类型，别因为和独立的市场风险大类同名就漏选。",
      "tags": [
        "第八章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174651
    },
    {
      "id": "q_frm_198",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "信用风险的影响因素（）。",
      "options": [
        {
          "key": "A",
          "text": "借贷金额"
        },
        {
          "key": "B",
          "text": "借款人的信用程度"
        },
        {
          "key": "C",
          "text": "贷款的集中程度"
        },
        {
          "key": "D",
          "text": "表外业务发展程度"
        }
      ],
      "answer": [
        "B",
        "C",
        "D"
      ],
      "explanation": "课件列出的影响因素只有三项：借款人的信用程度、贷款的集中程度、表外业务发展程度。借贷金额听起来相关，但不在这张清单内，是清单范围陷阱，不要凭直觉加选。",
      "tags": [
        "第八章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174661
    },
    {
      "id": "q_frm_199",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "信用风险的特征（）。",
      "options": [
        {
          "key": "A",
          "text": "非系统性"
        },
        {
          "key": "B",
          "text": "信用风险数据可得性"
        },
        {
          "key": "C",
          "text": "风险概率分布的可偏性"
        },
        {
          "key": "D",
          "text": "信用悖论现象"
        }
      ],
      "answer": [
        "A",
        "C",
        "D"
      ],
      "explanation": "特征包括非系统性、风险概率分布的可偏性、信用悖论现象；第四项是信用风险数据获取的困难性，选项写成“数据可得性”正好说反了，所以不能选。记：数据是难得，不是可得。",
      "tags": [
        "第八章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174671
    },
    {
      "id": "q_frm_200",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "下列哪种信用风险度量方法选择具有丰富经验的信贷人员（）。",
      "options": [
        {
          "key": "A",
          "text": "信用评级方法"
        },
        {
          "key": "B",
          "text": "专家系统"
        },
        {
          "key": "C",
          "text": "信用评分方法"
        },
        {
          "key": "D",
          "text": "矩阵法"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "专家系统是最古老的信用分析方法，最大特征是信贷决策权掌握在经过长期训练、具有丰富经验的信贷人员手中，由他们判断是否贷款。评级、评分靠等级和模型，不是靠专家经验。",
      "tags": [
        "第八章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174681
    },
    {
      "id": "q_frm_201",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "Z值越小，信用风险就越（）。",
      "options": [
        {
          "key": "A",
          "text": "越小"
        },
        {
          "key": "B",
          "text": "越大"
        },
        {
          "key": "C",
          "text": "先大后小"
        },
        {
          "key": "D",
          "text": "先小后大"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "Z值是资信评分：Z越大资信越好、风险越小；Z越小财务状况越差，违约和破产的可能性越大，信用风险越大。记成“Z高分好，Z低分险”，方向别反。",
      "tags": [
        "第八章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174691
    },
    {
      "id": "q_frm_202",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "Z值在（）范围内，处于“灰色区域”。",
      "options": [
        {
          "key": "A",
          "text": "Z≥2.675"
        },
        {
          "key": "B",
          "text": "1.81≤Z<2.675"
        },
        {
          "key": "C",
          "text": "Z<2.675"
        },
        {
          "key": "D",
          "text": "Z<1.81"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "临界值是1.81和2.675：1.81≤Z<2.675为灰色区域，财务状况极不稳定；Z≥2.675是非违约组，Z<1.81则潜伏破产危机。选项C把灰色区和危机区混在一起了。",
      "tags": [
        "第八章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174701
    },
    {
      "id": "q_frm_203",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "专家系统中的“5C”是指（）。",
      "options": [
        {
          "key": "A",
          "text": "品德与声望"
        },
        {
          "key": "B",
          "text": "资格与能力"
        },
        {
          "key": "C",
          "text": "资金实力"
        },
        {
          "key": "D",
          "text": "担保"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "5C是品德与声望、资格与能力、资金实力、担保、经营条件或商业周期，选项中的四项都在内，故全选。注意第五个C是经营条件，不是CAMEL里的资本充足性等项目。",
      "tags": [
        "第八章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174711
    },
    {
      "id": "q_frm_204",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "骆驼（CAMEL）分析系统是指（）。",
      "options": [
        {
          "key": "A",
          "text": "资本充足性"
        },
        {
          "key": "B",
          "text": "资产质量"
        },
        {
          "key": "C",
          "text": "盈利水平"
        },
        {
          "key": "D",
          "text": "担保物"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "CAMEL五项是资本充足性、资产质量、管理水平、盈利水平、流动性，选项前三项在内。担保物是5C中的担保，串到骆驼系统里了，不能选。记：骆驼看银行自身五项。",
      "tags": [
        "第八章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174721
    },
    {
      "id": "q_frm_205",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "下列哪种金融风险概率分布会出现厚尾现象（ ）。",
      "options": [
        {
          "key": "A",
          "text": "信用风险"
        },
        {
          "key": "B",
          "text": "市场风险"
        },
        {
          "key": "C",
          "text": "操作风险"
        },
        {
          "key": "D",
          "text": "流动性风险"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "信用风险因违约小概率、损失远大于收益而分布左偏、左侧厚尾；市场风险的分布大致正态对称。厚尾、可偏是信用风险的标志性特征，看到就锁定它。",
      "tags": [
        "第八章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174731
    },
    {
      "id": "q_frm_206",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "信用度量制（CM）模型又称为（ ）。",
      "options": [
        {
          "key": "A",
          "text": "VAR模型"
        },
        {
          "key": "B",
          "text": "违约模型"
        },
        {
          "key": "C",
          "text": "盯市模型"
        },
        {
          "key": "D",
          "text": "信用监控模型"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "信用度量制CM模型考虑信用等级转移带来的市值变化，得到预期价值及其变化，所以是盯市模型。违约模型是C+，信用监控模型是KMV，三者别串位。记：CM盯市。",
      "tags": [
        "第八章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174741
    },
    {
      "id": "q_frm_207",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "CM模型取决于（ ）。",
      "options": [
        {
          "key": "A",
          "text": "借款人的信用评级"
        },
        {
          "key": "B",
          "text": "评级转移矩阵"
        },
        {
          "key": "C",
          "text": "信用风险大小"
        },
        {
          "key": "D",
          "text": "违约贷款回收率"
        }
      ],
      "answer": [
        "A",
        "B",
        "D"
      ],
      "explanation": "CM模型用借款人的信用评级、评级转移矩阵和违约贷款回收率，算出贷款的市场价值与标准差。“信用风险大小”是它要度量的结果，不是输入条件，故不选。",
      "tags": [
        "第八章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174751
    },
    {
      "id": "q_frm_208",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "C+模型又称为（ ）。",
      "options": [
        {
          "key": "A",
          "text": "VAR模型"
        },
        {
          "key": "B",
          "text": "违约模型"
        },
        {
          "key": "C",
          "text": "盯市模型"
        },
        {
          "key": "D",
          "text": "信用监控模型"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "C+模型源于财产保险精算思想，只考虑违约或不违约两种状态，度量预期与非预期损失，所以叫违约模型；盯市模型是CM，信用监控模型是KMV。记：C+只问违不违约。",
      "tags": [
        "第八章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174761
    },
    {
      "id": "q_frm_209",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "下列哪个模型利用期权定价理论（ ）。",
      "options": [
        {
          "key": "A",
          "text": "KMV模型"
        },
        {
          "key": "B",
          "text": "违约模型"
        },
        {
          "key": "C",
          "text": "盯市模型"
        },
        {
          "key": "D",
          "text": "信用监控模型"
        }
      ],
      "answer": [
        "A",
        "D"
      ],
      "explanation": "KMV就是信用监控模型，是同一模型的两个名称，它利用期权定价理论，把企业违约看作行使看跌期权来测预期违约频率。违约模型（C+）和盯市模型（CM）不用期权定价。",
      "tags": [
        "第八章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174771
    },
    {
      "id": "q_frm_210",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "Z值在（）范围内，企业资信状况最好”。",
      "options": [
        {
          "key": "A",
          "text": "Z≥2.675"
        },
        {
          "key": "B",
          "text": "1.81≤Z<2.675"
        },
        {
          "key": "C",
          "text": "Z<2.675"
        },
        {
          "key": "D",
          "text": "Z<1.81"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "Z≥2.675时借款人划入非违约组，财务状况良好、破产可能性小，资信最好；灰色区域是1.81≤Z<2.675，Z<1.81则潜伏破产危机。记：2.675以上是安全区。",
      "tags": [
        "第八章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174781
    },
    {
      "id": "q_frm_211",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "由于外汇汇率发生意外变动而引起企业未来收益发生变化的一种潜在的风险属于外汇风险中的()",
      "options": [
        {
          "key": "A",
          "text": "税收风险"
        },
        {
          "key": "B",
          "text": "交易风险"
        },
        {
          "key": "C",
          "text": "经济风险"
        },
        {
          "key": "D",
          "text": "会计风险"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "经济风险指因预料之外的汇率变动，通过影响企业的生产、销售、成本而使未来收益发生变化的潜在风险。抓住“未来收益”和“潜在”两个词，与交易、会计风险区分。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174791
    },
    {
      "id": "q_frm_212",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "外汇风险中最常见，也是最容易被人们理解的外汇风险是()",
      "options": [
        {
          "key": "A",
          "text": "交易风险"
        },
        {
          "key": "B",
          "text": "会计风险"
        },
        {
          "key": "C",
          "text": "经济风险"
        },
        {
          "key": "D",
          "text": "统计风险"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "交易风险来自已签约的外币应收应付款在结算时因汇率波动产生的损益，日常进出口、借贷中最常遇到，也最容易理解，故称最常见。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174801
    },
    {
      "id": "q_frm_213",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "企业面临的外汇风险没有()",
      "options": [
        {
          "key": "A",
          "text": "交易风险"
        },
        {
          "key": "B",
          "text": "统计风险"
        },
        {
          "key": "C",
          "text": "经济风险"
        },
        {
          "key": "D",
          "text": "会计风险"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "企业面临的外汇风险主要是交易风险、会计风险和经济风险三类，没有“统计风险”这一类。题干带否定词“没有”，选不属于三类之外的那项。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174811
    },
    {
      "id": "q_frm_214",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "外汇风险中的会计风险又称()",
      "options": [
        {
          "key": "A",
          "text": "经济风险"
        },
        {
          "key": "B",
          "text": "流量风险"
        },
        {
          "key": "C",
          "text": "统计风险"
        },
        {
          "key": "D",
          "text": "折算风险"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "会计风险是报表折算时因汇率波动产生账面损益的风险，又称折算风险。流量、统计都不是它的别名；经济风险则是影响未来收益的另一类。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174821
    },
    {
      "id": "q_frm_215",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "预期外汇汇率将要下降时，为防范外汇风险，()",
      "options": [
        {
          "key": "A",
          "text": "出口商应推迟收汇，进口商应提前付汇"
        },
        {
          "key": "B",
          "text": "出口商应提前收汇，进口商也应提前付汇"
        },
        {
          "key": "C",
          "text": "出口商应推迟收汇，进口商也应推迟付汇"
        },
        {
          "key": "D",
          "text": "出口商应提前收汇，进口商应推迟付汇"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "外汇汇率将下降时，出口商应提前收汇以免收款贬值，进口商应推迟付汇以便将来用更少本币买外汇。口诀：外币趋跌，收早付晚。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174831
    },
    {
      "id": "q_frm_216",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "会计风险是指因汇率波动而引起下列哪种变化的风险()。",
      "options": [
        {
          "key": "A",
          "text": "资产负债表中外汇项目"
        },
        {
          "key": "B",
          "text": "企业潜在经济收益"
        },
        {
          "key": "C",
          "text": "应付未付债务价值"
        },
        {
          "key": "D",
          "text": "应收未收债权价值"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "会计风险针对资产负债表：功能货币转换为记账货币时，外汇项目因汇率波动产生账面损益。潜在经济收益是经济风险，应收应付价值变化偏交易风险。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174841
    },
    {
      "id": "q_frm_217",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "预期外汇汇率将要上升时，为防范外汇风险，()",
      "options": [
        {
          "key": "A",
          "text": "出口商应推迟收汇，进口商应提前付汇"
        },
        {
          "key": "B",
          "text": "出口商应推迟收汇，进口商也应推迟付汇"
        },
        {
          "key": "C",
          "text": "出口商应提前收汇，进口商也应提前付汇"
        },
        {
          "key": "D",
          "text": "出口商应提前收汇，进口商应推迟付汇"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "外汇汇率将上升时，出口商推迟收汇可多得本币，进口商提前付汇可避开将来更贵的外汇。口诀：外币趋升，收晚付早，与趋跌时正好相反。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174851
    },
    {
      "id": "q_frm_218",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "下列不属于外汇风险构成要素的是()",
      "options": [
        {
          "key": "A",
          "text": "外币"
        },
        {
          "key": "B",
          "text": "本币"
        },
        {
          "key": "C",
          "text": "地点"
        },
        {
          "key": "D",
          "text": "时间"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "外汇风险构成离不开外币、本币和时间（从签约到结算的时间差使汇率有机会变动）。地点不是构成要素，题干问“不属于”，选地点。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174861
    },
    {
      "id": "q_frm_219",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "出口合同的外汇保值条款的一种形式包括()。",
      "options": [
        {
          "key": "A",
          "text": "以硬币计价，以软币支付"
        },
        {
          "key": "B",
          "text": "支付日按软币对硬币贬值幅度，对原货价进行调整"
        },
        {
          "key": "C",
          "text": "签约时确定该软币与另一较硬货币的比价"
        },
        {
          "key": "D",
          "text": "以软币计价，以软币支付"
        }
      ],
      "answer": [
        "A",
        "B"
      ],
      "explanation": "出口保值条款的核心是以硬币计价、软币支付，支付日再按软币对硬币的贬值幅度调整原货价，使出口商实际收入不受软币贬值侵蚀。软币计价又软币支付等于没有保值。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174871
    },
    {
      "id": "q_frm_220",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "应付外币账款中运用 BSI 法的程序是()。",
      "options": [
        {
          "key": "A",
          "text": "把外币进行投资"
        },
        {
          "key": "B",
          "text": "先借本币"
        },
        {
          "key": "C",
          "text": "把本币换成外币"
        },
        {
          "key": "D",
          "text": "先借外币"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "应付外币账款用BSI法：先借本币（Borrow），即期换成外币（Spot），再用外币投资（Invest），到期以投资回收的外币付账。借外币是应收款情形的做法，主体别串。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174881
    },
    {
      "id": "q_frm_221",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "在外汇风险管理中，对会计风险的管理，涉及折算汇率的选择。通常，可以选择的汇率有()",
      "options": [
        {
          "key": "A",
          "text": "平均汇率"
        },
        {
          "key": "B",
          "text": "历史汇率"
        },
        {
          "key": "C",
          "text": "货币与非货币法"
        },
        {
          "key": "D",
          "text": "现行汇率"
        },
        {
          "key": "E",
          "text": "流动与非流动法"
        }
      ],
      "answer": [
        "A",
        "B",
        "D"
      ],
      "explanation": "会计风险管理中可选择的折算汇率有平均汇率、历史汇率和现行汇率。货币与非货币法、流动与非流动法是折算方法而非汇率种类，属概念串位。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174891
    },
    {
      "id": "q_frm_222",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "外汇风险的构成要素有()",
      "options": [
        {
          "key": "A",
          "text": "本币"
        },
        {
          "key": "B",
          "text": "汇率变化"
        },
        {
          "key": "C",
          "text": "外币"
        },
        {
          "key": "D",
          "text": "外汇头寸暴露"
        },
        {
          "key": "E",
          "text": "时间"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "explanation": "外汇风险的构成要素包括本币、外币、汇率变化、外汇头寸暴露和时间：有外币头寸暴露在外、经过一段时间、汇率发生变动，才会产生以本币衡量的损益，五项全选。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174901
    },
    {
      "id": "q_frm_223",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "应收外币账款中运用 BSI 法的程序是()。",
      "options": [
        {
          "key": "A",
          "text": "先借本币"
        },
        {
          "key": "B",
          "text": "先借外币"
        },
        {
          "key": "C",
          "text": "把本币进行投资"
        },
        {
          "key": "D",
          "text": "把外币换成本币"
        }
      ],
      "answer": [
        "B",
        "C",
        "D"
      ],
      "explanation": "应收外币账款用BSI法：先借外币（Borrow），即期换成本币（Spot），再用本币投资（Invest），到期以收回的外币偿还借款。借本币是应付款情形的做法。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174911
    },
    {
      "id": "q_frm_224",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "在外汇风险管理中，跨国公司和涉外企业对经济风险管理的具体措施有()",
      "options": [
        {
          "key": "A",
          "text": "分散经营策略"
        },
        {
          "key": "B",
          "text": "市场策略"
        },
        {
          "key": "C",
          "text": "集中经营策略"
        },
        {
          "key": "D",
          "text": "融资策略"
        },
        {
          "key": "E",
          "text": "生产策略"
        }
      ],
      "answer": [
        "A",
        "B",
        "D",
        "E"
      ],
      "explanation": "经济风险管理靠经营与财务布局：分散经营、市场、融资和生产策略都能降低单一货币波动的冲击。集中经营会放大暴露，与分散化方向相反，故不选。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174921
    },
    {
      "id": "q_frm_225",
      "subjectId": "sub_frm",
      "type": "multiple",
      "stem": "在外汇风险管理中，会计风险管理的目的是尽量减少企业的会计性暴露净头寸。实现这一目的的手段主要有()",
      "options": [
        {
          "key": "A",
          "text": "财政手段"
        },
        {
          "key": "B",
          "text": "分散化手段"
        },
        {
          "key": "C",
          "text": "金融手段"
        },
        {
          "key": "D",
          "text": "集中化手段"
        },
        {
          "key": "E",
          "text": "行政手段"
        }
      ],
      "answer": [
        "B",
        "C"
      ],
      "explanation": "减少会计性暴露净头寸主要靠分散化手段（在不同币种、地区间平衡头寸）和金融手段（如远期、外汇合约对冲折算损益）。财政、行政、集中化都不在此列。",
      "tags": [
        "第四章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174931
    },
    {
      "id": "q_frm_226",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "S 表示基础资产的市场价格，F 表示合约价格，当()时，多头损失，空头盈利;",
      "options": [
        {
          "key": "A",
          "text": "S=F"
        },
        {
          "key": "B",
          "text": "S<F"
        },
        {
          "key": "C",
          "text": "S>F"
        },
        {
          "key": "D",
          "text": "二者无关"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "多头按合约价F买入，市价S低于F等于买贵了而损失，空头按高于市价的F卖出而盈利，与S大于F时正好反过来。记多头收益看S-F，小于0就亏。",
      "tags": [
        "第五章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174941
    },
    {
      "id": "q_frm_227",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "期权费为 5 元/股，期权执行价格为 40 元/股，对于看涨期权买方是否行权的临界值为()",
      "options": [
        {
          "key": "A",
          "text": "35"
        },
        {
          "key": "B",
          "text": "5"
        },
        {
          "key": "C",
          "text": "55"
        },
        {
          "key": "D",
          "text": "40"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "是否行权只比较市价与执行价格：市价高于40元时行权才划算，故临界值是执行价40元；45元是再加上5元期权费的盈亏平衡点，题干问的是行权临界，别混淆。",
      "tags": [
        "第五章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174951
    },
    {
      "id": "q_frm_228",
      "subjectId": "sub_frm",
      "type": "single",
      "stem": "期货合约的维持保证金()。",
      "options": [
        {
          "key": "A",
          "text": "合约规模的60%"
        },
        {
          "key": "B",
          "text": "合约规模的90%"
        },
        {
          "key": "C",
          "text": "初始保证金的75%"
        },
        {
          "key": "D",
          "text": "合约规模的70%"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "维持保证金是初始保证金的75%，它是账户余额的下限，跌破它就要追加补足到初始水平；其余选项把计算基数偷换成合约规模，比例再像也不对。记75%乘的是初始保证金。",
      "tags": [
        "第五章"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1796396174961
    }
  ]
});
})(typeof window !== 'undefined' ? window : globalThis);
