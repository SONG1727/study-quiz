(function (root) {
  'use strict';
  var StudyApp = (root.StudyApp = root.StudyApp || {});
  StudyApp.BuiltinPacks = StudyApp.BuiltinPacks || [];
  StudyApp.BuiltinPacks.push({
  "id": "finmarket_v2",
  "label": "金融市场学（第1-9章重点题）",
  "obsoleteQuestionIdPattern": "^q_finmarket_\\d+$",
  "subjects": [
    {
      "id": "sub_finmarket",
      "name": "金融市场学",
      "description": "金融市场与金融衍生工具重点题库（覆盖第1-9章，含名词解释、简答、计算、单选与多选，共333题）",
      "color": "#10b981",
      "icon": "🏛️",
      "createdAt": 1796560000000,
      "updatedAt": 1797409340551
    }
  ],
  "questions": [
    {
      "id": "q_finmarket_v2_1",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【名词解释】金融市场（写出定义及三层含义）",
      "options": [],
      "answer": "金融市场通常指通过金融资产进行交易而融通资金的市场。三层含义：①是金融资产进行交易的场所，不受空间与时间限制；②反映金融资产供应者与需求者之间的供求关系；③包含金融资产交易过程中产生的运行机制，如价格机制。",
      "explanation": "答出定义+三层含义即可。",
      "tags": [
        "第一章 金融市场导论"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340561
    },
    {
      "id": "q_finmarket_v2_2",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【简答题】简述金融工具四种特性之间的相互关系。",
      "options": [],
      "answer": "偿还性与收益性、风险性成正比，与流动性成反比；风险性与收益性成正比，与流动性成反比；流动性与收益性成反比。",
      "explanation": "核心：高收益伴随高风险、低流动性。",
      "tags": [
        "第一章 金融市场导论"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340571
    },
    {
      "id": "q_finmarket_v2_3",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【简答题】简述金融市场的六个特征。",
      "options": [],
      "answer": "交易对象的特殊性、交易场所的特殊性、交易方式的特殊性、交易动机的特殊性、交易价格的特殊性、交易商品的使用价值相同。",
      "explanation": "记忆：五个「特殊性」+ 一个「相同」。金融商品使用价值相同，是金融交易能标准化、批量撮合的前提。",
      "tags": [
        "第一章 金融市场导论"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340581
    },
    {
      "id": "q_finmarket_v2_4",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "按交易动机划分，下列哪类不属于金融市场主体？",
      "options": [
        {
          "key": "A",
          "text": "套期保值者"
        },
        {
          "key": "B",
          "text": "套利者"
        },
        {
          "key": "C",
          "text": "调控和监管者"
        },
        {
          "key": "D",
          "text": "商品生产者"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "按交易动机：投资者和筹资者、套期保值者、套利者、调控和监管者。",
      "tags": [
        "第一章 金融市场导论"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340591
    },
    {
      "id": "q_finmarket_v2_5",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "下列哪家机构属于非存款性金融机构？",
      "options": [
        {
          "key": "A",
          "text": "商业银行"
        },
        {
          "key": "B",
          "text": "信用合作社"
        },
        {
          "key": "C",
          "text": "保险公司"
        },
        {
          "key": "D",
          "text": "储蓄机构"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "非存款性金融机构包括投资银行、保险公司、投资基金、养老基金等；商业银行、储蓄机构、信用合作社是存款性金融机构。",
      "tags": [
        "第一章 金融市场导论"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340601
    },
    {
      "id": "q_finmarket_v2_6",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "按索取的性质划分，金融工具分为？",
      "options": [
        {
          "key": "A",
          "text": "货币市场工具和资本市场工具"
        },
        {
          "key": "B",
          "text": "债权证券和股权证券"
        },
        {
          "key": "C",
          "text": "直接工具和间接工具"
        },
        {
          "key": "D",
          "text": "记名证券和不记名证券"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "按索取性质：债权证券、股权证券；按市场属性和期限才是货币/资本/衍生品市场工具。",
      "tags": [
        "第一章 金融市场导论"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340611
    },
    {
      "id": "q_finmarket_v2_7",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "发行市场又称？",
      "options": [
        {
          "key": "A",
          "text": "二级市场"
        },
        {
          "key": "B",
          "text": "一级市场"
        },
        {
          "key": "C",
          "text": "第三市场"
        },
        {
          "key": "D",
          "text": "第四市场"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "按发行和流通特征：发行市场（一级市场）、流通市场（二级市场）。",
      "tags": [
        "第一章 金融市场导论"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340621
    },
    {
      "id": "q_finmarket_v2_8",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "按交割方式分类，金融市场分为？",
      "options": [
        {
          "key": "A",
          "text": "公开市场和议价市场"
        },
        {
          "key": "B",
          "text": "有形市场和无形市场"
        },
        {
          "key": "C",
          "text": "现货市场、期货市场和期权市场"
        },
        {
          "key": "D",
          "text": "国内市场和国际市场"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "按交割方式：现货、期货、期权市场；公开/议价是按成交定价方式，有形/无形是按有无固定场所。",
      "tags": [
        "第一章 金融市场导论"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340631
    },
    {
      "id": "q_finmarket_v2_9",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "下列哪一项属于金融市场的功能？",
      "options": [
        {
          "key": "A",
          "text": "公司控制功能"
        },
        {
          "key": "B",
          "text": "实物商品生产功能"
        },
        {
          "key": "C",
          "text": "劳动力配置功能"
        },
        {
          "key": "D",
          "text": "土地资源开发功能"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "七大功能：融通资金、资源配置、流动性提供、风险分散、信息反映、公司控制、宏观调控。股价涨跌约束管理层，即公司控制功能。",
      "tags": [
        "第一章 金融市场导论"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340641
    },
    {
      "id": "q_finmarket_v2_10",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "按市场属性和期限划分，金融工具分为？",
      "options": [
        {
          "key": "A",
          "text": "货币市场工具、资本市场工具、金融衍生品市场工具"
        },
        {
          "key": "B",
          "text": "债权证券和股权证券"
        },
        {
          "key": "C",
          "text": "直接金融工具和间接金融工具"
        },
        {
          "key": "D",
          "text": "记名证券和不记名证券"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "按市场属性和期限：货币市场工具、资本市场工具、金融衍生品市场工具；债权/股权是按索取性质分，直接/间接是按发行者性质或融资方式分。",
      "tags": [
        "第一章 金融市场导论"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340651
    },
    {
      "id": "q_finmarket_v2_11",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "按标的物分类，下列哪一个属于金融市场的子市场？",
      "options": [
        {
          "key": "A",
          "text": "保险市场"
        },
        {
          "key": "B",
          "text": "劳务市场"
        },
        {
          "key": "C",
          "text": "技术市场"
        },
        {
          "key": "D",
          "text": "房地产市场"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "按标的物分六个子市场：货币市场、资本市场、外汇市场、黄金市场、保险市场、金融衍生品市场。",
      "tags": [
        "第一章 金融市场导论"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340661
    },
    {
      "id": "q_finmarket_v2_12",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "下列哪一项属于金融市场的发展趋势？",
      "options": [
        {
          "key": "A",
          "text": "资产证券化"
        },
        {
          "key": "B",
          "text": "金融市场封闭化"
        },
        {
          "key": "C",
          "text": "利率管制全面强化"
        },
        {
          "key": "D",
          "text": "金融机构国有化"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "五大趋势：金融自由化、金融全球化、资产证券化、金融工程化、数字金融。",
      "tags": [
        "第一章 金融市场导论"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340671
    },
    {
      "id": "q_finmarket_v2_13",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "金融市场的功能包括哪些？",
      "options": [
        {
          "key": "A",
          "text": "融通资金功能"
        },
        {
          "key": "B",
          "text": "资源配置功能"
        },
        {
          "key": "C",
          "text": "风险分散功能"
        },
        {
          "key": "D",
          "text": "宏观调控功能"
        },
        {
          "key": "E",
          "text": "实物生产功能"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "七大功能：融通资金、资源配置、流动性提供、风险分散、信息反映、公司控制、宏观调控。实物生产不是金融市场的功能。",
      "tags": [
        "第一章 金融市场导论"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340681
    },
    {
      "id": "q_finmarket_v2_14",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "按参与交易的部门划分，非金融中介包括？",
      "options": [
        {
          "key": "A",
          "text": "政府部门"
        },
        {
          "key": "B",
          "text": "工商企业"
        },
        {
          "key": "C",
          "text": "居民个人"
        },
        {
          "key": "D",
          "text": "境外投资者"
        },
        {
          "key": "E",
          "text": "商业银行"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "非金融中介：政府部门、工商企业、居民个人、境外投资者；商业银行是金融中介（存款性）。",
      "tags": [
        "第一章 金融市场导论"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340691
    },
    {
      "id": "q_finmarket_v2_15",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "按标的物分类，金融市场包括？",
      "options": [
        {
          "key": "A",
          "text": "货币市场"
        },
        {
          "key": "B",
          "text": "资本市场"
        },
        {
          "key": "C",
          "text": "外汇市场"
        },
        {
          "key": "D",
          "text": "黄金市场"
        },
        {
          "key": "E",
          "text": "保险市场"
        },
        {
          "key": "F",
          "text": "劳务市场"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "explanation": "按标的物：货币、资本、外汇、黄金、保险、金融衍生品市场。劳务市场不属于金融市场。",
      "tags": [
        "第一章 金融市场导论"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340701
    },
    {
      "id": "q_finmarket_v2_16",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "金融自由化的主要表现包括？",
      "options": [
        {
          "key": "A",
          "text": "放松对金融机构的管制"
        },
        {
          "key": "B",
          "text": "取消对存贷款利率的限制"
        },
        {
          "key": "C",
          "text": "允许金融机构自由设立分行"
        },
        {
          "key": "D",
          "text": "加强对证券市场的控制"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "金融自由化是放宽管制，包括放宽对本国证券市场的控制，而不是加强。",
      "tags": [
        "第一章 金融市场导论"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340711
    },
    {
      "id": "q_finmarket_v2_17",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "金融市场的发展趋势包括？",
      "options": [
        {
          "key": "A",
          "text": "金融自由化"
        },
        {
          "key": "B",
          "text": "金融全球化"
        },
        {
          "key": "C",
          "text": "资产证券化"
        },
        {
          "key": "D",
          "text": "金融工程化"
        },
        {
          "key": "E",
          "text": "数字金融"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "explanation": "五大趋势：自由化、全球化、资产证券化、金融工程化、数字金融。",
      "tags": [
        "第一章 金融市场导论"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340721
    },
    {
      "id": "q_finmarket_v2_18",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "按交易动机划分，金融市场主体包括？",
      "options": [
        {
          "key": "A",
          "text": "投资者和筹资者"
        },
        {
          "key": "B",
          "text": "套期保值者"
        },
        {
          "key": "C",
          "text": "套利者"
        },
        {
          "key": "D",
          "text": "调控和监管者"
        },
        {
          "key": "E",
          "text": "商品生产者"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "按交易动机分四类：投资者和筹资者、套期保值者、套利者、调控和监管者。",
      "tags": [
        "第一章 金融市场导论"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340731
    },
    {
      "id": "q_finmarket_v2_19",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "下列关于金融工具分类的说法，正确的有？",
      "options": [
        {
          "key": "A",
          "text": "按索取的性质分为债权证券和股权证券"
        },
        {
          "key": "B",
          "text": "按市场属性和期限分为货币市场工具、资本市场工具、金融衍生品市场工具"
        },
        {
          "key": "C",
          "text": "按发行者性质或融资方式分为直接金融工具和间接金融工具"
        },
        {
          "key": "D",
          "text": "按索取的性质分为货币市场工具和资本市场工具"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "三种分类标准不要混：索取性质→债权/股权；市场属性和期限→货币/资本/衍生品市场工具；发行者性质或融资方式→直接/间接。",
      "tags": [
        "第一章 金融市场导论"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340741
    },
    {
      "id": "q_finmarket_v2_20",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "按金融资产发行和流通特征分类，下列说法正确的有？",
      "options": [
        {
          "key": "A",
          "text": "发行市场又称一级市场"
        },
        {
          "key": "B",
          "text": "流通市场又称二级市场"
        },
        {
          "key": "C",
          "text": "二级市场包括场内市场、场外市场、第三市场、第四市场"
        },
        {
          "key": "D",
          "text": "发行市场又称二级市场"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "按发行和流通特征：发行市场（一级市场）、流通市场（二级市场，含场内、场外、第三、第四市场）。",
      "tags": [
        "第一章 金融市场导论"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340751
    },
    {
      "id": "q_finmarket_v2_21",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "按交割方式分类，金融市场包括？",
      "options": [
        {
          "key": "A",
          "text": "现货市场"
        },
        {
          "key": "B",
          "text": "期货市场"
        },
        {
          "key": "C",
          "text": "期权市场"
        },
        {
          "key": "D",
          "text": "公开市场"
        },
        {
          "key": "E",
          "text": "议价市场"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "按交割方式：现货、期货、期权市场；公开/议价市场是按成交与定价方式分类。",
      "tags": [
        "第一章 金融市场导论"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340761
    },
    {
      "id": "q_finmarket_v2_22",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【名词解释】同业拆借市场",
      "options": [],
      "answer": "同业拆借市场又称同业拆放市场，是具有准入资格的金融机构之间，为弥补短期资金不足、票据清算差额以及解决临时性资金短缺需要，以货币借贷方式进行短期资金融通的市场（银行与银行之间、银行与非银行金融机构之间）。",
      "explanation": "答出又称同业拆放市场、参与者是具有准入资格的金融机构、三个目的（弥补短期资金不足、票据清算差额、临时性资金短缺）、货币借贷方式即可。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340771
    },
    {
      "id": "q_finmarket_v2_23",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【名词解释】商业票据市场",
      "options": [],
      "answer": "商业票据又称商业证券，是大公司为筹集资金、以贴现方式出售给投资者的一种短期无担保承诺凭证；商业票据市场是信誉卓著的大公司所发行的商业票据交易的市场。",
      "explanation": "答出商业票据的定义（大公司、贴现方式、短期无担保承诺凭证）和市场的定义即可。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340781
    },
    {
      "id": "q_finmarket_v2_24",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【名词解释】银行承兑汇票（及银行承兑汇票市场）",
      "options": [],
      "answer": "在商品交易活动中，售货人为向购货人索取货款而签发汇票，经银行承兑，即成为银行承兑汇票，是为方便商业交易活动而创造的一种信用工具。银行承兑汇票市场是以银行汇票为金融工具，通过汇票的发行、承兑、转让以及贴现而实现资金融通的市场，以银行信用为基础。",
      "explanation": "答出签发—承兑的过程、信用工具的性质，以及市场以银行信用为基础即可。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340791
    },
    {
      "id": "q_finmarket_v2_25",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【名词解释】大额可转让定期存单市场",
      "options": [],
      "answer": "大额可转让定期存单简称 CD，是银行发行的固定面额和一定利率、可以转让的金融工具；大额可转让定期存单市场也称 CD 市场，是指发行和买卖一定存款金额、期限、利率，并可以流通转让的定期存款凭证的市场。最早出现于美国。",
      "explanation": "答出 CD 的定义和 CD 市场的定义即可。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340801
    },
    {
      "id": "q_finmarket_v2_26",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【名词解释】短期融资券",
      "options": [],
      "answer": "短期融资券是中华人民共和国境内具有法人资格的非金融企业，依照《短期融资券管理办法》规定的条件和程序，以融资为目的，直接向银行间货币市场投资者发行，并约定在一定期限内还本付息的有价证券。",
      "explanation": "答出发行人（境内具有法人资格的非金融企业）、依据《短期融资券管理办法》、向银行间货币市场投资者发行、约定还本付息即可。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340811
    },
    {
      "id": "q_finmarket_v2_27",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【简答题】简述同业拆借市场的功能。",
      "options": [],
      "answer": "①加强了金融资产的流动性，保障了金融机构运营的安全性；②有利于提高金融机构的盈利水平；③是中央银行实施货币政策的载体；④同业拆借利率被视作基准利率，反映社会资金供求状况。",
      "explanation": "四项功能：流动性与安全、盈利、货币政策载体、基准利率。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340821
    },
    {
      "id": "q_finmarket_v2_28",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【简答题】简述商业票据市场的特点。",
      "options": [],
      "answer": "①发行成本低；②采用信用发行方式；③可以提高发行企业的信誉；④对利率变动的反应更灵敏；⑤可以足额运用资金；⑥一级市场发行量大而二级市场很弱。",
      "explanation": "六项特点；注意二级市场很弱（期限短多持有到期、票据高度异质性）。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340831
    },
    {
      "id": "q_finmarket_v2_29",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【简答题】简述大额可转让定期存单的特征。",
      "options": [],
      "answer": "①不记名、不能提前支取，可以在二级市场上转让；②按标准单位发行，面额较大；③发行者多是大银行；④具有固定的期限和一定利率。它是银行为规避利率上限而开发的一种短期票据。",
      "explanation": "四项特征；注意不能提前支取、但可转让变现。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340841
    },
    {
      "id": "q_finmarket_v2_30",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【简答题】简述证券回购协议市场的作用。",
      "options": [],
      "answer": "①有助于降低交易者的市场风险；②有助于推动银行同业拆借行为规范化；③有助于增强金融机构的市场竞争力；④为中央银行的公开市场操作提供了有效的渠道和工具。",
      "explanation": "四项作用：降风险、规范同业拆借、增强竞争力、央行公开市场操作渠道。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340851
    },
    {
      "id": "q_finmarket_v2_31",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【简答题】简述短期融资券的优势和作用。",
      "options": [],
      "answer": "从发行企业角度：筹集资本反映市场供求、效率损失较低，融资方式便利、发行审批便捷，实行余额管理制度。从商业银行角度：减少银行的风险资产，改善银行业资产整体质量。从央行宏观调控角度：有利于央行运用金融工具调控经济，推动短期利率市场化进程。",
      "explanation": "按企业、商业银行、央行三个角度作答。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340861
    },
    {
      "id": "q_finmarket_v2_32",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【计算题】课件例：一张面额 10 万美元的商业票据，折扣额为 500 美元，期限 30 天，其发行价格是多少美元？",
      "options": [],
      "answer": "99500",
      "explanation": "发行价格 = 面额 − 折扣额 = 100000 − 500 = 99500 美元（折扣额 = 面额 − 发行价格）。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340871
    },
    {
      "id": "q_finmarket_v2_33",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【计算题】一张面额 10 万美元的商业票据，折扣额为 500 美元，期限 30 天（发行价格 99500 美元），该商业票据的实际利率约为百分之几？（保留两位小数）",
      "options": [],
      "answer": "6.03",
      "explanation": "实际利率 = 折扣额 / 发行价格 × 360 / 期限天数 = 500 / 99500 × 360 / 30 ≈ 6.03%。分母是发行价格（实际投入资金）而非面额。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340881
    },
    {
      "id": "q_finmarket_v2_34",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【计算题】课件例：面额 100 元的国库券，偿付期 90 天，贴现率 8%，折价发行价格是多少元？",
      "options": [],
      "answer": "98",
      "explanation": "折价发行价 = 面额 ×（1 − 贴现率 × 天数/360）= 100 ×（1 − 8% × 90/360）= 98 元，到期按面额偿还。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340891
    },
    {
      "id": "q_finmarket_v2_35",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【计算题】课件例：一张面值 100 元的国库券，出售价格 96 元，期限 182 天，其贴现收益率约为百分之几？（保留两位小数）",
      "options": [],
      "answer": "7.91",
      "explanation": "贴现收益率 =（面值 − 售价）/ 面值 × 360 / 天数 = (100−96)/100 × 360/182 ≈ 7.91%；等价收益率 =(100−96)/96 × 365/182 ≈ 8.35%，更高（贴现法除面值、按 360 天算）。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340901
    },
    {
      "id": "q_finmarket_v2_36",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【计算题】课件例：某银行将 100 万元国库券以 999400 元卖给证券商，约定 4 天后以 100 万元购回，应付利息是多少元？",
      "options": [],
      "answer": "600",
      "explanation": "回购价格 RP = PP + I。约定利息 I = 回购价格 − 出售价格 = 1000000 − 999400 = 600 元；回购利率 = 600 /999400 × 360 / 4 ≈ 5.40%。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340911
    },
    {
      "id": "q_finmarket_v2_37",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【计算题】课件例：面额 10 万美元、折扣额 500 美元、期限 30 天的商业票据，持有 20 天后出售，出售时市场利率为 4%，此时二级市场价格是多少美元？（保留两位小数）",
      "options": [],
      "answer": "99889.01",
      "explanation": "还剩 10 天到期。二级市场价格 = 面额 /（1 + 市场利率 × 剩余天数/360）= 100000 /（1 + 4% × 10/360）≈99889.01 美元。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340921
    },
    {
      "id": "q_finmarket_v2_38",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【计算题】面额 10 万美元、期限 30 天的商业票据，某投资者以 99500 美元买入、持有 20 天后以 99889.01 美元出售，收益是多少美元？（保留两位小数）",
      "options": [],
      "answer": "389.01",
      "explanation": "投资者收益 = 出售价格 − 买入价格 = 99889.01 − 99500 = 389.01 美元。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340931
    },
    {
      "id": "q_finmarket_v2_39",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【计算题】课件例：某投资者持有一张大额可转让定期存单，面额 100 万元、原定利率 10%、原定期限 90 天，持有 30 天后出售（距到期 60 天），出售时市场利率为 12%，固定利率存单转让价格是多少元？（保留两位小数）",
      "options": [],
      "answer": "1004901.96",
      "explanation": "转让价格 = P×（1 + R1×T1/360）/（1 + R2×T3/360）= 1000000×（1 + 10%×90/360）/（1 +12%×60/360）= 1025000 / 1.02 ≈ 1004901.96 元。分子是到期本息和，分母按出售时市场利率折回。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340941
    },
    {
      "id": "q_finmarket_v2_40",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【计算题】课件例：面额 100 元的国库券，偿付期 90 天、贴现率 8%，还剩 62 天到期时流通价格是多少元？（保留两位小数）",
      "options": [],
      "answer": "98.62",
      "explanation": "流通价格按贴现公式、期限换成未到期期限：100×（1 − 8%×62/360）≈ 98.62 元。发行价同理为100×（1 − 8%×90/360）= 98 元。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340951
    },
    {
      "id": "q_finmarket_v2_41",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【计算题】课件例：一张面值 100 元的国库券，出售价格 96 元、期限 182 天，其等价收益率（单利法）约为百分之几？（保留两位小数）",
      "options": [],
      "answer": "8.35",
      "explanation": "等价收益率 =（面值 − 售价）/ 售价 × 365 / 天数 = (100−96)/96 × 365/182 ≈ 8.35%，高于贴现收益率7.91%（贴现法除面值、按 360 天算）。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340961
    },
    {
      "id": "q_finmarket_v2_42",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【计算题】课件例：某银行将 100 万元国库券以 999400 元卖给证券商，约定 4 天后以 100 万元购回，回购利率约为百分之几？（保留两位小数）",
      "options": [],
      "answer": "5.40",
      "explanation": "约定利息 I = 1000000 − 999400 = 600 元；回购利率 = I / 出售价格 × 360 / 天数 = 600 / 999400 × 360 / 4≈ 5.40%。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340971
    },
    {
      "id": "q_finmarket_v2_43",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【计算题】证券出售价格为 100 万元、约定回购利率 5.4%、回购期限 4 天，按公式 RP = PP + I 计算，回购价格是多少元？",
      "options": [],
      "answer": "1000600",
      "explanation": "I = PP × 回购利率 × 天数/360 = 1000000 × 5.4% × 4/360 = 600 元；RP = PP + I = 1000000 + 600 =1000600 元。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340981
    },
    {
      "id": "q_finmarket_v2_44",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "同业拆借市场产生于？",
      "options": [
        {
          "key": "A",
          "text": "存款准备金政策的实施"
        },
        {
          "key": "B",
          "text": "利率市场化改革"
        },
        {
          "key": "C",
          "text": "证券交易所的设立"
        },
        {
          "key": "D",
          "text": "布雷顿森林体系"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "1913 年美国按存款余额计提准备金，产生准备金余缺调剂需要，同业拆借市场由此形成。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409340991
    },
    {
      "id": "q_finmarket_v2_45",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "同业拆借期限通常以多久为限、最多的是哪种？",
      "options": [
        {
          "key": "A",
          "text": "1—2 天为限，最多的是隔夜拆放（日拆）"
        },
        {
          "key": "B",
          "text": "1 个月为限，最多的是月拆"
        },
        {
          "key": "C",
          "text": "半年为限，最多的是季拆"
        },
        {
          "key": "D",
          "text": "1 年为限，最多的是年拆"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "通常 1—2 天为限，最多日拆（隔夜），最短半日拆，一般不超过 1 个月。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341001
    },
    {
      "id": "q_finmarket_v2_46",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "在美国市场上，同业拆借利率的表达方式是？",
      "options": [
        {
          "key": "A",
          "text": "拆出利率/拆入利率"
        },
        {
          "key": "B",
          "text": "拆入利率/拆出利率"
        },
        {
          "key": "C",
          "text": "只报拆入利率"
        },
        {
          "key": "D",
          "text": "只报拆出利率"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "美国为拆入/拆出（如 3.25～3.50）；英国相反，为拆出/拆入。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341011
    },
    {
      "id": "q_finmarket_v2_47",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "票据一般分为哪三种类型？",
      "options": [
        {
          "key": "A",
          "text": "汇票、本票和支票"
        },
        {
          "key": "B",
          "text": "国库券、商业票据和存单"
        },
        {
          "key": "C",
          "text": "股票、债券和基金"
        },
        {
          "key": "D",
          "text": "远期、期货和期权"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "票据一般分为汇票、本票和支票三种类型。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341021
    },
    {
      "id": "q_finmarket_v2_48",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "商业票据的期限一般不超过？",
      "options": [
        {
          "key": "A",
          "text": "90 天"
        },
        {
          "key": "B",
          "text": "180 天"
        },
        {
          "key": "C",
          "text": "270 天"
        },
        {
          "key": "D",
          "text": "1 年"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "商业票据期限一般不超过 270 天，平均 30 天以内，大多数 20—40 天。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341031
    },
    {
      "id": "q_finmarket_v2_49",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "银行承兑汇票一级市场由哪两个环节构成？",
      "options": [
        {
          "key": "A",
          "text": "发行和上市"
        },
        {
          "key": "B",
          "text": "出票和承兑"
        },
        {
          "key": "C",
          "text": "背书和贴现"
        },
        {
          "key": "D",
          "text": "转贴现和再贴现"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "一级市场由出票和承兑构成，缺一不可；背书、贴现、转贴现、再贴现是二级市场转让方式。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341041
    },
    {
      "id": "q_finmarket_v2_50",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "国库券公开招标中，荷兰式招标的特点是？",
      "options": [
        {
          "key": "A",
          "text": "多种价格，按各自申报价格认购"
        },
        {
          "key": "B",
          "text": "单一价格，最低价中标"
        },
        {
          "key": "C",
          "text": "按竞争性投标平均价认购"
        },
        {
          "key": "D",
          "text": "由承销商包销"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "荷兰式为单一价格、最低价中标；美国式为多种价格；非竞争性投标按平均中标价格认购。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341051
    },
    {
      "id": "q_finmarket_v2_51",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "证券回购协议的最长期限和最短期限分别是？",
      "options": [
        {
          "key": "A",
          "text": "最长 1 年，最短隔夜回购"
        },
        {
          "key": "B",
          "text": "最长 6 个月，最短 7 天"
        },
        {
          "key": "C",
          "text": "最长 3 年，最短 1 天"
        },
        {
          "key": "D",
          "text": "无期限限制"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "回购期限 1 天到数月，最长不超过 1 年，最短是隔夜回购。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341061
    },
    {
      "id": "q_finmarket_v2_52",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "下列哪一项是同业拆借市场的特点？",
      "options": [
        {
          "key": "A",
          "text": "融资期限较长"
        },
        {
          "key": "B",
          "text": "交易金额较大"
        },
        {
          "key": "C",
          "text": "面向个人投资者开放"
        },
        {
          "key": "D",
          "text": "利率由中央银行统一规定"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "特点四项：融资期限较短、严格的市场准入条件、交易金额较大、利率由供求双方议定。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341071
    },
    {
      "id": "q_finmarket_v2_53",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "按拆借交易的性质划分，同业拆借市场分为？",
      "options": [
        {
          "key": "A",
          "text": "有形拆借市场和无形拆借市场"
        },
        {
          "key": "B",
          "text": "有担保拆借市场和无担保拆借市场"
        },
        {
          "key": "C",
          "text": "头寸拆借和同业借贷市场"
        },
        {
          "key": "D",
          "text": "半天期、隔夜和指定日拆借市场"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "按性质分头寸拆借和同业借贷；按媒介形式分有形/无形，按保障方式分有担保/无担保，按期限分半天期/隔夜/指定日。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341081
    },
    {
      "id": "q_finmarket_v2_54",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "拆入利率表示的是？",
      "options": [
        {
          "key": "A",
          "text": "银行愿意贷款的利率"
        },
        {
          "key": "B",
          "text": "银行愿意借款的利率"
        },
        {
          "key": "C",
          "text": "中央银行的政策利率"
        },
        {
          "key": "D",
          "text": "拆借中介人的佣金率"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "拆入利率是银行愿意借款的利率，拆出利率是银行愿意贷款的利率；拆款按日计息，拆息额占本金的比例为拆息率。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341091
    },
    {
      "id": "q_finmarket_v2_55",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "在英国市场上，同业拆借利率的表达方式是？",
      "options": [
        {
          "key": "A",
          "text": "拆入利率/拆出利率，如 3.25～3.50"
        },
        {
          "key": "B",
          "text": "拆出利率/拆入利率，如 3.50～3.25"
        },
        {
          "key": "C",
          "text": "只报拆入利率"
        },
        {
          "key": "D",
          "text": "只报拆出利率"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "英国为拆出/拆入（如 3.50～3.25）；美国相反，为拆入/拆出（如 3.25～3.50）。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341101
    },
    {
      "id": "q_finmarket_v2_56",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "下列关于票据特点的说法，正确的是？",
      "options": [
        {
          "key": "A",
          "text": "票据是股权证券"
        },
        {
          "key": "B",
          "text": "票据是设权证券、无因证券、要式证券"
        },
        {
          "key": "C",
          "text": "票据不能代替现金流通"
        },
        {
          "key": "D",
          "text": "票据权利与票据本身可以分离转让"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "票据是完全有价证券、设权证券、无因证券、要式证券、流通证券、文义证券和返还证券，可以代替现金流通。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341111
    },
    {
      "id": "q_finmarket_v2_57",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "下列哪一项不属于发行商业票据的非利息成本？",
      "options": [
        {
          "key": "A",
          "text": "承销费"
        },
        {
          "key": "B",
          "text": "信用评估费用"
        },
        {
          "key": "C",
          "text": "支付给投资者的利息"
        },
        {
          "key": "D",
          "text": "代理费用"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "利息属于利息成本；非利息成本是承销费、签证费、保证费、信用额度支持费、代理费用、信用评估费用。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341121
    },
    {
      "id": "q_finmarket_v2_58",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "下列哪一项不是汇票签发的记载事项？",
      "options": [
        {
          "key": "A",
          "text": "记明「汇票」字样"
        },
        {
          "key": "B",
          "text": "无条件支付一定金额的委托"
        },
        {
          "key": "C",
          "text": "出票人签章"
        },
        {
          "key": "D",
          "text": "保证人名称"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "记载事项共九项：记明「汇票」字样、无条件支付一定金额的委托、付款人名称、收款人名称、出票日期、出票人签章、付款日期、付款地、出票地。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341131
    },
    {
      "id": "q_finmarket_v2_59",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "银行承兑汇票的二级市场是？",
      "options": [
        {
          "key": "A",
          "text": "银行承兑汇票发行承兑的市场"
        },
        {
          "key": "B",
          "text": "银行承兑汇票流通转让的市场"
        },
        {
          "key": "C",
          "text": "银行间同业拆借的市场"
        },
        {
          "key": "D",
          "text": "国库券交易的市场"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "二级市场是流通转让市场，方式有背书、贴现、转贴现、再贴现；一级市场由出票和承兑构成。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341141
    },
    {
      "id": "q_finmarket_v2_60",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "扬基存单是按什么标准划分的大额可转让定期存单？",
      "options": [
        {
          "key": "A",
          "text": "按利率不同"
        },
        {
          "key": "B",
          "text": "按发行者不同"
        },
        {
          "key": "C",
          "text": "按期限长短"
        },
        {
          "key": "D",
          "text": "按面额大小"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "按发行者分国内存单、欧洲美元存单、扬基存单、储蓄机构存单；按利率分固定利率存单、浮动利率存单。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341151
    },
    {
      "id": "q_finmarket_v2_61",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "下列哪一项属于国库券的投资特征？",
      "options": [
        {
          "key": "A",
          "text": "收入免税"
        },
        {
          "key": "B",
          "text": "违约风险大"
        },
        {
          "key": "C",
          "text": "流动性差"
        },
        {
          "key": "D",
          "text": "面额较大"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "投资特征四项：违约风险小、流动性强、面额较小、收入免税。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341161
    },
    {
      "id": "q_finmarket_v2_62",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "国库券公开招标中，非竞争性投标按什么价格认购？",
      "options": [
        {
          "key": "A",
          "text": "各自申报的价格"
        },
        {
          "key": "B",
          "text": "竞争性投标的平均中标价格"
        },
        {
          "key": "C",
          "text": "最低中标价格"
        },
        {
          "key": "D",
          "text": "国库券面额"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "非竞争性投标按竞争性投标的平均中标价格认购；竞争性投标中荷兰式为单一价格、最低价中标，美国式为多种价格、按各自申报价格认购。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341171
    },
    {
      "id": "q_finmarket_v2_63",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "我国证券回购协议市场交易的券种主要是？",
      "options": [
        {
          "key": "A",
          "text": "国库券和经中国人民银行批准发行的金融债券"
        },
        {
          "key": "B",
          "text": "股票和公司债券"
        },
        {
          "key": "C",
          "text": "商业票据和银行承兑汇票"
        },
        {
          "key": "D",
          "text": "地方政府债券和抵押担保证券"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "我国交易的券种主要是国库券和经中国人民银行批准发行的金融债券；国外主要是中央政府债券和地方政府债券、公司债券、金融债券，甚至还有股票。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341181
    },
    {
      "id": "q_finmarket_v2_64",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "下列关于证券回购协议市场利率决定的说法，正确的是？",
      "options": [
        {
          "key": "A",
          "text": "标的证券信用度高、流动性强，回购利率高"
        },
        {
          "key": "B",
          "text": "实物交割的回购利率较低"
        },
        {
          "key": "C",
          "text": "回购利率与货币市场其他子市场利率无关"
        },
        {
          "key": "D",
          "text": "回购期限长短不影响回购利率"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "利率决定四因素：标的证券质地（信用度高、流动性强则利率低）、回购期限长短、交割条件（实物交割利率较低）、货币市场其他子市场利率水平。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341191
    },
    {
      "id": "q_finmarket_v2_65",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "同业拆借市场的特点包括？",
      "options": [
        {
          "key": "A",
          "text": "融资期限较短"
        },
        {
          "key": "B",
          "text": "严格的市场准入条件"
        },
        {
          "key": "C",
          "text": "交易金额较大"
        },
        {
          "key": "D",
          "text": "利率由供求双方议定"
        },
        {
          "key": "E",
          "text": "面向个人投资者"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "四个特点：期限短、准入严、金额大、利率议定；参与者是金融机构，不面向个人。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341201
    },
    {
      "id": "q_finmarket_v2_66",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "国际货币市场上典型的同业拆借利率有？",
      "options": [
        {
          "key": "A",
          "text": "伦敦同业拆借利率（LIBOR）"
        },
        {
          "key": "B",
          "text": "新加坡同业拆借利率"
        },
        {
          "key": "C",
          "text": "香港同业拆借利率"
        },
        {
          "key": "D",
          "text": "上海银行间同业拆放利率"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "课件列举三种：伦敦、新加坡、香港同业拆借利率。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341211
    },
    {
      "id": "q_finmarket_v2_67",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "票据的特点包括？",
      "options": [
        {
          "key": "A",
          "text": "设权证券"
        },
        {
          "key": "B",
          "text": "无因证券"
        },
        {
          "key": "C",
          "text": "要式证券"
        },
        {
          "key": "D",
          "text": "流通证券"
        },
        {
          "key": "E",
          "text": "股权证券"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "票据是完全有价证券、设权证券、无因证券、要式证券、流通证券、文义证券和返还证券；不是股权证券。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341221
    },
    {
      "id": "q_finmarket_v2_68",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "国库券的投资特征包括？",
      "options": [
        {
          "key": "A",
          "text": "违约风险小"
        },
        {
          "key": "B",
          "text": "流动性强"
        },
        {
          "key": "C",
          "text": "面额较小"
        },
        {
          "key": "D",
          "text": "收入免税"
        },
        {
          "key": "E",
          "text": "收益最高"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "四项特征：违约风险小、流动性强、面额较小、收入免税。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341231
    },
    {
      "id": "q_finmarket_v2_69",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "证券回购协议市场的特点包括？",
      "options": [
        {
          "key": "A",
          "text": "流动性强"
        },
        {
          "key": "B",
          "text": "安全性高"
        },
        {
          "key": "C",
          "text": "收益稳定且超过银行存款收益"
        },
        {
          "key": "D",
          "text": "无须缴纳存款准备金"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "四项均为课件列举的回购市场特点。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341241
    },
    {
      "id": "q_finmarket_v2_70",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "影响证券回购协议市场利率的因素包括？",
      "options": [
        {
          "key": "A",
          "text": "标的证券的质地"
        },
        {
          "key": "B",
          "text": "回购期限的长短"
        },
        {
          "key": "C",
          "text": "交割条件"
        },
        {
          "key": "D",
          "text": "货币市场其他子市场的利率水平"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "四项因素；其中证券信用度高、流动性强则回购利率低，实物交割利率较低。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341251
    },
    {
      "id": "q_finmarket_v2_71",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "同业拆借市场的分类标准包括？",
      "options": [
        {
          "key": "A",
          "text": "按拆借交易的媒介形式分有形、无形拆借市场"
        },
        {
          "key": "B",
          "text": "按拆借资金的保障方式分有担保、无担保拆借市场"
        },
        {
          "key": "C",
          "text": "按拆借交易的性质分头寸拆借和同业借贷市场"
        },
        {
          "key": "D",
          "text": "按拆借交易的期限分半天期、隔夜和指定日拆借市场"
        },
        {
          "key": "E",
          "text": "按参与者身份分银行市场和个人市场"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "四种分类标准：媒介形式、保障方式、交易性质、交易期限。参与者是金融机构，不面向个人。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341261
    },
    {
      "id": "q_finmarket_v2_72",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "同业拆借市场的参与者包括？",
      "options": [
        {
          "key": "A",
          "text": "资金需求者"
        },
        {
          "key": "B",
          "text": "资金供给者"
        },
        {
          "key": "C",
          "text": "拆借中介人"
        },
        {
          "key": "D",
          "text": "个人投资者"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "参与者三类：资金需求者、资金供给者和拆借中介人；交易工具包括本票、支票、承兑汇票、同业债券、转贴现、资金拆借。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341271
    },
    {
      "id": "q_finmarket_v2_73",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "下列关于商业票据市场要素的说法，正确的有？",
      "options": [
        {
          "key": "A",
          "text": "参与者包括发行人、投资人和中介机构"
        },
        {
          "key": "B",
          "text": "发行人包括金融性和非金融性公司"
        },
        {
          "key": "C",
          "text": "美国市场发行面额大多在 10 万美元以上"
        },
        {
          "key": "D",
          "text": "期限一般不超过 270 天，大多数在 20—40 天"
        },
        {
          "key": "E",
          "text": "期限一般在 1 年以上"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "要素三方面：参与者（发行人分金融性与非金融性公司）、面额（美国大多 10 万美元以上，二级市场最低交易规模 10 万美元）、期限（不超过 270 天，平均 30 天以内）。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341281
    },
    {
      "id": "q_finmarket_v2_74",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "发行商业票据的非利息成本包括？",
      "options": [
        {
          "key": "A",
          "text": "承销费"
        },
        {
          "key": "B",
          "text": "签证费"
        },
        {
          "key": "C",
          "text": "保证费"
        },
        {
          "key": "D",
          "text": "信用额度支持费"
        },
        {
          "key": "E",
          "text": "代理费用"
        },
        {
          "key": "F",
          "text": "信用评估费用"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D",
        "E",
        "F"
      ],
      "explanation": "发行成本分利息成本与非利息成本；非利息成本六项：承销费、签证费、保证费、信用额度支持费、代理费用、信用评估费用。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341291
    },
    {
      "id": "q_finmarket_v2_75",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "下列关于出票和承兑环节的说法，正确的有？",
      "options": [
        {
          "key": "A",
          "text": "出票包括按照法定格式做成票据"
        },
        {
          "key": "B",
          "text": "出票包括将票据交给收款人"
        },
        {
          "key": "C",
          "text": "承兑包括提示承兑、承兑、交还票据"
        },
        {
          "key": "D",
          "text": "一级市场由出票和承兑两个环节构成，缺一不可"
        },
        {
          "key": "E",
          "text": "背书属于一级市场的环节"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "出票两步：按法定格式做成票据、交给收款人；承兑三步：提示承兑、承兑、交还票据。背书是二级市场转让方式。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341301
    },
    {
      "id": "q_finmarket_v2_76",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "银行承兑汇票二级市场的流通转让方式包括？",
      "options": [
        {
          "key": "A",
          "text": "背书"
        },
        {
          "key": "B",
          "text": "贴现"
        },
        {
          "key": "C",
          "text": "转贴现"
        },
        {
          "key": "D",
          "text": "再贴现"
        },
        {
          "key": "E",
          "text": "出票"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "二级市场转让方式四种：背书、贴现、转贴现、再贴现；出票属于一级市场。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341311
    },
    {
      "id": "q_finmarket_v2_77",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "按发行者的不同，大额可转让定期存单分为？",
      "options": [
        {
          "key": "A",
          "text": "国内存单"
        },
        {
          "key": "B",
          "text": "欧洲美元存单"
        },
        {
          "key": "C",
          "text": "扬基存单"
        },
        {
          "key": "D",
          "text": "储蓄机构存单"
        },
        {
          "key": "E",
          "text": "固定利率存单"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "按发行者分四类：国内存单、欧洲美元存单、扬基存单、储蓄机构存单；固定/浮动利率存单是按利率不同分类。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341321
    },
    {
      "id": "q_finmarket_v2_78",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "下列关于大额可转让定期存单市场要素的说法，正确的有？",
      "options": [
        {
          "key": "A",
          "text": "参与者包括发行人、投资者和中介机构"
        },
        {
          "key": "B",
          "text": "面额固定，美国最低 10 万美元、一般 100 万美元"
        },
        {
          "key": "C",
          "text": "期限一般为 30、60、90 天，最短 7 天"
        },
        {
          "key": "D",
          "text": "对投资者有信用风险和市场风险两种风险"
        },
        {
          "key": "E",
          "text": "面额不固定、可以任意拆分"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "要素：参与者三类；面额固定（中国有 500、1000、5000 元及 5 万、10 万元）；期限一般 30/60/90 天，最短 7 天，最长 5—7 年；收益取决于发行者信用、存单期限、市场供求。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341331
    },
    {
      "id": "q_finmarket_v2_79",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "发行大额可转让定期存单通常需要考虑的内容包括？",
      "options": [
        {
          "key": "A",
          "text": "银行资产负债的差额及期限结构"
        },
        {
          "key": "B",
          "text": "利率风险"
        },
        {
          "key": "C",
          "text": "发行人的资信等级"
        },
        {
          "key": "D",
          "text": "金融管理法规"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "四项均需考虑。发行价格有按面额发行、贴现发行两种；发行方式有直接发行、间接发行两种。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341341
    },
    {
      "id": "q_finmarket_v2_80",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "国库券市场的参与者包括？",
      "options": [
        {
          "key": "A",
          "text": "政府"
        },
        {
          "key": "B",
          "text": "金融机构"
        },
        {
          "key": "C",
          "text": "企业"
        },
        {
          "key": "D",
          "text": "外国中央政府"
        },
        {
          "key": "E",
          "text": "发行国中央银行"
        },
        {
          "key": "F",
          "text": "各类投资者"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D",
        "E",
        "F"
      ],
      "explanation": "参与者包括政府、金融机构、企业、外国中央政府、发行国中央银行和各类投资者；期限有 3、6、9、12 个月，一般在一年以内。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341351
    },
    {
      "id": "q_finmarket_v2_81",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "国库券的发行方式包括？",
      "options": [
        {
          "key": "A",
          "text": "公开招标方式"
        },
        {
          "key": "B",
          "text": "承购包销方式"
        },
        {
          "key": "C",
          "text": "随时出售方式"
        },
        {
          "key": "D",
          "text": "直接发行方式"
        },
        {
          "key": "E",
          "text": "柜台零售方式"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "四种发行方式：公开招标、承购包销、随时出售、直接发行。公开招标分竞争性投标（荷兰式单一价格、美国式多种价格）与非竞争性投标。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341361
    },
    {
      "id": "q_finmarket_v2_82",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "证券回购协议市场的类型划分包括？",
      "options": [
        {
          "key": "A",
          "text": "按场所不同分为场内回购市场和场外回购市场"
        },
        {
          "key": "B",
          "text": "按交易方式不同分为封闭式回购市场和开放式回购市场"
        },
        {
          "key": "C",
          "text": "按交易对象不同分为债券回购市场和股票回购市场"
        },
        {
          "key": "D",
          "text": "按期限不同分为短期回购市场和长期回购市场"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "三种划分：按场所（场内/场外）、按交易方式（封闭式/开放式）、按交易对象（债券/股票回购）。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341371
    },
    {
      "id": "q_finmarket_v2_83",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "下列关于证券回购协议市场交易期限的说法，正确的有？",
      "options": [
        {
          "key": "A",
          "text": "一般是短期的，从 1 天到数月不等"
        },
        {
          "key": "B",
          "text": "常见期限有 1、7、14、21 天和 1、3、6 个月"
        },
        {
          "key": "C",
          "text": "最长不超过 1 年"
        },
        {
          "key": "D",
          "text": "最短的是隔夜回购"
        },
        {
          "key": "E",
          "text": "期限通常在 1 年以上"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "回购期限可长可短，一般短期：1 天到数月，最长不超过 1 年，最短是隔夜回购。",
      "tags": [
        "第二章 货币市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341381
    },
    {
      "id": "q_finmarket_v2_84",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "金融债券的发行主体是？",
      "options": [
        {
          "key": "A",
          "text": "中央政府"
        },
        {
          "key": "B",
          "text": "银行和非银行金融机构"
        },
        {
          "key": "C",
          "text": "工商企业"
        },
        {
          "key": "D",
          "text": "地方政府"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "按发行主体：政府债券、金融债券（银行和非银行金融机构发行）、公司债券。",
      "tags": [
        "第三章 资本市场与债券市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341391
    },
    {
      "id": "q_finmarket_v2_85",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "公司债券又称？",
      "options": [
        {
          "key": "A",
          "text": "金融债券"
        },
        {
          "key": "B",
          "text": "企业债券"
        },
        {
          "key": "C",
          "text": "政府债券"
        },
        {
          "key": "D",
          "text": "贴现债券"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "课件：公司债券又称企业债券。",
      "tags": [
        "第三章 资本市场与债券市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341401
    },
    {
      "id": "q_finmarket_v2_86",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "贴现债券又称？",
      "options": [
        {
          "key": "A",
          "text": "附息债券"
        },
        {
          "key": "B",
          "text": "贴水债券"
        },
        {
          "key": "C",
          "text": "息票累积债券"
        },
        {
          "key": "D",
          "text": "零息债券"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "按发行条款是否支付利息：贴现债券（又称贴水债券）、附息债券、息票累积债券。",
      "tags": [
        "第三章 资本市场与债券市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341411
    },
    {
      "id": "q_finmarket_v2_87",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "到期一次性支付本息、与附息债券相似的是？",
      "options": [
        {
          "key": "A",
          "text": "贴现债券"
        },
        {
          "key": "B",
          "text": "息票累积债券"
        },
        {
          "key": "C",
          "text": "可转换债券"
        },
        {
          "key": "D",
          "text": "记账式债券"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "息票累积债券与附息债券相似，到期一次性支付本息。",
      "tags": [
        "第三章 资本市场与债券市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341421
    },
    {
      "id": "q_finmarket_v2_88",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "穆迪长期债券评级中，质量最高的等级是？",
      "options": [
        {
          "key": "A",
          "text": "Aa 级"
        },
        {
          "key": "B",
          "text": "Aaa 级"
        },
        {
          "key": "C",
          "text": "A 级"
        },
        {
          "key": "D",
          "text": "Bbb 级"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "穆迪三等九级：Aaa 质量最高，C 最低。",
      "tags": [
        "第三章 资本市场与债券市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341431
    },
    {
      "id": "q_finmarket_v2_89",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "穆迪评级中 Bbb 级属于？",
      "options": [
        {
          "key": "A",
          "text": "质量最高的债券"
        },
        {
          "key": "B",
          "text": "中上等级的债券"
        },
        {
          "key": "C",
          "text": "中级债券"
        },
        {
          "key": "D",
          "text": "高度投机性债券"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "Bbb 级为中级债券；Cc 级为高度投机性债券，C 级最低。",
      "tags": [
        "第三章 资本市场与债券市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341441
    },
    {
      "id": "q_finmarket_v2_90",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "债券发行价格的确定方式不包括？",
      "options": [
        {
          "key": "A",
          "text": "招标式"
        },
        {
          "key": "B",
          "text": "簿记建档式"
        },
        {
          "key": "C",
          "text": "定价式"
        },
        {
          "key": "D",
          "text": "抽签式"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "三种方式：招标式、簿记建档式、定价式。",
      "tags": [
        "第三章 资本市场与债券市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341451
    },
    {
      "id": "q_finmarket_v2_91",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "按报价方式划分，债券交易方式分为？",
      "options": [
        {
          "key": "A",
          "text": "现券交易和回购交易"
        },
        {
          "key": "B",
          "text": "全价交易和净价交易"
        },
        {
          "key": "C",
          "text": "场内交易和场外交易"
        },
        {
          "key": "D",
          "text": "期货交易和远期交易"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "按报价方式：全价交易、净价交易；按交易性质：现券、期货、回购交易。",
      "tags": [
        "第三章 资本市场与债券市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341461
    },
    {
      "id": "q_finmarket_v2_92",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "下列哪一项不属于债券的性质？",
      "options": [
        {
          "key": "A",
          "text": "债券属于有价证券"
        },
        {
          "key": "B",
          "text": "债券是债权的表现"
        },
        {
          "key": "C",
          "text": "债券是一种信用关系的凭证"
        },
        {
          "key": "D",
          "text": "债券是股权的证明"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "债券性质四点：属于有价证券、是一种虚拟债券、是债权的表现、是信用关系的凭证；股权证明是股票。",
      "tags": [
        "第三章 资本市场与债券市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341471
    },
    {
      "id": "q_finmarket_v2_93",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "债券按发行条款中是否支付利息的不同可分为？",
      "options": [
        {
          "key": "A",
          "text": "贴现债券、附息债券、息票累积债券"
        },
        {
          "key": "B",
          "text": "政府债券、金融债券、公司债券"
        },
        {
          "key": "C",
          "text": "公募债券、私募债券"
        },
        {
          "key": "D",
          "text": "记名债券、不记名债券"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "按发行条款是否支付利息：贴现债券（贴水债券）、附息债券、息票累积债券；其余选项分别是按发行主体、募集方式、是否记名划分。",
      "tags": [
        "第三章 资本市场与债券市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341481
    },
    {
      "id": "q_finmarket_v2_94",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "记账式债券是按什么标准划分的？",
      "options": [
        {
          "key": "A",
          "text": "根据募集方式不同"
        },
        {
          "key": "B",
          "text": "根据债券券面形态不同"
        },
        {
          "key": "C",
          "text": "根据担保性质不同"
        },
        {
          "key": "D",
          "text": "根据计息方式不同"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "按券面形态分实物债券、凭证式债券、记账式债券。",
      "tags": [
        "第三章 资本市场与债券市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341491
    },
    {
      "id": "q_finmarket_v2_95",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "可赎回债券和不可赎回债券是按什么标准划分的？",
      "options": [
        {
          "key": "A",
          "text": "根据债券是否能够提前偿还"
        },
        {
          "key": "B",
          "text": "根据债券偿还方式不同"
        },
        {
          "key": "C",
          "text": "根据债券付息方式不同"
        },
        {
          "key": "D",
          "text": "根据债券面值货币和市场所在地不同"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "按是否能够提前偿还分可赎回、不可赎回债券；按偿还方式分一次到期、分期到期债券。",
      "tags": [
        "第三章 资本市场与债券市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341501
    },
    {
      "id": "q_finmarket_v2_96",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "债券发行者名称这一票面要素的作用是？",
      "options": [
        {
          "key": "A",
          "text": "确定计值货币的品种"
        },
        {
          "key": "B",
          "text": "指明债务主体，明确发行人偿还本息的义务"
        },
        {
          "key": "C",
          "text": "规定债券票面的金额"
        },
        {
          "key": "D",
          "text": "反映借贷资金市场利率水平"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "发行者名称指明了债务主体，既明确发行人应履行对债权人偿还本息的义务，也为债权人到期追索本金和利息提供了依据。",
      "tags": [
        "第三章 资本市场与债券市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341511
    },
    {
      "id": "q_finmarket_v2_97",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "下列哪一项不在课件列举的「债券市场的主体」之中？",
      "options": [
        {
          "key": "A",
          "text": "债券发行人"
        },
        {
          "key": "B",
          "text": "投资者"
        },
        {
          "key": "C",
          "text": "市场监管者"
        },
        {
          "key": "D",
          "text": "债券交易的组织者"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "债券市场的主体包括发行人、投资者、市场监管者及一些中介机构；交易的组织者出现在流通市场「债券参与者」中。",
      "tags": [
        "第三章 资本市场与债券市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341521
    },
    {
      "id": "q_finmarket_v2_98",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "穆迪评级中，Cc 级属于？",
      "options": [
        {
          "key": "A",
          "text": "中下级债券"
        },
        {
          "key": "B",
          "text": "不宜长期投资债券"
        },
        {
          "key": "C",
          "text": "信誉不好的债券"
        },
        {
          "key": "D",
          "text": "高度投机性债券"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "Bb 级中下级、B 级不宜长期投资、Ccc 级信誉不好、Cc 级高度投机、C 级最低。",
      "tags": [
        "第三章 资本市场与债券市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341531
    },
    {
      "id": "q_finmarket_v2_99",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "穆迪评级中最低等级的债券是？",
      "options": [
        {
          "key": "A",
          "text": "B 级"
        },
        {
          "key": "B",
          "text": "Ccc 级"
        },
        {
          "key": "C",
          "text": "Cc 级"
        },
        {
          "key": "D",
          "text": "C 级"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "穆迪三等九级由高到低：Aaa、Aa、A、Bbb、Bb、B、Ccc、Cc、C，C 级最低。",
      "tags": [
        "第三章 资本市场与债券市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341541
    },
    {
      "id": "q_finmarket_v2_100",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "招标式确定债券发行价格时，按照标的不同分为？",
      "options": [
        {
          "key": "A",
          "text": "价格招标和收益率招标"
        },
        {
          "key": "B",
          "text": "荷兰式招标和美国式招标"
        },
        {
          "key": "C",
          "text": "公募招标和私募招标"
        },
        {
          "key": "D",
          "text": "代理招标和包销招标"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "招标式：按标的不同分价格招标和收益率招标；按招标规则不同分荷兰式、美国式和混合式招标。",
      "tags": [
        "第三章 资本市场与债券市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341551
    },
    {
      "id": "q_finmarket_v2_101",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "下列哪一项不在课件列举的「债券参与者」之中？",
      "options": [
        {
          "key": "A",
          "text": "债券投资者"
        },
        {
          "key": "B",
          "text": "债券交易的组织者"
        },
        {
          "key": "C",
          "text": "市场监管者"
        },
        {
          "key": "D",
          "text": "债券发行人"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "债券参与者包括投资者、交易的组织者、市场监管者；发行人出现在「债券市场的主体」中，两组列举不要混。",
      "tags": [
        "第三章 资本市场与债券市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341561
    },
    {
      "id": "q_finmarket_v2_102",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "下列哪一项不属于我国债券流通市场的类型？",
      "options": [
        {
          "key": "A",
          "text": "银行间债券市场"
        },
        {
          "key": "B",
          "text": "交易所市场"
        },
        {
          "key": "C",
          "text": "商业银行柜台市场"
        },
        {
          "key": "D",
          "text": "同业拆借市场"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "我国债券流通市场的类型：银行间债券市场、交易所市场、商业银行柜台市场；同业拆借市场是货币市场子市场（第二章）。",
      "tags": [
        "第三章 资本市场与债券市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341571
    },
    {
      "id": "q_finmarket_v2_103",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "债券的性质包括？",
      "options": [
        {
          "key": "A",
          "text": "属于有价证券"
        },
        {
          "key": "B",
          "text": "是债权的表现"
        },
        {
          "key": "C",
          "text": "是信用关系的凭证"
        },
        {
          "key": "D",
          "text": "是股权的证明"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "债券性质：有价证券、虚拟债券、债权的表现、信用关系的凭证；不是股权证明。",
      "tags": [
        "第三章 资本市场与债券市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341581
    },
    {
      "id": "q_finmarket_v2_104",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "政府债券包括？",
      "options": [
        {
          "key": "A",
          "text": "中央政府债券"
        },
        {
          "key": "B",
          "text": "政府机构债券"
        },
        {
          "key": "C",
          "text": "地方政府债券"
        },
        {
          "key": "D",
          "text": "公司债券"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "政府债券分中央政府、政府机构、地方政府债券；公司债券是另一类。",
      "tags": [
        "第三章 资本市场与债券市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341591
    },
    {
      "id": "q_finmarket_v2_105",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "债券的票面要素包括？",
      "options": [
        {
          "key": "A",
          "text": "票面价值"
        },
        {
          "key": "B",
          "text": "到期期限"
        },
        {
          "key": "C",
          "text": "票面利率"
        },
        {
          "key": "D",
          "text": "发行者名称"
        },
        {
          "key": "E",
          "text": "承销商名称"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "四大票面要素：票面价值、到期期限、票面利率、发行者名称。",
      "tags": [
        "第三章 资本市场与债券市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341601
    },
    {
      "id": "q_finmarket_v2_106",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "债券票面利率的确定取决于？",
      "options": [
        {
          "key": "A",
          "text": "借贷资金市场利率水平"
        },
        {
          "key": "B",
          "text": "筹资者的资信"
        },
        {
          "key": "C",
          "text": "债券期限长短"
        },
        {
          "key": "D",
          "text": "投资者人数"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "票面利率取决于市场利率水平、筹资者资信、债券期限长短。",
      "tags": [
        "第三章 资本市场与债券市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341611
    },
    {
      "id": "q_finmarket_v2_107",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "我国债券流通市场的类型包括？",
      "options": [
        {
          "key": "A",
          "text": "银行间债券市场"
        },
        {
          "key": "B",
          "text": "交易所市场"
        },
        {
          "key": "C",
          "text": "商业银行柜台市场"
        },
        {
          "key": "D",
          "text": "期货市场"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "我国债券流通市场：银行间、交易所、商业银行柜台三大市场。",
      "tags": [
        "第三章 资本市场与债券市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341621
    },
    {
      "id": "q_finmarket_v2_108",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "下列关于债券性质的说法，正确的有？",
      "options": [
        {
          "key": "A",
          "text": "债券属于有价证券"
        },
        {
          "key": "B",
          "text": "债券是一种虚拟债券"
        },
        {
          "key": "C",
          "text": "债券是债权的表现"
        },
        {
          "key": "D",
          "text": "债券是一种信用关系的凭证"
        },
        {
          "key": "E",
          "text": "债券代表持有人对发行人的所有权"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "四项均为课件列举的债券性质；债券代表债权，不代表所有权。",
      "tags": [
        "第三章 资本市场与债券市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341631
    },
    {
      "id": "q_finmarket_v2_109",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "债券按发行主体的不同可分为？",
      "options": [
        {
          "key": "A",
          "text": "政府债券"
        },
        {
          "key": "B",
          "text": "金融债券"
        },
        {
          "key": "C",
          "text": "公司债券"
        },
        {
          "key": "D",
          "text": "贴现债券"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "按发行主体分政府债券、金融债券、公司债券；贴现债券是按发行条款是否支付利息划分的。",
      "tags": [
        "第三章 资本市场与债券市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341641
    },
    {
      "id": "q_finmarket_v2_110",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "下列关于债券按发行主体分类的说法，正确的有？",
      "options": [
        {
          "key": "A",
          "text": "政府债券包括中央政府债券、政府机构债券和地方政府债券"
        },
        {
          "key": "B",
          "text": "金融债券由银行和非银行金融机构发行"
        },
        {
          "key": "C",
          "text": "公司债券又称企业债券"
        },
        {
          "key": "D",
          "text": "贴现债券是按发行主体划分的一类"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "贴现债券（又称贴水债券）是按发行条款中是否支付利息划分的，不是按发行主体。",
      "tags": [
        "第三章 资本市场与债券市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341651
    },
    {
      "id": "q_finmarket_v2_111",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "下列债券分类标准与类型的对应，正确的有？",
      "options": [
        {
          "key": "A",
          "text": "根据募集方式不同分为公募债券和私募债券"
        },
        {
          "key": "B",
          "text": "根据担保性质不同分为有担保债券和无担保债券"
        },
        {
          "key": "C",
          "text": "根据券面形态不同分为实物债券、凭证式债券、记账式债券"
        },
        {
          "key": "D",
          "text": "根据是否有持券人的姓名或名称分为记名债券和不记名债券"
        },
        {
          "key": "E",
          "text": "根据募集方式不同分为记名债券和不记名债券"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "记名/不记名是按是否有持券人姓名或名称划分，不是按募集方式。",
      "tags": [
        "第三章 资本市场与债券市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341661
    },
    {
      "id": "q_finmarket_v2_112",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "下列债券分类标准与类型的对应，正确的有？",
      "options": [
        {
          "key": "A",
          "text": "根据付息方式不同分为零息债券、固定利率债券和浮动利率债券"
        },
        {
          "key": "B",
          "text": "根据是否能够提前偿还分为可赎回债券和不可赎回债券"
        },
        {
          "key": "C",
          "text": "根据偿还方式不同分为一次到期债券和分期到期债券"
        },
        {
          "key": "D",
          "text": "根据计息方式不同分为单利债券、复利债券和累进利率债券"
        },
        {
          "key": "E",
          "text": "根据付息方式不同分为可转换债券和不可转换债券"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "可转换/不可转换是按是否可以转换成公司债券（课件原文）划分，不是按付息方式。",
      "tags": [
        "第三章 资本市场与债券市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341671
    },
    {
      "id": "q_finmarket_v2_113",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "下列关于债券分类的说法，正确的有？",
      "options": [
        {
          "key": "A",
          "text": "根据面值货币和市场所在地不同分为国内债券和国际债券"
        },
        {
          "key": "B",
          "text": "根据偿还期限的长短不同分为短期债券、中期债券和长期债券"
        },
        {
          "key": "C",
          "text": "根据是否可以转换成公司债券分为可转换债券和不可转换债券"
        },
        {
          "key": "D",
          "text": "根据面值货币和市场所在地不同分为公募债券和私募债券"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "公募/私募是按募集方式划分。",
      "tags": [
        "第三章 资本市场与债券市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341681
    },
    {
      "id": "q_finmarket_v2_114",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "债券的票面价值这一要素包括？",
      "options": [
        {
          "key": "A",
          "text": "确定计值货币的品种"
        },
        {
          "key": "B",
          "text": "规定债券票面的金额"
        },
        {
          "key": "C",
          "text": "指明债务主体"
        },
        {
          "key": "D",
          "text": "确定债券的到期期限"
        }
      ],
      "answer": [
        "A",
        "B"
      ],
      "explanation": "票面价值包括确定计值货币的品种、规定债券票面的金额；指明债务主体是发行者名称要素。",
      "tags": [
        "第三章 资本市场与债券市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341691
    },
    {
      "id": "q_finmarket_v2_115",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "债券到期期限的确定受下列哪些因素影响？",
      "options": [
        {
          "key": "A",
          "text": "资金使用方向"
        },
        {
          "key": "B",
          "text": "市场利率变化"
        },
        {
          "key": "C",
          "text": "债券的变现能力"
        },
        {
          "key": "D",
          "text": "筹资者的资信"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "到期期限受资金使用方向、市场利率变化、债券变现能力影响；筹资者资信影响的是票面利率。",
      "tags": [
        "第三章 资本市场与债券市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341701
    },
    {
      "id": "q_finmarket_v2_116",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "下列关于债券发行者名称的说法，正确的有？",
      "options": [
        {
          "key": "A",
          "text": "指明了债务主体"
        },
        {
          "key": "B",
          "text": "明确了债券发行人应履行对债权人偿还本息的义务"
        },
        {
          "key": "C",
          "text": "为债权人到期追索本金和利息提供了依据"
        },
        {
          "key": "D",
          "text": "确定了债券的计值货币品种"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "计值货币品种由票面价值要素确定。",
      "tags": [
        "第三章 资本市场与债券市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341711
    },
    {
      "id": "q_finmarket_v2_117",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "债券市场的主体包括？",
      "options": [
        {
          "key": "A",
          "text": "债券发行人"
        },
        {
          "key": "B",
          "text": "投资者"
        },
        {
          "key": "C",
          "text": "市场监管者"
        },
        {
          "key": "D",
          "text": "一些中介机构"
        },
        {
          "key": "E",
          "text": "债券交易的组织者"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "课件原文：债券市场的主体包括债券发行人、投资者和市场监管者及一些中介机构。「债券交易的组织者」是流通市场「债券参与者」的列举，不要混。",
      "tags": [
        "第三章 资本市场与债券市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341721
    },
    {
      "id": "q_finmarket_v2_118",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "债券的信用评级涉及下列哪些方面？",
      "options": [
        {
          "key": "A",
          "text": "信用评级阶段"
        },
        {
          "key": "B",
          "text": "信用评级的目的"
        },
        {
          "key": "C",
          "text": "信用评级的依据"
        },
        {
          "key": "D",
          "text": "信用评级的等级"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "课件列举四方面：信用评级阶段、信用评级的目的、信用评级的依据、信用评级的等级。",
      "tags": [
        "第三章 资本市场与债券市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341731
    },
    {
      "id": "q_finmarket_v2_119",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "下列关于穆迪公司长期债券评级等级的说法，正确的有？",
      "options": [
        {
          "key": "A",
          "text": "Aaa 级是质量最高的债券"
        },
        {
          "key": "B",
          "text": "Aa 级是高质量的债券"
        },
        {
          "key": "C",
          "text": "A 级是中上等级的债券"
        },
        {
          "key": "D",
          "text": "Bbb 级是中级债券"
        },
        {
          "key": "E",
          "text": "C 级是质量最高的债券"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "穆迪将长期债券分为三等九级：Aaa 质量最高，C 级为最低等级债券。",
      "tags": [
        "第三章 资本市场与债券市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341741
    },
    {
      "id": "q_finmarket_v2_120",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "债券发行价格的确定方式包括？",
      "options": [
        {
          "key": "A",
          "text": "招标式"
        },
        {
          "key": "B",
          "text": "簿记建档式"
        },
        {
          "key": "C",
          "text": "定价式"
        },
        {
          "key": "D",
          "text": "抽签式"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "三种确定方式：招标式、簿记建档式、定价式。",
      "tags": [
        "第三章 资本市场与债券市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341751
    },
    {
      "id": "q_finmarket_v2_121",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "招标式确定债券发行价格时，按照招标规则不同分为？",
      "options": [
        {
          "key": "A",
          "text": "荷兰式招标"
        },
        {
          "key": "B",
          "text": "美国式招标"
        },
        {
          "key": "C",
          "text": "混合式招标"
        },
        {
          "key": "D",
          "text": "价格招标"
        },
        {
          "key": "E",
          "text": "收益率招标"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "按招标规则分荷兰式、美国式、混合式招标；价格/收益率招标是按标的不同划分。",
      "tags": [
        "第三章 资本市场与债券市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341761
    },
    {
      "id": "q_finmarket_v2_122",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "债券参与者包括？",
      "options": [
        {
          "key": "A",
          "text": "债券投资者"
        },
        {
          "key": "B",
          "text": "债券交易的组织者"
        },
        {
          "key": "C",
          "text": "市场监管者"
        },
        {
          "key": "D",
          "text": "债券发行人"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "课件原文（流通市场）：债券参与者包括债券投资者、债券交易的组织者和市场监管者。发行人是「债券市场的主体」的列举。",
      "tags": [
        "第三章 资本市场与债券市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341771
    },
    {
      "id": "q_finmarket_v2_123",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "下列关于按照债券报价方式的不同分类的说法，正确的有？",
      "options": [
        {
          "key": "A",
          "text": "按照报价方式的不同分为全价交易和净价交易"
        },
        {
          "key": "B",
          "text": "按照交易性质的不同分为现券交易、期货交易和回购交易"
        },
        {
          "key": "C",
          "text": "按照报价方式的不同分为现券交易和回购交易"
        },
        {
          "key": "D",
          "text": "按照报价方式的不同分为场内交易和场外交易"
        }
      ],
      "answer": [
        "A",
        "B"
      ],
      "explanation": "按报价方式：全价交易、净价交易；按交易性质：现券、期货、回购交易；场内/场外是流通市场的构成。",
      "tags": [
        "第三章 资本市场与债券市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341781
    },
    {
      "id": "q_finmarket_v2_124",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【名词解释】创业板市场",
      "options": [],
      "answer": "创业板市场又称二板市场，是指主板之外的、专为暂时无法上市的中小企业和新兴高科技公司提供融资途径和成长空间的证券交易市场。",
      "explanation": "答出又称二板市场、主板之外、服务对象是暂时无法上市的中小企业和新兴高科技公司、提供融资途径和成长空间即可。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341791
    },
    {
      "id": "q_finmarket_v2_125",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【名词解释】股票发行市场",
      "options": [],
      "answer": "股票发行市场又称一级市场，是指股票初次发行的市场，是股份公司通过证券市场直接向投资者筹集资金的场所。",
      "explanation": "答出又称一级市场、股票初次发行的市场、股份公司通过证券市场直接向投资者筹集资金的场所即可。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341801
    },
    {
      "id": "q_finmarket_v2_126",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【简答题】简述创业板市场的风险分析。",
      "options": [],
      "answer": "创业板市场的风险包括：①经营风险；②诚信风险；③股价大幅波动的风险；④创业企业技术风险；⑤投资者不成熟引发的风险；⑥中介机构服务水平不高带来的风险。",
      "explanation": "六项风险逐条列出：经营、诚信、股价大幅波动、技术、投资者不成熟、中介机构服务水平不高。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341811
    },
    {
      "id": "q_finmarket_v2_127",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【计算题】课件例（表 4-1）：四只股票基期市价 5、8、10、15 元，报告期市价 8、12、14、18 元，按相对法计算的简单算术股价指数是多少？（基期为 100）",
      "options": [],
      "answer": "142.5",
      "explanation": "相对法：(8/5 + 12/8 + 14/10 + 18/15)/4 × 100 = 142.5。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341821
    },
    {
      "id": "q_finmarket_v2_128",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【计算题】课件例（表 4-1）：四只股票基期市价 5、8、10、15 元，报告期市价 8、12、14、18 元，按综合法计算的股价指数约为多少？（基期为 100，保留一位小数）",
      "options": [],
      "answer": "136.8",
      "explanation": "综合法：(8+12+14+18)/(5+8+10+15) × 100 = 52/38 × 100 ≈ 136.8。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341831
    },
    {
      "id": "q_finmarket_v2_129",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【计算题】课件例（表 4-1）：A、B、C、D 基期市价 5、8、10、15 元，报告期市价 8、12、14、18元，基期发行量 3000、6000、5000、7000 万股。用基期权数法计算的加权股价指数约为多少？（基期为 100，保留一位小数）",
      "options": [],
      "answer": "133.9",
      "explanation": "基期权数法（拉氏）：ΣP1Q0 / ΣP0Q0 × 100 = (8×3000+12×6000+14×5000+18×7000) /(5×3000+8×6000+10×5000+15×7000) × 100 = 292000/218000 × 100 ≈ 133.9。权数用基期发行量。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341841
    },
    {
      "id": "q_finmarket_v2_130",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【计算题】课件例（表 4-1）：A、B、C、D 四只股票基期市价 5、8、10、15 元，报告期市价 8、12、14、18 元，报告期发行量为 5000、6000、6000、10000 万股。用报告期权数法计算的加权股价指数约为多少？（基期为 100，保留一位小数）",
      "options": [],
      "answer": "132.9",
      "explanation": "报告期权数法（派氏）：ΣP1Q1 / ΣP0Q1 × 100 = (8×5000+12×6000+14×6000+18×10000) /(5×5000+8×6000+10×6000+15×10000) × 100 = 376000/283000 × 100 ≈ 132.9。权数用报告期发行量。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341851
    },
    {
      "id": "q_finmarket_v2_131",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【计算题】课件例（表 4-1）：用基期权数法计算的加权股价指数约为 133.9，用报告期权数法计算的加权股价指数约为 132.9，用几何加权法（费雪理想公式）计算的股价指数约为多少？（保留一位小数）",
      "options": [],
      "answer": "133.4",
      "explanation": "几何加权法是对基期权数与报告期权数两种指数的几何平均：√(133.9 × 132.9) ≈ 133.4。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341861
    },
    {
      "id": "q_finmarket_v2_132",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "股东不能要求公司退还本金，只能通过转让收回投资，这体现股票的？",
      "options": [
        {
          "key": "A",
          "text": "收益性"
        },
        {
          "key": "B",
          "text": "非返还性"
        },
        {
          "key": "C",
          "text": "稳定性"
        },
        {
          "key": "D",
          "text": "伸缩性"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "非返还性是股票八大特征之一，也是与债券到期还本的根本区别。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341871
    },
    {
      "id": "q_finmarket_v2_133",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "普通股股东的基本权利不包括？",
      "options": [
        {
          "key": "A",
          "text": "参与经营权"
        },
        {
          "key": "B",
          "text": "盈利分配权"
        },
        {
          "key": "C",
          "text": "优先认股权"
        },
        {
          "key": "D",
          "text": "固定股息权"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "普通股权利：参与经营权、盈利分配权、优先认股权、剩余资产索取权；股息固定是优先股的特点。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341881
    },
    {
      "id": "q_finmarket_v2_134",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "公司破产时，剩余财产的清偿顺序是？",
      "options": [
        {
          "key": "A",
          "text": "普通股→优先股→债权人"
        },
        {
          "key": "B",
          "text": "债权人→优先股→普通股"
        },
        {
          "key": "C",
          "text": "优先股→债权人→普通股"
        },
        {
          "key": "D",
          "text": "债权人→普通股→优先股"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "优先股对剩余财产的要求权在债权人之后、普通股之前。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341891
    },
    {
      "id": "q_finmarket_v2_135",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "创业板市场又称？",
      "options": [
        {
          "key": "A",
          "text": "主板市场"
        },
        {
          "key": "B",
          "text": "二板市场"
        },
        {
          "key": "C",
          "text": "第三市场"
        },
        {
          "key": "D",
          "text": "柜台市场"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "创业板又称二板市场，服务暂时无法上市的中小企业和新兴高科技公司。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341901
    },
    {
      "id": "q_finmarket_v2_136",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "下列哪一项是股票与债券的相同点？",
      "options": [
        {
          "key": "A",
          "text": "权利相同"
        },
        {
          "key": "B",
          "text": "期限相同"
        },
        {
          "key": "C",
          "text": "都属于有价证券"
        },
        {
          "key": "D",
          "text": "保本能力相同"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "相同点：都属于有价证券、都是筹资手段、收益率相互影响。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341911
    },
    {
      "id": "q_finmarket_v2_137",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "承销商不保证销售额、未售出股票可退回发行人且不承担风险的发行方式是？",
      "options": [
        {
          "key": "A",
          "text": "包销"
        },
        {
          "key": "B",
          "text": "承销"
        },
        {
          "key": "C",
          "text": "代销"
        },
        {
          "key": "D",
          "text": "直销"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "代销不承担风险；承销承担一定风险；包销承担全部风险。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341921
    },
    {
      "id": "q_finmarket_v2_138",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "承销商以低于发行价的价格把股票全部买进再转卖、承担全部风险的是？",
      "options": [
        {
          "key": "A",
          "text": "代销"
        },
        {
          "key": "B",
          "text": "包销"
        },
        {
          "key": "C",
          "text": "余额包销"
        },
        {
          "key": "D",
          "text": "助销"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "包销承担承销过程的全部风险。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341931
    },
    {
      "id": "q_finmarket_v2_139",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "我国沪市和深市属于哪种组织形式的证券交易所？",
      "options": [
        {
          "key": "A",
          "text": "公司制"
        },
        {
          "key": "B",
          "text": "会员制"
        },
        {
          "key": "C",
          "text": "合伙制"
        },
        {
          "key": "D",
          "text": "国有独资制"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "会员制交易所不以盈利为目的，如沪市和深市；目前国际上以公司制交易所居多。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341941
    },
    {
      "id": "q_finmarket_v2_140",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "场外交易市场（OTC）的价格形成方式是？",
      "options": [
        {
          "key": "A",
          "text": "公开竞价"
        },
        {
          "key": "B",
          "text": "商议达成"
        },
        {
          "key": "C",
          "text": "电脑自动撮合"
        },
        {
          "key": "D",
          "text": "政府定价"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "OTC 无固定集中场所，无法实行公开竞价，价格通过商议达成。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341951
    },
    {
      "id": "q_finmarket_v2_141",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "股票交易过程的正确顺序是？",
      "options": [
        {
          "key": "A",
          "text": "委托→开户→竞价成交→过户→清算交割"
        },
        {
          "key": "B",
          "text": "开户→委托→竞价成交→清算交割→过户"
        },
        {
          "key": "C",
          "text": "开户→竞价成交→委托→清算交割→过户"
        },
        {
          "key": "D",
          "text": "竞价成交→开户→委托→过户→清算交割"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "交易过程五步：开户、委托、竞价成交、清算交割、过户。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341961
    },
    {
      "id": "q_finmarket_v2_142",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "下列哪一项不属于股票的八大特征？",
      "options": [
        {
          "key": "A",
          "text": "收益性"
        },
        {
          "key": "B",
          "text": "流通性"
        },
        {
          "key": "C",
          "text": "非返还性"
        },
        {
          "key": "D",
          "text": "到期返还性"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "八大特征：收益性、风险性、稳定性、流通性、非返还性、股份的伸缩性、价格的波动性、经营决策的参与性。股票非返还，不能要求公司退还本金。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341971
    },
    {
      "id": "q_finmarket_v2_143",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "按股票所代表的股东权益不同，股票可分为？",
      "options": [
        {
          "key": "A",
          "text": "记名股票和不记名股票"
        },
        {
          "key": "B",
          "text": "普通股和优先股"
        },
        {
          "key": "C",
          "text": "A 股和 B 股"
        },
        {
          "key": "D",
          "text": "蓝筹股和成长股"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "按股东权益不同分普通股、优先股；记名/不记名按票面是否记载姓名，A/B 股按发行地及交易币种，蓝筹/成长按收益能力与风险特征划分。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341981
    },
    {
      "id": "q_finmarket_v2_144",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "普通股是股份公司必须发行的一种什么股票？",
      "options": [
        {
          "key": "A",
          "text": "基本股票"
        },
        {
          "key": "B",
          "text": "优先股票"
        },
        {
          "key": "C",
          "text": "记名股票"
        },
        {
          "key": "D",
          "text": "特种股票"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "课件原文：普通股是股份公司必须发行的一种基本股票，享有股东基本权利（如表决权、经营权等）。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409341991
    },
    {
      "id": "q_finmarket_v2_145",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "下列哪一类股票是按收益能力、风险特征划分的？",
      "options": [
        {
          "key": "A",
          "text": "成长股"
        },
        {
          "key": "B",
          "text": "记名股票"
        },
        {
          "key": "C",
          "text": "A 股"
        },
        {
          "key": "D",
          "text": "国家股"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "蓝筹股、成长股、收入股、周期股是按收益能力、风险特征划分；A 股按发行地及交易币种，国家股按投资主体划分。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342001
    },
    {
      "id": "q_finmarket_v2_146",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "下列哪一项不是股票与债券的相同点？",
      "options": [
        {
          "key": "A",
          "text": "都属于有价证券"
        },
        {
          "key": "B",
          "text": "都是筹措资金的手段"
        },
        {
          "key": "C",
          "text": "收益率相互影响"
        },
        {
          "key": "D",
          "text": "期限相同"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "相同点三项：都属于有价证券、都是筹措资金的手段、收益率相互影响；期限不同是不同点（股票无期限、债券有期限）。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342011
    },
    {
      "id": "q_finmarket_v2_147",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "下列哪一项不是课件列举的影响股票价格的因素？",
      "options": [
        {
          "key": "A",
          "text": "公司业绩"
        },
        {
          "key": "B",
          "text": "行业趋势"
        },
        {
          "key": "C",
          "text": "投资者情绪"
        },
        {
          "key": "D",
          "text": "股票票面面额大小"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "影响因素：公司业绩、行业趋势、利率和货币政策、政策及制度因素、心理因素、投资者情绪、人为操纵因素、政治及其他不可抗力的影响。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342021
    },
    {
      "id": "q_finmarket_v2_148",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "根据发行者推销出售股票的方式不同，股票发行方式可分为？",
      "options": [
        {
          "key": "A",
          "text": "公开发行和不公开发行"
        },
        {
          "key": "B",
          "text": "直接发行和间接发行"
        },
        {
          "key": "C",
          "text": "有偿增资和无偿增资"
        },
        {
          "key": "D",
          "text": "溢价发行和平价发行"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "按推销出售方式分直接发行、间接发行；公开/不公开按发行对象，有偿/无偿增资按是否缴纳股金，溢价/平价/折价按发行价格与票面金额关系划分。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342031
    },
    {
      "id": "q_finmarket_v2_149",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "根据投资者认购股票时是否缴纳股金，股票发行方式可分为？",
      "options": [
        {
          "key": "A",
          "text": "直接发行、间接发行"
        },
        {
          "key": "B",
          "text": "有偿增资、无偿增资、搭配增资"
        },
        {
          "key": "C",
          "text": "公开发行、不公开发行"
        },
        {
          "key": "D",
          "text": "溢价发行、平价发行、折价发行"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "按是否缴纳股金分有偿增资、无偿增资、搭配增资；直接/间接按推销出售方式，溢价/平价/折价按发行价格与票面金额关系划分。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342041
    },
    {
      "id": "q_finmarket_v2_150",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "发行中介与发行人签约，未达到合同发行数额的差额部分由中介机构自行承购、承担一定发行风险的是？",
      "options": [
        {
          "key": "A",
          "text": "代销"
        },
        {
          "key": "B",
          "text": "承销"
        },
        {
          "key": "C",
          "text": "包销"
        },
        {
          "key": "D",
          "text": "直接发行"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "代销不承担风险、未售出可退回；承销差额由中介自行承购、承担一定风险；包销全部买进再转卖、承担全部风险。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342051
    },
    {
      "id": "q_finmarket_v2_151",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "场内交易市场（证券交易所）的组织形式分为？",
      "options": [
        {
          "key": "A",
          "text": "公司制和会员制"
        },
        {
          "key": "B",
          "text": "公募制和私募制"
        },
        {
          "key": "C",
          "text": "直接制和间接制"
        },
        {
          "key": "D",
          "text": "议价制和竞价制"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "证券交易所组织形式分公司制（以盈利为目的的公司法人）与会员制（不以盈利为目的的社团法人，如沪市、深市）；目前以公司制交易所居多。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342061
    },
    {
      "id": "q_finmarket_v2_152",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "股票交易过程中，委托之后的下一步是？",
      "options": [
        {
          "key": "A",
          "text": "开户"
        },
        {
          "key": "B",
          "text": "竞价成交"
        },
        {
          "key": "C",
          "text": "清算、交割"
        },
        {
          "key": "D",
          "text": "过户"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "顺序：开户→委托→竞价成交→清算、交割→过户，委托之后是竞价成交。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342071
    },
    {
      "id": "q_finmarket_v2_153",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "股票的特征包括？",
      "options": [
        {
          "key": "A",
          "text": "收益性"
        },
        {
          "key": "B",
          "text": "风险性"
        },
        {
          "key": "C",
          "text": "非返还性"
        },
        {
          "key": "D",
          "text": "价格的波动性"
        },
        {
          "key": "E",
          "text": "到期还本性"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "八大特征：收益性、风险性、稳定性、流通性、非返还性、股份伸缩性、价格波动性、经营决策参与性；股票不还本。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342081
    },
    {
      "id": "q_finmarket_v2_154",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "优先股的特点包括？",
      "options": [
        {
          "key": "A",
          "text": "股息固定"
        },
        {
          "key": "B",
          "text": "正常时无表决权"
        },
        {
          "key": "C",
          "text": "可由公司赎回"
        },
        {
          "key": "D",
          "text": "盈利分配优先于普通股"
        },
        {
          "key": "E",
          "text": "必须上市交易"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "优先股不能上市交易，流通性受限制。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342091
    },
    {
      "id": "q_finmarket_v2_155",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "股票与债券的不同点包括？",
      "options": [
        {
          "key": "A",
          "text": "发行主体不同"
        },
        {
          "key": "B",
          "text": "权利不同"
        },
        {
          "key": "C",
          "text": "期限不同"
        },
        {
          "key": "D",
          "text": "风险不同"
        },
        {
          "key": "E",
          "text": "都是筹措资金的手段"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "「都是筹措资金的手段」是相同点；不同点共七项。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342101
    },
    {
      "id": "q_finmarket_v2_156",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "影响股票价格的因素包括？",
      "options": [
        {
          "key": "A",
          "text": "公司业绩"
        },
        {
          "key": "B",
          "text": "行业趋势"
        },
        {
          "key": "C",
          "text": "利率和货币政策"
        },
        {
          "key": "D",
          "text": "投资者情绪"
        },
        {
          "key": "E",
          "text": "票面面额大小"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "影响因素还包括政策制度、心理、人为操纵、政治及不可抗力等。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342111
    },
    {
      "id": "q_finmarket_v2_157",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "创业板市场的风险包括？",
      "options": [
        {
          "key": "A",
          "text": "经营风险"
        },
        {
          "key": "B",
          "text": "诚信风险"
        },
        {
          "key": "C",
          "text": "股价大幅波动的风险"
        },
        {
          "key": "D",
          "text": "创业企业技术风险"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "还包括投资者不成熟引发的风险、中介机构服务水平不高带来的风险。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342121
    },
    {
      "id": "q_finmarket_v2_158",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "股票的八大特征包括？",
      "options": [
        {
          "key": "A",
          "text": "稳定性"
        },
        {
          "key": "B",
          "text": "流通性"
        },
        {
          "key": "C",
          "text": "股份的伸缩性"
        },
        {
          "key": "D",
          "text": "经营决策的参与性"
        },
        {
          "key": "E",
          "text": "固定股息性"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "八大特征其余四项是收益性、风险性、非返还性、价格的波动性；股息固定是优先股的特点，不是股票的普遍特征。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342131
    },
    {
      "id": "q_finmarket_v2_159",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "下列关于普通股与优先股的说法，正确的有？",
      "options": [
        {
          "key": "A",
          "text": "普通股是股份公司必须发行的一种基本股票"
        },
        {
          "key": "B",
          "text": "优先股在盈利分配或者剩余财产分配上优先于普通股"
        },
        {
          "key": "C",
          "text": "优先股可由公司赎回"
        },
        {
          "key": "D",
          "text": "优先股正常时享有表决权"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "优先股正常时无表决权，只在特殊情况下具有临时表决权；且不能上市交易，流通性受限制。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342141
    },
    {
      "id": "q_finmarket_v2_160",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "普通股股东享有的四个权利包括？",
      "options": [
        {
          "key": "A",
          "text": "参与经营权"
        },
        {
          "key": "B",
          "text": "盈利分配权"
        },
        {
          "key": "C",
          "text": "优先认股权"
        },
        {
          "key": "D",
          "text": "剩余资产索取权"
        },
        {
          "key": "E",
          "text": "固定股息权"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "普通股四个权利：参与经营权、盈利分配权、优先认股权、剩余资产索取权；股息固定是优先股的特点。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342151
    },
    {
      "id": "q_finmarket_v2_161",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "按股票的收益能力、风险特征分类，股票可分为？",
      "options": [
        {
          "key": "A",
          "text": "蓝筹股"
        },
        {
          "key": "B",
          "text": "成长股"
        },
        {
          "key": "C",
          "text": "收入股"
        },
        {
          "key": "D",
          "text": "周期股"
        },
        {
          "key": "E",
          "text": "记名股票"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "按收益能力、风险特征分蓝筹股、成长股、收入股和周期股；记名股票是按票面是否记载投资者姓名划分的。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342161
    },
    {
      "id": "q_finmarket_v2_162",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "股票与债券的不同点包括？",
      "options": [
        {
          "key": "A",
          "text": "目的不同"
        },
        {
          "key": "B",
          "text": "收益不同"
        },
        {
          "key": "C",
          "text": "保本能力不同"
        },
        {
          "key": "D",
          "text": "权利不同"
        },
        {
          "key": "E",
          "text": "收益率相互影响"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "不同点七项：发行主体、权利、目的、期限、收益、风险、保本能力不同；「收益率相互影响」是相同点。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342171
    },
    {
      "id": "q_finmarket_v2_163",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "影响股票价格的因素包括？",
      "options": [
        {
          "key": "A",
          "text": "政策及制度因素"
        },
        {
          "key": "B",
          "text": "心理因素"
        },
        {
          "key": "C",
          "text": "人为操纵因素"
        },
        {
          "key": "D",
          "text": "政治及其他不可抗力的影响"
        },
        {
          "key": "E",
          "text": "股票票面面额"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "影响因素共八项，还包括公司业绩、行业趋势、利率和货币政策、投资者情绪；票面面额不是课件列举的影响因素。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342181
    },
    {
      "id": "q_finmarket_v2_164",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "下列股票发行方式分类的对应，正确的有？",
      "options": [
        {
          "key": "A",
          "text": "根据发行者推销出售股票的方式分为直接发行和间接发行"
        },
        {
          "key": "B",
          "text": "根据投资者认购股票时是否缴纳股金分为有偿增资、无偿增资和搭配增资"
        },
        {
          "key": "C",
          "text": "根据发行的对象分为公开发行和不公开发行"
        },
        {
          "key": "D",
          "text": "根据发行者推销出售股票的方式分为有偿增资和无偿增资"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "老师划的两个分类：按推销出售方式分直接/间接发行，按是否缴纳股金分有偿/无偿/搭配增资；公开/不公开是按发行对象划分。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342191
    },
    {
      "id": "q_finmarket_v2_165",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "根据投资者认购股票时是否缴纳股金划分的增资方式包括？",
      "options": [
        {
          "key": "A",
          "text": "有偿增资"
        },
        {
          "key": "B",
          "text": "无偿增资"
        },
        {
          "key": "C",
          "text": "搭配增资"
        },
        {
          "key": "D",
          "text": "溢价增资"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "三种增资方式：有偿增资、无偿增资、搭配增资；溢价发行是按发行价格与票面金额关系划分的。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342201
    },
    {
      "id": "q_finmarket_v2_166",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "股票流通市场的组织方式包括？",
      "options": [
        {
          "key": "A",
          "text": "场内交易市场（证券交易所）"
        },
        {
          "key": "B",
          "text": "场外交易市场（OTC）"
        },
        {
          "key": "C",
          "text": "第三市场"
        },
        {
          "key": "D",
          "text": "第四市场"
        },
        {
          "key": "E",
          "text": "一级市场"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "流通市场通常分为有组织的证券交易所、场外交易市场以及第三市场、第四市场；一级市场是发行市场，不是流通市场。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342211
    },
    {
      "id": "q_finmarket_v2_167",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "下列关于公司制证券交易所的说法，正确的有？",
      "options": [
        {
          "key": "A",
          "text": "由银行、证券公司、信托机构及各类公营或民营公司等共同出资组建"
        },
        {
          "key": "B",
          "text": "以盈利为目的的公司法人"
        },
        {
          "key": "C",
          "text": "优点是公正性、信用好，设施完善、服务齐全"
        },
        {
          "key": "D",
          "text": "缺点是为盈利常扩大规模助长投机，且有倒闭的可能"
        },
        {
          "key": "E",
          "text": "不以盈利为目的的社团法人"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "不以盈利为目的的社团法人是会员制交易所；公司制以盈利为目的，目前国际上以公司制交易所居多。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342221
    },
    {
      "id": "q_finmarket_v2_168",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "下列关于会员制证券交易所的说法，正确的有？",
      "options": [
        {
          "key": "A",
          "text": "以会员协会形式成立，不以盈利为目的的社团法人"
        },
        {
          "key": "B",
          "text": "主要由取得交易所会员资格的券商组成"
        },
        {
          "key": "C",
          "text": "沪市和深市属于会员制"
        },
        {
          "key": "D",
          "text": "优点是费用低、交易活跃、无倒闭风险"
        },
        {
          "key": "E",
          "text": "以盈利为目的的公司法人"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "会员制缺点是不提供担保、难以有效保障投资者利益，管理者和参与者合二为一、难以实现公正性；以盈利为目的是公司制。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342231
    },
    {
      "id": "q_finmarket_v2_169",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "场外交易市场（OTC）的特点包括？",
      "options": [
        {
          "key": "A",
          "text": "没有固定的集中的场所，分散于各地"
        },
        {
          "key": "B",
          "text": "由自营商（Dealers）来组织交易"
        },
        {
          "key": "C",
          "text": "无法实行公开竞价，价格通过商议达成"
        },
        {
          "key": "D",
          "text": "比证交所上市所受的管制少，灵活方便"
        },
        {
          "key": "E",
          "text": "在固定场所公开竞价撮合"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "场外交易又称柜台交易；固定场所公开竞价是场内交易市场（证券交易所）的特点。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342241
    },
    {
      "id": "q_finmarket_v2_170",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "股票交易过程包括下列哪些步骤？",
      "options": [
        {
          "key": "A",
          "text": "开户"
        },
        {
          "key": "B",
          "text": "委托"
        },
        {
          "key": "C",
          "text": "竞价成交"
        },
        {
          "key": "D",
          "text": "清算、交割"
        },
        {
          "key": "E",
          "text": "过户"
        },
        {
          "key": "F",
          "text": "上市申请"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "explanation": "交易过程五步：开户→委托→竞价成交→清算、交割→过户；上市申请是股票上市程序，不是交易过程。",
      "tags": [
        "第四章 股票市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342251
    },
    {
      "id": "q_finmarket_v2_171",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【简答题】简述封闭式基金与开放式基金的区别。",
      "options": [],
      "answer": "规模：封闭式总数固定，开放式总数可变。买卖方式：封闭式在交易所交易，开放式随时向管理公司或承销商申购赎回。价格形成：封闭式受供求影响较大，开放式以份额资产净值为基础。投资策略：封闭式可长期投资，开放式须保持资产流动性应对赎回。",
      "explanation": "四点区别。",
      "tags": [
        "第五章 证券投资基金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342261
    },
    {
      "id": "q_finmarket_v2_172",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【简答题】简述契约型基金与公司型基金的区别。",
      "options": [],
      "answer": "契约型基金是根据信托契约原理组建的代理投资制度，我国基金均为契约型基金；公司型基金依《公司法》和基金公司章程、通过募集基金股份设立、按股份公司方式运营。区别四点：①法律依据不同——契约型依据基金契约组建，公司型依照《公司法》组建；②投资者地位不同——契约型投资者购买份额后成为基金契约的当事人之一，公司型投资者购买股票后成为公司股东；③基金运营依据不同——契约型契约期满运营终止，公司型具有永久性；④基金发行的凭证不同——契约型为受益凭证，公司型为股票。",
      "explanation": "四点区别逐条写：法律依据、投资者地位、运营依据、发行凭证，并点明我国基金均为契约型。",
      "tags": [
        "第五章 证券投资基金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342271
    },
    {
      "id": "q_finmarket_v2_173",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【计算题】课件例：某开放式基金单位净值 2 元，申购费率 2%，投资人申购 10 万份，申购总额是多少元？",
      "options": [],
      "answer": "204000",
      "explanation": "申购金额 = 100000 × 2 = 200000 元，费用 = 200000 × 2% = 4000 元，总额 204000 元。",
      "tags": [
        "第五章 证券投资基金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342281
    },
    {
      "id": "q_finmarket_v2_174",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【计算题】课件例：某开放式基金单位净值 2 元，申购费率 2%，投资人申购 10 万元，可申购多少份额？（取整）",
      "options": [],
      "answer": "49019",
      "explanation": "份额 = 100000 / [2 × (1+2%)] = 49019.6，取 49019 份。",
      "tags": [
        "第五章 证券投资基金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342291
    },
    {
      "id": "q_finmarket_v2_175",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【计算题】课件例：投资者持有开放式基金 10 万份，单位净值 2 元，赎回费率 2%，全部赎回可收回多少元？",
      "options": [],
      "answer": "196000",
      "explanation": "赎回金额 = 100000 × 2 ×（1 − 2%）= 196000 元。",
      "tags": [
        "第五章 证券投资基金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342301
    },
    {
      "id": "q_finmarket_v2_176",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【计算题】某基金总资产 12000 万元、总负债 2000 万元、基金总份额 5000 万份，单位基金资产份额净值是多少元？",
      "options": [],
      "answer": "2",
      "explanation": "基金资产净值 = 总资产 − 总负债 = 12000 − 2000 = 10000 万元；单位净值 = 资产净值 / 总份额 = 10000 /5000 = 2 元。",
      "tags": [
        "第五章 证券投资基金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342311
    },
    {
      "id": "q_finmarket_v2_177",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【计算题】投资者持有开放式基金 5 万份，单位净值 1.5 元，赎回费率 1%，全部赎回可收回多少元？",
      "options": [],
      "answer": "74250",
      "explanation": "赎回金额 = 赎回数量 × 单位净值 ×（1 − 赎回费率）= 50000 × 1.5 × 99% = 74250 元。",
      "tags": [
        "第五章 证券投资基金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342321
    },
    {
      "id": "q_finmarket_v2_178",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "证券投资基金中，负责基金资产托管的是？",
      "options": [
        {
          "key": "A",
          "text": "基金管理人"
        },
        {
          "key": "B",
          "text": "基金托管人"
        },
        {
          "key": "C",
          "text": "基金持有人"
        },
        {
          "key": "D",
          "text": "基金发起人"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "托管人托管（保管）资产，管理人管理（运营投资），持有人持有凭证。",
      "tags": [
        "第五章 证券投资基金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342331
    },
    {
      "id": "q_finmarket_v2_179",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "我国的基金均为哪种法律形式？",
      "options": [
        {
          "key": "A",
          "text": "公司型基金"
        },
        {
          "key": "B",
          "text": "契约型基金"
        },
        {
          "key": "C",
          "text": "合伙型基金"
        },
        {
          "key": "D",
          "text": "信托型与公司型各半"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "课件明确：我国基金均为契约型基金。",
      "tags": [
        "第五章 证券投资基金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342341
    },
    {
      "id": "q_finmarket_v2_180",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "开放式基金的价格形成方式是？",
      "options": [
        {
          "key": "A",
          "text": "受市场供求影响较大"
        },
        {
          "key": "B",
          "text": "以基金份额资产净值为基础计算"
        },
        {
          "key": "C",
          "text": "由发行人固定定价"
        },
        {
          "key": "D",
          "text": "竞价拍卖形成"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "开放式以份额净值为基础；封闭式价格受市场供求影响较大。",
      "tags": [
        "第五章 证券投资基金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342351
    },
    {
      "id": "q_finmarket_v2_181",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "原基金管理人、托管人职责终止后，多久内没有新管理人和托管人承接，基金应终止清算？",
      "options": [
        {
          "key": "A",
          "text": "一个月"
        },
        {
          "key": "B",
          "text": "三个月"
        },
        {
          "key": "C",
          "text": "六个月"
        },
        {
          "key": "D",
          "text": "一年"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "六个月内没有新基金管理人和托管人承接的，基金终止与清算。",
      "tags": [
        "第五章 证券投资基金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342361
    },
    {
      "id": "q_finmarket_v2_182",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "下列哪一项不属于证券投资基金的性质？",
      "options": [
        {
          "key": "A",
          "text": "集合投资制度"
        },
        {
          "key": "B",
          "text": "信托投资方式"
        },
        {
          "key": "C",
          "text": "金融中介机构"
        },
        {
          "key": "D",
          "text": "存款机构"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "基金性质四点：集合投资制度、信托投资方式、金融中介机构、证券投资工具；基金不是存款机构，不保本保息。",
      "tags": [
        "第五章 证券投资基金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342371
    },
    {
      "id": "q_finmarket_v2_183",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "证券投资基金是一种什么投资方式？",
      "options": [
        {
          "key": "A",
          "text": "直接投资方式"
        },
        {
          "key": "B",
          "text": "信托投资方式"
        },
        {
          "key": "C",
          "text": "借贷投资方式"
        },
        {
          "key": "D",
          "text": "存款投资方式"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "课件原文：证券投资基金是一种信托投资方式，同时也是一种集合投资制度、金融中介机构和证券投资工具。",
      "tags": [
        "第五章 证券投资基金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342381
    },
    {
      "id": "q_finmarket_v2_184",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "下列哪一项不属于证券投资基金的特点？",
      "options": [
        {
          "key": "A",
          "text": "集合理财、专家管理"
        },
        {
          "key": "B",
          "text": "组合投资、分散风险"
        },
        {
          "key": "C",
          "text": "独立托管、保障安全"
        },
        {
          "key": "D",
          "text": "保本保收益"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "特点五组：集合理财专家管理、组合投资分散风险、利益共享风险共担、严格监管信息透明、独立托管保障安全；基金利益共享、风险共担，不保本保收益。",
      "tags": [
        "第五章 证券投资基金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342391
    },
    {
      "id": "q_finmarket_v2_185",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "下列哪一项不是证券投资基金与股票、债券的区别？",
      "options": [
        {
          "key": "A",
          "text": "投资者地位不同"
        },
        {
          "key": "B",
          "text": "价格取向不同"
        },
        {
          "key": "C",
          "text": "投资回收方式不同"
        },
        {
          "key": "D",
          "text": "募集资金的方式完全相同"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "区别六方面：投资者地位、所反映的关系、所筹资金的投向、风险水平、价格取向、投资回收方式不同。",
      "tags": [
        "第五章 证券投资基金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342401
    },
    {
      "id": "q_finmarket_v2_186",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "封闭式基金单位数不变，因此其投资策略上可以？",
      "options": [
        {
          "key": "A",
          "text": "进行长期投资"
        },
        {
          "key": "B",
          "text": "必须保持资产流动性应对赎回"
        },
        {
          "key": "C",
          "text": "随时接受新的投资"
        },
        {
          "key": "D",
          "text": "按净值申购赎回"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "封闭式基金总数固定、单位数不变，可进行长期投资；开放式不能全部用来投资，必须保持基金资产的流动性。",
      "tags": [
        "第五章 证券投资基金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342411
    },
    {
      "id": "q_finmarket_v2_187",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "契约型基金发行的凭证是？",
      "options": [
        {
          "key": "A",
          "text": "股票"
        },
        {
          "key": "B",
          "text": "受益凭证"
        },
        {
          "key": "C",
          "text": "债券"
        },
        {
          "key": "D",
          "text": "存单"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "契约型基金发行受益凭证，公司型基金发行股票，这是两者的区别之一。",
      "tags": [
        "第五章 证券投资基金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342421
    },
    {
      "id": "q_finmarket_v2_188",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "基金管理人是基金资产的什么机构？",
      "options": [
        {
          "key": "A",
          "text": "保管机构"
        },
        {
          "key": "B",
          "text": "运营机构"
        },
        {
          "key": "C",
          "text": "凭证持有者"
        },
        {
          "key": "D",
          "text": "销售代理机构"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "管理人是基金资产的运营机构，托管人是保管机构，持有人是基金凭证的持有者。",
      "tags": [
        "第五章 证券投资基金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342431
    },
    {
      "id": "q_finmarket_v2_189",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "基金持有人是？",
      "options": [
        {
          "key": "A",
          "text": "基金资产的运营机构"
        },
        {
          "key": "B",
          "text": "基金资产的保管机构"
        },
        {
          "key": "C",
          "text": "基金凭证的持有者"
        },
        {
          "key": "D",
          "text": "基金的发起人"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "三大当事人：持有人是基金凭证的持有者，管理人运营资产，托管人保管资产。",
      "tags": [
        "第五章 证券投资基金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342441
    },
    {
      "id": "q_finmarket_v2_190",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "下列哪一项不属于证券投资基金的投资范围？",
      "options": [
        {
          "key": "A",
          "text": "国债"
        },
        {
          "key": "B",
          "text": "可转换债券"
        },
        {
          "key": "C",
          "text": "认股权证"
        },
        {
          "key": "D",
          "text": "房地产"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "投资范围包括上市和未上市的股票、认股权证、国债、地方债券、公司债券、可转换债券，不包括房地产。",
      "tags": [
        "第五章 证券投资基金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342451
    },
    {
      "id": "q_finmarket_v2_191",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "证券投资基金的投资限制包括？",
      "options": [
        {
          "key": "A",
          "text": "只对投资行为的限制"
        },
        {
          "key": "B",
          "text": "只对投资数量的限制"
        },
        {
          "key": "C",
          "text": "对投资行为和投资数量的限制"
        },
        {
          "key": "D",
          "text": "没有任何限制"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "课件原文：证券投资基金的投资限制包括对投资行为和投资数量的限制。",
      "tags": [
        "第五章 证券投资基金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342461
    },
    {
      "id": "q_finmarket_v2_192",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "下列哪一项属于基金的变更？",
      "options": [
        {
          "key": "A",
          "text": "基金运作方式变更"
        },
        {
          "key": "B",
          "text": "基金持有人大会决定终止"
        },
        {
          "key": "C",
          "text": "封闭式基金存续期满未被批准续期"
        },
        {
          "key": "D",
          "text": "基金合同规定的终止情形"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "变更包括合同变更、运作方式变更、扩募与续期；其余三项是基金终止与清算的情形。",
      "tags": [
        "第五章 证券投资基金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342471
    },
    {
      "id": "q_finmarket_v2_193",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "基金的扩募与基金的续期属于？",
      "options": [
        {
          "key": "A",
          "text": "基金的变更"
        },
        {
          "key": "B",
          "text": "基金的终止"
        },
        {
          "key": "C",
          "text": "基金的设立"
        },
        {
          "key": "D",
          "text": "基金的销售"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "基金变更包括基金合同变更、基金运作方式变更、基金的扩募与续期。",
      "tags": [
        "第五章 证券投资基金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342481
    },
    {
      "id": "q_finmarket_v2_194",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "证券投资基金的性质包括？",
      "options": [
        {
          "key": "A",
          "text": "集合投资制度"
        },
        {
          "key": "B",
          "text": "信托投资方式"
        },
        {
          "key": "C",
          "text": "金融中介机构"
        },
        {
          "key": "D",
          "text": "证券投资工具"
        },
        {
          "key": "E",
          "text": "存款机构"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "四种性质均为课件原文。",
      "tags": [
        "第五章 证券投资基金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342491
    },
    {
      "id": "q_finmarket_v2_195",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "证券投资基金的特点包括？",
      "options": [
        {
          "key": "A",
          "text": "集合理财、专家管理"
        },
        {
          "key": "B",
          "text": "组合投资、分散风险"
        },
        {
          "key": "C",
          "text": "利益共享、风险共担"
        },
        {
          "key": "D",
          "text": "严格监管、信息透明"
        },
        {
          "key": "E",
          "text": "保本保收益"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "还有独立托管、保障安全；基金不保本保收益。",
      "tags": [
        "第五章 证券投资基金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342501
    },
    {
      "id": "q_finmarket_v2_196",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "封闭式基金与开放式基金的区别包括？",
      "options": [
        {
          "key": "A",
          "text": "基金规模的可变性不同"
        },
        {
          "key": "B",
          "text": "基金单位的买卖方式不同"
        },
        {
          "key": "C",
          "text": "基金价格的形成方式不同"
        },
        {
          "key": "D",
          "text": "基金的投资策略不同"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "四点区别均为课件原文。",
      "tags": [
        "第五章 证券投资基金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342511
    },
    {
      "id": "q_finmarket_v2_197",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "契约型基金与公司型基金的区别包括？",
      "options": [
        {
          "key": "A",
          "text": "法律依据不同"
        },
        {
          "key": "B",
          "text": "投资者地位不同"
        },
        {
          "key": "C",
          "text": "基金运营依据不同"
        },
        {
          "key": "D",
          "text": "基金发行的凭证不同"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "四点区别：法律依据、投资者地位、运营依据、发行凭证。",
      "tags": [
        "第五章 证券投资基金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342521
    },
    {
      "id": "q_finmarket_v2_198",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "基金的三大当事人是？",
      "options": [
        {
          "key": "A",
          "text": "基金持有人"
        },
        {
          "key": "B",
          "text": "基金管理人"
        },
        {
          "key": "C",
          "text": "基金托管人"
        },
        {
          "key": "D",
          "text": "基金承销商"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "持有人持有凭证、管理人运营资产、托管人保管资产。",
      "tags": [
        "第五章 证券投资基金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342531
    },
    {
      "id": "q_finmarket_v2_199",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "基金终止与清算的情形包括？",
      "options": [
        {
          "key": "A",
          "text": "封闭式基金存续期满未被批准续期"
        },
        {
          "key": "B",
          "text": "基金持有人大会决定终止"
        },
        {
          "key": "C",
          "text": "原管理人、托管人职责终止且六个月内无承接者"
        },
        {
          "key": "D",
          "text": "基金净值跌破面值"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "净值跌破面值不是终止情形。",
      "tags": [
        "第五章 证券投资基金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342541
    },
    {
      "id": "q_finmarket_v2_200",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "证券投资基金的特点包括？",
      "options": [
        {
          "key": "A",
          "text": "独立托管、保障安全"
        },
        {
          "key": "B",
          "text": "严格监管、信息透明"
        },
        {
          "key": "C",
          "text": "集合理财、专家管理"
        },
        {
          "key": "D",
          "text": "组合投资、分散风险"
        },
        {
          "key": "E",
          "text": "收益固定、风险为零"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "还有利益共享、风险共担；基金风险由投资者共担，收益不固定、风险不为零。",
      "tags": [
        "第五章 证券投资基金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342551
    },
    {
      "id": "q_finmarket_v2_201",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "证券投资基金与股票、债券的区别包括？",
      "options": [
        {
          "key": "A",
          "text": "投资者地位不同"
        },
        {
          "key": "B",
          "text": "所反映的关系不同"
        },
        {
          "key": "C",
          "text": "所筹资金的投向不同"
        },
        {
          "key": "D",
          "text": "风险水平不同"
        },
        {
          "key": "E",
          "text": "发行主体完全相同"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "区别六方面：投资者地位、所反映的关系、所筹资金的投向、风险水平、价格取向、投资回收方式不同。",
      "tags": [
        "第五章 证券投资基金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342561
    },
    {
      "id": "q_finmarket_v2_202",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "证券投资基金与股票、债券的区别包括？",
      "options": [
        {
          "key": "A",
          "text": "价格取向不同"
        },
        {
          "key": "B",
          "text": "投资回收方式不同"
        },
        {
          "key": "C",
          "text": "所筹资金的投向不同"
        },
        {
          "key": "D",
          "text": "风险水平不同"
        },
        {
          "key": "E",
          "text": "收益分配方式完全相同"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "六方面区别的其余两项是投资者地位不同、所反映的关系不同。",
      "tags": [
        "第五章 证券投资基金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342571
    },
    {
      "id": "q_finmarket_v2_203",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "证券投资基金当事人之间的关系包括？",
      "options": [
        {
          "key": "A",
          "text": "基金持有人与基金管理人之间的关系"
        },
        {
          "key": "B",
          "text": "基金管理人与基金托管人之间的关系"
        },
        {
          "key": "C",
          "text": "基金持有人与基金托管人之间的关系"
        },
        {
          "key": "D",
          "text": "基金持有人与基金承销商之间的关系"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "三方当事人两两之间共三组关系：持有人—管理人、管理人—托管人、持有人—托管人。",
      "tags": [
        "第五章 证券投资基金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342581
    },
    {
      "id": "q_finmarket_v2_204",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "下列关于基金三大当事人分工的说法，正确的有？",
      "options": [
        {
          "key": "A",
          "text": "基金持有人是基金凭证的持有者"
        },
        {
          "key": "B",
          "text": "基金管理人是基金资产的运营机构"
        },
        {
          "key": "C",
          "text": "基金托管人是基金资产的保管机构"
        },
        {
          "key": "D",
          "text": "基金托管人负责基金的投资决策"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "投资运营由管理人负责，托管人只负责资产保管，运营与保管分离、互相制衡。",
      "tags": [
        "第五章 证券投资基金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342591
    },
    {
      "id": "q_finmarket_v2_205",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "证券投资基金的投资范围包括？",
      "options": [
        {
          "key": "A",
          "text": "上市和未上市的股票"
        },
        {
          "key": "B",
          "text": "认股权证"
        },
        {
          "key": "C",
          "text": "国债"
        },
        {
          "key": "D",
          "text": "地方债券"
        },
        {
          "key": "E",
          "text": "房地产直接投资"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "投资范围共六类，还包括公司债券、可转换债券；房地产直接投资不在课件列举的范围内。",
      "tags": [
        "第五章 证券投资基金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342601
    },
    {
      "id": "q_finmarket_v2_206",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "证券投资基金的投资范围包括？",
      "options": [
        {
          "key": "A",
          "text": "公司债券"
        },
        {
          "key": "B",
          "text": "可转换债券"
        },
        {
          "key": "C",
          "text": "地方债券"
        },
        {
          "key": "D",
          "text": "认股权证"
        },
        {
          "key": "E",
          "text": "外汇现货"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "投资范围六类：上市和未上市的股票、认股权证、国债、地方债券、公司债券、可转换债券。",
      "tags": [
        "第五章 证券投资基金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342611
    },
    {
      "id": "q_finmarket_v2_207",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "基金的变更包括？",
      "options": [
        {
          "key": "A",
          "text": "基金合同变更"
        },
        {
          "key": "B",
          "text": "基金运作方式变更"
        },
        {
          "key": "C",
          "text": "基金的扩募与基金的续期"
        },
        {
          "key": "D",
          "text": "基金净值变更"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "变更三项：基金合同变更、基金运作方式变更、基金的扩募与续期；净值变动不是基金变更。",
      "tags": [
        "第五章 证券投资基金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342621
    },
    {
      "id": "q_finmarket_v2_208",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "基金终止与清算的情形包括？",
      "options": [
        {
          "key": "A",
          "text": "封闭式基金存续期满未被批准续期的"
        },
        {
          "key": "B",
          "text": "基金持有人大会决定终止的"
        },
        {
          "key": "C",
          "text": "基金合同或者基金章程规定的情形"
        },
        {
          "key": "D",
          "text": "基金净值跌破面值"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "终止情形共四种，还包括原管理人、托管人职责终止且六个月内无新管理人和托管人承接的；净值跌破面值不是终止情形。",
      "tags": [
        "第五章 证券投资基金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342631
    },
    {
      "id": "q_finmarket_v2_209",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【名词解释】外汇市场",
      "options": [],
      "answer": "外汇市场是指进行货币买卖、兑换的市场，由经营外汇业务的各种金融机构、外汇需求者、外汇供给者、买卖中介机构以及个人进行外汇买卖、调剂外汇供求的场所。外汇买卖包括本币与外币之间的买卖、不同外汇之间的买卖两种形式。",
      "explanation": "答出进行货币买卖兑换、参与者构成、调剂外汇供求的场所即可，两种买卖形式可一并写上。",
      "tags": [
        "第六章 外汇市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342641
    },
    {
      "id": "q_finmarket_v2_210",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "外汇市场是指进行什么的市场？",
      "options": [
        {
          "key": "A",
          "text": "证券买卖"
        },
        {
          "key": "B",
          "text": "货币买卖、兑换"
        },
        {
          "key": "C",
          "text": "黄金交易"
        },
        {
          "key": "D",
          "text": "保险承保"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "外汇市场是进行货币买卖、兑换，调剂外汇供求的场所。",
      "tags": [
        "第六章 外汇市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342651
    },
    {
      "id": "q_finmarket_v2_211",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "下列哪一项不属于外汇买卖的形式？",
      "options": [
        {
          "key": "A",
          "text": "本币与外币之间的买卖"
        },
        {
          "key": "B",
          "text": "不同外汇之间的买卖"
        },
        {
          "key": "C",
          "text": "本币与本币之间的买卖"
        },
        {
          "key": "D",
          "text": "以上都属于"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "两种形式：本币与外币之间、不同外汇之间的买卖。",
      "tags": [
        "第六章 外汇市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342661
    },
    {
      "id": "q_finmarket_v2_212",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "外汇市场全天候运行的原因是？",
      "options": [
        {
          "key": "A",
          "text": "交易所夜盘制度"
        },
        {
          "key": "B",
          "text": "全球各时区市场接力连续交易"
        },
        {
          "key": "C",
          "text": "政府强制要求"
        },
        {
          "key": "D",
          "text": "经纪人轮班报价"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "全球一体化使各时区市场接力，外汇市场全天候运行。",
      "tags": [
        "第六章 外汇市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342671
    },
    {
      "id": "q_finmarket_v2_213",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "1998 年香港特区政府干预市场的主要目标是？",
      "options": [
        {
          "key": "A",
          "text": "推高房价"
        },
        {
          "key": "B",
          "text": "维持港币联系汇率，保卫港币和股市"
        },
        {
          "key": "C",
          "text": "收购汇丰控股"
        },
        {
          "key": "D",
          "text": "打击出口贸易"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "港府动用外汇基金介入股市和股指期货，挫败投机者操纵，维持联系汇率。",
      "tags": [
        "第六章 外汇市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342681
    },
    {
      "id": "q_finmarket_v2_214",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "按交割时间划分，外汇市场分为？",
      "options": [
        {
          "key": "A",
          "text": "有形市场和无形市场"
        },
        {
          "key": "B",
          "text": "批发市场和零售市场"
        },
        {
          "key": "C",
          "text": "即期市场和远期市场"
        },
        {
          "key": "D",
          "text": "自由市场和官方市场"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "按交割时间：即期、远期外汇市场；其余选项对应其他分类标准。",
      "tags": [
        "第六章 外汇市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342691
    },
    {
      "id": "q_finmarket_v2_215",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "按交易管制程度划分，外汇市场分为？",
      "options": [
        {
          "key": "A",
          "text": "区域性市场和国际性市场"
        },
        {
          "key": "B",
          "text": "自由外汇市场和官方外汇市场"
        },
        {
          "key": "C",
          "text": "批发市场和零售市场"
        },
        {
          "key": "D",
          "text": "即期市场和远期市场"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "按管制程度：自由外汇市场、官方外汇市场。",
      "tags": [
        "第六章 外汇市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342701
    },
    {
      "id": "q_finmarket_v2_216",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "外汇市场上最重要的参与者是？",
      "options": [
        {
          "key": "A",
          "text": "顾客"
        },
        {
          "key": "B",
          "text": "外汇经纪人"
        },
        {
          "key": "C",
          "text": "外汇银行"
        },
        {
          "key": "D",
          "text": "跨国公司"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "外汇银行是外汇市场上最重要的参与者，同业交易占大比重；顾客地位仅次于外汇银行。",
      "tags": [
        "第六章 外汇市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342711
    },
    {
      "id": "q_finmarket_v2_217",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "外汇银行又称？",
      "options": [
        {
          "key": "A",
          "text": "外汇指定银行"
        },
        {
          "key": "B",
          "text": "中央银行"
        },
        {
          "key": "C",
          "text": "投资银行"
        },
        {
          "key": "D",
          "text": "政策性银行"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "外汇银行经央行批准经营外汇业务，又叫外汇指定银行。",
      "tags": [
        "第六章 外汇市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342721
    },
    {
      "id": "q_finmarket_v2_218",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "外汇经纪人的收入来源是？",
      "options": [
        {
          "key": "A",
          "text": "买卖价差"
        },
        {
          "key": "B",
          "text": "为买卖双方接洽交易赚取的佣金"
        },
        {
          "key": "C",
          "text": "政府补贴"
        },
        {
          "key": "D",
          "text": "利息收入"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "经纪人是接洽交易的中间商，赚取佣金，作用是提高成交速度与价格效率。",
      "tags": [
        "第六章 外汇市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342731
    },
    {
      "id": "q_finmarket_v2_219",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "外汇市场顾客中最重要的参与者是？",
      "options": [
        {
          "key": "A",
          "text": "个人投资者"
        },
        {
          "key": "B",
          "text": "跨国公司"
        },
        {
          "key": "C",
          "text": "进出口商协会"
        },
        {
          "key": "D",
          "text": "旅游者"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "跨国公司全球经营涉及多币种收支，进入外汇市场非常频繁。",
      "tags": [
        "第六章 外汇市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342741
    },
    {
      "id": "q_finmarket_v2_220",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "中央银行干预外汇市场的常用方式是？",
      "options": [
        {
          "key": "A",
          "text": "调整存款准备金率"
        },
        {
          "key": "B",
          "text": "购入或抛出某种国际性货币"
        },
        {
          "key": "C",
          "text": "发行国债"
        },
        {
          "key": "D",
          "text": "窗口指导"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "央行通过买卖国际性货币把汇率稳定在希望的水平或幅度内。",
      "tags": [
        "第六章 外汇市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342751
    },
    {
      "id": "q_finmarket_v2_221",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "银行同业间的外汇交易属于哪个层次？",
      "options": [
        {
          "key": "A",
          "text": "零售层次"
        },
        {
          "key": "B",
          "text": "批发层次"
        },
        {
          "key": "C",
          "text": "干预层次"
        },
        {
          "key": "D",
          "text": "清算层次"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "银行与顾客是零售，银行同业间是批发，银行与央行之间是干预。",
      "tags": [
        "第六章 外汇市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342761
    },
    {
      "id": "q_finmarket_v2_222",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "下列哪一项不属于当代外汇市场的特征？",
      "options": [
        {
          "key": "A",
          "text": "全球一体化"
        },
        {
          "key": "B",
          "text": "全天候运行"
        },
        {
          "key": "C",
          "text": "政府联合干预日趋加强"
        },
        {
          "key": "D",
          "text": "交易场所高度集中"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "五大特征：全球一体化、全天候运行、动荡不安、政府联合干预日趋加强、金融创新层出不穷。",
      "tags": [
        "第六章 外汇市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342771
    },
    {
      "id": "q_finmarket_v2_223",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "按有无固定场所划分，外汇市场分为？",
      "options": [
        {
          "key": "A",
          "text": "有形市场和无形市场"
        },
        {
          "key": "B",
          "text": "批发市场和零售市场"
        },
        {
          "key": "C",
          "text": "即期市场和远期市场"
        },
        {
          "key": "D",
          "text": "自由市场和官方市场"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "按有无固定场所：有形市场、无形市场；批发/零售按交易主体，即期/远期按交割时间，自由/官方按管制程度划分。",
      "tags": [
        "第六章 外汇市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342781
    },
    {
      "id": "q_finmarket_v2_224",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "按交易主体划分，外汇市场分为？",
      "options": [
        {
          "key": "A",
          "text": "区域性市场和国际性市场"
        },
        {
          "key": "B",
          "text": "外汇批发市场和外汇零售市场"
        },
        {
          "key": "C",
          "text": "有形市场和无形市场"
        },
        {
          "key": "D",
          "text": "即期市场和远期市场"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "按交易主体：外汇批发市场、外汇零售市场；区域性/国际性按发展和开放程度划分。",
      "tags": [
        "第六章 外汇市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342791
    },
    {
      "id": "q_finmarket_v2_225",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "按市场发展和开放程度划分，外汇市场分为？",
      "options": [
        {
          "key": "A",
          "text": "自由外汇市场和官方外汇市场"
        },
        {
          "key": "B",
          "text": "区域性外汇市场和国际性外汇市场"
        },
        {
          "key": "C",
          "text": "批发市场和零售市场"
        },
        {
          "key": "D",
          "text": "有形市场和无形市场"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "按发展和开放程度：区域性外汇市场、国际性外汇市场；自由/官方按管制程度划分。",
      "tags": [
        "第六章 外汇市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342801
    },
    {
      "id": "q_finmarket_v2_226",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "外汇市场结构层次中，第三层次是？",
      "options": [
        {
          "key": "A",
          "text": "进口商和出口商"
        },
        {
          "key": "B",
          "text": "外汇银行"
        },
        {
          "key": "C",
          "text": "外汇经纪商"
        },
        {
          "key": "D",
          "text": "中央银行"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "四层次：第一层次进口商/出口商（顾客），第二层次外汇银行，第三层次外汇经纪商，第四层次中央银行。",
      "tags": [
        "第六章 外汇市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342811
    },
    {
      "id": "q_finmarket_v2_227",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "外汇市场上的主要供求者、作用和地位仅次于外汇银行的参与者是？",
      "options": [
        {
          "key": "A",
          "text": "外汇经纪人"
        },
        {
          "key": "B",
          "text": "顾客"
        },
        {
          "key": "C",
          "text": "中央银行"
        },
        {
          "key": "D",
          "text": "财政部"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "顾客是外汇市场上的主要供求者，作用和地位仅次于外汇银行，其中跨国公司最重要。",
      "tags": [
        "第六章 外汇市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342821
    },
    {
      "id": "q_finmarket_v2_228",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "外汇银行从事外汇业务活动的两个层次是？",
      "options": [
        {
          "key": "A",
          "text": "零售业务和批发业务"
        },
        {
          "key": "B",
          "text": "即期业务和远期业务"
        },
        {
          "key": "C",
          "text": "有形业务和无形业务"
        },
        {
          "key": "D",
          "text": "自由业务和官方业务"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "外汇银行在两个层次上活动：第一个层次是零售业务，第二个层次是批发业务；同业外汇交易占大比重。",
      "tags": [
        "第六章 外汇市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342831
    },
    {
      "id": "q_finmarket_v2_229",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "下列哪一项不属于外汇市场的运行机制？",
      "options": [
        {
          "key": "A",
          "text": "供求机制"
        },
        {
          "key": "B",
          "text": "汇率机制"
        },
        {
          "key": "C",
          "text": "效率机制"
        },
        {
          "key": "D",
          "text": "发行机制"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "运行机制四大机制：供求机制、汇率机制、效率机制、风险机制。",
      "tags": [
        "第六章 外汇市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342841
    },
    {
      "id": "q_finmarket_v2_230",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "银行与顾客之间的外汇交易属于哪个层次？",
      "options": [
        {
          "key": "A",
          "text": "零售层次"
        },
        {
          "key": "B",
          "text": "批发层次"
        },
        {
          "key": "C",
          "text": "干预层次"
        },
        {
          "key": "D",
          "text": "经纪层次"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "交易三层次：银行与顾客之间是零售，银行同业间是批发，银行与中央银行之间是干预。",
      "tags": [
        "第六章 外汇市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342851
    },
    {
      "id": "q_finmarket_v2_231",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "当代外汇市场的特征包括？",
      "options": [
        {
          "key": "A",
          "text": "全球一体化"
        },
        {
          "key": "B",
          "text": "全天候运行"
        },
        {
          "key": "C",
          "text": "动荡不安"
        },
        {
          "key": "D",
          "text": "政府联合干预日趋加强"
        },
        {
          "key": "E",
          "text": "金融创新层出不穷"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "explanation": "五大特征均为课件原文。",
      "tags": [
        "第六章 外汇市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342861
    },
    {
      "id": "q_finmarket_v2_232",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "外汇银行的类型包括？",
      "options": [
        {
          "key": "A",
          "text": "专营或兼营外汇业务的本国商业银行"
        },
        {
          "key": "B",
          "text": "在本国的外国商业银行分行及合资银行"
        },
        {
          "key": "C",
          "text": "其他经营外汇买卖业务的本国金融机构"
        },
        {
          "key": "D",
          "text": "中央银行"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "三种类型；中央银行是干预者而非外汇银行。",
      "tags": [
        "第六章 外汇市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342871
    },
    {
      "id": "q_finmarket_v2_233",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "外汇市场的参与者包括？",
      "options": [
        {
          "key": "A",
          "text": "外汇银行"
        },
        {
          "key": "B",
          "text": "外汇经纪人"
        },
        {
          "key": "C",
          "text": "顾客"
        },
        {
          "key": "D",
          "text": "中央银行及其他官方机构"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "四类参与者，结构上分四个层次。",
      "tags": [
        "第六章 外汇市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342881
    },
    {
      "id": "q_finmarket_v2_234",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "外汇市场交易的层次包括？",
      "options": [
        {
          "key": "A",
          "text": "银行与顾客之间的交易"
        },
        {
          "key": "B",
          "text": "银行同业间的交易"
        },
        {
          "key": "C",
          "text": "银行与中央银行之间的交易"
        },
        {
          "key": "D",
          "text": "顾客与顾客之间的直接交易"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "三个层次：银行—顾客、银行同业、银行—央行。",
      "tags": [
        "第六章 外汇市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342891
    },
    {
      "id": "q_finmarket_v2_235",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "外汇市场的运行机制包括？",
      "options": [
        {
          "key": "A",
          "text": "供求机制"
        },
        {
          "key": "B",
          "text": "汇率机制"
        },
        {
          "key": "C",
          "text": "效率机制"
        },
        {
          "key": "D",
          "text": "风险机制"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "四大机制：供求、汇率、效率、风险。",
      "tags": [
        "第六章 外汇市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342901
    },
    {
      "id": "q_finmarket_v2_236",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "当代外汇市场的特征包括？",
      "options": [
        {
          "key": "A",
          "text": "政府对外汇市场的联合干预日趋加强"
        },
        {
          "key": "B",
          "text": "金融创新层出不穷"
        },
        {
          "key": "C",
          "text": "外汇市场动荡不安"
        },
        {
          "key": "D",
          "text": "外汇市场全天候运行"
        },
        {
          "key": "E",
          "text": "汇率长期固定不变"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "还有全球一体化；外汇市场动荡不安，汇率并非长期固定不变。",
      "tags": [
        "第六章 外汇市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342911
    },
    {
      "id": "q_finmarket_v2_237",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "下列外汇市场分类标准与类别的对应，正确的有？",
      "options": [
        {
          "key": "A",
          "text": "按有无固定场所分为有形市场和无形市场"
        },
        {
          "key": "B",
          "text": "按交易主体分为外汇批发市场和外汇零售市场"
        },
        {
          "key": "C",
          "text": "按管制程度分为自由外汇市场和官方外汇市场"
        },
        {
          "key": "D",
          "text": "按交割时间分为即期外汇市场和远期外汇市场"
        },
        {
          "key": "E",
          "text": "按交易主体分为即期市场和远期市场"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "五种标准：有无固定场所、交易主体、发展和开放程度、管制程度、交割时间；即期/远期是按交割时间划分的。",
      "tags": [
        "第六章 外汇市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342921
    },
    {
      "id": "q_finmarket_v2_238",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "下列关于外汇市场参与者的说法，正确的有？",
      "options": [
        {
          "key": "A",
          "text": "外汇银行是外汇市场上最重要的参与者"
        },
        {
          "key": "B",
          "text": "外汇经纪人是为买卖双方接洽交易赚取佣金的中间商"
        },
        {
          "key": "C",
          "text": "顾客是外汇市场上的主要供求者"
        },
        {
          "key": "D",
          "text": "中央银行通过购入或抛出国际性货币干预外汇市场"
        },
        {
          "key": "E",
          "text": "外汇经纪人是外汇市场上最重要的参与者"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "最重要的参与者是外汇银行；经纪人的作用是提高交易效率，体现在成交速度与价格上。",
      "tags": [
        "第六章 外汇市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342931
    },
    {
      "id": "q_finmarket_v2_239",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "外汇市场的运行机制包括？",
      "options": [
        {
          "key": "A",
          "text": "供求机制"
        },
        {
          "key": "B",
          "text": "风险机制"
        },
        {
          "key": "C",
          "text": "汇率机制"
        },
        {
          "key": "D",
          "text": "效率机制"
        },
        {
          "key": "E",
          "text": "清算机制"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "四大机制：供求、汇率、效率、风险。",
      "tags": [
        "第六章 外汇市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342941
    },
    {
      "id": "q_finmarket_v2_240",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【名词解释】黄金市场",
      "options": [],
      "answer": "黄金市场是黄金供求双方进行黄金交易的交易机制、交换关系以及交换场所的总和，有广义和狭义之分：广义的黄金市场包括黄金制品市场、黄金投资市场和黄金信贷市场；狭义的黄金市场主要指黄金投资市场。",
      "explanation": "答出交易机制、交换关系、交换场所的总和，并区分广义三部分与狭义所指即可。",
      "tags": [
        "第七章 黄金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342951
    },
    {
      "id": "q_finmarket_v2_241",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【简答题】简述影响黄金价格的因素。",
      "options": [],
      "answer": "直接因素：供求因素、成本因素。间接因素：政治局势与突发性重大事件、世界经济周期波动、通货膨胀、美元汇率波动、相关投资品因素。",
      "explanation": "直接两项+间接五项。",
      "tags": [
        "第七章 黄金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342961
    },
    {
      "id": "q_finmarket_v2_242",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "狭义的黄金市场主要指？",
      "options": [
        {
          "key": "A",
          "text": "黄金制品市场"
        },
        {
          "key": "B",
          "text": "黄金投资市场"
        },
        {
          "key": "C",
          "text": "黄金信贷市场"
        },
        {
          "key": "D",
          "text": "黄金饰品市场"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "广义包括制品、投资、信贷市场；狭义主要指黄金投资市场。",
      "tags": [
        "第七章 黄金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342971
    },
    {
      "id": "q_finmarket_v2_243",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "在黄金市场中具有主导地位的是？",
      "options": [
        {
          "key": "A",
          "text": "中央银行"
        },
        {
          "key": "B",
          "text": "商业银行"
        },
        {
          "key": "C",
          "text": "黄金交易所"
        },
        {
          "key": "D",
          "text": "个人投资者"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "特点之一：商业银行在黄金市场中具有主导地位。",
      "tags": [
        "第七章 黄金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342981
    },
    {
      "id": "q_finmarket_v2_244",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "黄金市场是何种交易占主导地位的市场？",
      "options": [
        {
          "key": "A",
          "text": "现货交易"
        },
        {
          "key": "B",
          "text": "衍生交易"
        },
        {
          "key": "C",
          "text": "实物交易"
        },
        {
          "key": "D",
          "text": "信贷交易"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "黄金市场是衍生交易占主导地位的市场。",
      "tags": [
        "第七章 黄金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409342991
    },
    {
      "id": "q_finmarket_v2_245",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "世界上第一个黄金市场是？",
      "options": [
        {
          "key": "A",
          "text": "苏黎世黄金市场"
        },
        {
          "key": "B",
          "text": "纽约黄金市场"
        },
        {
          "key": "C",
          "text": "伦敦黄金市场"
        },
        {
          "key": "D",
          "text": "香港黄金市场"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "伦敦是世界上第一个黄金市场，1982 年 4 月 19 日开办期货业务，此前以现货为主。",
      "tags": [
        "第七章 黄金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343001
    },
    {
      "id": "q_finmarket_v2_246",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "苏黎世黄金市场的清算结账由谁负责？",
      "options": [
        {
          "key": "A",
          "text": "瑞士中央银行"
        },
        {
          "key": "B",
          "text": "瑞士三大银行"
        },
        {
          "key": "C",
          "text": "黄金交易所"
        },
        {
          "key": "D",
          "text": "伦敦金商"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "苏黎世无正式组织结构，由瑞士银行、瑞士信贷银行、瑞士联合银行负责清算；无定盘制度，议定价为苏黎世官价。",
      "tags": [
        "第七章 黄金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343011
    },
    {
      "id": "q_finmarket_v2_247",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "目前世界上交易量最大和最活跃的黄金期货市场是？",
      "options": [
        {
          "key": "A",
          "text": "伦敦黄金市场"
        },
        {
          "key": "B",
          "text": "纽约黄金市场"
        },
        {
          "key": "C",
          "text": "东京黄金市场"
        },
        {
          "key": "D",
          "text": "新加坡黄金市场"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "美国 1974 年解除黄金购销禁令后，纽约成为交易量最大、最活跃的黄金期货市场。",
      "tags": [
        "第七章 黄金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343021
    },
    {
      "id": "q_finmarket_v2_248",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "下列哪一项不属于黄金市场的特点？",
      "options": [
        {
          "key": "A",
          "text": "多元化交易市场的集合"
        },
        {
          "key": "B",
          "text": "商业银行具有主导地位"
        },
        {
          "key": "C",
          "text": "衍生交易占主导地位"
        },
        {
          "key": "D",
          "text": "实物交易占主导地位"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "特点三点：多元化交易市场的集合、商业银行具有主导地位、衍生交易占主导地位。",
      "tags": [
        "第七章 黄金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343031
    },
    {
      "id": "q_finmarket_v2_249",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "按黄金交易的标的物划分，黄金市场分为？",
      "options": [
        {
          "key": "A",
          "text": "国际性市场和区域性市场"
        },
        {
          "key": "B",
          "text": "有形市场和无形市场"
        },
        {
          "key": "C",
          "text": "实物市场和衍生品市场"
        },
        {
          "key": "D",
          "text": "限制交易市场和自由交易市场"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "按标的物：实物市场、衍生品市场；国际性/区域性按交易规模和作用，有形/无形按交易场所，限制/自由按管制程度划分。",
      "tags": [
        "第七章 黄金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343041
    },
    {
      "id": "q_finmarket_v2_250",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "按黄金交易的管制程度划分，黄金市场分为？",
      "options": [
        {
          "key": "A",
          "text": "实物市场和衍生品市场"
        },
        {
          "key": "B",
          "text": "限制交易市场和自由交易市场"
        },
        {
          "key": "C",
          "text": "国际性市场和区域性市场"
        },
        {
          "key": "D",
          "text": "有形市场和无形市场"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "按管制程度：限制交易市场、自由交易市场；实物/衍生品按标的物划分。",
      "tags": [
        "第七章 黄金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343051
    },
    {
      "id": "q_finmarket_v2_251",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "下列哪一项不属于黄金市场的功能？",
      "options": [
        {
          "key": "A",
          "text": "价格发现功能"
        },
        {
          "key": "B",
          "text": "信息传递功能"
        },
        {
          "key": "C",
          "text": "投资避险功能"
        },
        {
          "key": "D",
          "text": "货币发行功能"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "功能四项：价格发现、信息传递、资源配置、投资避险；货币发行是中央银行的职能。",
      "tags": [
        "第七章 黄金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343061
    },
    {
      "id": "q_finmarket_v2_252",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "影响黄金价格的直接因素是？",
      "options": [
        {
          "key": "A",
          "text": "政治局势与突发性重大事件"
        },
        {
          "key": "B",
          "text": "供求因素和成本因素"
        },
        {
          "key": "C",
          "text": "美元汇率的波动"
        },
        {
          "key": "D",
          "text": "通货膨胀"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "直接因素是供求因素、成本因素；政治局势、美元汇率、通货膨胀等是间接因素。",
      "tags": [
        "第七章 黄金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343071
    },
    {
      "id": "q_finmarket_v2_253",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "伦敦黄金市场在 1982 年以前主要经营什么交易？",
      "options": [
        {
          "key": "A",
          "text": "黄金期货交易"
        },
        {
          "key": "B",
          "text": "黄金现货交易"
        },
        {
          "key": "C",
          "text": "黄金期权交易"
        },
        {
          "key": "D",
          "text": "黄金信贷交易"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "1982 年以前伦敦主要经营黄金现货交易，1982 年 4 月 19 日开办黄金期货业务。",
      "tags": [
        "第七章 黄金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343081
    },
    {
      "id": "q_finmarket_v2_254",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "伦敦黄金市场交易体系的不足包括？",
      "options": [
        {
          "key": "A",
          "text": "交易量小、市场不活跃"
        },
        {
          "key": "B",
          "text": "客户绝对保密，缺乏有效的黄金头寸统计"
        },
        {
          "key": "C",
          "text": "金商代客户买卖收取高额佣金"
        },
        {
          "key": "D",
          "text": "交易程序过于公开规范"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "不足有两点：金商报的都是实价、价格有时混乱；客户绝对保密、缺乏头寸统计。金商代客户买卖不收佣金是其特点而非不足。",
      "tags": [
        "第七章 黄金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343091
    },
    {
      "id": "q_finmarket_v2_255",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "苏黎世黄金市场每日根据供需状况议定的当日交易金价称为？",
      "options": [
        {
          "key": "A",
          "text": "伦敦定盘价"
        },
        {
          "key": "B",
          "text": "苏黎世官价"
        },
        {
          "key": "C",
          "text": "纽约结算价"
        },
        {
          "key": "D",
          "text": "香港金价"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "苏黎世无金价定盘制度，在每个交易日任一特定时间根据供需状况议定当日交易金价，即苏黎世官价。",
      "tags": [
        "第七章 黄金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343101
    },
    {
      "id": "q_finmarket_v2_256",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "美国正式解除黄金购销禁令是在哪一年？",
      "options": [
        {
          "key": "A",
          "text": "1833 年"
        },
        {
          "key": "B",
          "text": "1974 年"
        },
        {
          "key": "C",
          "text": "1982 年"
        },
        {
          "key": "D",
          "text": "1969 年"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "1974 年 12 月 31 日美国正式解除黄金购销禁令，纽约商品交易所开始黄金期货交易；1833 年是国家金融交易所成立之年。",
      "tags": [
        "第七章 黄金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343111
    },
    {
      "id": "q_finmarket_v2_257",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "下列哪一项不属于香港黄金市场的组成部分？",
      "options": [
        {
          "key": "A",
          "text": "香港金银业贸易市场"
        },
        {
          "key": "B",
          "text": "伦敦金市场"
        },
        {
          "key": "C",
          "text": "黄金期货市场"
        },
        {
          "key": "D",
          "text": "苏黎世金市场"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "香港黄金市场由香港金银业贸易市场、伦敦金市场、黄金期货市场三部分组成；1974 年撤销黄金进出口管制后快速发展。",
      "tags": [
        "第七章 黄金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343121
    },
    {
      "id": "q_finmarket_v2_258",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "广义的黄金市场包括？",
      "options": [
        {
          "key": "A",
          "text": "黄金制品市场"
        },
        {
          "key": "B",
          "text": "黄金投资市场"
        },
        {
          "key": "C",
          "text": "黄金信贷市场"
        },
        {
          "key": "D",
          "text": "黄金期货市场"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "广义三部分：制品、投资、信贷市场。",
      "tags": [
        "第七章 黄金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343131
    },
    {
      "id": "q_finmarket_v2_259",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "黄金市场的特点包括？",
      "options": [
        {
          "key": "A",
          "text": "多元化交易市场的集合"
        },
        {
          "key": "B",
          "text": "商业银行具有主导地位"
        },
        {
          "key": "C",
          "text": "衍生交易占主导地位"
        },
        {
          "key": "D",
          "text": "实物交易占主导地位"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "三项特点均为课件原文。",
      "tags": [
        "第七章 黄金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343141
    },
    {
      "id": "q_finmarket_v2_260",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "黄金市场的功能包括？",
      "options": [
        {
          "key": "A",
          "text": "价格发现功能"
        },
        {
          "key": "B",
          "text": "信息传递功能"
        },
        {
          "key": "C",
          "text": "资源配置功能"
        },
        {
          "key": "D",
          "text": "投资避险功能"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "四项功能均为课件原文。",
      "tags": [
        "第七章 黄金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343151
    },
    {
      "id": "q_finmarket_v2_261",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "影响黄金价格的间接因素包括？",
      "options": [
        {
          "key": "A",
          "text": "政治局势与突发性重大事件"
        },
        {
          "key": "B",
          "text": "通货膨胀"
        },
        {
          "key": "C",
          "text": "美元汇率的波动"
        },
        {
          "key": "D",
          "text": "供求因素"
        },
        {
          "key": "E",
          "text": "成本因素"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "供求与成本是直接因素；间接因素还包括世界经济周期波动、相关投资品因素。",
      "tags": [
        "第七章 黄金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343161
    },
    {
      "id": "q_finmarket_v2_262",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "香港黄金市场由哪几部分组成？",
      "options": [
        {
          "key": "A",
          "text": "香港金银业贸易市场"
        },
        {
          "key": "B",
          "text": "伦敦金市场"
        },
        {
          "key": "C",
          "text": "黄金期货市场"
        },
        {
          "key": "D",
          "text": "苏黎世金市场"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "香港黄金市场由金银业贸易市场、伦敦金市场、黄金期货市场组成。",
      "tags": [
        "第七章 黄金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343171
    },
    {
      "id": "q_finmarket_v2_263",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "下列黄金市场分类标准与类别的对应，正确的有？",
      "options": [
        {
          "key": "A",
          "text": "按交易标的物分为实物市场和衍生品市场"
        },
        {
          "key": "B",
          "text": "按管制程度分为限制交易市场和自由交易市场"
        },
        {
          "key": "C",
          "text": "按交易规模和作用分为国际性市场和区域性市场"
        },
        {
          "key": "D",
          "text": "按交易场所分为有形黄金市场和无形黄金市场"
        },
        {
          "key": "E",
          "text": "按交易标的物分为限制交易市场和自由交易市场"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "老师划的两个标准：按标的物分实物/衍生品市场，按管制程度分限制/自由交易市场。",
      "tags": [
        "第七章 黄金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343181
    },
    {
      "id": "q_finmarket_v2_264",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "伦敦黄金市场的特点包括？",
      "options": [
        {
          "key": "A",
          "text": "交易制度比较特别"
        },
        {
          "key": "B",
          "text": "灵活性强"
        },
        {
          "key": "C",
          "text": "金商代客户买卖不收佣金"
        },
        {
          "key": "D",
          "text": "场内标准化交易、交易所撮合"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "伦敦是 OTC 场外模式；场内标准化交易、交易所撮合是美国黄金市场的特点。伦敦的不足是价格有时混乱、客户绝对保密导致缺乏头寸统计。",
      "tags": [
        "第七章 黄金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343191
    },
    {
      "id": "q_finmarket_v2_265",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "苏黎世黄金市场的特点包括？",
      "options": [
        {
          "key": "A",
          "text": "第二次世界大战后发展起来的国际黄金市场"
        },
        {
          "key": "B",
          "text": "没有正式的组织结构，由瑞士三大银行负责清算结账"
        },
        {
          "key": "C",
          "text": "无金价定盘制度，议定当日交易金价为苏黎世官价"
        },
        {
          "key": "D",
          "text": "三大银行不仅代客户交易，黄金交易也是其本身的主要业务"
        },
        {
          "key": "E",
          "text": "金商代客户买卖不收佣金"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "金商不收佣金是伦敦黄金市场的特点；苏黎世三大银行是瑞士银行、瑞士信贷银行和瑞士联合银行。",
      "tags": [
        "第七章 黄金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343201
    },
    {
      "id": "q_finmarket_v2_266",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "美国黄金市场的特点包括？",
      "options": [
        {
          "key": "A",
          "text": "场内标准化交易"
        },
        {
          "key": "B",
          "text": "交易所撮合"
        },
        {
          "key": "C",
          "text": "交易程序公开规范、简便易行"
        },
        {
          "key": "D",
          "text": "有利于降低交易的搜寻成本"
        },
        {
          "key": "E",
          "text": "OTC 场外交易模式"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "OTC 是伦敦黄金市场的交易模式；美国场内标准化撮合有利于小交易商降低搜寻成本、提高交易效率。",
      "tags": [
        "第七章 黄金市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343211
    },
    {
      "id": "q_finmarket_v2_267",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【名词解释】保险市场",
      "options": [],
      "answer": "保险市场是指进行保险商品交易的场所，是全部保险商品交换关系和运行机制的总和。广义的保险市场是指全部保险商品交换关系和运行机制的总和，包括保险主体、客体、保险方式、保险制度等；狭义的保险市场是指进行保险商品交换的场所，是固定的、直接的、有形的市场。",
      "explanation": "名词解释按广义答：全部交换关系和运行机制的总和，并列出主体、客体、保险方式、保险制度；狭义的固定、直接、有形是客观题考点。",
      "tags": [
        "第八章 保险市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343221
    },
    {
      "id": "q_finmarket_v2_268",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【简答题】简述影响保险市场供给的因素。",
      "options": [],
      "answer": "影响保险市场供给的因素有五点：①承保技术水平；②保险市场的竞争状况；③保险利润率；④金融市场的发达情况；⑤政府的政策。",
      "explanation": "五点缺一不可；注意保险利润率、承保技术水平是供给侧因素，别和需求六点串行。",
      "tags": [
        "第八章 保险市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343231
    },
    {
      "id": "q_finmarket_v2_269",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【简答题】简述影响保险市场需求的因素。",
      "options": [],
      "answer": "影响保险市场需求的因素有六点：①风险因素；②社会经济制度；③经济发展水平；④科学技术水平的发展和应用水平；⑤保险供给的有效性；⑥政府政策及法律规定。课件把影响因素区分为不受保险需求者控制的外生变量和保险需求者能够控制的内生变量。",
      "explanation": "六点缺一不可，最容易漏的是社会经济制度和保险供给的有效性。",
      "tags": [
        "第八章 保险市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343241
    },
    {
      "id": "q_finmarket_v2_270",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "狭义的保险市场是指？",
      "options": [
        {
          "key": "A",
          "text": "全部保险商品交换关系和运行机制的总和"
        },
        {
          "key": "B",
          "text": "进行保险商品交换的固定、直接、有形的场所"
        },
        {
          "key": "C",
          "text": "保险公司的营业网点"
        },
        {
          "key": "D",
          "text": "再保险交易市场"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "狭义是固定的、直接的、有形的交换场所；广义是全部交换关系和运行机制的总和。",
      "tags": [
        "第八章 保险市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343251
    },
    {
      "id": "q_finmarket_v2_271",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "下列哪一项不是保险市场的特征？",
      "options": [
        {
          "key": "A",
          "text": "非即时结清市场"
        },
        {
          "key": "B",
          "text": "特殊的期货交易市场"
        },
        {
          "key": "C",
          "text": "直接风险市场"
        },
        {
          "key": "D",
          "text": "即时结清市场"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "特征：非即时结清、特殊的期货交易、直接风险市场。",
      "tags": [
        "第八章 保险市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343261
    },
    {
      "id": "q_finmarket_v2_272",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "按承保方式划分，保险市场分为？",
      "options": [
        {
          "key": "A",
          "text": "财产保险市场和人身保险市场"
        },
        {
          "key": "B",
          "text": "原保险市场、再保险市场和自保市场"
        },
        {
          "key": "C",
          "text": "国内市场和国际市场"
        },
        {
          "key": "D",
          "text": "完全竞争和寡头垄断市场"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "按承保方式：原保险、再保险、自保市场；财产/人身是按业务性质。",
      "tags": [
        "第八章 保险市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343271
    },
    {
      "id": "q_finmarket_v2_273",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "保险供给弹性通常指的是供给的什么弹性？",
      "options": [
        {
          "key": "A",
          "text": "收入弹性"
        },
        {
          "key": "B",
          "text": "费率弹性"
        },
        {
          "key": "C",
          "text": "交叉弹性"
        },
        {
          "key": "D",
          "text": "价格交叉弹性"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "供给弹性通常指费率弹性：费率变动引起的供给量变动，且供给量与费率正相关。",
      "tags": [
        "第八章 保险市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343281
    },
    {
      "id": "q_finmarket_v2_274",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "下列关于狭义保险市场的说法，错误的是？",
      "options": [
        {
          "key": "A",
          "text": "是进行保险商品交换的场所"
        },
        {
          "key": "B",
          "text": "是固定的市场"
        },
        {
          "key": "C",
          "text": "是直接的、有形的市场"
        },
        {
          "key": "D",
          "text": "包括保险方式、保险制度等运行机制的总和"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "「全部保险商品交换关系和运行机制的总和，包括主体、客体、保险方式、保险制度」是广义定义；狭义只是固定的、直接的、有形的交换场所。",
      "tags": [
        "第八章 保险市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343291
    },
    {
      "id": "q_finmarket_v2_275",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "自保市场是按什么标准划分的保险市场？",
      "options": [
        {
          "key": "A",
          "text": "按保险承保方式分类"
        },
        {
          "key": "B",
          "text": "按业务性质分类"
        },
        {
          "key": "C",
          "text": "按保险活动的空间分类"
        },
        {
          "key": "D",
          "text": "按市场模式分类"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "按承保方式分原保险市场、再保险市场、自保市场；按业务性质分财产/人身，按空间分国内/国际，按市场模式分完全竞争等四型。",
      "tags": [
        "第八章 保险市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343301
    },
    {
      "id": "q_finmarket_v2_276",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "按保险活动的空间分类，保险市场分为？",
      "options": [
        {
          "key": "A",
          "text": "原保险市场和再保险市场"
        },
        {
          "key": "B",
          "text": "财产保险市场和人身保险市场"
        },
        {
          "key": "C",
          "text": "国内保险市场和国际保险市场"
        },
        {
          "key": "D",
          "text": "完全竞争型和寡头垄断型保险市场"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "分类第 3 种——按保险活动的空间：国内保险市场、国际保险市场；原/再按承保方式，财产/人身按业务性质，完全竞争/寡头垄断按市场模式。",
      "tags": [
        "第八章 保险市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343311
    },
    {
      "id": "q_finmarket_v2_277",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "国际保险市场是按什么标准划分的？",
      "options": [
        {
          "key": "A",
          "text": "按保险承保方式分类"
        },
        {
          "key": "B",
          "text": "按业务性质分类"
        },
        {
          "key": "C",
          "text": "按保险活动的空间分类"
        },
        {
          "key": "D",
          "text": "按市场模式分类"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "按保险活动的空间分国内保险市场和国际保险市场。",
      "tags": [
        "第八章 保险市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343321
    },
    {
      "id": "q_finmarket_v2_278",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "保险市场是非即时结清市场，是因为？",
      "options": [
        {
          "key": "A",
          "text": "保费与赔付同时完成"
        },
        {
          "key": "B",
          "text": "保费先交，赔付在未来且不确定"
        },
        {
          "key": "C",
          "text": "保险商品可以随时退货"
        },
        {
          "key": "D",
          "text": "保险交易不需要签合同"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "投保时先交保费，赔付要等约定的保险事故发生才发生、且不一定发生，所以不是即时结清，这也是它被称为特殊的期货交易市场的原因。",
      "tags": [
        "第八章 保险市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343331
    },
    {
      "id": "q_finmarket_v2_279",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "保险市场被称为「直接风险市场」，是因为它直接交易的是？",
      "options": [
        {
          "key": "A",
          "text": "资金的使用权"
        },
        {
          "key": "B",
          "text": "风险本身"
        },
        {
          "key": "C",
          "text": "实物商品"
        },
        {
          "key": "D",
          "text": "外汇"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "保险市场直接以风险为交易对象，所以是直接风险市场；特征还有非即时结清、特殊的期货交易市场。",
      "tags": [
        "第八章 保险市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343341
    },
    {
      "id": "q_finmarket_v2_280",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "下列哪一项不属于影响保险市场供给的因素？",
      "options": [
        {
          "key": "A",
          "text": "承保技术水平"
        },
        {
          "key": "B",
          "text": "保险利润率"
        },
        {
          "key": "C",
          "text": "金融市场的发达情况"
        },
        {
          "key": "D",
          "text": "风险因素"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "供给五点：承保技术水平、市场竞争状况、保险利润率、金融市场发达情况、政府政策；风险因素是影响需求的因素。",
      "tags": [
        "第八章 保险市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343351
    },
    {
      "id": "q_finmarket_v2_281",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "下列哪一项不属于影响保险市场需求的六点因素？",
      "options": [
        {
          "key": "A",
          "text": "风险因素"
        },
        {
          "key": "B",
          "text": "社会经济制度"
        },
        {
          "key": "C",
          "text": "保险供给的有效性"
        },
        {
          "key": "D",
          "text": "保险利润率"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "需求六点：风险因素、社会经济制度、经济发展水平、科技水平、保险供给的有效性、政府政策及法律规定；保险利润率是影响供给的因素。",
      "tags": [
        "第八章 保险市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343361
    },
    {
      "id": "q_finmarket_v2_282",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "保险费率上升时，保险商品的供给量会？",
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
          "text": "先增加后减少"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "老师特别强调：保险费率变动所引起保险商品供给量的变动是正相关——费率上升供给量增加，费率下降供给量减少。",
      "tags": [
        "第八章 保险市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343371
    },
    {
      "id": "q_finmarket_v2_283",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "保险费率下降时，保险商品的供给量会？",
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
          "text": "与费率无关"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "费率与供给量正相关：费率下降，供给量随之减少。",
      "tags": [
        "第八章 保险市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343381
    },
    {
      "id": "q_finmarket_v2_284",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "保险费率上升时，保险商品的供给量与需求量分别如何变动？",
      "options": [
        {
          "key": "A",
          "text": "供给量增加，需求量减少"
        },
        {
          "key": "B",
          "text": "供给量减少，需求量增加"
        },
        {
          "key": "C",
          "text": "两者都增加"
        },
        {
          "key": "D",
          "text": "两者都减少"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "供给量与费率正相关（费率升、供给增）；需求量与价格反向变动（费率升、需求降），这是本章最容易混的一对。",
      "tags": [
        "第八章 保险市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343391
    },
    {
      "id": "q_finmarket_v2_285",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "影响保险市场供给的因素包括？",
      "options": [
        {
          "key": "A",
          "text": "承保技术水平"
        },
        {
          "key": "B",
          "text": "保险市场的竞争状况"
        },
        {
          "key": "C",
          "text": "保险利润率"
        },
        {
          "key": "D",
          "text": "金融市场的发达情况"
        },
        {
          "key": "E",
          "text": "政府的政策"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "explanation": "五项因素均为课件原文。",
      "tags": [
        "第八章 保险市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343401
    },
    {
      "id": "q_finmarket_v2_286",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "影响保险市场需求的因素包括？",
      "options": [
        {
          "key": "A",
          "text": "风险因素"
        },
        {
          "key": "B",
          "text": "经济发展水平"
        },
        {
          "key": "C",
          "text": "科学技术水平"
        },
        {
          "key": "D",
          "text": "保险供给的有效性"
        },
        {
          "key": "E",
          "text": "政府政策及法律规定"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "explanation": "还包括社会经济制度；分外生与内生变量。",
      "tags": [
        "第八章 保险市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343411
    },
    {
      "id": "q_finmarket_v2_287",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "广义的保险市场包括？",
      "options": [
        {
          "key": "A",
          "text": "保险主体"
        },
        {
          "key": "B",
          "text": "保险客体"
        },
        {
          "key": "C",
          "text": "保险方式"
        },
        {
          "key": "D",
          "text": "保险制度"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "广义是全部保险商品交换关系和运行机制的总和，包括保险主体、客体、保险方式、保险制度等。",
      "tags": [
        "第八章 保险市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343421
    },
    {
      "id": "q_finmarket_v2_288",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "按保险承保方式分类，保险市场包括？",
      "options": [
        {
          "key": "A",
          "text": "原保险市场"
        },
        {
          "key": "B",
          "text": "再保险市场"
        },
        {
          "key": "C",
          "text": "自保市场"
        },
        {
          "key": "D",
          "text": "财产保险市场"
        },
        {
          "key": "E",
          "text": "人身保险市场"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "分类第 1 种——按承保方式：原保险、再保险、自保市场；财产/人身是按业务性质分类（第 2 种），不在老师划的范围内。",
      "tags": [
        "第八章 保险市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343431
    },
    {
      "id": "q_finmarket_v2_289",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "下列保险市场分类标准与类别的对应，正确的有？",
      "options": [
        {
          "key": "A",
          "text": "按保险承保方式分为原保险市场、再保险市场、自保市场"
        },
        {
          "key": "B",
          "text": "按保险活动的空间分为国内保险市场、国际保险市场"
        },
        {
          "key": "C",
          "text": "按业务性质分为财产保险市场、人身保险市场"
        },
        {
          "key": "D",
          "text": "按市场模式分为完全竞争型、完全垄断型、垄断竞争型、寡头垄断型保险市场"
        },
        {
          "key": "E",
          "text": "按保险承保方式分为国内保险市场、国际保险市场"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "老师划的是第 1 种（按承保方式）和第 3 种（按保险活动的空间）；国内/国际是按空间分，不是按承保方式。",
      "tags": [
        "第八章 保险市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343441
    },
    {
      "id": "q_finmarket_v2_290",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "保险市场的特征包括？",
      "options": [
        {
          "key": "A",
          "text": "非即时结清市场"
        },
        {
          "key": "B",
          "text": "特殊的期货交易市场"
        },
        {
          "key": "C",
          "text": "直接风险市场"
        },
        {
          "key": "D",
          "text": "即时结清市场"
        },
        {
          "key": "E",
          "text": "间接风险市场"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "特征三点：非即时结清市场、特殊的期货交易市场、直接风险市场。",
      "tags": [
        "第八章 保险市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343451
    },
    {
      "id": "q_finmarket_v2_291",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "影响保险市场需求的因素包括？",
      "options": [
        {
          "key": "A",
          "text": "风险因素"
        },
        {
          "key": "B",
          "text": "社会经济制度"
        },
        {
          "key": "C",
          "text": "经济发展水平"
        },
        {
          "key": "D",
          "text": "科学技术水平的发展和应用水平"
        },
        {
          "key": "E",
          "text": "保险利润率"
        },
        {
          "key": "F",
          "text": "政府政策及法律规定"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D",
        "F"
      ],
      "explanation": "六点还包括保险供给的有效性；保险利润率是供给侧因素，不属于需求六点。",
      "tags": [
        "第八章 保险市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343461
    },
    {
      "id": "q_finmarket_v2_292",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "下列关于保险费率与保险商品供给量的说法，正确的有？",
      "options": [
        {
          "key": "A",
          "text": "费率变动引起的供给量变动是正相关"
        },
        {
          "key": "B",
          "text": "费率上升，供给量增加"
        },
        {
          "key": "C",
          "text": "费率下降，供给量减少"
        },
        {
          "key": "D",
          "text": "保险供给弹性通常指供给的费率弹性"
        },
        {
          "key": "E",
          "text": "费率上升，供给量减少"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "供给侧是正相关；需求侧恰恰相反，保险需求与保险价格反向变动，需求价格弹性系数为负值。",
      "tags": [
        "第八章 保险市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343471
    },
    {
      "id": "q_finmarket_v2_293",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【名词解释】金融期货合约",
      "options": [],
      "answer": "金融期货合约是指协议双方同意在约定的将来某个日期，按约定的条件（包括价格、交割地点、交割方式）买入或卖出一定标准数量的某种标的金融资产的标准化协议。",
      "explanation": "名词解释抓三个关键词：约定的将来日期、约定的条件（价格、交割地点、交割方式）、标准化协议。",
      "tags": [
        "第九章 金融衍生工具市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343481
    },
    {
      "id": "q_finmarket_v2_294",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【名词解释】金融期权",
      "options": [],
      "answer": "金融期权是指赋予其购买方在规定期限内按买卖双方约定的价格（简称协议价格或执行价格）购买或出售一定数量某种金融资产（称为标的资产）权利的合约。",
      "explanation": "名词解释抓「赋予购买方……权利」：买者只有权利没有义务，约定的价格叫协议价格或执行价格。",
      "tags": [
        "第九章 金融衍生工具市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343491
    },
    {
      "id": "q_finmarket_v2_295",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【简答题】简述金融期货合约与金融远期合约的区别。",
      "options": [],
      "answer": "标准化：期货标准化、远期非标准化；场所：期货场内、远期场外不固定；履约：期货平仓结清、远期到期实物交割；违约风险：期货几乎为零、远期较高；价格确定：期货公开竞价、远期私下洽谈；双方关系：期货可互不了解、远期取决于对方信用；结算：期货每日结算、远期到期结算。",
      "explanation": "七个方面对照。",
      "tags": [
        "第九章 金融衍生工具市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343501
    },
    {
      "id": "q_finmarket_v2_296",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【简答题】简述金融期权合约市场的构成要素。",
      "options": [],
      "answer": "金融期权合约市场的构成要素有六项：①合约的买方与卖方；②标的资产的种类及数量；③合约的有效期限；④期权费；⑤执行价格；⑥到期时间。",
      "explanation": "六项缺一不可；注意标准化合约、保证金制度、交割规定、头寸限制是交易制度，不是构成要素。",
      "tags": [
        "第九章 金融衍生工具市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343511
    },
    {
      "id": "q_finmarket_v2_297",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【简答题】简述金融期权交易与金融期货交易的区别。",
      "options": [],
      "answer": "两者的区别有六方面：①基础资产不同；②交易者权利与义务的对称性不同——期权买方只有权利、卖方只有义务，权利义务非对等，期货买卖双方权利义务对等；③履约保证不同——期权买方支付期权费、无需保证金，卖方需缴纳保证金，期货买卖双方都要缴纳保证金；④现金流转不同——期权买方先支付期权费，期货实行每日结算；⑤盈亏特点不同——期权买方亏损有限（最多损失期权费）、盈利潜力大，卖方盈利有限、亏损潜力大，期货双方盈亏对称；⑥套期保值的作用与效果不同——期权保值在规避不利变动的同时保留了有利变动的收益机会，期货保值则把价格锁定、有利变动的收益也一并放弃。",
      "explanation": "六方面按顺序记：基础资产、权利义务对称性、履约保证、现金流转、盈亏特点、套期保值作用与效果。",
      "tags": [
        "第九章 金融衍生工具市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343521
    },
    {
      "id": "q_finmarket_v2_298",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【计算题】一份 1×4 远期利率协议，名义金额 100 万美元，合同利率 4.75%，参照利率 5.50%，合同期 3 个月（按 0.25 年计），结算金约为多少美元？（保留两位小数）",
      "options": [],
      "answer": "1849.57",
      "explanation": "结算金 = (5.50%−4.75%) × 1000000 × 0.25 / (1 + 5.50% × 0.25) ≈ 1849.57 美元，参照利率高于合同利率，由卖方付买方。",
      "tags": [
        "第九章 金融衍生工具市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343531
    },
    {
      "id": "q_finmarket_v2_299",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【计算题】A 公司固定利率 8.00%、浮动 LIBOR+0.5%，B 公司固定 8.80%、浮动 LIBOR+0.9%。A 想借浮动、B 想借固定，通过利率互换双方总成本可降低多少个百分点？",
      "options": [],
      "answer": "0.4",
      "explanation": "直接总成本 LIBOR+9.3%；按比较优势借款总成本 LIBOR+8.9%，降低 0.4 个百分点，平分后 A 成本LIBOR+0.3%、B 成本 8.6%。",
      "tags": [
        "第九章 金融衍生工具市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343541
    },
    {
      "id": "q_finmarket_v2_300",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【计算题】一份远期利率协议，名义金额 100 万美元，合同利率 4.75%，参照利率 4.25%，合同期 3 个月（按0.25 年计），结算金约为多少美元？（保留两位小数，答正数）",
      "options": [],
      "answer": "1236.86",
      "explanation": "结算金 = (4.25%−4.75%) × 1000000 × 0.25 / (1 + 4.25% × 0.25) = −1250 / 1.010625 ≈ −1236.86 美元，绝对值 1236.86 美元；参照利率低于合同利率，由买方支付给卖方。",
      "tags": [
        "第九章 金融衍生工具市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343551
    },
    {
      "id": "q_finmarket_v2_301",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【计算题】一份远期利率协议，名义金额 500 万美元，合同利率 5.00%，参照利率 6.00%，合同期 6 个月（按0.5 年计），结算金约为多少美元？（保留两位小数）",
      "options": [],
      "answer": "24271.84",
      "explanation": "结算金 = (6.00%−5.00%) × 5000000 × 0.5 / (1 + 6.00% × 0.5) = 25000 / 1.03 ≈ 24271.84 美元；参照利率高于合同利率，由卖方支付给买方。别忘了分母的贴现。",
      "tags": [
        "第九章 金融衍生工具市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343561
    },
    {
      "id": "q_finmarket_v2_302",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【计算题】A 公司固定利率 7.00%、浮动利率 LIBOR+0.4%，B 公司固定利率 8.00%、浮动利率LIBOR+0.8%。A 想借浮动、B 想借固定，通过利率互换双方总成本可降低多少个百分点？",
      "options": [],
      "answer": "0.6",
      "explanation": "直接借款总成本 = (LIBOR+0.4%) + 8.00% = LIBOR+8.4%；按比较优势 A 借固定 7.00%、B 借浮动LIBOR+0.8%，总成本 = LIBOR+7.8%，降低 0.6 个百分点。",
      "tags": [
        "第九章 金融衍生工具市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343571
    },
    {
      "id": "q_finmarket_v2_303",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【计算题】已知（A 固定 7.00%、浮动 LIBOR+0.4%；B 固定 8.00%、浮动 LIBOR+0.8%，A 想借浮动、B 想借固定），若双方平分互换收益，B 的实际融资成本是多少？（填百分数数字，如 8.6 表示 8.6%）",
      "options": [],
      "answer": "7.7",
      "explanation": "互换总收益 0.6 个百分点，平分各降 0.3；B 直接借固定 8.00%，实际成本 = 8.00% − 0.3% = 7.7%（A 实际成本为 LIBOR+0.1%）。",
      "tags": [
        "第九章 金融衍生工具市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343581
    },
    {
      "id": "q_finmarket_v2_304",
      "subjectId": "sub_finmarket",
      "type": "short",
      "stem": "【计算题】已知 A 公司固定利率 7.00%、浮动利率 LIBOR+0.4%，B 公司固定利率 8.00%、浮动利率 LIBOR+0.8%，A 想借浮动、B 想借固定且双方平分互换收益；若互换中 A 向 B 支付 LIBOR 的浮动利息，B 应向 A 支付多少固定利率？（填百分数数字，如 7.7 表示 7.7%）",
      "options": [],
      "answer": "6.9",
      "explanation": "设 B 向 A 支付固定利率 x：A 净成本 = 向银行付 7.00% − 收 x + 付 LIBOR = LIBOR+0.1%，解得 x =6.9%。验算 B：付银行 LIBOR+0.8% − 收 LIBOR + 付 6.9% = 7.7%，与实际成本一致。",
      "tags": [
        "第九章 金融衍生工具市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343591
    },
    {
      "id": "q_finmarket_v2_305",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "下列哪一项不是金融衍生工具的特征？",
      "options": [
        {
          "key": "A",
          "text": "跨期交易"
        },
        {
          "key": "B",
          "text": "杠杆效应"
        },
        {
          "key": "C",
          "text": "双重虚拟性"
        },
        {
          "key": "D",
          "text": "无风险性"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "特征：跨期交易、杠杆效应、双重虚拟性、高风险性。",
      "tags": [
        "第九章 金融衍生工具市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343601
    },
    {
      "id": "q_finmarket_v2_306",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "按产品形态分类，金融衍生工具不包括？",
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
          "text": "股票合约"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "按产品形态：远期、期货、期权、互换合约。",
      "tags": [
        "第九章 金融衍生工具市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343611
    },
    {
      "id": "q_finmarket_v2_307",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "下列哪一项不是金融远期合约的特点？",
      "options": [
        {
          "key": "A",
          "text": "非标准化合约"
        },
        {
          "key": "B",
          "text": "场外交易"
        },
        {
          "key": "C",
          "text": "无保证金要求"
        },
        {
          "key": "D",
          "text": "每日结算"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "远期特点：非标准化、场外、灵活、无保证金、实物交割；每日结算是期货的特征。",
      "tags": [
        "第九章 金融衍生工具市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343621
    },
    {
      "id": "q_finmarket_v2_308",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "看涨期权的协定价格低于市场价格时，该期权属于？",
      "options": [
        {
          "key": "A",
          "text": "虚值期权"
        },
        {
          "key": "B",
          "text": "实值期权"
        },
        {
          "key": "C",
          "text": "平价期权"
        },
        {
          "key": "D",
          "text": "欧式期权"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "看涨：协定价 < 市价为实值；看跌：协定价 > 市价为实值；相等为平价。",
      "tags": [
        "第九章 金融衍生工具市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343631
    },
    {
      "id": "q_finmarket_v2_309",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "只能在到期日执行的期权是？",
      "options": [
        {
          "key": "A",
          "text": "美式期权"
        },
        {
          "key": "B",
          "text": "欧式期权"
        },
        {
          "key": "C",
          "text": "看涨期权"
        },
        {
          "key": "D",
          "text": "看跌期权"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "按执行时限分欧式（到期执行）与美式（期限内任一时间执行）。",
      "tags": [
        "第九章 金融衍生工具市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343641
    },
    {
      "id": "q_finmarket_v2_310",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "下列哪一组全部是金融衍生工具的特点？",
      "options": [
        {
          "key": "A",
          "text": "跨期交易、杠杆效应、双重虚拟性、高风险性"
        },
        {
          "key": "B",
          "text": "标准化、场内交易、保证金制度、每日结算"
        },
        {
          "key": "C",
          "text": "非标准化、场外交易、灵活性强、无保证金要求"
        },
        {
          "key": "D",
          "text": "功能比较多、风险比较小、灵活性大、参与者信用比较高"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "第二组是期货特征，第三组是远期特点，第四组是互换特点，别串行。",
      "tags": [
        "第九章 金融衍生工具市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343651
    },
    {
      "id": "q_finmarket_v2_311",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "股权式衍生工具、货币衍生工具、利率衍生工具是按什么标准分类的？",
      "options": [
        {
          "key": "A",
          "text": "根据产品形态分类"
        },
        {
          "key": "B",
          "text": "根据基础工具种类不同分类"
        },
        {
          "key": "C",
          "text": "根据有无固定交易场所分类"
        },
        {
          "key": "D",
          "text": "根据交易目的分类"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "老师划的是按产品形态分类（远期、期货、期权、互换）；按基础工具种类分股权式、货币、利率衍生工具，按有无固定场所分场内、场外。",
      "tags": [
        "第九章 金融衍生工具市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343661
    },
    {
      "id": "q_finmarket_v2_312",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "下列哪一项不属于金融衍生工具市场的主要参与者？",
      "options": [
        {
          "key": "A",
          "text": "商业银行"
        },
        {
          "key": "B",
          "text": "投资基金"
        },
        {
          "key": "C",
          "text": "工商企业"
        },
        {
          "key": "D",
          "text": "证券交易所的监管部门"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "主要参与者是商业银行、证券公司和投资银行、投资基金、工商企业、个人。",
      "tags": [
        "第九章 金融衍生工具市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343671
    },
    {
      "id": "q_finmarket_v2_313",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "金融远期合约灵活性强，主要是因为它？",
      "options": [
        {
          "key": "A",
          "text": "在交易所内公开竞价"
        },
        {
          "key": "B",
          "text": "是非标准化合约，条款可由双方协商确定"
        },
        {
          "key": "C",
          "text": "实行保证金制度"
        },
        {
          "key": "D",
          "text": "流动性强"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "远期非标准化、场外交易，金额、期限、价格都可协商，所以灵活性强；代价是违约风险较高。",
      "tags": [
        "第九章 金融衍生工具市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343681
    },
    {
      "id": "q_finmarket_v2_314",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "期货市场的功能是？",
      "options": [
        {
          "key": "A",
          "text": "风险转移功能和价格发现功能"
        },
        {
          "key": "B",
          "text": "投机功能和风险管理功能"
        },
        {
          "key": "C",
          "text": "融通资金功能和资源配置功能"
        },
        {
          "key": "D",
          "text": "降低融资成本和逃避管制"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "期货市场功能只有两项：风险转移、价格发现；投机、风险管理是金融衍生工具的作用，降低融资成本是互换的作用。",
      "tags": [
        "第九章 金融衍生工具市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343691
    },
    {
      "id": "q_finmarket_v2_315",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "在合约有效期内任何时间都可以执行的期权是？",
      "options": [
        {
          "key": "A",
          "text": "欧式期权"
        },
        {
          "key": "B",
          "text": "美式期权"
        },
        {
          "key": "C",
          "text": "看涨期权"
        },
        {
          "key": "D",
          "text": "平价期权"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "按执行时限划分：欧式只能到期执行，美式在期限内任一时间可执行。",
      "tags": [
        "第九章 金融衍生工具市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343701
    },
    {
      "id": "q_finmarket_v2_316",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "看跌期权的协定价格高于市场价格时，该期权属于？",
      "options": [
        {
          "key": "A",
          "text": "虚值期权"
        },
        {
          "key": "B",
          "text": "实值期权"
        },
        {
          "key": "C",
          "text": "平价期权"
        },
        {
          "key": "D",
          "text": "美式期权"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "看跌：协定价 > 市价为实值（有内在价值）；看涨则相反，协定价 < 市价为实值。",
      "tags": [
        "第九章 金融衍生工具市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343711
    },
    {
      "id": "q_finmarket_v2_317",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "看涨期权的协定价格高于市场价格时，该期权属于？",
      "options": [
        {
          "key": "A",
          "text": "实值期权"
        },
        {
          "key": "B",
          "text": "虚值期权"
        },
        {
          "key": "C",
          "text": "平价期权"
        },
        {
          "key": "D",
          "text": "欧式期权"
        }
      ],
      "answer": [
        "B"
      ],
      "explanation": "看涨协定价 > 市价不具有内在价值，是虚值期权；内在价值不会出现负值，最低为 0。",
      "tags": [
        "第九章 金融衍生工具市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343721
    },
    {
      "id": "q_finmarket_v2_318",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "期权的协定价格等于市场价格时，该期权是？其内在价值为？",
      "options": [
        {
          "key": "A",
          "text": "实值期权，内在价值大于零"
        },
        {
          "key": "B",
          "text": "虚值期权，内在价值为负"
        },
        {
          "key": "C",
          "text": "平价期权，内在价值为零"
        },
        {
          "key": "D",
          "text": "平价期权，内在价值大于零"
        }
      ],
      "answer": [
        "C"
      ],
      "explanation": "按内在价值划分：实值、虚值、平价；协定价 = 市价为平价，内在价值为零。",
      "tags": [
        "第九章 金融衍生工具市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343731
    },
    {
      "id": "q_finmarket_v2_319",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "金融互换属于表外业务、不计入资产负债表，这对应互换的哪项作用？",
      "options": [
        {
          "key": "A",
          "text": "降低融资成本"
        },
        {
          "key": "B",
          "text": "规避利率与汇率风险"
        },
        {
          "key": "C",
          "text": "加强资产负债管理"
        },
        {
          "key": "D",
          "text": "合理逃避管制"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "表外业务可合理逃避税收管制、利率管制和外汇管制；降低融资成本靠的是在全球各市场之间套利。",
      "tags": [
        "第九章 金融衍生工具市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343741
    },
    {
      "id": "q_finmarket_v2_320",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "通过金融互换在全球各市场之间进行套利，对应互换的哪项作用？",
      "options": [
        {
          "key": "A",
          "text": "降低融资成本"
        },
        {
          "key": "B",
          "text": "规避利率与汇率风险"
        },
        {
          "key": "C",
          "text": "加强资产负债管理"
        },
        {
          "key": "D",
          "text": "合理逃避管制"
        }
      ],
      "answer": [
        "A"
      ],
      "explanation": "互换作用四项：降低融资成本（全球市场套利）、规避利率与汇率风险、加强资产负债管理（管理组合中的利率与汇率风险）、合理逃避管制（表外业务）。",
      "tags": [
        "第九章 金融衍生工具市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343751
    },
    {
      "id": "q_finmarket_v2_321",
      "subjectId": "sub_finmarket",
      "type": "single",
      "stem": "下列哪一项不属于金融互换合约的作用？",
      "options": [
        {
          "key": "A",
          "text": "降低融资成本"
        },
        {
          "key": "B",
          "text": "加强资产负债管理"
        },
        {
          "key": "C",
          "text": "合理逃避管制"
        },
        {
          "key": "D",
          "text": "保证金每日结算"
        }
      ],
      "answer": [
        "D"
      ],
      "explanation": "互换作用：降低融资成本、规避利率与汇率风险、加强资产负债管理、合理逃避管制；每日结算是期货的特征。",
      "tags": [
        "第九章 金融衍生工具市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343761
    },
    {
      "id": "q_finmarket_v2_322",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "金融期货与金融远期的区别包括？",
      "options": [
        {
          "key": "A",
          "text": "标准化程度不同"
        },
        {
          "key": "B",
          "text": "交易场所不同"
        },
        {
          "key": "C",
          "text": "违约风险不同"
        },
        {
          "key": "D",
          "text": "结算方式不同"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "区别共七方面，还包括履约方式、价格确定方式、合约双方关系。",
      "tags": [
        "第九章 金融衍生工具市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343771
    },
    {
      "id": "q_finmarket_v2_323",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "期权合约市场的构成要素包括？",
      "options": [
        {
          "key": "A",
          "text": "买方与卖方"
        },
        {
          "key": "B",
          "text": "标的资产种类及数量"
        },
        {
          "key": "C",
          "text": "期权费"
        },
        {
          "key": "D",
          "text": "执行价格"
        },
        {
          "key": "E",
          "text": "保证金比例"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "六要素还包括合约有效期限、到期时间；保证金制度是交易制度而非构成要素。",
      "tags": [
        "第九章 金融衍生工具市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343781
    },
    {
      "id": "q_finmarket_v2_324",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "金融互换的作用包括？",
      "options": [
        {
          "key": "A",
          "text": "降低融资成本"
        },
        {
          "key": "B",
          "text": "规避利率与汇率风险"
        },
        {
          "key": "C",
          "text": "加强资产负债管理"
        },
        {
          "key": "D",
          "text": "合理逃避管制"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "四项作用均为课件原文，表外业务是逃避管制的基础。",
      "tags": [
        "第九章 金融衍生工具市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343791
    },
    {
      "id": "q_finmarket_v2_325",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "金融衍生工具的特点包括？",
      "options": [
        {
          "key": "A",
          "text": "跨期交易"
        },
        {
          "key": "B",
          "text": "杠杆效应"
        },
        {
          "key": "C",
          "text": "双重虚拟性"
        },
        {
          "key": "D",
          "text": "高风险性"
        },
        {
          "key": "E",
          "text": "无风险性"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "特点四点：跨期交易、杠杆效应、双重虚拟性、高风险性。",
      "tags": [
        "第九章 金融衍生工具市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343801
    },
    {
      "id": "q_finmarket_v2_326",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "根据产品形态分类，金融衍生工具包括？",
      "options": [
        {
          "key": "A",
          "text": "金融远期合约"
        },
        {
          "key": "B",
          "text": "金融期货合约"
        },
        {
          "key": "C",
          "text": "金融期权合约"
        },
        {
          "key": "D",
          "text": "金融互换合约"
        },
        {
          "key": "E",
          "text": "股权式衍生工具"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "按产品形态分远期、期货、期权、互换四类；股权式衍生工具是按基础工具种类划分的。",
      "tags": [
        "第九章 金融衍生工具市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343811
    },
    {
      "id": "q_finmarket_v2_327",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "金融衍生工具市场的主要参与者包括？",
      "options": [
        {
          "key": "A",
          "text": "商业银行"
        },
        {
          "key": "B",
          "text": "证券公司和投资银行"
        },
        {
          "key": "C",
          "text": "投资基金"
        },
        {
          "key": "D",
          "text": "工商企业"
        },
        {
          "key": "E",
          "text": "个人"
        },
        {
          "key": "F",
          "text": "中央银行"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "explanation": "主要参与者五类：商业银行、证券公司和投资银行、投资基金、工商企业、个人。",
      "tags": [
        "第九章 金融衍生工具市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343821
    },
    {
      "id": "q_finmarket_v2_328",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "金融衍生工具市场的交易方式包括？",
      "options": [
        {
          "key": "A",
          "text": "场内交易"
        },
        {
          "key": "B",
          "text": "场外交易"
        },
        {
          "key": "C",
          "text": "电子自动配对系统"
        },
        {
          "key": "D",
          "text": "拍卖发行"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "交易机制包括主要参与者和交易方式两部分：交易方式为场内交易、场外交易、电子自动配对系统。",
      "tags": [
        "第九章 金融衍生工具市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343831
    },
    {
      "id": "q_finmarket_v2_329",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "金融远期合约的特点包括？",
      "options": [
        {
          "key": "A",
          "text": "非标准化合约"
        },
        {
          "key": "B",
          "text": "场外交易"
        },
        {
          "key": "C",
          "text": "灵活性强"
        },
        {
          "key": "D",
          "text": "无保证金要求"
        },
        {
          "key": "E",
          "text": "实物交割"
        },
        {
          "key": "F",
          "text": "每日结算"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "explanation": "远期特点五点；每日结算是期货的特征。",
      "tags": [
        "第九章 金融衍生工具市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343841
    },
    {
      "id": "q_finmarket_v2_330",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "下列属于期货市场功能的有？",
      "options": [
        {
          "key": "A",
          "text": "风险转移功能"
        },
        {
          "key": "B",
          "text": "价格发现功能"
        },
        {
          "key": "C",
          "text": "投机功能"
        },
        {
          "key": "D",
          "text": "合理逃避管制"
        }
      ],
      "answer": [
        "A",
        "B"
      ],
      "explanation": "期货市场功能：风险转移功能、价格发现功能。投机功能是衍生工具的作用，合理逃避管制是互换的作用。",
      "tags": [
        "第九章 金融衍生工具市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343851
    },
    {
      "id": "q_finmarket_v2_331",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "按期权买者执行期权的时限不同划分，期权可分为？",
      "options": [
        {
          "key": "A",
          "text": "欧式期权"
        },
        {
          "key": "B",
          "text": "美式期权"
        },
        {
          "key": "C",
          "text": "看涨期权"
        },
        {
          "key": "D",
          "text": "看跌期权"
        },
        {
          "key": "E",
          "text": "实值期权"
        }
      ],
      "answer": [
        "A",
        "B"
      ],
      "explanation": "按执行时限分欧式、美式；看涨/看跌是按购买者权利划分，实值是按内在价值划分。",
      "tags": [
        "第九章 金融衍生工具市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343861
    },
    {
      "id": "q_finmarket_v2_332",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "按期权的内在价值不同划分，期权可分为？",
      "options": [
        {
          "key": "A",
          "text": "实值期权"
        },
        {
          "key": "B",
          "text": "虚值期权"
        },
        {
          "key": "C",
          "text": "平价期权"
        },
        {
          "key": "D",
          "text": "欧式期权"
        },
        {
          "key": "E",
          "text": "美式期权"
        }
      ],
      "answer": [
        "A",
        "B",
        "C"
      ],
      "explanation": "按内在价值分实值、虚值、平价；欧式/美式是按执行时限划分。",
      "tags": [
        "第九章 金融衍生工具市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343871
    },
    {
      "id": "q_finmarket_v2_333",
      "subjectId": "sub_finmarket",
      "type": "multiple",
      "stem": "下列关于期权内在价值的判断，正确的有？",
      "options": [
        {
          "key": "A",
          "text": "看涨期权协定价格 < 市场价格，为实值期权"
        },
        {
          "key": "B",
          "text": "看跌期权协定价格 > 市场价格，为实值期权"
        },
        {
          "key": "C",
          "text": "看涨期权协定价格 > 市场价格，为虚值期权"
        },
        {
          "key": "D",
          "text": "看跌期权协定价格 < 市场价格，为虚值期权"
        },
        {
          "key": "E",
          "text": "期权的内在价值可以为负值"
        }
      ],
      "answer": [
        "A",
        "B",
        "C",
        "D"
      ],
      "explanation": "内在价值不会出现负值，最低为 0；协定价 = 市价时为平价期权。",
      "tags": [
        "第九章 金融衍生工具市场"
      ],
      "starred": false,
      "stats": {
        "attempts": 0,
        "correct": 0,
        "wrong": 0,
        "lastPracticedAt": null,
        "mastery": 0
      },
      "createdAt": 1797409343881
    }
  ]
});
})(typeof window !== 'undefined' ? window : globalThis);
