(function (root) {
  'use strict';

  var StudyApp = (root.StudyApp = root.StudyApp || {});
  StudyApp.BuiltinPacks = StudyApp.BuiltinPacks || [];

  var now = Date.now();
  var SUBJECT_ID = 'sub_econometrics';

  var rawQuestions = [
  {
    "id": "q_econ_1",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "计量经济学是下列哪门学科的分支学科（ ）。",
    "options": [
      {
        "key": "A",
        "text": "统计学"
      },
      {
        "key": "B",
        "text": "数学"
      },
      {
        "key": "C",
        "text": "经济学"
      },
      {
        "key": "D",
        "text": "数理统计学"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "计量经济学以经济学理论为基础，借统计学和数学方法研究经济数量关系，本质上是经济学的分支学科。统计学、数学只是它使用的工具，别把工具当归属。",
    "tags": [
      "第一章 绪论"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_2",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "计量经济学成为一门独立学科的标志是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "1930年世界计量经济学会成立"
      },
      {
        "key": "B",
        "text": "1933年《计量经济学》会刊出版"
      },
      {
        "key": "C",
        "text": "1969年诺贝尔经济学奖设立"
      },
      {
        "key": "D",
        "text": "1926年计量经济学（Economics）一词构造出来"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "1933年《计量经济学》（Econometrica）会刊出版，一般被视为计量经济学成为独立学科的标志。1930年是世界计量经济学会成立，1926年是该词被构造出来，年份别串。",
    "tags": [
      "第一章 绪论"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_3",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "外生变量和滞后变量统称为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "控制变量"
      },
      {
        "key": "B",
        "text": "解释变量"
      },
      {
        "key": "C",
        "text": "被解释变量"
      },
      {
        "key": "D",
        "text": "前定变量"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "外生变量由模型外决定，滞后变量是内生变量的前期值，两者在当期求解前都已给定，统称前定变量。解释/被解释变量是按因果位置分的，口径不同。",
    "tags": [
      "第一章 绪论"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_4",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "横截面数据是指（ ）。",
    "options": [
      {
        "key": "A",
        "text": "同一时点上不同统计单位相同统计指标组成的数据"
      },
      {
        "key": "B",
        "text": "同一时点上相同统计单位相同统计指标组成的数据"
      },
      {
        "key": "C",
        "text": "同一时点上相同统计单位不同统计指标组成的数据"
      },
      {
        "key": "D",
        "text": "同一时点上不同统计单位不同统计指标组成的数据"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "横截面数据是同一时点、不同统计单位、同一统计指标的数据，如某年各省GDP。记住“同时点、异单位、同指标”，B、C、D都把其中一维换错了。",
    "tags": [
      "第一章 绪论"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_5",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "同一统计指标，同一统计单位按时间顺序记录形成的数据列是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "时期数据"
      },
      {
        "key": "B",
        "text": "混合数据"
      },
      {
        "key": "C",
        "text": "时间序列数据"
      },
      {
        "key": "D",
        "text": "横截面数据"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "同一指标、同一单位随时间推移逐期记录，就是时间序列数据，如某企业历年产值。它与横截面数据正相反：一个沿时间变，一个在同一时点横向比。",
    "tags": [
      "第一章 绪论"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_6",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "在计量经济模型中，由模型系统内部因素决定，表现为具有一定的概率分布的随机变量，其数值受模型中其他变量影响的变量是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "内生变量"
      },
      {
        "key": "B",
        "text": "外生变量"
      },
      {
        "key": "C",
        "text": "滞后变量"
      },
      {
        "key": "D",
        "text": "前定变量"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "按题库参考答案选B外生变量。注：原题库参考答案为 B；按教材常规定义「由模型系统内部因素决定」的变量指内生变量（A），作答时请结合课程教材留意。外生变量本应由模型系统外部决定、一般视为非随机，这题题干与答案口径不一致。",
    "tags": [
      "第一章 绪论"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_7",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "描述微观主体经济活动中的变量关系的计量经济模型是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "微观计量经济模型"
      },
      {
        "key": "B",
        "text": "宏观计量经济模型"
      },
      {
        "key": "C",
        "text": "理论计量经济模型"
      },
      {
        "key": "D",
        "text": "应用计量经济模型"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "按研究对象层次分：描述微观主体（企业、家庭）变量关系的是微观计量经济模型，描述国民经济总量关系的是宏观模型。理论/应用是按内容分的另一口径。",
    "tags": [
      "第一章 绪论"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_8",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "经济计量模型的被解释变量一定是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "控制变量"
      },
      {
        "key": "B",
        "text": "政策变量"
      },
      {
        "key": "C",
        "text": "内生变量"
      },
      {
        "key": "D",
        "text": "外生变量"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "被解释变量是模型要解释、由系统内其他变量决定的变量，所以一定是内生变量。控制变量、政策变量都属于外生变量，只能作解释变量，不能当被解释变量。",
    "tags": [
      "第一章 绪论"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_9",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "下面属于横截面数据的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "1991－2003年各年某地区20个乡镇企业的平均工业产值"
      },
      {
        "key": "B",
        "text": "1991－2003年各年某地区20个乡镇企业各镇的工业产值"
      },
      {
        "key": "C",
        "text": "某年某地区20个乡镇工业产值的合计数"
      },
      {
        "key": "D",
        "text": "某年某地区20个乡镇各镇的工业产值"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "横截面数据要同一时点、不同单位、同一指标：某年20个乡镇各自的工业产值正符合。A、B跨了多个年份，C只剩一个合计数、没有单位间差异，都不对。",
    "tags": [
      "第一章 绪论"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_10",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "经济计量分析工作的基本步骤是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "设定理论模型→收集样本资料→估计模型参数→检验模型→应用模型"
      },
      {
        "key": "B",
        "text": "设定模型→估计参数→检验模型→应用模型"
      },
      {
        "key": "C",
        "text": "个体设计→总体估计→估计模型→应用模型"
      },
      {
        "key": "D",
        "text": "确定模型导向→确定变量及方程式→估计模型→应用模型"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "基本步骤是设定理论模型→收集样本资料→估计模型参数→检验模型→应用模型，顺序不能颠倒。B漏了收集样本资料这一步，其余两项说法不规范。",
    "tags": [
      "第一章 绪论"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_11",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "将内生变量的前期值作解释变量，这样的变量称为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "虚拟变量"
      },
      {
        "key": "B",
        "text": "控制变量"
      },
      {
        "key": "C",
        "text": "政策变量"
      },
      {
        "key": "D",
        "text": "滞后变量"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "把内生变量的前期值（如Y_{t-1}）拿来作解释变量，称为滞后变量。它虽源于内生变量，但当期已成既定值，属于前定变量；虚拟变量是取0/1的定性变量，别混。",
    "tags": [
      "第一章 绪论"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_12",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "（ ）是具有一定概率分布的随机变量，它的数值由模型本身决定。",
    "options": [
      {
        "key": "A",
        "text": "外生变量"
      },
      {
        "key": "B",
        "text": "内生变量"
      },
      {
        "key": "C",
        "text": "前定变量"
      },
      {
        "key": "D",
        "text": "滞后变量"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "内生变量的数值由模型本身决定，并受随机误差项影响，因而是具有概率分布的随机变量。外生、前定、滞后变量在求解时都已给定，不由当期模型决定。",
    "tags": [
      "第一章 绪论"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_13",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "同一统计指标按时间顺序记录的数据列称为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "横截面数据"
      },
      {
        "key": "B",
        "text": "时间序列数据"
      },
      {
        "key": "C",
        "text": "修匀数据"
      },
      {
        "key": "D",
        "text": "原始数据"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "同一统计指标按时间顺序记录的数据列是时间序列数据，强调同一对象随时间的变化。横截面数据是同一时点不同单位的数据，两者维度正好互换。",
    "tags": [
      "第一章 绪论"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_14",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "计量经济模型的基本应用领域有（ ）。",
    "options": [
      {
        "key": "A",
        "text": "结构分析、经济预测、政策评价"
      },
      {
        "key": "B",
        "text": "弹性分析、乘数分析、政策模拟"
      },
      {
        "key": "C",
        "text": "消费需求分析、生产技术分析"
      },
      {
        "key": "D",
        "text": "季度分析、年度分析、中长期分析"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "计量经济模型的基本应用领域是结构分析、经济预测、政策评价（有的教材再加检验和发展经济理论）。B是结构分析的具体方法，D只是按时间跨度分类，都不是应用领域。",
    "tags": [
      "第一章 绪论"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_15",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "变量之间的关系可以分为两大类，它们是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "函数关系与相关关系"
      },
      {
        "key": "B",
        "text": "线性相关关系和非线性相关关系"
      },
      {
        "key": "C",
        "text": "正相关关系和负相关关系"
      },
      {
        "key": "D",
        "text": "简单相关关系和复杂相关关系"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "变量关系先分两大类：函数关系是确定性的一一对应，相关关系是不确定的依存关系。线性/非线性、正/负相关都只是相关关系内部的再分类。",
    "tags": [
      "第一章 绪论"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_16",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "相关关系是指（ ）。",
    "options": [
      {
        "key": "A",
        "text": "变量间的非独立关系"
      },
      {
        "key": "B",
        "text": "变量间的因果关系"
      },
      {
        "key": "C",
        "text": "变量间的函数关系"
      },
      {
        "key": "D",
        "text": "变量间不确定性的依存关系"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "相关关系指变量间不确定的依存关系：一个变量变化时另一变量大体随之变化，但无严格函数式。它不必然是因果关系，也不是函数关系，A的说法太宽泛。",
    "tags": [
      "第一章 绪论"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_17",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "进行相关分析时的两个变量（ ）。",
    "options": [
      {
        "key": "A",
        "text": "都是随机变量"
      },
      {
        "key": "B",
        "text": "都不是随机变量"
      },
      {
        "key": "C",
        "text": "一个是随机变量，一个不是随机变量"
      },
      {
        "key": "D",
        "text": "随机的或非随机都可以"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "相关分析研究两个随机变量之间的关联程度，两者地位对称、都是随机变量。这与回归分析不同：回归里被解释变量随机，解释变量通常视为给定。",
    "tags": [
      "第一章 绪论"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_18",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "表示 x 和 y 之间真实线性关系的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "Ŷₜ = β̂₀ + β̂₁Xₜ"
      },
      {
        "key": "B",
        "text": "E(Yₜ) = β₀ + β₁Xₜ"
      },
      {
        "key": "C",
        "text": "Yₜ = β₀ + β₁Xₜ + uₜ"
      },
      {
        "key": "D",
        "text": "Yₜ = β₀ + β₁Xₜ"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "真实总体关系要包含随机扰动项：Yt=β0+β1Xt+ut，表示X给定后Y仍有随机波动。B是条件期望即总体回归函数，A是样本回归方程，D漏掉ut、把关系写成确定性的。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_19",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "参数 β 的估计量 β̂ 具备有效性是指（ ）。",
    "options": [
      {
        "key": "A",
        "text": "var(β̂) = 0"
      },
      {
        "key": "B",
        "text": "var(β̂) 为最小"
      },
      {
        "key": "C",
        "text": "(β̂ - β) = 0"
      },
      {
        "key": "D",
        "text": "(β̂ - β) 为最小"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "有效性指在无偏估计量中方差最小，即var(β̂)最小、估计最集中。var=0或β̂-β=0都意味着每次估计都恰好等于真值，一般不可能；C、D说的是单次误差，不是有效性定义。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_20",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "对于 Yᵢ = β̂₀ + β̂₁Xᵢ + eᵢ，以 σ̂ 表示估计标准误差，Ŷ 表示回归值，则（ ）。",
    "options": [
      {
        "key": "A",
        "text": "σ̂ = 0 时，∑(Yᵢ - Ŷᵢ) = 0"
      },
      {
        "key": "B",
        "text": "σ̂ = 0 时，∑(Yᵢ - Ŷᵢ)² = 0"
      },
      {
        "key": "C",
        "text": "σ̂ = 0 时，∑(Yᵢ - Ŷᵢ) 为最小"
      },
      {
        "key": "D",
        "text": "σ̂ = 0 时，∑(Yᵢ - Ŷᵢ)² 为最小"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "估计标准误差σ̂=√[∑(Yi-Ŷi)²/(n-2)]，σ̂=0意味着分子残差平方和为0，即每个残差都为0。A只是残差和为0，OLS含截距时本来就成立，不能刻画完全拟合。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_21",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "设样本回归模型为 Yᵢ = β̂₀ + β̂₁Xᵢ + eᵢ，则普通最小二乘法确定的 β̂₁ 的公式中，错误的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "β̂₁ = ∑(Xᵢ - X̄)(Yᵢ - Ȳ) / ∑(Xᵢ - X̄)²"
      },
      {
        "key": "B",
        "text": "β̂₁ = (n∑XᵢYᵢ - ∑Xᵢ∑Yᵢ) / (n∑Xᵢ² - (∑Xᵢ)²)"
      },
      {
        "key": "C",
        "text": "β̂₁ = (∑XᵢYᵢ - nX̄Ȳ) / (∑Xᵢ² - nX̄²)"
      },
      {
        "key": "D",
        "text": "β̂₁ = (n∑XᵢYᵢ - ∑Xᵢ∑Yᵢ) / σₓ²"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "OLS斜率β̂1=∑(Xi-X̄)(Yi-Ȳ)/∑(Xi-X̄)²，A、B、C都是它的等价展开。D分母只写σx²，漏了与分子相配的n倍等因子，量纲和数值都不对，故D错误。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_22",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "对于 Yᵢ = β̂₀ + β̂₁Xᵢ + eᵢ，以 σ̂ 表示估计标准误差，r 表示相关系数，则有（ ）。",
    "options": [
      {
        "key": "A",
        "text": "σ̂ = 0 时，r = 1"
      },
      {
        "key": "B",
        "text": "σ̂ = 0 时，r = -1"
      },
      {
        "key": "C",
        "text": "σ̂ = 0 时，r = 0"
      },
      {
        "key": "D",
        "text": "σ̂ = 0 时，r = 1 或 r = -1"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "σ̂=0表示所有样本点都落在回归直线上，完全线性相关，此时|r|=1。斜率为正时r=1、为负时r=-1，仅凭σ̂=0不能定符号，所以选D；r=0是无线性相关。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_23",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "产量（X，台）与单位产品成本（Y，元/台）之间的回归方程为 Ŷ = 356 - 1.5X，这说明（ ）。",
    "options": [
      {
        "key": "A",
        "text": "产量每增加一台，单位产品成本增加 356 元"
      },
      {
        "key": "B",
        "text": "产量每增加一台，单位产品成本减少 1.5 元"
      },
      {
        "key": "C",
        "text": "产量每增加一台，单位产品成本平均增加 356 元"
      },
      {
        "key": "D",
        "text": "产量每增加一台，单位产品成本平均减少 1.5 元"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "斜率-1.5表示产量每增加1台，单位成本平均减少1.5元；356是截距，即产量为0时的预测成本。回归说的是平均变化，不能去掉“平均”，方向也不能读反。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_24",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "在总体回归直线 E(Ŷ) = β₀ + β₁X 中，β₁ 表示（ ）。",
    "options": [
      {
        "key": "A",
        "text": "当 X 增加一个单位时，Y 增加 β₁ 个单位"
      },
      {
        "key": "B",
        "text": "当 X 增加一个单位时，Y 平均增加 β₁ 个单位"
      },
      {
        "key": "C",
        "text": "当 Y 增加一个单位时，X 增加 β₁ 个单位"
      },
      {
        "key": "D",
        "text": "当 Y 增加一个单位时，X 平均增加 β₁ 个单位"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "β1是总体回归直线的斜率：X增加1个单位，Y的条件期望平均增加β1个单位。A漏“平均”，把随机变量Y说成确定增减；C、D把X与Y的方向弄反了。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_25",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "对回归模型 Yᵢ = β₀ + β₁Xᵢ + uᵢ 进行检验时，通常假定 uᵢ 服从（ ）。",
    "options": [
      {
        "key": "A",
        "text": "N(0, σᵢ²)"
      },
      {
        "key": "B",
        "text": "t(n-2)"
      },
      {
        "key": "C",
        "text": "N(0, σ²)"
      },
      {
        "key": "D",
        "text": "t(n)"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "经典假设下ui独立同分布于N(0,σ²)：均值为0、方差为同一常数σ²。A的σi²表示异方差；服从t分布的是用估计标准误构造的t统计量，不是扰动项本身。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_26",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "以 Y 表示实际观测值，Ŷ 表示回归估计值，则普通最小二乘法估计参数的准则是使（ ）。",
    "options": [
      {
        "key": "A",
        "text": "∑(Yᵢ - Ŷᵢ) = 0"
      },
      {
        "key": "B",
        "text": "∑(Yᵢ - Ŷᵢ)² = 0"
      },
      {
        "key": "C",
        "text": "∑(Yᵢ - Ŷᵢ) = 最小"
      },
      {
        "key": "D",
        "text": "∑(Yᵢ - Ŷᵢ)² = 最小"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "OLS准则是使残差平方和最小：min∑(Yi-Ŷi)²，用平方避免正负残差相互抵消。残差和为0是含截距OLS的结果而非准则，平方和一般也不可能等于0。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_27",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "设 Y 表示实际观测值，Ŷ 表示 OLS 估计回归值，则下列哪项成立（ ）。",
    "options": [
      {
        "key": "A",
        "text": "Ŷ = Y"
      },
      {
        "key": "B",
        "text": "Ŷ = Ȳ"
      },
      {
        "key": "C",
        "text": "Ȳ̂ = Y"
      },
      {
        "key": "D",
        "text": "Ȳ̂ = Ȳ"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "含截距的OLS满足∑ei=0，即∑Yi=∑Ŷi，两边同除以n得Ȳ̂=Ȳ。单个Ŷi一般不等于Yi，回归值均值也不等于每个Yi，选D。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_28",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "用 OLS 估计经典线性模型 Yᵢ = β₀ + β₁Xᵢ + uᵢ，则样本回归直线通过点____。",
    "options": [
      {
        "key": "A",
        "text": "(X, Y)"
      },
      {
        "key": "B",
        "text": "(X, Ŷ)"
      },
      {
        "key": "C",
        "text": "(X̄, Ŷ)"
      },
      {
        "key": "D",
        "text": "(X̄, Ȳ)"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "由β̂0=Ȳ-β̂1X̄可知样本回归直线必过样本均值点(X̄,Ȳ)。它不必然通过某个实际观测点(X,Y)，C把纵坐标写成Ŷ也不准确，选D。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_29",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "以 Y 表示实际观测值，Ŷ 表示 OLS 估计回归值，则用 OLS 得到的样本回归直线 Ŷᵢ = β̂₀ + β̂₁Xᵢ 满足（ ）。",
    "options": [
      {
        "key": "A",
        "text": "∑(Yᵢ - Ŷᵢ) = 0"
      },
      {
        "key": "B",
        "text": "∑(Yᵢ - Ȳᵢ)² = 0"
      },
      {
        "key": "C",
        "text": "∑(Yᵢ - Ŷᵢ)² = 0"
      },
      {
        "key": "D",
        "text": "∑(Ŷᵢ - Ȳᵢ)² = 0"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "含截距OLS的一阶条件给出∑(Yi-Ŷi)=∑ei=0。残差平方和、回归平方和一般都大于0，不会等于0；B的记号也不成立，故选A。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_30",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "用一组有 30 个观测值的样本估计模型 Yᵢ = β₀ + β₁Xᵢ + uᵢ，在 0.05 的显著性水平下对 β₁ 的显著性作 t 检验，则 β₁ 显著地不等于零的条件是其统计量 t 大于（ ）。",
    "options": [
      {
        "key": "A",
        "text": "t₀.₀₅(30)"
      },
      {
        "key": "B",
        "text": "t₀.₀₂₅(30)"
      },
      {
        "key": "C",
        "text": "t₀.₀₅(28)"
      },
      {
        "key": "D",
        "text": "t₀.₀₂₅(28)"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "一元回归估计2个参数，自由度为n-2=28；双侧检验显著性水平0.05，每侧为0.025。临界值应取t0.025(28)，且严格说是|t|大于它，选D。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_31",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "已知某一直线回归方程的判定系数为 0.64，则解释变量与被解释变量间的线性相关系数为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "0.64"
      },
      {
        "key": "B",
        "text": "0.8"
      },
      {
        "key": "C",
        "text": "0.4"
      },
      {
        "key": "D",
        "text": "0.32"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "一元回归中R²=r²，故|r|=√0.64=0.8，本题按正相关取r=0.8。注意R²本身不是相关系数，开方后才是；符号由斜率正负决定。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_32",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "相关系数 r 的取值范围是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "r ≤ -1"
      },
      {
        "key": "B",
        "text": "r ≥ 1"
      },
      {
        "key": "C",
        "text": "0 ≤ r ≤ 1"
      },
      {
        "key": "D",
        "text": "-1 ≤ r ≤ 1"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "相关系数r由协方差除以两标准差之积得到，取值在-1与1之间，端点表示完全线性相关。0≤r≤1漏了负相关情形，选D。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_33",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "判定系数 R² 的取值范围是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "R² ≤ -1"
      },
      {
        "key": "B",
        "text": "R² ≥ 1"
      },
      {
        "key": "C",
        "text": "0 ≤ R² ≤ 1"
      },
      {
        "key": "D",
        "text": "-1 ≤ R² ≤ 1"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "判定系数R²=ESS/TSS，是被解释变差占总变差的比例，取值在0与1之间。R²没有负值，这一点与相关系数r的[-1,1]范围不同，选C。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_34",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "某一特定的 X 水平上，总体 Y 分布的离散度越大，即 σ² 越大，则（ ）。",
    "options": [
      {
        "key": "A",
        "text": "预测区间越宽，精度越低"
      },
      {
        "key": "B",
        "text": "预测区间越宽，预测误差越小"
      },
      {
        "key": "C",
        "text": "预测区间越窄，精度越高"
      },
      {
        "key": "D",
        "text": "预测区间越窄，预测误差越大"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "σ²越大，给定X时Y的分布越分散，预测区间的标准误越大、区间越宽，精度越低。区间变宽是为容纳更大的不确定性，不表示预测误差变小，选A。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_35",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "如果 X 和 Y 在统计上独立，则相关系数等于（ ）。",
    "options": [
      {
        "key": "A",
        "text": "1"
      },
      {
        "key": "B",
        "text": "-1"
      },
      {
        "key": "C",
        "text": "0"
      },
      {
        "key": "D",
        "text": "∞"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "X与Y统计独立则Cov(X,Y)=0，相关系数r=Cov(X,Y)/(σxσy)=0。反过来r=0只说明无线性相关，不能推出独立，这正是本题易混处。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_36",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "根据决定系数 R² 与 F 统计量的关系可知，当 R² = 1 时，有（ ）。",
    "options": [
      {
        "key": "A",
        "text": "F = 1"
      },
      {
        "key": "B",
        "text": "F = -1"
      },
      {
        "key": "C",
        "text": "F = 0"
      },
      {
        "key": "D",
        "text": "F = ∞"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "一元回归F=[R²/1]/[(1-R²)/(n-2)]，R²=1时分母为0，F→∞，表示完全拟合、残差平方和为0。F统计量不会取负值，选D。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_37",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "在 C—D 生产函数 Y = A·L^α·K^β 中，（ ）。",
    "options": [
      {
        "key": "A",
        "text": "α 和 β 是弹性"
      },
      {
        "key": "B",
        "text": "A 和 α 是弹性"
      },
      {
        "key": "C",
        "text": "A 和 β 是弹性"
      },
      {
        "key": "D",
        "text": "A 是弹性"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "对C-D函数取对数：lnY=lnA+αlnL+βlnK，α、β分别是产出对劳动、资本的弹性。A是技术水平参数，不是弹性，选A。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_38",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "回归模型 Yᵢ = β₀ + β₁Xᵢ + uᵢ 中，关于检验 H₀: β₁ = 0 所用的统计量 (β̂₁ - β₁) / √Var(β̂₁)，下列说法正确的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "服从 χ²(n-2)"
      },
      {
        "key": "B",
        "text": "服从 t(n-1)"
      },
      {
        "key": "C",
        "text": "服从 χ²(n-1)"
      },
      {
        "key": "D",
        "text": "服从 t(n-2)"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "用估计标准误代替真实标准差构造的统计量，在H0下服从t(n-2)，自由度扣掉估计的2个参数。χ²分布对应方差类统计量，t(n-1)自由度少扣了一个，选D。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_39",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "在二元线性回归模型 Yᵢ = β₀ + β₁X₁ᵢ + β₂X₂ᵢ + uᵢ 中，β₁ 表示（ ）。",
    "options": [
      {
        "key": "A",
        "text": "当 X₂ 不变时，X₁ 每变动一个单位 Y 的平均变动。"
      },
      {
        "key": "B",
        "text": "当 X₁ 不变时，X₂ 每变动一个单位 Y 的平均变动。"
      },
      {
        "key": "C",
        "text": "当 X₁ 和 X₂ 都保持不变时，Y 的平均变动。"
      },
      {
        "key": "D",
        "text": "当 X₁ 和 X₂ 都变动一个单位时，Y 的平均变动。"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "β₁是偏回归系数：固定X₂不变，X₁增加1单位时Y平均变动β₁。B说的是β₂，C、D没有“控制其他变量”这一多元回归的核心含义。",
    "tags": [
      "第三章 多元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_40",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "在双对数模型 ln Yᵢ = ln β₀ + β₁ ln Xᵢ + uᵢ 中，β₁ 的含义是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "Y 关于 X 的增长量"
      },
      {
        "key": "B",
        "text": "Y 关于 X 的增长速度"
      },
      {
        "key": "C",
        "text": "Y 关于 X 的边际倾向"
      },
      {
        "key": "D",
        "text": "Y 关于 X 的弹性"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "双对数模型中β1=dlnY/dlnX=(dY/Y)/(dX/X)，即X变动1%引起Y变动的百分比，是Y关于X的弹性。边际倾向是dY/dX，增长量、增长速度也不是这个含义。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_41",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "根据样本资料已估计得出人均消费支出 Y 对人均收入 X 的回归模型为 ln Yᵢ = 2.00 + 0.75 ln Xᵢ，这表明人均收入每增加 1%，人均消费支出将增加（ ）。",
    "options": [
      {
        "key": "A",
        "text": "2%"
      },
      {
        "key": "B",
        "text": "0.2%"
      },
      {
        "key": "C",
        "text": "0.75%"
      },
      {
        "key": "D",
        "text": "7.5%"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "双对数模型斜率0.75就是弹性：收入增加1%，消费平均增加0.75%。截距2.00不参与百分比换算，不能读成2%或7.5%，选C。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_42",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "按经典假设，线性回归模型中的解释变量应是非随机变量，且（ ）。",
    "options": [
      {
        "key": "A",
        "text": "与随机误差项不相关"
      },
      {
        "key": "B",
        "text": "与残差项不相关"
      },
      {
        "key": "C",
        "text": "与被解释变量不相关"
      },
      {
        "key": "D",
        "text": "与回归值不相关"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "经典假设要求解释变量非随机（或与扰动项不相关），即Cov(Xi,ui)=0，保证OLS无偏。X与Y、与回归值本来就相关；残差与X不相关是OLS一阶条件的结果，不是假设本身。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_43",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "下列说法正确的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "内生变量是非随机变量"
      },
      {
        "key": "B",
        "text": "前定变量是随机变量"
      },
      {
        "key": "C",
        "text": "外生变量是随机变量"
      },
      {
        "key": "D",
        "text": "外生变量是非随机变量"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "内生变量由模型决定、带随机性，是随机变量；外生变量由模型外给定，一般视为非随机变量，故D对。A把内生说成非随机正好反了，B、C也不成立。",
    "tags": [
      "第一章 绪论"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_44",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "在具体的模型中，被认为是具有一定概率分布的随机变量是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "内生变量"
      },
      {
        "key": "B",
        "text": "外生变量"
      },
      {
        "key": "C",
        "text": "虚拟变量"
      },
      {
        "key": "D",
        "text": "前定变量"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "在具体模型中，被解释的内生变量受随机误差项影响，被认为是具有一定概率分布的随机变量。外生、前定变量求解前已给定，虚拟变量是人为设定的0/1变量。",
    "tags": [
      "第一章 绪论"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_45",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "回归分析中定义的（ ）。",
    "options": [
      {
        "key": "A",
        "text": "解释变量和被解释变量都是随机变量"
      },
      {
        "key": "B",
        "text": "解释变量为非随机变量，被解释变量为随机变量"
      },
      {
        "key": "C",
        "text": "解释变量和被解释变量都为非随机变量"
      },
      {
        "key": "D",
        "text": "解释变量为随机变量，被解释变量为非随机变量"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "回归分析中解释变量按非随机变量处理，被解释变量因含随机扰动项而是随机变量。两者都随机是相关分析的情形，方向不能颠倒，选B。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_46",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "在由 n = 30 的一组样本估计的、包含 3 个解释变量的线性回归模型中，计算得多重决定系数为 0.8500，则调整后的多重决定系数为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "0.8603"
      },
      {
        "key": "B",
        "text": "0.8389"
      },
      {
        "key": "C",
        "text": "0.8655"
      },
      {
        "key": "D",
        "text": "0.8327"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "调整R̄²=1−(1−R²)(n−1)/(n−k−1)，k=3为解释变量个数。代入得1−0.15×29/26≈0.8327，调整后必小于0.85，A、C先排除。",
    "tags": [
      "第三章 多元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_47",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "下列样本模型中，哪一个模型通常是无效的（ ）。",
    "options": [
      {
        "key": "A",
        "text": "Cᵢ（消费）= 500 + 0.8Iᵢ（收入）"
      },
      {
        "key": "B",
        "text": "Qᵢᵈ（商品需求）= 10 + 0.8Iᵢ（收入）+ 0.9Pᵢ（价格）"
      },
      {
        "key": "C",
        "text": "Qᵢˢ（商品供给）= 20 + 0.75Pᵢ（价格）"
      },
      {
        "key": "D",
        "text": "Yᵢ（产出量）= 0.65 Lᵢ^0.6（劳动）Kᵢ^0.4（资本）"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "需求应随价格上升而下降，B中价格系数为+0.9，符号与经济理论相悖，通常无效。消费随收入增、供给随价格增、Cobb-Douglas指数为正都合理。",
    "tags": [
      "第三章 多元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_48",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "用一组有 30 个观测值的样本估计模型 yₜ = b₀ + b₁x₁ₜ + b₂x₂ₜ + uₜ 后，在 0.05 的显著性水平上对 b₁ 的显著性作 t 检验，则 b₁ 显著地不等于零的条件是其统计量 t 大于等于（ ）。",
    "options": [
      {
        "key": "A",
        "text": "t₀.₀₅(30)"
      },
      {
        "key": "B",
        "text": "t₀.₀₂₅(28)"
      },
      {
        "key": "C",
        "text": "t₀.₀₂₅(27)"
      },
      {
        "key": "D",
        "text": "F₀.₀₂₅(1,28)"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "模型有3个待估参数，自由度n−3=27；双侧检验显著性0.05，临界值取t₀.₀₂₅(27)。易错在自由度误用n−2=28，那是一元回归的。",
    "tags": [
      "第三章 多元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_49",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "模型 ln yₜ = ln b₀ + b₁ ln xₜ + uₜ 中，b₁ 的实际含义是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "x 关于 y 的弹性"
      },
      {
        "key": "B",
        "text": "y 关于 x 的弹性"
      },
      {
        "key": "C",
        "text": "x 关于 y 的边际倾向"
      },
      {
        "key": "D",
        "text": "y 关于 x 的边际倾向"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "双对数模型ln y=ln b0+b1 ln x+u中，b1=dln y/dln x，是y关于x的弹性。注意被解释变量在左、解释变量在右，A把方向说反，边际倾向则是dy/dx。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_50",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "在多元线性回归模型中，若某个解释变量对其余解释变量的判定系数接近于 1，则表明模型中存在（ ）。",
    "options": [
      {
        "key": "A",
        "text": "异方差性"
      },
      {
        "key": "B",
        "text": "序列相关"
      },
      {
        "key": "C",
        "text": "多重共线性"
      },
      {
        "key": "D",
        "text": "高拟合优度"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "某解释变量对其余解释变量作辅助回归的判定系数接近1，说明它几乎能被其他解释变量线性表出，这正是多重共线性的表现。异方差、序列相关说的是误差项性质，与解释变量间相关无关。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_51",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "线性回归模型 yₜ = b₀ + b₁x₁ₜ + b₂x₂ₜ + …… + bₖxₖₜ + uₜ 中，检验 H₀: bᵢ = 0 (i=0,1,2,…k) 时，所用的统计量 t = β̂ᵢ / √var(β̂ᵢ) 服从（ ）。",
    "options": [
      {
        "key": "A",
        "text": "t(n-k+1)"
      },
      {
        "key": "B",
        "text": "t(n-k-2)"
      },
      {
        "key": "C",
        "text": "t(n-k-1)"
      },
      {
        "key": "D",
        "text": "t(n-k+2)"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "k个解释变量加截距共k+1个参数，残差自由度为n−k−1，t统计量服从t(n−k−1)。记法：自由度=样本量−待估参数个数。",
    "tags": [
      "第三章 多元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_52",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "调整的判定系数 R̄² 与多重判定系数 R² 之间有如下关系（ ）。",
    "options": [
      {
        "key": "A",
        "text": "R̄² = ((n-1)/(n-k-1))·R²"
      },
      {
        "key": "B",
        "text": "R̄² = 1 - ((n-1)/(n-k-1))·R²"
      },
      {
        "key": "C",
        "text": "R̄² = 1 - ((n-1)/(n-k-1))·(1 + R²)"
      },
      {
        "key": "D",
        "text": "R̄² = 1 - ((n-1)/(n-k-1))·(1 - R²)"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "R̄²=1−[(n−1)/(n−k−1)](1−R²)，即对未解释部分1−R²按自由度放大惩罚。A、B、C把R²或符号写错，代入R²=1应得R̄²=1可验算。",
    "tags": [
      "第三章 多元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_53",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "关于经济计量模型进行预测出现误差的原因，正确的说法是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "只有随机因素"
      },
      {
        "key": "B",
        "text": "只有系统因素"
      },
      {
        "key": "C",
        "text": "既有随机因素，又有系统因素"
      },
      {
        "key": "D",
        "text": "A、B、C都不对"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "预测误差既来自随机扰动和参数估计的随机因素，也来自模型设定、变量遗漏等系统因素，故选C。“只有”二字使A、B都太绝对。",
    "tags": [
      "第三章 多元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_54",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "在多元线性回归模型中对样本容量的基本要求是（k 为解释变量个数）：（ ）。",
    "options": [
      {
        "key": "A",
        "text": "n ≥ k+1"
      },
      {
        "key": "B",
        "text": "n < k+1"
      },
      {
        "key": "C",
        "text": "n ≥ 30 或 n ≥ 3(k+1)"
      },
      {
        "key": "D",
        "text": "n ≥ 30"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "教材经验要求：n≥30或n≥3(k+1)，k为解释变量个数，k+1是含截距的参数数。n≥k+1只是能估计的最低限，不保证可靠性。",
    "tags": [
      "第三章 多元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_55",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "下列说法中正确的是：（ ）。",
    "options": [
      {
        "key": "A",
        "text": "如果模型的 R² 很高，我们可以认为此模型的质量较好"
      },
      {
        "key": "B",
        "text": "如果模型的 R² 较低，我们可以认为此模型的质量较差"
      },
      {
        "key": "C",
        "text": "如果某一参数不能通过显著性检验，我们应该剔除该解释变量"
      },
      {
        "key": "D",
        "text": "如果某一参数不能通过显著性检验，我们不应该随便剔除该解释变量"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "R²高低不能单独定模型质量，还要看经济意义、显著性等，A、B武断。参数不显著可能源于多重共线性等，不能随便剔除变量，选D。",
    "tags": [
      "第三章 多元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_56",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "半对数模型 Y = β₀ + β₁ ln X + μ 中，参数 β₁ 的含义是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "X 的绝对量变化，引起 Y 的绝对量变化"
      },
      {
        "key": "B",
        "text": "Y 关于 X 的边际变化"
      },
      {
        "key": "C",
        "text": "X 的相对变化，引起 Y 的期望值绝对变化"
      },
      {
        "key": "D",
        "text": "Y 关于 X 的弹性"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "Y=β0+β1lnX+μ中，dY=β1·dX/X：X相对变化1%时，Y的期望值绝对变化约β1/100。左边Y未取对数，所以不是弹性，选C。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_57",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "半对数模型 ln Y = β₀ + β₁X + μ 中，参数 β₁ 的含义是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "X 的绝对量发生一定变动时，引起因变量 Y 的相对变化率"
      },
      {
        "key": "B",
        "text": "Y 关于 X 的弹性"
      },
      {
        "key": "C",
        "text": "X 的相对变化，引起 Y 的期望值绝对变化"
      },
      {
        "key": "D",
        "text": "Y 关于 X 的边际变化"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "lnY=β0+β1X+μ中，dlnY=β1dX：X绝对增加1个单位，Y约相对变化100β1%。右边X未取对数，故不是弹性，也不是X相对变化引起Y绝对变化，选A。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_58",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "双对数模型 ln Y = β₀ + β₁ ln X + μ 中，参数 β₁ 的含义是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "X 的相对变化，引起 Y 的期望值绝对变化"
      },
      {
        "key": "B",
        "text": "Y 关于 X 的边际变化"
      },
      {
        "key": "C",
        "text": "X 的绝对量发生一定变动时，引起因变量 Y 的相对变化率"
      },
      {
        "key": "D",
        "text": "Y 关于 X 的弹性"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "双对数模型两边都取对数，β1=dlnY/dlnX，是Y关于X的弹性，表示X变1%时Y变的百分比。A、C是两个半对数模型的含义，B边际变化是dY/dX，选D。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_59",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "Goldfeld-Quandt 方法用于检验（ ）。",
    "options": [
      {
        "key": "A",
        "text": "异方差性"
      },
      {
        "key": "B",
        "text": "自相关性"
      },
      {
        "key": "C",
        "text": "随机解释变量"
      },
      {
        "key": "D",
        "text": "多重共线性"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "Goldfeld-Quandt检验把样本按解释变量排序、分段回归，比较两段残差方差，专查异方差。DW查自相关，VIF查多重共线性，工具变量处理随机解释变量，别混。",
    "tags": [
      "第五章 异方差"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_60",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "在异方差性情况下，常用的估计方法是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "一阶差分法"
      },
      {
        "key": "B",
        "text": "广义差分法"
      },
      {
        "key": "C",
        "text": "工具变量法"
      },
      {
        "key": "D",
        "text": "加权最小二乘法"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "异方差时按误差方差大小加权，用加权最小二乘法（WLS）恢复有效性。一阶差分、广义差分主要治自相关，工具变量治内生性，方向别选反。",
    "tags": [
      "第五章 异方差"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_61",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "White 检验方法主要用于检验（ ）。",
    "options": [
      {
        "key": "A",
        "text": "异方差性"
      },
      {
        "key": "B",
        "text": "自相关性"
      },
      {
        "key": "C",
        "text": "随机解释变量"
      },
      {
        "key": "D",
        "text": "多重共线性"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "White检验把OLS残差平方对解释变量、平方项和交叉项回归，看辅助回归是否显著，专查异方差。它不查自相关、多重共线性或随机解释变量。",
    "tags": [
      "第五章 异方差"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_62",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "Glejser 检验方法主要用于检验（ ）。",
    "options": [
      {
        "key": "A",
        "text": "异方差性"
      },
      {
        "key": "B",
        "text": "自相关性"
      },
      {
        "key": "C",
        "text": "随机解释变量"
      },
      {
        "key": "D",
        "text": "多重共线性"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "Glejser检验把残差绝对值对解释变量的某种函数回归，若系数显著，说明误差大小随解释变量系统变化，即存在异方差。其他三项各有专门方法。",
    "tags": [
      "第五章 异方差"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_63",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "下列哪种方法不是检验异方差的方法（ ）。",
    "options": [
      {
        "key": "A",
        "text": "戈德菲尔特——匡特检验"
      },
      {
        "key": "B",
        "text": "怀特检验"
      },
      {
        "key": "C",
        "text": "戈里瑟检验"
      },
      {
        "key": "D",
        "text": "方差膨胀因子检验"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "A、B、C都是异方差检验：G-Q分段比方差，White看残差平方辅助回归，Glejser看残差绝对值回归。方差膨胀因子（VIF）查的是多重共线性，故选D。",
    "tags": [
      "第五章 异方差"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_64",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "当存在异方差现象时，估计模型参数的适当方法是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "加权最小二乘法"
      },
      {
        "key": "B",
        "text": "工具变量法"
      },
      {
        "key": "C",
        "text": "广义差分法"
      },
      {
        "key": "D",
        "text": "使用非样本先验信息"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "异方差的对症估计是加权最小二乘法：方差大的观测给小权重、方差小的给大权重。工具变量治内生性，广义差分治自相关，先验信息治多重共线性。",
    "tags": [
      "第五章 异方差"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_65",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "加权最小二乘法克服异方差的主要原理是通过赋予不同观测点以不同的权数，从而提高估计精度，即（ ）。",
    "options": [
      {
        "key": "A",
        "text": "重视大误差的作用，轻视小误差的作用"
      },
      {
        "key": "B",
        "text": "重视小误差的作用，轻视大误差的作用"
      },
      {
        "key": "C",
        "text": "重视小误差和大误差的作用"
      },
      {
        "key": "D",
        "text": "轻视小误差和大误差的作用"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "WLS的权重与误差方差成反比：小误差观测更可靠、权重大，大误差观测不可靠、权重小。A把方向说反，C、D同时重视或轻视都失去加权意义。",
    "tags": [
      "第五章 异方差"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_66",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "如果戈里瑟检验表明，普通最小二乘估计结果的残差 eᵢ 与 xᵢ 有显著的形式 |eᵢ| = 0.28715xᵢ + vᵢ 的相关关系（vᵢ 满足线性模型的全部经典假设），则用加权最小二乘法估计模型参数时，权数应为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "xᵢ"
      },
      {
        "key": "B",
        "text": "1/xᵢ²"
      },
      {
        "key": "C",
        "text": "1/xᵢ"
      },
      {
        "key": "D",
        "text": "1/√xᵢ"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "|eᵢ|与xᵢ成正比，说明误差标准差∝xᵢ、方差∝xᵢ²，模型两边同除xᵢ即可同方差化，李子奈等教材把这个除数记为权数1/xᵢ。注：按李子奈、孙敬水等教材权重定义选C（1/xᵢ）；按庞皓版权重定义选B（1/xᵢ²），两者变换后模型等价。",
    "tags": [
      "第五章 异方差"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_67",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "戈德菲尔特——匡特检验显著，则认为什么问题是严重的（ ）。",
    "options": [
      {
        "key": "A",
        "text": "异方差问题"
      },
      {
        "key": "B",
        "text": "序列相关问题"
      },
      {
        "key": "C",
        "text": "多重共线性问题"
      },
      {
        "key": "D",
        "text": "设定误差问题"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "G-Q检验比较排序分段后的两组残差方差，检验显著即拒绝同方差，说明异方差严重。它不检验序列相关、多重共线性或设定误差。",
    "tags": [
      "第五章 异方差"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_68",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "设回归模型为 yᵢ = bxᵢ + uᵢ，其中 Var(uᵢ) = σ²xᵢ，则 b 的最有效估计量为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "b̂ = ∑xy / ∑x²"
      },
      {
        "key": "B",
        "text": "b̂ = (n∑xy - ∑x∑y) / (n∑x² - (∑x)²)"
      },
      {
        "key": "C",
        "text": "b̂ = ȳ / x̄"
      },
      {
        "key": "D",
        "text": "b̂ = (1/n)∑(y/x)"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "Var(uᵢ)=σ²xᵢ，两边同除√xᵢ得yᵢ/√xᵢ=b√xᵢ+uᵢ/√xᵢ，再OLS得b̂=Σyᵢ/Σxᵢ=ȳ/x̄，即C。A是未加权的过原点OLS，非有效；D是简单平均y/x，权重不对。",
    "tags": [
      "第五章 异方差"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_69",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "如果模型 yₜ = b₀ + b₁xₜ + uₜ 存在序列相关，则（ ）。",
    "options": [
      {
        "key": "A",
        "text": "cov(xₜ, uₜ) = 0"
      },
      {
        "key": "B",
        "text": "cov(uₜ, uₛ) = 0 (t ≠ s)"
      },
      {
        "key": "C",
        "text": "cov(xₜ, uₜ) ≠ 0"
      },
      {
        "key": "D",
        "text": "cov(uₜ, uₛ) ≠ 0 (t ≠ s)"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "序列相关指不同期随机误差项彼此相关，即t≠s时cov(uₜ,uₛ)≠0。cov(xₜ,uₜ)是否为0是解释变量外生性问题，与自相关不是一回事，B写的等于0恰是无序列相关。",
    "tags": [
      "第六章 自相关"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_70",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "DW 检验的零假设是（ρ 为随机误差项的一阶相关系数）（ ）。",
    "options": [
      {
        "key": "A",
        "text": "DW = 0"
      },
      {
        "key": "B",
        "text": "ρ = 0"
      },
      {
        "key": "C",
        "text": "DW = 1"
      },
      {
        "key": "D",
        "text": "ρ = 1"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "DW检验针对一阶自回归uₜ=ρuₜ₋₁+vₜ，原假设是ρ=0即不存在一阶自相关。DW≈2(1-ρ)，无自相关时DW接近2而不是0或1，ρ=1是完全正自相关。",
    "tags": [
      "第六章 自相关"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_71",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "下列哪个序列相关可用 DW 检验（vₜ 为具有零均值，常数方差且不存在序列相关的随机变量）（ ）。",
    "options": [
      {
        "key": "A",
        "text": "uₜ = ρuₜ₋₁ + vₜ"
      },
      {
        "key": "B",
        "text": "uₜ = ρuₜ₋₁ + ρ²uₜ₋₂ + … + vₜ"
      },
      {
        "key": "C",
        "text": "uₜ = ρvₜ"
      },
      {
        "key": "D",
        "text": "uₜ = ρvₜ + ρ²vₜ₋₁ + …"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "DW只检验一阶线性自回归形式uₜ=ρuₜ₋₁+vₜ。高阶自回归、移动平均等形式DW都测不准，C只是当期冲击的缩放、根本没有跨期相关。",
    "tags": [
      "第六章 自相关"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_72",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "DW 的取值范围是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "-1 ≤ DW ≤ 0"
      },
      {
        "key": "B",
        "text": "-1 ≤ DW ≤ 1"
      },
      {
        "key": "C",
        "text": "-2 ≤ DW ≤ 2"
      },
      {
        "key": "D",
        "text": "0 ≤ DW ≤ 4"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "DW=Σ(eₜ-eₜ₋₁)²/Σeₜ²，分子分母均为平方和故非负，又可化为约2(1-ρ)，ρ∈[-1,1]，所以0≤DW≤4。别和相关系数ρ的范围[-1,1]混淆。",
    "tags": [
      "第六章 自相关"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_73",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "当 DW = 4 时，说明（ ）。",
    "options": [
      {
        "key": "A",
        "text": "不存在序列相关"
      },
      {
        "key": "B",
        "text": "不能判断是否存在一阶自相关"
      },
      {
        "key": "C",
        "text": "存在完全的正的一阶自相关"
      },
      {
        "key": "D",
        "text": "存在完全的负的一阶自相关"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "由DW≈2(1-ρ)，DW=4对应ρ=-1，即完全负一阶自相关；DW=0对应ρ=1完全正自相关，DW=2对应ρ=0无自相关，方向别记反。",
    "tags": [
      "第六章 自相关"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_74",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "根据 20 个观测值估计的结果，一元线性回归模型的 DW = 2.3。在样本容量 n = 20，解释变量 k = 1，显著性水平为 0.05 时，查得 d_l = 1, d_u = 1.41，则可以决断（ ）。",
    "options": [
      {
        "key": "A",
        "text": "不存在一阶自相关"
      },
      {
        "key": "B",
        "text": "存在正的一阶自相关"
      },
      {
        "key": "C",
        "text": "存在负的一阶自相关"
      },
      {
        "key": "D",
        "text": "无法确定"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "无自相关区间是dU<DW<4-dU，即1.41<2.3<2.59，2.3落入其中，故不存在一阶自相关。DW略大于2不等于负自相关，要先和4-dU比。",
    "tags": [
      "第六章 自相关"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_75",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "当模型存在序列相关现象时，适宜的参数估计方法是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "加权最小二乘法"
      },
      {
        "key": "B",
        "text": "间接最小二乘法"
      },
      {
        "key": "C",
        "text": "广义差分法"
      },
      {
        "key": "D",
        "text": "工具变量法"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "序列相关下用广义差分法把误差变换为无自相关的vₜ再估计。加权最小二乘治异方差，工具变量治内生性，间接最小二乘用于联立方程，别串位。",
    "tags": [
      "第六章 自相关"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_76",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "对于原模型 yₜ = b₀ + b₁xₜ + uₜ，广义差分模型是指（ ）。",
    "options": [
      {
        "key": "A",
        "text": "yₜ/√f(xₜ) = b₀·(1/√f(xₜ)) + b₁·(xₜ/√f(xₜ)) + uₜ/√f(xₜ)"
      },
      {
        "key": "B",
        "text": "Δyₜ = b₁Δxₜ + Δuₜ"
      },
      {
        "key": "C",
        "text": "Δyₜ = b₀ + b₁Δxₜ + Δuₜ"
      },
      {
        "key": "D",
        "text": "yₜ - ρyₜ₋₁ = b₀(1 - ρ) + b₁(xₜ - ρxₜ₋₁) + (uₜ - ρuₜ₋₁)"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "广义差分是原模型减去ρ倍滞后一期模型：yₜ-ρyₜ₋₁=b₀(1-ρ)+b₁(xₜ-ρxₜ₋₁)+vₜ。A是治异方差的加权变换，B、C是ρ=1时的普通差分特例。",
    "tags": [
      "第六章 自相关"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_77",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "采用一阶差分模型一阶线性自相关问题适用于下列哪种情况（ ）。",
    "options": [
      {
        "key": "A",
        "text": "ρ ≈ 0"
      },
      {
        "key": "B",
        "text": "ρ ≈ 1"
      },
      {
        "key": "C",
        "text": "-1 < ρ < 0"
      },
      {
        "key": "D",
        "text": "0 < ρ < 1"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "一阶差分相当于在广义差分中取ρ=1，只有当ρ接近1、接近完全正自相关时近似才成立。ρ≈0时本无自相关，差分反而会人为制造负相关。",
    "tags": [
      "第六章 自相关"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_78",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "定某企业的生产决策是由模型 Sₜ = b₀ + b₁Pₜ + uₜ 描述的（其中 Sₜ 为产量，Pₜ 为价格），又知：如果该企业在 t-1 期生产过剩，经营人员会削减 t 期的产量。由此决断上述模型存在（ ）。",
    "options": [
      {
        "key": "A",
        "text": "异方差问题"
      },
      {
        "key": "B",
        "text": "序列相关问题"
      },
      {
        "key": "C",
        "text": "多重共线性问题"
      },
      {
        "key": "D",
        "text": "随机解释变量问题"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "上期生产过剩会影响本期产量，说明冲击跨期延续、误差项前后相关，这是序列相关。题中没有方差随解释变量变化、解释变量彼此相关或与误差相关的问题。",
    "tags": [
      "第六章 自相关"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_79",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "根据一个 n = 30 的样本估计 yₜ = β̂₀ + β̂₁xₜ + eₜ 后计算得 DW = 1.4，已知在 5% 的置信度下，d_l = 1.35, d_u = 1.49，则认为原模型（ ）。",
    "options": [
      {
        "key": "A",
        "text": "存在正的一阶自相关"
      },
      {
        "key": "B",
        "text": "存在负的一阶自相关"
      },
      {
        "key": "C",
        "text": "不存在一阶自相关"
      },
      {
        "key": "D",
        "text": "无法判断是否存在一阶自相关"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "DW=1.4落在dL=1.35与dU=1.49之间，属于DW检验的不确定区域，既不能拒绝也不能接受ρ=0的原假设，需改用其他检验如LM检验。",
    "tags": [
      "第六章 自相关"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_80",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "于模型 yₜ = β̂₀ + β̂₁xₜ + eₜ，以 ρ 表示 eₜ 与 eₜ₋₁ 之间的线性相关关系 (t=1,2,…T)，则下列明显错误的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "ρ = 0.8, DW = 0.4"
      },
      {
        "key": "B",
        "text": "ρ = -0.8, DW = -0.4"
      },
      {
        "key": "C",
        "text": "ρ = 0, DW = 2"
      },
      {
        "key": "D",
        "text": "ρ = 1, DW = 0"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "DW≈2(1-ρ)且取值在[0,4]：ρ=-0.8时DW应约为3.6，不可能是-0.4，B明显错误。其余三组与公式一致，ρ越大DW越小。",
    "tags": [
      "第六章 自相关"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_81",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "当模型存在严重的多重共线性时，OLS 估计量将不具备（ ）。",
    "options": [
      {
        "key": "A",
        "text": "线性"
      },
      {
        "key": "B",
        "text": "无偏性"
      },
      {
        "key": "C",
        "text": "有效性"
      },
      {
        "key": "D",
        "text": "一致性"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "按本题答案选D。注意区分：不完全多重共线性下OLS仍保持线性、无偏和有效（BLUE），受损的主要是估计精度；只有完全共线性时参数才无法唯一估计。线性、无偏性、有效性都不是被破坏的性质。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_82",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "经验认为某个解释与其他解释变量间多重共线性严重的情况是这个解释变量的 VIF（ ）。",
    "options": [
      {
        "key": "A",
        "text": "大于"
      },
      {
        "key": "B",
        "text": "小于"
      },
      {
        "key": "C",
        "text": "大于 5"
      },
      {
        "key": "D",
        "text": "小于 5"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "方差膨胀因子VIF=1/(1-R²)，辅助回归判定系数越大VIF越大。本题以VIF大于5作为共线性严重的经验界限（也有教材用10，口径更宽），小于该值说明膨胀不明显。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_83",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "模型中引入实际上与解释变量有关的变量，会导致参数的 OLS 估计量方差（ ）。",
    "options": [
      {
        "key": "A",
        "text": "增大"
      },
      {
        "key": "B",
        "text": "减小"
      },
      {
        "key": "C",
        "text": "有偏"
      },
      {
        "key": "D",
        "text": "非有效"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "引入与原解释变量相关的变量会加重共线性，使参数估计量方差按方差膨胀因子放大、精度下降；但只要模型设定正确，估计仍无偏。方差增大不等于有偏，别把两者混为一谈。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_84",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "对于模型 yₜ = b₀ + b₁x₁ₜ + b₂x₂ₜ + uₜ，与 r₁₂ = 0 相比，r₁₂ = 0.5 时，估计量的方差将是原来的（ ）。",
    "options": [
      {
        "key": "A",
        "text": "1倍"
      },
      {
        "key": "B",
        "text": "1.33倍"
      },
      {
        "key": "C",
        "text": "1.8倍"
      },
      {
        "key": "D",
        "text": "2倍"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "两解释变量时方差膨胀因子为1/(1-r₁₂²)。r₁₂=0.5时为1/(1-0.25)=1.33，即估计量方差变为不相关时的1.33倍。相关系数要先平方再代入，别直接用0.5算。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_85",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "如果方差膨胀因子 VIF = 10，则什么问题是严重的（ ）。",
    "options": [
      {
        "key": "A",
        "text": "异方差问题"
      },
      {
        "key": "B",
        "text": "序列相关问题"
      },
      {
        "key": "C",
        "text": "多重共线性问题"
      },
      {
        "key": "D",
        "text": "解释变量与随机项的相关性"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "VIF=10意味着辅助回归R²=0.9，该变量九成可被其他解释变量解释，方差被放大10倍，属于严重多重共线性。异方差、序列相关看的是误差项，与VIF无关。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_86",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "存在严重的多重共线性时，参数估计的标准差（ ）。",
    "options": [
      {
        "key": "A",
        "text": "变大"
      },
      {
        "key": "B",
        "text": "变小"
      },
      {
        "key": "C",
        "text": "无法估计"
      },
      {
        "key": "D",
        "text": "无穷大"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "严重多重共线性使参数估计量方差膨胀，标准差随之变大，t值被压小、置信区间变宽。不完全共线性时标准差只是变大而非无穷大，无穷大是完全共线性的情形。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_87",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "完全多重共线性时，下列判断不正确的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "参数无法估计"
      },
      {
        "key": "B",
        "text": "只能估计参数的线性组合"
      },
      {
        "key": "C",
        "text": "模型的拟合程度不能判断"
      },
      {
        "key": "D",
        "text": "可以计算模型的拟合程度"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "完全多重共线性时X'X不可逆，单个参数无法唯一估计，只能估计参数的线性组合。本题把D判为不正确；注意C、D围绕拟合程度的表述本身较含糊，复习时抓住“参数不可识别”这一核心。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_88",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "设某地区消费函数 yᵢ = c₀ + c₁xᵢ + μᵢ，中，消费支出不仅与收入 x 有关，而且与消费者的年龄构成有关，若将年龄构成分为小孩、青年人、成年人和老年人 4 个层次。假设边际消费倾向不变，则考虑上述构成因素的影响时，该消费函数引入虚拟变量的个数为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "1个"
      },
      {
        "key": "B",
        "text": "2个"
      },
      {
        "key": "C",
        "text": "3个"
      },
      {
        "key": "D",
        "text": "4个"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "年龄构成有4个层次，模型含截距项时按m−1原则只引入3个虚拟变量，留一类作基础类别。边际消费倾向不变说明只让截距随年龄构成变动；引入4个会与截距项完全共线，落入虚拟变量陷阱。",
    "tags": [
      "第八章 虚拟变量"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_89",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "当质的因素引进经济计量模型时，需要使用（ ）。",
    "options": [
      {
        "key": "A",
        "text": "外生变量"
      },
      {
        "key": "B",
        "text": "前定变量"
      },
      {
        "key": "C",
        "text": "内生变量"
      },
      {
        "key": "D",
        "text": "虚拟变量"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "性别、地区、季节等质的因素不能直接进入回归，需用取0、1的虚拟变量将其数量化。外生、前定、内生是按变量在模型中的地位分类，不能替代对质的因素的编码。",
    "tags": [
      "第八章 虚拟变量"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_90",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "由于引进虚拟变量，回归模型的截距或斜率随样本观测值的改变而系统地改变，这种模型称为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "系统变参数模型"
      },
      {
        "key": "B",
        "text": "系统模型"
      },
      {
        "key": "C",
        "text": "变参数模型"
      },
      {
        "key": "D",
        "text": "分段线性回归模型"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "虚拟变量以加法方式进入改变截距，以乘法方式与解释变量相乘改变斜率，参数随样本所属类别系统变化，称系统变参数模型。分段线性回归只是它的一种特殊形式，不能涵盖全部情形。",
    "tags": [
      "第八章 虚拟变量"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_91",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "假设回归模型为 yᵢ = α + βxᵢ + μᵢ，其中 Xi 为随机变量，Xi 与 Ui 相关则 β 的普通最小二乘估计量（ ）。",
    "options": [
      {
        "key": "A",
        "text": "无偏且一致"
      },
      {
        "key": "B",
        "text": "无偏但不一致"
      },
      {
        "key": "C",
        "text": "有偏但一致"
      },
      {
        "key": "D",
        "text": "有偏且不一致"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "解释变量与随机误差项相关违反外生性假定，OLS估计量既有偏也不一致，样本再大也收敛不到真实β。这正是联立性偏误的来源，需改用工具变量等方法处理内生性。",
    "tags": [
      "第九章 联立方程与模型应用"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_92",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "假定正确回归模型为 yᵢ = α + β₁x₁ᵢ + β₂x₂ᵢ + μᵢ，若遗漏了解释变量 X₂，且 X₁、X₂ 线性相关则 β₁ 的普通最小二乘法估计量（ ）。",
    "options": [
      {
        "key": "A",
        "text": "无偏且一致"
      },
      {
        "key": "B",
        "text": "无偏但不一致"
      },
      {
        "key": "C",
        "text": "有偏但一致"
      },
      {
        "key": "D",
        "text": "有偏且不一致"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "遗漏重要变量X₂且它与X₁相关时，X₂的影响被错误地装进β₁的估计里，造成遗漏变量偏误，且样本增大也不会消失，故有偏且不一致。若X₁、X₂不相关，遗漏只影响截距和方差。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_93",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "模型中引入一个无关的解释变量（ ）。",
    "options": [
      {
        "key": "A",
        "text": "对模型参数估计量的性质不产生任何影响"
      },
      {
        "key": "B",
        "text": "导致普通最小二乘估计量有偏"
      },
      {
        "key": "C",
        "text": "导致普通最小二乘估计量精度下降"
      },
      {
        "key": "D",
        "text": "导致普通最小二乘估计量有偏，同时精度下降"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "引入无关变量不会使OLS有偏，因为真实系数为零、估计仍无偏；但多估一个参数会占用自由度、增大估计方差，精度下降。这与遗漏重要变量造成有偏正好相反，别串。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_94",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "设消费函数 yₜ = a₀ + a₁D + b₁xₜ + uₜ，其中虚拟变量 D = 1（东中部）或 0（西部），如果统计检验表明 a₁ = 0 成立，则东中部的消费函数与西部的消费函数是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "相互平行的"
      },
      {
        "key": "B",
        "text": "相互垂直的"
      },
      {
        "key": "C",
        "text": "相互交叉的"
      },
      {
        "key": "D",
        "text": "相互重叠的"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "加法方式下D的系数a₁是两地区截距之差。检验a₁=0意味着截距相同，斜率本来共用b₁，两条消费函数完全重合；若a₁≠0，才是斜率相同、截距不同的平行线。",
    "tags": [
      "第八章 虚拟变量"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_95",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "虚拟变量（ ）。",
    "options": [
      {
        "key": "A",
        "text": "主要来代表质的因素，但在有些情况下可以用来代表数量因素"
      },
      {
        "key": "B",
        "text": "只能代表质的因素"
      },
      {
        "key": "C",
        "text": "只能代表数量因素"
      },
      {
        "key": "D",
        "text": "只能代表季节影响因素"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "虚拟变量主要代表性别、地区等质的因素，但在分段回归等场合也可按数量变量的取值区间设置，代表数量因素。故“只能”类说法都太绝对，季节只是应用之一。",
    "tags": [
      "第八章 虚拟变量"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_96",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "分段线性回归模型的几何图形是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "平行线"
      },
      {
        "key": "B",
        "text": "垂直线"
      },
      {
        "key": "C",
        "text": "光滑曲线"
      },
      {
        "key": "D",
        "text": "折线"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "分段线性回归在转折点前后斜率不同，两段直线在转折点相接，图形是折线而非光滑曲线。平行线对应的是只变截距、不变斜率的截距变动模型。",
    "tags": [
      "第八章 虚拟变量"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_97",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "如果一个回归模型中不包含截距项，对一个具有 m 个特征的质的因素要引入虚拟变量数目为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "m"
      },
      {
        "key": "B",
        "text": "m-1"
      },
      {
        "key": "C",
        "text": "m-2"
      },
      {
        "key": "D",
        "text": "m+1"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "按本题库口径选m−1个，避免虚拟变量陷阱。注：原题库参考答案为B（m−1）；部分教材规定不含截距项时可引入m个虚拟变量（此时m个虚拟变量之和不再与截距列重合），作答时请留意课程约定。",
    "tags": [
      "第八章 虚拟变量"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_98",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "设某商品需求模型为 yₜ = b₀ + b₁xₜ + uₜ，其中 Y 是商品的需求量，X 是商品的价格，为了考虑全年 12 个月份季节变动的影响，假设模型中引入了 12 个虚拟变量，则会产生的问题为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "异方差性"
      },
      {
        "key": "B",
        "text": "序列相关"
      },
      {
        "key": "C",
        "text": "不完全的多重共线性"
      },
      {
        "key": "D",
        "text": "完全的多重共线性"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "模型已有截距项，12个月份虚拟变量之和恒等于1，与截距列完全线性相关，产生完全多重共线性，参数无法唯一估计。正确做法是只引入11个，留一个月作基础类别。",
    "tags": [
      "第八章 虚拟变量"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_99",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "对于模型 yₜ = b₀ + b₁xₜ + uₜ，为了考虑“地区”因素（北方、南方），引入 2 个虚拟变量形成截距变动模型，则会产生（ ）。",
    "options": [
      {
        "key": "A",
        "text": "序列的完全相关"
      },
      {
        "key": "B",
        "text": "序列不完全相关"
      },
      {
        "key": "C",
        "text": "完全多重共线性"
      },
      {
        "key": "D",
        "text": "不完全多重共线性"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "地区只有北方、南方2类且模型含截距，应只引入1个虚拟变量。引入2个时两者之和恒为1，与截距项完全共线，属完全多重共线性，不是序列相关问题。",
    "tags": [
      "第八章 虚拟变量"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_100",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "设消费函数为 yᵢ = α₀ + α₁D + b₀xᵢ + b₁Dxᵢ + uᵢ，其中虚拟变量 D = 1（城镇家庭）或 0（农村家庭），当统计检验表明下列哪项成立时，表示城镇家庭与农村家庭有一样的消费行为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "a₁ = 0, b₁ = 0"
      },
      {
        "key": "B",
        "text": "a₁ ≠ 0, b₁ ≠ 0"
      },
      {
        "key": "C",
        "text": "a₁ ≠ 0, b₁ = 0"
      },
      {
        "key": "D",
        "text": "a₁ = 0, b₁ ≠ 0"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "α₁是城镇相对农村的截距差，b₁是斜率差。两者同时为0，截距和边际消费倾向都相同，消费行为完全一样；任一不为0都会使两条消费函数出现差别。",
    "tags": [
      "第八章 虚拟变量"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_101",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "设无限分布滞后模型为 Yₜ = α + β₀Xₜ + β₁Xₜ₋₁ + β₂Xₜ₋₂ + … + Uₜ，且该模型满足 Koyck 变换的假定，则长期影响系数为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "β₀ / λ"
      },
      {
        "key": "B",
        "text": "β₀ / (1 + λ)"
      },
      {
        "key": "C",
        "text": "β₀ / (1 - λ)"
      },
      {
        "key": "D",
        "text": "不确定"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "Koyck假定βᵢ=β₀λⁱ（0<λ<1），长期影响系数是各期乘数之和β₀+β₀λ+β₀λ²+…，几何级数求和得β₀/(1-λ)。β₀只是短期乘数，别与长期混淆。",
    "tags": [
      "第七章 滞后变量模型"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_102",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "对于分布滞后模型，时间序列资料的序列相关问题，就转化为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "异方差问题"
      },
      {
        "key": "B",
        "text": "多重共线性问题"
      },
      {
        "key": "C",
        "text": "多余解释变量"
      },
      {
        "key": "D",
        "text": "随机解释变量"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "分布滞后模型同时放入Xₜ、Xₜ₋₁、Xₜ₋₂等，时间序列本身的序列相关使这些滞后解释变量彼此高度相关，表现为多重共线性，系数估计方差变大、难以分辨各期影响。",
    "tags": [
      "第七章 滞后变量模型"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_103",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "在分布滞后模型 Yₜ = α + β₀Xₜ + β₁Xₜ₋₁ + β₂Xₜ₋₂ + … + uₜ 中，短期影响乘数为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "β₁/(1-α)"
      },
      {
        "key": "B",
        "text": "β₁"
      },
      {
        "key": "C",
        "text": "β₀/(1-α)"
      },
      {
        "key": "D",
        "text": "β₀"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "短期影响乘数（即期乘数）是当期Xₜ变化一单位对当期Yₜ的影响，就是β₀。β₁、β₂等是延期过渡性乘数，各期乘数之和才是长期乘数。",
    "tags": [
      "第七章 滞后变量模型"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_104",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "对于自适应预期模型，估计模型参数应采用（ ）。",
    "options": [
      {
        "key": "A",
        "text": "普通最小二乘法"
      },
      {
        "key": "B",
        "text": "间接最小二乘法"
      },
      {
        "key": "C",
        "text": "二阶段最小二乘法"
      },
      {
        "key": "D",
        "text": "工具变量法"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "自适应预期模型变换后含Yₜ₋₁，且复合误差项与Yₜ₋₁相关，直接OLS有偏且不一致，须用工具变量法（如以Xₜ₋₁等作Yₜ₋₁的工具变量）。这与部分调整模型可OLS不同。",
    "tags": [
      "第七章 滞后变量模型"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_105",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "koyck 变换模型参数的普通最小二乘估计量是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "无偏且一致"
      },
      {
        "key": "B",
        "text": "有偏但一致"
      },
      {
        "key": "C",
        "text": "无偏但不一致"
      },
      {
        "key": "D",
        "text": "有偏且不一致"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "Koyck变换后误差项为μₜ-λμₜ₋₁，与解释变量Yₜ₋₁相关，违背外生性，OLS估计量既有偏也不一致，须改用工具变量法估计。",
    "tags": [
      "第七章 滞后变量模型"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_106",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "下列属于有限分布滞后模型的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "Yₜ = α + β₀Xₜ + β₁Yₜ₋₁ + β₂Yₜ₋₂ + … + uₜ"
      },
      {
        "key": "B",
        "text": "Yₜ = α + β₀Xₜ + β₁Yₜ₋₁ + β₂Yₜ₋₂ + … + βₖYₜ₋ₖ + uₜ"
      },
      {
        "key": "C",
        "text": "Yₜ = α + β₀Xₜ + β₁Xₜ₋₁ + β₂Xₜ₋₂ + … + uₜ"
      },
      {
        "key": "D",
        "text": "Yₜ = α + β₀Xₜ + β₁Xₜ₋₁ + β₂Xₜ₋₂ + … + βₖXₜ₋ₖ + uₜ"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "分布滞后看的是解释变量X的滞后，有限指滞后期数有限到k期，故选D。A、B含Y的滞后是自回归模型，C的X滞后无限期，是无限分布滞后模型。",
    "tags": [
      "第七章 滞后变量模型"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_107",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "消费函数模型 Ĉₜ = 400 + 0.5Iₜ + 0.3Iₜ₋₁ + 0.1Iₜ₋₂，其中 I 为收入，则当期收入 Iₜ 对未来消费 Cₜ₊₂ 的影响是：Iₜ 增加一单位，Cₜ₊₂ 增加（ ）。",
    "options": [
      {
        "key": "A",
        "text": "0.5个单位"
      },
      {
        "key": "B",
        "text": "0.3个单位"
      },
      {
        "key": "C",
        "text": "0.1个单位"
      },
      {
        "key": "D",
        "text": "0.9个单位"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "两期后消费Cₜ₊₂中，当期收入Iₜ正好是滞后2期的收入，系数为0.1，所以Iₜ增加一单位使Cₜ₊₂增加0.1个单位。0.5、0.3分别是当期和滞后1期的影响，0.9是三期总和。",
    "tags": [
      "第七章 滞后变量模型"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_108",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "下面哪一个不是几何分布滞后模型（ ）。",
    "options": [
      {
        "key": "A",
        "text": "koyck 变换模型"
      },
      {
        "key": "B",
        "text": "自适应预期模型"
      },
      {
        "key": "C",
        "text": "局部调整模型"
      },
      {
        "key": "D",
        "text": "有限多项式滞后模型"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "几何分布滞后指系数按几何级数衰减，Koyck变换、自适应预期、局部（部分）调整三者都属此类。有限多项式滞后（Almon法）是把βᵢ设为滞后期i的多项式，不按几何衰减。",
    "tags": [
      "第七章 滞后变量模型"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_109",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "有限多项式分布滞后模型中，通过将原来分布滞后模型中的参数表示为滞后期 i 的有限多项式，从而克服了原分布滞后模型估计中的（ ）。",
    "options": [
      {
        "key": "A",
        "text": "异方差问题"
      },
      {
        "key": "B",
        "text": "序列相关问题"
      },
      {
        "key": "C",
        "text": "多重共线性问题"
      },
      {
        "key": "D",
        "text": "参数过多难估计问题"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "Almon多项式法用低阶多项式约束各期βᵢ，待估参数大幅减少，本题库按此选D（参数过多难估计）；它同时也能减弱多重共线性。注：资料3同题答案标记为C（多重共线性问题），本题库（资料4）标记为D（参数过多难估计问题）。",
    "tags": [
      "第七章 滞后变量模型"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_110",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "分布滞后模型 Yₜ = α + β₀Xₜ + β₁Xₜ₋₁ + β₂Xₜ₋₂ + β₃Xₜ₋₃ + uₜ 中，为了使模型的自由度达到 30，必须拥有多少年的观测资料（ ）。",
    "options": [
      {
        "key": "A",
        "text": "32"
      },
      {
        "key": "B",
        "text": "33"
      },
      {
        "key": "C",
        "text": "34"
      },
      {
        "key": "D",
        "text": "38"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "模型有α和β₀~β₃共5个参数，滞后3期使有效样本少3个，自由度=(n-3)-5=30，解得n=38年。漏算滞后损失的3个观测就会误选35附近的选项。",
    "tags": [
      "第七章 滞后变量模型"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_111",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "如果联立方程中某个结构方程包含了所有的变量，则这个方程为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "恰好识别"
      },
      {
        "key": "B",
        "text": "过度识别"
      },
      {
        "key": "C",
        "text": "不可识别"
      },
      {
        "key": "D",
        "text": "可以识别"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "方程包含全部变量意味着没有被排除的前定变量可作工具，阶条件不满足：被排除的前定变量数小于方程中内生解释变量数，故不可识别。识别靠的是排除限制，变量塞得越满越难识别。",
    "tags": [
      "第九章 联立方程与模型应用"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_112",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "下面关于简化式模型的概念，不正确的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "简化式方程的解释变量都是前定变量"
      },
      {
        "key": "B",
        "text": "简化式参数反映解释变量对被解释变量的总影响"
      },
      {
        "key": "C",
        "text": "简化式参数是结构式参数的线性函数"
      },
      {
        "key": "D",
        "text": "简化式模型的经济含义不明确"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "简化式参数由结构式参数经矩阵求逆等运算得到，一般是结构式参数的非线性函数，而非线性函数，故C不正确。简化式解释变量全是前定变量，参数反映总影响，但经济含义不直接。",
    "tags": [
      "第九章 联立方程与模型应用"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_113",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "对联立方程模型进行参数估计的方法可以分两类，即：（ ）。",
    "options": [
      {
        "key": "A",
        "text": "间接最小二乘法和系统估计法"
      },
      {
        "key": "B",
        "text": "单方程估计法和系统估计法"
      },
      {
        "key": "C",
        "text": "单方程估计法和二阶段最小二乘法"
      },
      {
        "key": "D",
        "text": "工具变量法和间接最小二乘法"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "联立方程估计按一次估计一个方程还是整个系统，分为单方程估计法和系统估计法。间接最小二乘、二阶段最小二乘都只是单方程法中的具体方法，不能与系统法并列分类。",
    "tags": [
      "第九章 联立方程与模型应用"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_114",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "在结构式模型中，其解释变量（ ）。",
    "options": [
      {
        "key": "A",
        "text": "都是前定变量"
      },
      {
        "key": "B",
        "text": "都是内生变量"
      },
      {
        "key": "C",
        "text": "可以内生变量也可以是前定变量"
      },
      {
        "key": "D",
        "text": "都是外生变量"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "结构式方程描述经济主体的行为关系，解释变量既可以是前定变量（外生变量、滞后内生变量），也可以是其他内生变量。正是内生解释变量与误差相关，才产生联立性问题。",
    "tags": [
      "第九章 联立方程与模型应用"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_115",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "如果某个结构式方程是过度识别的，则估计该方程参数的方法可用（ ）。",
    "options": [
      {
        "key": "A",
        "text": "二阶段最小二乘法"
      },
      {
        "key": "B",
        "text": "间接最小二乘法"
      },
      {
        "key": "C",
        "text": "广义差分法"
      },
      {
        "key": "D",
        "text": "加权最小二乘法"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "过度识别时简化式参数个数多于结构式参数，间接最小二乘无法得到唯一解；二阶段最小二乘用全部被排除前定变量作工具变量，正适用于过度识别。广义差分、加权最小二乘处理的是自相关和异方差。",
    "tags": [
      "第九章 联立方程与模型应用"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_116",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "当模型中第 i 个方程是不可识别的，则该模型是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "可识别的"
      },
      {
        "key": "B",
        "text": "不可识别的"
      },
      {
        "key": "C",
        "text": "过度识别"
      },
      {
        "key": "D",
        "text": "恰好识别"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "模型可识别要求每个结构方程都可识别；只要有一个方程不可识别，其参数无法唯一确定，整个模型即不可识别。恰好或过度识别是对单个方程而言，不能挽救含不可识别方程的模型。",
    "tags": [
      "第九章 联立方程与模型应用"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_117",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "结构式模型中的每一个方程都称为结构式方程，在结构方程中，解释变量可以是前定变量，也可以是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "外生变量"
      },
      {
        "key": "B",
        "text": "滞后变量"
      },
      {
        "key": "C",
        "text": "内生变量"
      },
      {
        "key": "D",
        "text": "外生变量和内生变量"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "结构方程的解释变量可以是前定变量，也可以是内生变量，这正是联立方程互为因果的体现。外生变量和滞后变量都属于前定变量，只是其中一部分，故选更完整的C。",
    "tags": [
      "第九章 联立方程与模型应用"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_118",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "在完备的结构式模型 { Cₜ = a₀ + a₁Yₜ + u₁ₜ ; Iₜ = b₀ + b₁Yₜ + b₂Yₜ₋₁ + u₂ₜ ; Yₜ = Cₜ + Iₜ + Gₜ } 中，外生变量是指（ ）。",
    "options": [
      {
        "key": "A",
        "text": "Yₜ"
      },
      {
        "key": "B",
        "text": "Yₜ₋₁"
      },
      {
        "key": "C",
        "text": "Iₜ"
      },
      {
        "key": "D",
        "text": "Gₜ"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "Gₜ由模型外决定，是外生变量；Cₜ、Iₜ、Yₜ是内生变量。Yₜ₋₁是滞后内生变量，属于前定变量但不是外生变量，这是最容易混淆的一项。",
    "tags": [
      "第九章 联立方程与模型应用"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_119",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "在完备的结构式模型 { Cₜ = a₀ + a₁Yₜ + u₁ₜ ; Iₜ = b₀ + b₁Yₜ + b₂Yₜ₋₁ + u₂ₜ ; Yₜ = Cₜ + Iₜ + Gₜ } 中，随机方程是指（ ）。",
    "options": [
      {
        "key": "A",
        "text": "方程1"
      },
      {
        "key": "B",
        "text": "方程2"
      },
      {
        "key": "C",
        "text": "方程3"
      },
      {
        "key": "D",
        "text": "方程1和2"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "方程1、2含有随机误差项u₁ₜ、u₂ₜ，是需要估计参数的随机方程；方程3是收入恒等式，无随机误差、参数已知，属于确定性方程，不需估计。",
    "tags": [
      "第九章 联立方程与模型应用"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_120",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "联立方程模型中不属于随机方程的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "行为方程"
      },
      {
        "key": "B",
        "text": "技术方程"
      },
      {
        "key": "C",
        "text": "制度方程"
      },
      {
        "key": "D",
        "text": "恒等式"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "行为、技术、制度方程都含随机误差项，属于随机方程；恒等式是变量间的定义或平衡关系，无随机误差、不用估计，是确定性方程，故不属于随机方程。",
    "tags": [
      "第九章 联立方程与模型应用"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_121",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "结构式方程中的系数称为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "短期影响乘数"
      },
      {
        "key": "B",
        "text": "长期影响乘数"
      },
      {
        "key": "C",
        "text": "结构式参数"
      },
      {
        "key": "D",
        "text": "简化式参数"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "结构式方程中的系数称为结构式参数，反映解释变量对被解释变量的直接影响。简化式参数是简化式方程的系数，反映总影响；乘数概念则与简化式参数对应。",
    "tags": [
      "第九章 联立方程与模型应用"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_122",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "简化式参数反映对应的解释变量对被解释变量的（ ）。",
    "options": [
      {
        "key": "A",
        "text": "直接影响"
      },
      {
        "key": "B",
        "text": "间接影响"
      },
      {
        "key": "C",
        "text": "前两者之和"
      },
      {
        "key": "D",
        "text": "前两者之差"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "简化式参数反映前定变量对内生变量的总影响，等于直接影响与经其他内生变量传导的间接影响之和。只答直接或间接都只说了一半，故选前两者之和。",
    "tags": [
      "第九章 联立方程与模型应用"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_123",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "对于恰好识别方程，在简化式方程满足线性模型的基本假定的条件下，间接最小二乘估计量具备（ ）。",
    "options": [
      {
        "key": "A",
        "text": "精确性"
      },
      {
        "key": "B",
        "text": "无偏性"
      },
      {
        "key": "C",
        "text": "真实性"
      },
      {
        "key": "D",
        "text": "一致性"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "间接最小二乘先估计简化式再反解结构式参数，反解是非线性变换，有限样本下一般有偏，但随样本增大收敛于真值，即具有一致性。恰好识别时它与二阶段最小二乘等价。",
    "tags": [
      "第九章 联立方程与模型应用"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_124",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "计量经济学是以下哪些学科相结合的综合性学科（ ）。",
    "options": [
      {
        "key": "A",
        "text": "统计学"
      },
      {
        "key": "B",
        "text": "数理经济学"
      },
      {
        "key": "C",
        "text": "经济统计学"
      },
      {
        "key": "D",
        "text": "数学"
      },
      {
        "key": "E",
        "text": "经济学"
      }
    ],
    "answer": [
      "A",
      "D",
      "E"
    ],
    "explanation": "计量经济学是经济学、统计学、数学三者相结合的综合性学科：经济学给理论，统计学给估计检验方法，数学给表达工具。数理经济学、经济统计学是相邻学科，不在三结合之列。",
    "tags": [
      "第一章 绪论"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_125",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "从内容角度看，计量经济学可分为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "理论计量经济学"
      },
      {
        "key": "B",
        "text": "狭义计量经济学"
      },
      {
        "key": "C",
        "text": "应用计量经济学"
      },
      {
        "key": "D",
        "text": "广义计量经济学"
      },
      {
        "key": "E",
        "text": "金融计量经济学"
      }
    ],
    "answer": [
      "A",
      "C"
    ],
    "explanation": "从内容角度分，计量经济学分为理论计量经济学（研究方法本身）和应用计量经济学（用方法研究实际经济问题）。狭义/广义是学科角度的划分，两个口径别串。",
    "tags": [
      "第一章 绪论"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_126",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "从学科角度看，计量经济学可分为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "理论计量经济学"
      },
      {
        "key": "B",
        "text": "狭义计量经济学"
      },
      {
        "key": "C",
        "text": "应用计量经济学"
      },
      {
        "key": "D",
        "text": "广义计量经济学"
      },
      {
        "key": "E",
        "text": "金融计量经济学"
      }
    ],
    "answer": [
      "B",
      "D"
    ],
    "explanation": "从学科角度分，计量经济学分为狭义计量经济学和广义计量经济学。理论/应用是内容角度的划分，与上一题正好互换题干，选的时候先看问的是哪个角度。",
    "tags": [
      "第一章 绪论"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_127",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "从变量的因果关系看，经济变量可分为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "解释变量"
      },
      {
        "key": "B",
        "text": "被解释变量"
      },
      {
        "key": "C",
        "text": "内生变量"
      },
      {
        "key": "D",
        "text": "外生变量"
      },
      {
        "key": "E",
        "text": "控制变量"
      }
    ],
    "answer": [
      "A",
      "B"
    ],
    "explanation": "从因果关系看，经济变量分为解释变量（原因一方）和被解释变量（结果一方）。内生/外生是按变量性质分的，控制变量只是外生变量的一种。",
    "tags": [
      "第一章 绪论"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_128",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "从变量的性质看，经济变量可分为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "解释变量"
      },
      {
        "key": "B",
        "text": "被解释变量"
      },
      {
        "key": "C",
        "text": "内生变量"
      },
      {
        "key": "D",
        "text": "外生变量"
      },
      {
        "key": "E",
        "text": "控制变量"
      }
    ],
    "answer": [
      "C",
      "D"
    ],
    "explanation": "从变量性质看，经济变量分为内生变量（模型内决定、随机）和外生变量（模型外决定、给定）。解释/被解释是因果位置口径，与性质口径不是一回事。",
    "tags": [
      "第一章 绪论"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_129",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "使用时序数据进行经济计量分析时，要求指标统计的（ ）。",
    "options": [
      {
        "key": "A",
        "text": "对象及范围可比"
      },
      {
        "key": "B",
        "text": "时间可比"
      },
      {
        "key": "C",
        "text": "口径可比"
      },
      {
        "key": "D",
        "text": "计算方法可比"
      },
      {
        "key": "E",
        "text": "内容可比"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "explanation": "用时序数据要求指标可比：统计对象及范围、时间、口径、计算方法、内容都要可比，否则前后数据对不上、估计失真。本题五项全选，缺一都会破坏可比性。",
    "tags": [
      "第一章 绪论"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_130",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "一个计量经济模型由以下哪些部分构成（ ）。",
    "options": [
      {
        "key": "A",
        "text": "变量"
      },
      {
        "key": "B",
        "text": "参数"
      },
      {
        "key": "C",
        "text": "随机误差项"
      },
      {
        "key": "D",
        "text": "方程式"
      },
      {
        "key": "E",
        "text": "虚拟变量"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D"
    ],
    "explanation": "一个计量经济模型由变量、参数、随机误差项和方程式构成，四者缺一不可。虚拟变量只是变量的一种特殊形式，不是与四者并列的组成部分。",
    "tags": [
      "第一章 绪论"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_131",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "与其他经济模型相比，计量经济模型有如下特点（ ）。",
    "options": [
      {
        "key": "A",
        "text": "确定性"
      },
      {
        "key": "B",
        "text": "经验性"
      },
      {
        "key": "C",
        "text": "随机性"
      },
      {
        "key": "D",
        "text": "动态性"
      },
      {
        "key": "E",
        "text": "灵活性"
      }
    ],
    "answer": [
      "B",
      "C",
      "D"
    ],
    "explanation": "计量经济模型的特点是经验性（靠样本数据估计）、随机性（带随机误差项）、动态性（可含滞后变量刻画动态）。它不是确定性的，灵活性也不是教材列的特点。",
    "tags": [
      "第一章 绪论"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_132",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "一个计量经济模型中，可作为解释变量的有（ ）。",
    "options": [
      {
        "key": "A",
        "text": "内生变量"
      },
      {
        "key": "B",
        "text": "外生变量"
      },
      {
        "key": "C",
        "text": "控制变量"
      },
      {
        "key": "D",
        "text": "政策变量"
      },
      {
        "key": "E",
        "text": "滞后变量"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "explanation": "外生变量、滞后变量可作解释变量，控制变量、政策变量是外生变量的特例；在联立方程中内生变量也可进入其他方程作解释变量，故全选。【参考答案差异】另一资料来源给出的参考答案为：B.控制变量，C.政策变量，D.滞后变量，E.外生变量。",
    "tags": [
      "第一章 绪论"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_133",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "计量经济模型的应用在于（ ）。",
    "options": [
      {
        "key": "A",
        "text": "结构分析"
      },
      {
        "key": "B",
        "text": "经济预测"
      },
      {
        "key": "C",
        "text": "政策评价"
      },
      {
        "key": "D",
        "text": "检验和发展经济理论"
      },
      {
        "key": "E",
        "text": "设定和检验模型"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D"
    ],
    "explanation": "模型应用包括结构分析、经济预测、政策评价和检验与发展经济理论。设定和检验模型是建模过程中的环节，不是模型建好之后的应用领域，故E不选。",
    "tags": [
      "第一章 绪论"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_134",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "下列哪些变量属于前定变量（ ）。",
    "options": [
      {
        "key": "A",
        "text": "内生变量"
      },
      {
        "key": "B",
        "text": "随机变量"
      },
      {
        "key": "C",
        "text": "滞后变量"
      },
      {
        "key": "D",
        "text": "外生变量"
      },
      {
        "key": "E",
        "text": "工具变量"
      }
    ],
    "answer": [
      "C",
      "D"
    ],
    "explanation": "前定变量=外生变量+滞后变量，两者在当期求解前都已给定。内生变量由模型决定，不算前定；工具变量是估计时引入的替代变量，也不在前定之列。",
    "tags": [
      "第一章 绪论"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_135",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "经济参数分为两大类，下面哪些属于外生参数（ ）。",
    "options": [
      {
        "key": "A",
        "text": "折旧率"
      },
      {
        "key": "B",
        "text": "税率"
      },
      {
        "key": "C",
        "text": "利息率"
      },
      {
        "key": "D",
        "text": "凭经验估计的参数"
      },
      {
        "key": "E",
        "text": "运用统计方法估计得到的参数"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D"
    ],
    "explanation": "外生参数是模型外给定或凭经验设定的参数，如折旧率、税率、利息率及经验估计值。运用统计方法从样本估计得到的是内生参数（待估参数），E正好相反。",
    "tags": [
      "第一章 绪论"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_136",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "对于经典线性回归模型，各回归系数的普通最小二乘法估计量具有的优良特性有（ ）。",
    "options": [
      {
        "key": "A",
        "text": "无偏性"
      },
      {
        "key": "B",
        "text": "有效性"
      },
      {
        "key": "C",
        "text": "一致性"
      },
      {
        "key": "D",
        "text": "确定性"
      },
      {
        "key": "E",
        "text": "线性特性"
      }
    ],
    "answer": [
      "A",
      "B",
      "E"
    ],
    "explanation": "高斯-马尔可夫定理给出OLS的BLUE性质：线性、无偏、有效（方差最小），选A、B、E。一致性是大样本性质、不在BLUE清单内；估计量是随机变量，更谈不上确定性。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_137",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "指出下列哪些现象是相关关系（ ）。",
    "options": [
      {
        "key": "A",
        "text": "家庭消费支出与收入"
      },
      {
        "key": "B",
        "text": "商品销售额与销售量、销售价格"
      },
      {
        "key": "C",
        "text": "物价水平与商品需求量"
      },
      {
        "key": "D",
        "text": "小麦亩产量与施肥量"
      },
      {
        "key": "E",
        "text": "学习成绩总分与各门课程分数"
      }
    ],
    "answer": [
      "A",
      "C",
      "D"
    ],
    "explanation": "相关关系是变量间不确定的依存关系：消费与收入、需求量与物价、亩产与施肥量都属此类。销售额=销售量×价格、总分=各科分数之和是确定性的函数关系，不选B、E。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_138",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "一元线性回归模型 Yᵢ = β₀ + β₁Xᵢ + uᵢ 的经典假设包括（ ）。",
    "options": [
      {
        "key": "A",
        "text": "E(uᵢ) = 0"
      },
      {
        "key": "B",
        "text": "var(uᵢ) = σ²"
      },
      {
        "key": "C",
        "text": "cov(uᵢ, uⱼ) = 0 (i≠j)"
      },
      {
        "key": "D",
        "text": "Cov(xᵢ, uᵢ) = 0"
      },
      {
        "key": "E",
        "text": "uᵢ ~ N(0, σ²)"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "explanation": "经典假设包括扰动项零均值、同方差、无自相关、与X不相关，且为作t、F检验再加正态性ui~N(0,σ²)，五项全选。注意同方差是同一个σ²，不是各不相同的σi²。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_139",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "以 Y 表示实际观测值，Ŷ 表示 OLS 估计回归值，e 表示残差，则回归直线满足（ ）。",
    "options": [
      {
        "key": "A",
        "text": "通过样本均值点 (X̄, Ȳ)"
      },
      {
        "key": "B",
        "text": "∑Yᵢ = ∑Ŷᵢ"
      },
      {
        "key": "C",
        "text": "∑(Yᵢ - Ŷᵢ)² = 0"
      },
      {
        "key": "D",
        "text": "∑(Ŷᵢ - Ȳᵢ)² = 0"
      },
      {
        "key": "E",
        "text": "cov(Xᵢ, eᵢ) = 0"
      }
    ],
    "answer": [
      "A",
      "B",
      "E"
    ],
    "explanation": "OLS直线过均值点、∑Yi=∑Ŷi，且一阶条件给出cov(Xi,ei)=0，选A、B、E。残差平方和与回归平方和一般都大于0，等于0分别意味着完全拟合或斜率为零。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_140",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "Ŷ 表示 OLS 估计回归值，u 表示随机误差项，e 表示残差。如果 Y 与 X 为线性相关关系，则下列哪些是正确的（ ）。",
    "options": [
      {
        "key": "A",
        "text": "E(Yᵢ) = β₀ + β₁Xᵢ"
      },
      {
        "key": "B",
        "text": "Yᵢ = β̂₀ + β̂₁Xᵢ"
      },
      {
        "key": "C",
        "text": "Yᵢ = β̂₀ + β̂₁Xᵢ + eᵢ"
      },
      {
        "key": "D",
        "text": "Ŷᵢ = β̂₀ + β̂₁Xᵢ + eᵢ"
      },
      {
        "key": "E",
        "text": "E(Yᵢ) = β̂₀ + β̂₁Xᵢ"
      }
    ],
    "answer": [
      "A",
      "C"
    ],
    "explanation": "总体回归函数E(Yi)=β0+β1Xi，样本回归关系Yi=β̂0+β̂1Xi+ei，选A、C。Ŷi本身不含残差，B漏ei，D给Ŷi多加ei，E把总体期望与样本估计混在一起。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_141",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "Ŷ 表示 OLS 估计回归值，u 表示随机误差项。如果 Y 与 X 为线性相关关系，则下列哪些是正确的（ ）。",
    "options": [
      {
        "key": "A",
        "text": "Yᵢ = β₀ + β₁Xᵢ"
      },
      {
        "key": "B",
        "text": "Yᵢ = β₀ + β₁Xᵢ + uᵢ"
      },
      {
        "key": "C",
        "text": "Yᵢ = β̂₀ + β̂₁Xᵢ + uᵢ"
      },
      {
        "key": "D",
        "text": "Ŷᵢ = β̂₀ + β̂₁Xᵢ + uᵢ"
      },
      {
        "key": "E",
        "text": "Ŷᵢ = β̂₀ + β̂₁Xᵢ"
      }
    ],
    "answer": [
      "B",
      "E"
    ],
    "explanation": "总体模型Yi=β0+β1Xi+ui，样本回归值Ŷi=β̂0+β̂1Xi，选B、E。A漏扰动项，C把样本系数与总体扰动项混写，D给回归值多加ui，都是常见串位。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_142",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "回归分析中估计回归参数的方法主要有（ ）。",
    "options": [
      {
        "key": "A",
        "text": "相关系数法"
      },
      {
        "key": "B",
        "text": "方差分析法"
      },
      {
        "key": "C",
        "text": "最小二乘估计法"
      },
      {
        "key": "D",
        "text": "极大似然法"
      },
      {
        "key": "E",
        "text": "矩估计法"
      }
    ],
    "answer": [
      "C",
      "D",
      "E"
    ],
    "explanation": "估计回归参数的常用方法有最小二乘法、极大似然法和矩估计法，正态假设下OLS与MLE结果一致。相关系数法、方差分析法不是参数估计方法，不选A、B。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_143",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "用 OLS 法估计模型 Yᵢ = β₀ + β₁Xᵢ + uᵢ 的参数，要使参数估计量为最佳线性无偏估计量，则要求（ ）。",
    "options": [
      {
        "key": "A",
        "text": "E(uᵢ) = 0"
      },
      {
        "key": "B",
        "text": "Var(uᵢ) = σ²"
      },
      {
        "key": "C",
        "text": "Cov(uᵢ, uⱼ) = 0"
      },
      {
        "key": "D",
        "text": "uᵢ 服从正态分布"
      },
      {
        "key": "E",
        "text": "X 为非随机变量，与随机误差项 uᵢ 不相关"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "explanation": "按全部经典假设（零均值、同方差、无自相关、X非随机且与u不相关、正态性）OLS是最佳线性无偏估计，五项全选。注意正态性主要为精确t、F检验所需。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_144",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "假设线性回归模型满足全部基本假设，则其参数的估计量具备（ ）。",
    "options": [
      {
        "key": "A",
        "text": "可靠性"
      },
      {
        "key": "B",
        "text": "合理性"
      },
      {
        "key": "C",
        "text": "线性"
      },
      {
        "key": "D",
        "text": "无偏性"
      },
      {
        "key": "E",
        "text": "有效性"
      }
    ],
    "answer": [
      "C",
      "D",
      "E"
    ],
    "explanation": "满足基本假设时OLS估计量具有线性、无偏性、有效性，即BLUE，选C、D、E。可靠性、合理性不是计量经济学对估计量性质的规范表述。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_145",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "普通最小二乘估计的直线具有以下特性（ ）。",
    "options": [
      {
        "key": "A",
        "text": "通过样本均值点 (X̄, Ȳ)"
      },
      {
        "key": "B",
        "text": "∑Yᵢ = ∑Ŷᵢ"
      },
      {
        "key": "C",
        "text": "∑(Yᵢ - Ŷᵢ)² = 0"
      },
      {
        "key": "D",
        "text": "∑eᵢ = 0"
      },
      {
        "key": "E",
        "text": "Cov(Xᵢ, eᵢ) = 0"
      }
    ],
    "answer": [
      "A",
      "B",
      "D",
      "E"
    ],
    "explanation": "OLS直线过均值点、∑Yi=∑Ŷi、∑ei=0、Cov(Xi,ei)=0，选A、B、D、E。只有完全拟合时残差平方和才为0，一般情形下C不成立。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_146",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "由回归直线 Ŷᵢ = β̂₀ + β̂₁Xᵢ 估计出来的 Ŷᵢ 值（ ）。",
    "options": [
      {
        "key": "A",
        "text": "是一组估计值"
      },
      {
        "key": "B",
        "text": "是一组平均值"
      },
      {
        "key": "C",
        "text": "是一个几何级数"
      },
      {
        "key": "D",
        "text": "可能等于实际值 Y"
      },
      {
        "key": "E",
        "text": "与实际值 Y 的离差之和等于零"
      }
    ],
    "answer": [
      "A",
      "D",
      "E"
    ],
    "explanation": "Ŷi是给定Xi下Y条件均值的估计值，个别点上可能恰与实际值相等，且离差和∑(Yi-Ŷi)=0，选A、D、E。它不是几何级数，B的“平均值”表述不准确。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_147",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "反映回归直线拟合优度的指标有（ ）。",
    "options": [
      {
        "key": "A",
        "text": "相关系数"
      },
      {
        "key": "B",
        "text": "回归系数"
      },
      {
        "key": "C",
        "text": "样本决定系数"
      },
      {
        "key": "D",
        "text": "回归方程的标准差"
      },
      {
        "key": "E",
        "text": "剩余变差（或残差平方和）"
      }
    ],
    "answer": [
      "A",
      "C",
      "E"
    ],
    "explanation": "拟合优度可用相关系数、样本决定系数R²和残差平方和反映：|r|、R²越大、残差平方和越小，拟合越好。回归系数大小只反映斜率陡缓，不代表拟合好坏，选A、C、E。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_148",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "对于样本回归直线 Ŷᵢ = β̂₀ + β̂₁Xᵢ，回归变差可以表示为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "∑(Yᵢ - Ȳ)² - ∑(Yᵢ - Ŷᵢ)²"
      },
      {
        "key": "B",
        "text": "β̂₁²∑(Xᵢ - X̄)²"
      },
      {
        "key": "C",
        "text": "R²∑(Yᵢ - Ȳ)²"
      },
      {
        "key": "D",
        "text": "∑(Ŷᵢ - Ȳ)²"
      },
      {
        "key": "E",
        "text": "β̂₁∑(Xᵢ - X̄)(Yᵢ - Ȳ)"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "explanation": "回归变差ESS=∑(Ŷi-Ȳ)²，也等于TSS-RSS、β̂1²∑(Xi-X̄)²、R²·TSS和β̂1∑(Xi-X̄)(Yi-Ȳ)，五种写法等价，全选。关键是ESS=TSS-RSS这一分解。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_149",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "对于样本回归直线 Ŷᵢ = β̂₀ + β̂₁Xᵢ，σ̂ 为估计标准差，下列决定系数的算式中，正确的有（ ）。",
    "options": [
      {
        "key": "A",
        "text": "∑(Ŷᵢ - Ȳ)² / ∑(Yᵢ - Ȳ)²"
      },
      {
        "key": "B",
        "text": "1 - ∑(Yᵢ - Ŷᵢ)² / ∑(Yᵢ - Ȳ)²"
      },
      {
        "key": "C",
        "text": "β̂₁²∑(Xᵢ - X̄)² / ∑(Yᵢ - Ȳ)²"
      },
      {
        "key": "D",
        "text": "β̂₁∑(Xᵢ - X̄)(Yᵢ - Ȳ) / ∑(Yᵢ - Ȳ)²"
      },
      {
        "key": "E",
        "text": "1 - σ̂²(n - 2) / ∑(Yᵢ - Ȳ)²"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "explanation": "R²=ESS/TSS=1-RSS/TSS，ESS又可写成β̂1²∑(Xi-X̄)²或β̂1∑(Xi-X̄)(Yi-Ȳ)，且RSS=σ̂²(n-2)，五式都对，全选。注意σ̂²的分母是n-2。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_150",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "下列相关系数的算式中，正确的有（ ）。",
    "options": [
      {
        "key": "A",
        "text": "((XY)̅ - X̄Ȳ) / (σₓσᵧ)"
      },
      {
        "key": "B",
        "text": "∑(Xᵢ - X̄)(Yᵢ - Ȳ) / (nσₓσᵧ)"
      },
      {
        "key": "C",
        "text": "cov(X, Y) / (σₓσᵧ)"
      },
      {
        "key": "D",
        "text": "∑(Xᵢ - X̄)(Yᵢ - Ȳ) / √(∑(Xᵢ - X̄)²∑(Yᵢ - Ȳ)²)"
      },
      {
        "key": "E",
        "text": "(∑XᵢYᵢ - nX̄Ȳ) / √(∑(Xᵢ - X̄)²∑(Yᵢ - Ȳ)²)"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "explanation": "r=Cov(X,Y)/(σxσy)，展开即∑(Xi-X̄)(Yi-Ȳ)/√[∑(Xi-X̄)²∑(Yi-Ȳ)²]，分子又等于∑XiYi-nX̄Ȳ，五式等价，全选。B中n与σ的定义口径相配。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_151",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "判定系数 R² 可表示为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "R² = RSS / TSS"
      },
      {
        "key": "B",
        "text": "R² = ESS / TSS"
      },
      {
        "key": "C",
        "text": "R² = 1 - RSS / TSS"
      },
      {
        "key": "D",
        "text": "R² = 1 - ESS / TSS"
      },
      {
        "key": "E",
        "text": "R² = ESS / (ESS + RSS)"
      }
    ],
    "answer": [
      "B",
      "C",
      "E"
    ],
    "explanation": "本题记号下ESS为回归平方和、RSS为残差平方和，R²=ESS/TSS=1-RSS/TSS=ESS/(ESS+RSS)，选B、C、E。A、D把ESS与RSS的位置写反了。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_152",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "线性回归模型的普通最小二乘估计的残差 eᵢ 满足（ ）。",
    "options": [
      {
        "key": "A",
        "text": "∑eᵢ = 0"
      },
      {
        "key": "B",
        "text": "∑eᵢYᵢ = 0"
      },
      {
        "key": "C",
        "text": "∑eᵢŶᵢ = 0"
      },
      {
        "key": "D",
        "text": "∑eᵢXᵢ = 0"
      },
      {
        "key": "E",
        "text": "cov(Xᵢ, eᵢ) = 0"
      }
    ],
    "answer": [
      "A",
      "C",
      "D",
      "E"
    ],
    "explanation": "一阶条件给出∑ei=0、∑eiXi=0，进而∑eiŶi=0、cov(Xi,ei)=0，选A、C、D、E。∑eiYi=∑ei(Ŷi+ei)=∑ei²，一般不为0，B不成立。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_153",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "调整后的判定系数 R̄² 的正确表达式有（ ）。",
    "options": [
      {
        "key": "A",
        "text": "1 - (∑(Yᵢ - Ȳ)²/(n-1)) / (∑(Yᵢ - Ŷᵢ)²/(n-k))"
      },
      {
        "key": "B",
        "text": "1 - (∑(Yᵢ - Ŷᵢ)²/(n-k-1)) / (∑(Yᵢ - Ȳ)²/(n-1))"
      },
      {
        "key": "C",
        "text": "1 - (1 - R²)(n - 1)/(n - k - 1)"
      },
      {
        "key": "D",
        "text": "R² - k(1 - R²)/(n - k - 1)"
      },
      {
        "key": "E",
        "text": "1 - (1 + R²)(n - k)/(n - 1)"
      }
    ],
    "answer": [
      "B",
      "C",
      "D"
    ],
    "explanation": "R̄²=1−[RSS/(n−k−1)]/[TSS/(n−1)]=1−(1−R²)(n−1)/(n−k−1)，展开即D。A分子分母颠倒，E符号与自由度都错。",
    "tags": [
      "第三章 多元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_154",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "对总体线性回归模型进行显著性检验时所用的 F 统计量可表示为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "(ESS/(n-k)) / (RSS/(k-1))"
      },
      {
        "key": "B",
        "text": "(ESS/(k-1)) / (RSS/(n-k))"
      },
      {
        "key": "C",
        "text": "(R²/(k-1)) / ((1-R²)/(n-k))"
      },
      {
        "key": "D",
        "text": "((1-R²)/(n-k)) / (R²/(k-1))"
      },
      {
        "key": "E",
        "text": "(R²/(n-k)) / ((1-R²)/(k-1))"
      }
    ],
    "answer": [
      "B",
      "C"
    ],
    "explanation": "F=[ESS/(k−1)]/[RSS/(n−k)]，k为含截距参数个数；ESS/TSS=R²、RSS/TSS=1−R²，化简得C。A、D、E都是分子分母自由度互换。",
    "tags": [
      "第三章 多元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_155",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "将非线性回归模型转换为线性回归模型，常用的数学处理方法有（ ）。",
    "options": [
      {
        "key": "A",
        "text": "直接置换法"
      },
      {
        "key": "B",
        "text": "对数变换法"
      },
      {
        "key": "C",
        "text": "级数展开法"
      },
      {
        "key": "D",
        "text": "广义最小二乘法"
      },
      {
        "key": "E",
        "text": "加权最小二乘法"
      }
    ],
    "answer": [
      "A",
      "B"
    ],
    "explanation": "非线性模型线性化常用直接置换法（如令Z=1/X）和对数变换法（如双对数模型），选A、B。广义、加权最小二乘是处理异方差等的估计方法，不是线性化手段。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_156",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "在模型 ln Yᵢ = ln β₀ + β₁ ln Xᵢ + μᵢ 中（ ）。",
    "options": [
      {
        "key": "A",
        "text": "Y 与 X 是非线性的"
      },
      {
        "key": "B",
        "text": "Y 与 β₁ 是非线性的"
      },
      {
        "key": "C",
        "text": "ln Y 与 β₁ 是线性的"
      },
      {
        "key": "D",
        "text": "ln Y 与 ln X 是线性的"
      },
      {
        "key": "E",
        "text": "Y 与 ln X 是线性的"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D"
    ],
    "explanation": "原模型中Y与X、Y与参数β1都是非线性的；取对数后lnY对lnX、lnY对β1都是线性的，选A、B、C、D。E说Y与lnX线性不对，左边应是lnY。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_157",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "对模型 yₜ = b₀ + b₁x₁ₜ + b₂x₂ₜ + uₜ 进行总体显著性检验，如果检验结果总体线性关系显著，则有（ ）。",
    "options": [
      {
        "key": "A",
        "text": "b₁ = b₂ = 0"
      },
      {
        "key": "B",
        "text": "b₁ ≠ 0, b₂ = 0"
      },
      {
        "key": "C",
        "text": "b₁ = 0, b₂ ≠ 0"
      },
      {
        "key": "D",
        "text": "b₁ ≠ 0, b₂ ≠ 0"
      },
      {
        "key": "E",
        "text": "b₁ = b₂ ≠ 0"
      }
    ],
    "answer": [
      "B",
      "C",
      "D"
    ],
    "explanation": "总体显著即拒绝b₁=b₂=0，只说明至少一个斜率不为零，B、C、D都可能，A被排除。注意它不保证每个变量单独显著，那要看t检验。注：E是D的特殊情形，逻辑上也满足，参考答案未选E。",
    "tags": [
      "第三章 多元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_158",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "剩余变差是指（ ）。",
    "options": [
      {
        "key": "A",
        "text": "随机因素影响所引起的被解释变量的变差"
      },
      {
        "key": "B",
        "text": "解释变量变动所引起的被解释变量的变差"
      },
      {
        "key": "C",
        "text": "被解释变量的变差中，回归方程不能做出解释的部分"
      },
      {
        "key": "D",
        "text": "被解释变量的总变差与回归平方和之差"
      },
      {
        "key": "E",
        "text": "被解释变量的实际值与回归值的离差平方和"
      }
    ],
    "answer": [
      "A",
      "C",
      "D",
      "E"
    ],
    "explanation": "剩余变差即残差平方和RSS：随机因素造成、回归解释不了的部分，等于TSS−ESS，也等于∑(Yᵢ−Ŷᵢ)²。B说的是回归变差ESS。",
    "tags": [
      "第三章 多元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_159",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "回归变差（或回归平方和）是指（ ）。",
    "options": [
      {
        "key": "A",
        "text": "被解释变量的实际值与平均值的离差平方和"
      },
      {
        "key": "B",
        "text": "被解释变量的回归值与平均值的离差平方和"
      },
      {
        "key": "C",
        "text": "被解释变量的总变差与剩余变差之差"
      },
      {
        "key": "D",
        "text": "解释变量变动所引起的被解释变量的变差"
      },
      {
        "key": "E",
        "text": "随机因素影响所引起的被解释变量的变差"
      }
    ],
    "answer": [
      "B",
      "C",
      "D"
    ],
    "explanation": "回归平方和ESS=∑(Ŷᵢ−Ȳ)²，是解释变量变动引起的变差，等于TSS−RSS。A是总变差TSS，E是剩余变差，别把三者串位。",
    "tags": [
      "第三章 多元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_160",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "设 k 为回归模型中的参数个数（包括截距项），则总体线性回归模型进行显著性检验时所用的 F 统计量可表示为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "(∑(Ŷᵢ - Ȳ)²/(n-k)) / (∑eᵢ²/(k-1))"
      },
      {
        "key": "B",
        "text": "(∑(Ŷᵢ - Ȳ)²/(k-1)) / (∑eᵢ²/(n-k))"
      },
      {
        "key": "C",
        "text": "(R²/(k-1)) / ((1-R²)/(n-k))"
      },
      {
        "key": "D",
        "text": "((1-R²)/(n-k)) / (R²/(k-1))"
      },
      {
        "key": "E",
        "text": "(R²/(n-k)) / ((1-R²)/(k-1))"
      }
    ],
    "answer": [
      "B",
      "C"
    ],
    "explanation": "k为含截距参数个数时，F=[ESS/(k−1)]/[RSS/(n−k)]，用R²表示即C。记住分子自由度是斜率个数k−1，分母是n−k。",
    "tags": [
      "第三章 多元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_161",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "在多元线性回归分析中，修正的可决系数 R̄² 与可决系数 R² 之间（ ）。",
    "options": [
      {
        "key": "A",
        "text": "R̄² < R²"
      },
      {
        "key": "B",
        "text": "R̄² ≥ R²"
      },
      {
        "key": "C",
        "text": "R̄² 只能大于零"
      },
      {
        "key": "D",
        "text": "R̄² 可能为负值"
      }
    ],
    "answer": [
      "A",
      "D"
    ],
    "explanation": "调整时乘了大于1的(n−1)/(n−k−1)惩罚因子，故R̄²<R²；当R²很小、变量又多时R̄²可为负。R²在[0,1]内，R̄²却不然。",
    "tags": [
      "第三章 多元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_162",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "下列计量经济分析中那些很可能是存在异方差问题（ ）。",
    "options": [
      {
        "key": "A",
        "text": "用横截面数据建立家庭消费支出对家庭收入水平的回归模型"
      },
      {
        "key": "B",
        "text": "用横截面数据建立产出对劳动和资本的回归模型"
      },
      {
        "key": "C",
        "text": "以凯恩斯的有效需求理论为基础构造宏观计量经济模型"
      },
      {
        "key": "D",
        "text": "以国民经济核算账户为基础构造宏观计量经济模型"
      },
      {
        "key": "E",
        "text": "以30年的时序数据建立某种商品的市场供需模型"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "explanation": "异方差源于个体差异，横截面数据（A、B）最典型；宏观与时序模型中误差方差也可能随规模、时期变化，故本题五项全选。【参考答案差异】另一资料来源给出的参考答案为：A.用横截面数据建立家庭消费支出对家庭收入水平的回归模型，B.用横截面数据建立产出对劳动和资本的回归模型。",
    "tags": [
      "第五章 异方差"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_163",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "在异方差条件下普通最小二乘法具有如下性质（ ）。",
    "options": [
      {
        "key": "A",
        "text": "线性"
      },
      {
        "key": "B",
        "text": "无偏性"
      },
      {
        "key": "C",
        "text": "最小方差性"
      },
      {
        "key": "D",
        "text": "精确性"
      },
      {
        "key": "E",
        "text": "有效性"
      }
    ],
    "answer": [
      "A",
      "B"
    ],
    "explanation": "异方差只破坏方差齐性，不破坏零均值与外生性，所以OLS仍是线性、无偏（也一致）的；但不再是最小方差，失去有效性。C、D、E说的都是有效性一面，故不选。",
    "tags": [
      "第五章 异方差"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_164",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "异方差性将导致（ ）。",
    "options": [
      {
        "key": "A",
        "text": "普通最小二乘法估计量有偏和非一致"
      },
      {
        "key": "B",
        "text": "普通最小二乘法估计量非有效"
      },
      {
        "key": "C",
        "text": "普通最小二乘法估计量的方差的估计量有偏"
      },
      {
        "key": "D",
        "text": "建立在普通最小二乘估计基础上的假设检验失效"
      },
      {
        "key": "E",
        "text": "建立在普通最小二乘估计基础上的预测区间变宽"
      }
    ],
    "answer": [
      "B",
      "C",
      "D",
      "E"
    ],
    "explanation": "异方差使OLS非有效、其方差的通常估计有偏，t、F检验失效，预测区间也不可靠、往往变宽；但估计量本身仍无偏、一致，故A错。【参考答案差异】另一资料来源给出的参考答案为：B.普通最小二乘估计量非有效，D.建立在普通最小二乘估计基础上的假设检验失效。",
    "tags": [
      "第五章 异方差"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_165",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "下列哪些方法可用于异方差性的检验（ ）。",
    "options": [
      {
        "key": "A",
        "text": "DW检验"
      },
      {
        "key": "B",
        "text": "方差膨胀因子检验法"
      },
      {
        "key": "C",
        "text": "判定系数增量贡献法"
      },
      {
        "key": "D",
        "text": "样本分段比较法"
      },
      {
        "key": "E",
        "text": "残差回归检验法"
      }
    ],
    "answer": [
      "D",
      "E"
    ],
    "explanation": "样本分段比较法即G-Q检验的思路，残差回归检验法包括Glejser、White等，都查异方差。DW查自相关，VIF和判定系数增量贡献法查多重共线性。",
    "tags": [
      "第五章 异方差"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_166",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "当模型存在异方差现象时，加权最小二乘估计量具备（ ）。",
    "options": [
      {
        "key": "A",
        "text": "线性"
      },
      {
        "key": "B",
        "text": "无偏性"
      },
      {
        "key": "C",
        "text": "有效性"
      },
      {
        "key": "D",
        "text": "一致性"
      },
      {
        "key": "E",
        "text": "精确性"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "explanation": "权重取对时，WLS等价于变换后模型的OLS，恢复BLUE性质：线性、无偏、有效（最小方差，即精确），且一致。五项全选，前提是权重形式设定正确。",
    "tags": [
      "第五章 异方差"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_167",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "下列说法正确的有（ ）。",
    "options": [
      {
        "key": "A",
        "text": "当异方差出现时，最小二乘估计是有偏的和不具有最小方差特性"
      },
      {
        "key": "B",
        "text": "当异方差出现时，常用的 t 和 F 检验失效"
      },
      {
        "key": "C",
        "text": "异方差情况下，通常的 OLS 估计一定高估了估计量的标准差"
      },
      {
        "key": "D",
        "text": "如果 OLS 回归的残差表现出系统性，则说明数据中不存在异方差性"
      },
      {
        "key": "E",
        "text": "如果回归模型中遗漏一个重要变量，则 OLS 残差必定表现出明显的趋势"
      }
    ],
    "answer": [
      "B",
      "E"
    ],
    "explanation": "B对：异方差使标准误估计失真，t、F检验失效。E对：遗漏重要变量时其影响进入残差，残差会呈现系统趋势。A错在OLS仍无偏；C错在标准差可能高估也可能低估；D把系统性残差说反了。",
    "tags": [
      "第五章 异方差"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_168",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "DW 检验不适用下列情况的序列相关检验（ ）。",
    "options": [
      {
        "key": "A",
        "text": "高阶线性自回归形式的序列相关"
      },
      {
        "key": "B",
        "text": "一阶非线性自回归的序列相关"
      },
      {
        "key": "C",
        "text": "移动平均形式的序列相关"
      },
      {
        "key": "D",
        "text": "正的一阶线性自回归形式的序列相关"
      },
      {
        "key": "E",
        "text": "负的一阶线性自回归形式的序列相关"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "DW只适用于一阶线性自回归的正、负自相关检验，D、E正是它的适用对象。高阶、非线性自回归和移动平均形式的序列相关DW都检验不了。",
    "tags": [
      "第六章 自相关"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_169",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "以 d_l 表示统计量 DW 的下限分布，d_u 表示统计量 DW 的上限分布，则 DW 检验的不确定区域是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "d_u ≤ DW ≤ 4 - d_u"
      },
      {
        "key": "B",
        "text": "4 - d_u ≤ DW ≤ 4 - d_l"
      },
      {
        "key": "C",
        "text": "d_l ≤ DW ≤ d_u"
      },
      {
        "key": "D",
        "text": "4 - d_l ≤ DW ≤ 4"
      },
      {
        "key": "E",
        "text": "0 ≤ DW ≤ d_l"
      }
    ],
    "answer": [
      "B",
      "C"
    ],
    "explanation": "DW不确定区域有两段：[dL,dU]和[4-dU,4-dL]，落入则无法判断。A是无自相关区，E是正自相关区，D是负自相关区，都能下结论。",
    "tags": [
      "第六章 自相关"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_170",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "DW 检验不适用于下列情况下的一阶线性自相关检验（ ）。",
    "options": [
      {
        "key": "A",
        "text": "模型包含有随机解释变量"
      },
      {
        "key": "B",
        "text": "样本容量太小"
      },
      {
        "key": "C",
        "text": "非一阶自回归模型"
      },
      {
        "key": "D",
        "text": "含有滞后的被解释变量"
      },
      {
        "key": "E",
        "text": "包含有虚拟变量的模型"
      }
    ],
    "answer": [
      "B",
      "C",
      "D"
    ],
    "explanation": "DW要求样本容量充分大、只测一阶自回归，且含滞后被解释变量时DW会偏向2而失效，故B、C、D不适用。含虚拟变量本身不影响DW检验。",
    "tags": [
      "第六章 自相关"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_171",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "针对存在序列相关现象的模型估计，下述哪些方法可能是适用的（ ）。",
    "options": [
      {
        "key": "A",
        "text": "加权最小二乘法"
      },
      {
        "key": "B",
        "text": "一阶差分法"
      },
      {
        "key": "C",
        "text": "残差回归法"
      },
      {
        "key": "D",
        "text": "广义差分法"
      },
      {
        "key": "E",
        "text": "Durbin 两步法"
      }
    ],
    "answer": [
      "B",
      "D",
      "E"
    ],
    "explanation": "一阶差分法(ρ≈1时)、广义差分法、Durbin两步法(先估ρ再差分)都能处理序列相关。加权最小二乘治异方差，残差回归只是估ρ的手段、不是完整的估计方法。",
    "tags": [
      "第六章 自相关"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_172",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "如果模型 yₜ = b₀ + b₁xₜ + uₜ 存在一阶自相关，普通最小二乘估计仍具备（ ）。",
    "options": [
      {
        "key": "A",
        "text": "线性"
      },
      {
        "key": "B",
        "text": "无偏性"
      },
      {
        "key": "C",
        "text": "有效性"
      },
      {
        "key": "D",
        "text": "真实性"
      },
      {
        "key": "E",
        "text": "精确性"
      }
    ],
    "answer": [
      "A",
      "B"
    ],
    "explanation": "自相关破坏的是有效性：OLS仍是线性、无偏(及一致)的，但不再是最佳线性无偏估计，标准误也不可靠。真实性、精确性不是估计量的正规性质表述。",
    "tags": [
      "第六章 自相关"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_173",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "DW 检验不能用于下列哪些现象的检验（ ）。",
    "options": [
      {
        "key": "A",
        "text": "递增型异方差的检验"
      },
      {
        "key": "B",
        "text": "uₜ = ρuₜ₋₁ + ρ²uₜ₋₂ + vₜ 形式的序列相关检验"
      },
      {
        "key": "C",
        "text": "xᵢ = b₀ + b₁xⱼ + uᵢ 形式的多重共线性检验"
      },
      {
        "key": "D",
        "text": "yₜ = β̂₀ + β̂₁xₜ + β̂₂yₜ₋₁ + eₜ 的一阶线性自相关检验"
      },
      {
        "key": "E",
        "text": "遗漏重要解释变量导致的设定误差检验"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "explanation": "DW只能检验一阶线性自相关：异方差、多重共线性、设定误差都不是它的对象，高阶自回归测不准，含滞后被解释变量时又偏向2，故全选。",
    "tags": [
      "第六章 自相关"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_174",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "下列哪些回归分析中很可能出现多重共线性问题（ ）。",
    "options": [
      {
        "key": "A",
        "text": "资本投入与劳动投入两个变量同时作为生产函数的解释变量"
      },
      {
        "key": "B",
        "text": "消费作被解释变量，收入作解释变量的消费函数"
      },
      {
        "key": "C",
        "text": "本期收入和前期收入同时作为消费的解释变量的消费函数"
      },
      {
        "key": "D",
        "text": "商品价格、地区、消费风俗同时作为解释变量的需求函数"
      },
      {
        "key": "E",
        "text": "每亩施肥量、每亩施肥量的平方同时作为小麦亩产的解释变量的模型"
      }
    ],
    "answer": [
      "A",
      "C"
    ],
    "explanation": "资本与劳动投入常同向增长、本期与前期收入高度相关，这两组解释变量间易出现共线性。单个解释变量的消费函数无共线性问题；D中变量性质不同、相关性弱。本题未把E的平方项计入。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_175",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "当模型中解释变量间存在高度的多重共线性时（ ）。",
    "options": [
      {
        "key": "A",
        "text": "各个解释变量对被解释变量的影响将难以精确鉴别"
      },
      {
        "key": "B",
        "text": "部分解释变量与随机误差项之间将高度相关"
      },
      {
        "key": "C",
        "text": "估计量的精度将大幅度下降"
      },
      {
        "key": "D",
        "text": "估计对于样本容量的变动将十分敏感"
      },
      {
        "key": "E",
        "text": "模型的随机误差项也将序列相关"
      }
    ],
    "answer": [
      "A",
      "C",
      "D"
    ],
    "explanation": "高度共线性使各变量的单独影响难以分辨、估计精度大幅下降，且估计对样本变动敏感、符号易反。它不必然使解释变量与误差项相关，也不必然带来误差项序列相关，那是另外两类问题。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_176",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "下述统计量可以用来检验多重共线性的严重性（ ）。",
    "options": [
      {
        "key": "A",
        "text": "相关系数"
      },
      {
        "key": "B",
        "text": "DW 值"
      },
      {
        "key": "C",
        "text": "方差膨胀因子"
      },
      {
        "key": "D",
        "text": "特征值"
      },
      {
        "key": "E",
        "text": "自相关系数"
      }
    ],
    "answer": [
      "A",
      "C",
      "D"
    ],
    "explanation": "检验多重共线性可用解释变量间相关系数、方差膨胀因子和特征值（条件数）等。DW值和自相关系数检验的是误差项序列相关，不能用来判断解释变量间的共线性。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_177",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "多重共线性产生的原因主要有（ ）。",
    "options": [
      {
        "key": "A",
        "text": "经济变量之间往往存在同方向的变化趋势"
      },
      {
        "key": "B",
        "text": "经济变量之间往往存在着密切的关联"
      },
      {
        "key": "C",
        "text": "在模型中采用滞后变量也容易产生多重共线性"
      },
      {
        "key": "D",
        "text": "在建模过程中由于解释变量选择不当，引起了变量之间的多重共线性"
      },
      {
        "key": "E",
        "text": "以上都正确"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D"
    ],
    "explanation": "经济变量同向变化趋势、彼此密切关联、模型含滞后变量、解释变量选择不当，都是多重共线性的常见成因，A至D均成立。E“以上都正确”逻辑上也成立但本题未选，答题按给定答案记。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_178",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "多重共线性的解决方法主要有（ ）。",
    "options": [
      {
        "key": "A",
        "text": "保留重要的解释变量，去掉次要的或替代的解释变量"
      },
      {
        "key": "B",
        "text": "利用先验信息改变参数的约束形式"
      },
      {
        "key": "C",
        "text": "变换模型的形式"
      },
      {
        "key": "D",
        "text": "综合使用时序数据与截面数据"
      },
      {
        "key": "E",
        "text": "逐步回归法以及增加样本容量"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "explanation": "剔除次要变量、利用先验信息加约束、变换模型形式、时序与截面数据结合、逐步回归和增加样本容量，都是教材列出的补救办法，故全选。核心思路是增加信息或减少冗余变量。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_179",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "关于多重共线性，判断错误的有（ ）。",
    "options": [
      {
        "key": "A",
        "text": "解释变量两两不相关，则不存在多重共线性"
      },
      {
        "key": "B",
        "text": "所有的 t 检验都不显著，则说明模型总体是不显著的"
      },
      {
        "key": "C",
        "text": "有多重共线性的计量经济模型没有应用的意义"
      },
      {
        "key": "D",
        "text": "存在严重的多重共线性的模型不能用于结构分析"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "本题判A、B、C错误：t检验不显著不等于总体不显著（F可能显著），有共线性的模型仍可用于预测。D正确，严重共线性下参数难以解释，不能用于结构分析。A的表述在教材中常被视为不严谨。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_180",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "模型存在完全多重共线性时，下列判断正确的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "参数无法估计"
      },
      {
        "key": "B",
        "text": "只能估计参数的线性组合"
      },
      {
        "key": "C",
        "text": "模型的判定系数为 0"
      },
      {
        "key": "D",
        "text": "模型的判定系数为 1"
      }
    ],
    "answer": [
      "A",
      "B"
    ],
    "explanation": "完全多重共线性时X'X奇异，单个参数无法估计，只能估计参数的线性组合，故A、B正确。判定系数既不必然为0也不必然为1，拟合值仍可计算，C、D都把R²说死了。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_181",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "下列判断正确的有（ ）。",
    "options": [
      {
        "key": "A",
        "text": "在严重多重共线性下，OLS 估计量仍是最佳线性无偏估计量。"
      },
      {
        "key": "B",
        "text": "多重共线性问题的实质是样本现象，因此可以通过增加样本信息得到改善。"
      },
      {
        "key": "C",
        "text": "虽然多重共线性下，很难精确区分各个解释变量的单独影响，但可据此模型进行预测。"
      },
      {
        "key": "D",
        "text": "如果回归模型存在严重的多重共线性，可不加分析地去掉某个解释变量从而消除多重共线性。"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "严重（不完全）共线性下OLS仍是最佳线性无偏估计量；共线性是样本现象，可通过增加样本信息改善；单独影响难分但整体预测仍可用。D错在不能不加分析地删变量，会引入设定误差。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_182",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "在包含有随机解释变量的回归模型中，可用作随机解释变量的工具变量必须具备的条件有，此工具变量（ ）。",
    "options": [
      {
        "key": "A",
        "text": "与该解释变量高度相关"
      },
      {
        "key": "B",
        "text": "与其它解释变量高度相关"
      },
      {
        "key": "C",
        "text": "与随机误差项高度相关"
      },
      {
        "key": "D",
        "text": "与该解释变量不相关"
      },
      {
        "key": "E",
        "text": "与随机误差项不相关"
      }
    ],
    "answer": [
      "A",
      "E"
    ],
    "explanation": "工具变量须满足两个条件：与所替代的内生解释变量高度相关（相关性），且与随机误差项不相关（外生性）。与误差相关或与解释变量不相关都使工具失效，与其他解释变量相关也不是要求。",
    "tags": [
      "第九章 联立方程与模型应用"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_183",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "关于虚拟变量，下列表述正确的有（ ）。",
    "options": [
      {
        "key": "A",
        "text": "是质的因素的数量化"
      },
      {
        "key": "B",
        "text": "取值为 1 和 0"
      },
      {
        "key": "C",
        "text": "代表质的因素"
      },
      {
        "key": "D",
        "text": "在有些情况下可代表数量因素"
      },
      {
        "key": "E",
        "text": "代表数量因素"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D"
    ],
    "explanation": "虚拟变量是质的因素的数量化，一般取1和0，代表质的因素，特殊情况下也可代表数量因素，故A、B、C、D入选；E把“有时可代表”说成一概代表数量因素，错误。【参考答案差异】另一资料来源给出的参考答案为：B.一般情况下取值为1和0，C.代表质的因素，D.在有些情况下可以代表数量因素（未含A）。",
    "tags": [
      "第八章 虚拟变量"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_184",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "虚拟变量的取值为 0 和 1，分别代表某种属性的存在与否，其中（ ）。",
    "options": [
      {
        "key": "A",
        "text": "0 表示存在某种属性"
      },
      {
        "key": "B",
        "text": "0 表示不存在某种属性"
      },
      {
        "key": "C",
        "text": "1 表示存在某种属性"
      },
      {
        "key": "D",
        "text": "1 表示不存在某种属性"
      },
      {
        "key": "E",
        "text": "0 和 1 代表的内容可以随意设定"
      }
    ],
    "answer": [
      "B",
      "C"
    ],
    "explanation": "通常约定1表示存在某种属性、0表示不存在，B、C正确。编码方向理论上可互换，但一旦设定就不能随意更改，否则系数符号和基础类别的解释都会反转，E说法不严谨。",
    "tags": [
      "第八章 虚拟变量"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_185",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "在截距变动模型 yᵢ = α₀ + α₁D + βxᵢ + μᵢ 中，模型系数（ ）。",
    "options": [
      {
        "key": "A",
        "text": "α₀ 是基础类型截距项"
      },
      {
        "key": "B",
        "text": "α₁ 是基础类型截距项"
      },
      {
        "key": "C",
        "text": "α₀ 称为公共截距系数"
      },
      {
        "key": "D",
        "text": "α₁ 称为公共截距系数"
      },
      {
        "key": "E",
        "text": "α₁ - α₀ 为差别截距系数"
      }
    ],
    "answer": [
      "A",
      "C"
    ],
    "explanation": "D=0时截距为α₀，它是基础类型截距，也称公共截距系数，A、C正确。α₁是另一类相对基础类的截距差，即差别截距系数，不是α₁−α₀，更不是公共截距。",
    "tags": [
      "第八章 虚拟变量"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_186",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "虚拟变量的特殊应用有（ ）。",
    "options": [
      {
        "key": "A",
        "text": "调整季节波动"
      },
      {
        "key": "B",
        "text": "检验模型结构的稳定性"
      },
      {
        "key": "C",
        "text": "分段回归"
      },
      {
        "key": "D",
        "text": "修正模型的设定误差"
      },
      {
        "key": "E",
        "text": "工具变量法"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "虚拟变量可用于调整季节波动、检验模型结构稳定性（如邹氏检验的虚拟变量形式）和分段回归。工具变量法是处理内生性的方法，修正设定误差也不是其特殊应用，故D、E不选。",
    "tags": [
      "第八章 虚拟变量"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_187",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "对于分段线性回归模型 yₜ = β₀ + β₁xₜ + β₂(xₜ - x*)D + μₜ，其中（ ）。",
    "options": [
      {
        "key": "A",
        "text": "虚拟变量 D 代表品质因素"
      },
      {
        "key": "B",
        "text": "虚拟变量 D 代表数量因素"
      },
      {
        "key": "C",
        "text": "以 xₜ = x* 为界，前后两段回归直线的斜率不同"
      },
      {
        "key": "D",
        "text": "以 xₜ = x* 为界，前后两段回归直线的截距不同"
      },
      {
        "key": "E",
        "text": "该模型是系统变参数模型的一种特殊形式"
      }
    ],
    "answer": [
      "B",
      "E"
    ],
    "explanation": "此处D按x是否越过x*取值，代表数量因素而非品质因素；模型是系统变参数模型的特殊形式，故选B、E。需注意：x>x*时斜率变为β₁+β₂，C的表述其实也成立，题库答案未含C，作答时以给定答案为准。",
    "tags": [
      "第八章 虚拟变量"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_188",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "下列模型中属于几何分布滞后模型的有（ ）。",
    "options": [
      {
        "key": "A",
        "text": "koyck 变换模型"
      },
      {
        "key": "B",
        "text": "自适应预期模型"
      },
      {
        "key": "C",
        "text": "部分调整模型"
      },
      {
        "key": "D",
        "text": "有限多项式滞后模型"
      },
      {
        "key": "E",
        "text": "广义差分模型"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "系数按几何级数衰减的模型有Koyck变换、自适应预期和部分调整，三者变换后都成为含Yₜ₋₁的一阶自回归形式。有限多项式滞后是Almon法，广义差分是处理序列相关的方法，都不属几何分布滞后。",
    "tags": [
      "第七章 滞后变量模型"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_189",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "对于有限分布滞后模型，将参数 βᵢ 表示为关于滞后 i 的多项式并代入模型，作这种变换可以（ ）。",
    "options": [
      {
        "key": "A",
        "text": "使估计量从非一致变为一致"
      },
      {
        "key": "B",
        "text": "使估计量从有偏变为无偏"
      },
      {
        "key": "C",
        "text": "减弱多重共线性"
      },
      {
        "key": "D",
        "text": "避免因参数过多而自由度不足"
      },
      {
        "key": "E",
        "text": "减轻异方差问题"
      }
    ],
    "answer": [
      "C",
      "D"
    ],
    "explanation": "把βᵢ表示为滞后期i的低阶多项式后，待估参数减少，既避免自由度不足，也因约束了系数形状而减弱滞后变量间的多重共线性。它不改变估计量的偏性/一致性性质，也不针对异方差。",
    "tags": [
      "第七章 滞后变量模型"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_190",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "在模型 Yₜ = α + β₀Xₜ + β₁Xₜ₋₁ + β₂Xₜ₋₂ + β₃Xₜ₋₃ + uₜ 中，延期过渡性乘数是指（ ）。",
    "options": [
      {
        "key": "A",
        "text": "β₀"
      },
      {
        "key": "B",
        "text": "β₁"
      },
      {
        "key": "C",
        "text": "β₂"
      },
      {
        "key": "D",
        "text": "β₃"
      },
      {
        "key": "E",
        "text": "β₁ + β₂ + β₃"
      }
    ],
    "answer": [
      "B",
      "C",
      "D"
    ],
    "explanation": "延期过渡性乘数是X变化在以后各期对Y的影响，即β₁、β₂、β₃各自。β₀是短期（即期）乘数，β₀+β₁+β₂+β₃才是长期乘数，E只加滞后项不是某个乘数。",
    "tags": [
      "第七章 滞后变量模型"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_191",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "对几何分布滞后模型的三种变换模型，即 koyck 变换模型、自适应预期模型、局部调整模型，其共同特点是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "具有相同的解释变量"
      },
      {
        "key": "B",
        "text": "仅有三个参数需要估计"
      },
      {
        "key": "C",
        "text": "用 Yₜ₋₁ 代替了原模型中解释变量的所有滞后变量"
      },
      {
        "key": "D",
        "text": "避免了原模型中的多重共线性问题"
      },
      {
        "key": "E",
        "text": "都以一定经济理论为基础"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D"
    ],
    "explanation": "三种变换模型形式相同：解释变量都是Xₜ和Yₜ₋₁，只需估三个参数，用Yₜ₋₁概括全部滞后X，从而避开多重共线性。E不对：Koyck只是系数几何衰减的统计假定，只有自适应预期和部分调整有经济理论背景。",
    "tags": [
      "第七章 滞后变量模型"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_192",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "当结构方程为恰好识别时，可选择的估计方法是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "最小二乘法"
      },
      {
        "key": "B",
        "text": "广义差分法"
      },
      {
        "key": "C",
        "text": "间接最小二乘法"
      },
      {
        "key": "D",
        "text": "二阶段最小二乘法"
      },
      {
        "key": "E",
        "text": "有限信息极大似然估计法"
      }
    ],
    "answer": [
      "C",
      "D"
    ],
    "explanation": "恰好识别时可用间接最小二乘法，由简化式参数唯一反解结构式参数；二阶段最小二乘在恰好识别时与间接最小二乘等价，也可使用。普通最小二乘因联立性有偏，广义差分法针对自相关，均不适用。",
    "tags": [
      "第九章 联立方程与模型应用"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_193",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "对联立方程模型参数的单方程估计法包括（ ）。",
    "options": [
      {
        "key": "A",
        "text": "工具变量法"
      },
      {
        "key": "B",
        "text": "间接最小二乘法"
      },
      {
        "key": "C",
        "text": "完全信息极大似然估计法"
      },
      {
        "key": "D",
        "text": "二阶段最小二乘法"
      },
      {
        "key": "E",
        "text": "三阶段最小二乘法"
      }
    ],
    "answer": [
      "A",
      "B",
      "D"
    ],
    "explanation": "单方程估计法逐个方程估计，包括工具变量法、间接最小二乘法和二阶段最小二乘法。完全信息极大似然和三阶段最小二乘同时估计整个系统，属于系统估计法，故排除C、E。",
    "tags": [
      "第九章 联立方程与模型应用"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_194",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "小型宏观计量经济模型 { Cₜ = a₀ + a₁Yₜ + u₁ₜ ; Iₜ = b₀ + b₁Yₜ + b₂Yₜ₋₁ + u₂ₜ ; Yₜ = Cₜ + Iₜ + Gₜ } 中，第 1 个方程是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "结构式方程"
      },
      {
        "key": "B",
        "text": "随机方程"
      },
      {
        "key": "C",
        "text": "行为方程"
      },
      {
        "key": "D",
        "text": "线性方程"
      },
      {
        "key": "E",
        "text": "定义方程"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D"
    ],
    "explanation": "第1个方程是消费行为方程，含随机误差项，是结构式方程中的随机方程，且为线性形式。定义方程指第3个收入恒等式，故E不选；其余四项都成立。",
    "tags": [
      "第九章 联立方程与模型应用"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_195",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "结构式模型中的解释变量可以是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "外生变量"
      },
      {
        "key": "B",
        "text": "滞后内生变量"
      },
      {
        "key": "C",
        "text": "虚拟变量"
      },
      {
        "key": "D",
        "text": "滞后外生变量"
      },
      {
        "key": "E",
        "text": "模型中其他结构方程的被解释变量"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "explanation": "结构式解释变量可以是外生变量、滞后内生变量、滞后外生变量等前定变量，也可以是其他方程的被解释变量即当期内生变量，虚拟变量也可作解释变量，故五项全选。",
    "tags": [
      "第九章 联立方程与模型应用"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_196",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "与单方程计量经济模型相比，联立方程计量经济模型的特点是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "适用于某一经济系统的研究"
      },
      {
        "key": "B",
        "text": "适用于单一经济现象的研究"
      },
      {
        "key": "C",
        "text": "揭示经济变量之间的单项因果关系"
      },
      {
        "key": "D",
        "text": "揭示经济变量之间相互依存、相互因果的关系"
      },
      {
        "key": "E",
        "text": "用单一方程来描述被解释变量和解释变量的数量关系"
      },
      {
        "key": "F",
        "text": "用一组方程来描述经济系统内内生变量和外生变量（先决变量）之间的数量关系"
      }
    ],
    "answer": [
      "A",
      "D",
      "F"
    ],
    "explanation": "联立方程模型用一组方程描述整个经济系统，揭示变量间相互依存、互为因果的关系。单项因果、单一现象、单一方程描述的是单方程模型，故排除B、C、E。",
    "tags": [
      "第九章 联立方程与模型应用"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_197",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "随机方程包含哪四种方程（ ）。",
    "options": [
      {
        "key": "A",
        "text": "行为方程"
      },
      {
        "key": "B",
        "text": "技术方程"
      },
      {
        "key": "C",
        "text": "经验方程"
      },
      {
        "key": "D",
        "text": "制度方程"
      },
      {
        "key": "E",
        "text": "统计方程"
      }
    ],
    "answer": [
      "A",
      "B",
      "D"
    ],
    "explanation": "随机方程包括行为方程、技术方程和制度方程，它们都含随机误差项、参数需要估计。经验方程不是标准分类，统计方程只反映数据间关系，不列入随机方程的这几类。",
    "tags": [
      "第九章 联立方程与模型应用"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_198",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "下列关于联立方程模型的识别条件，表述正确的有（ ）。",
    "options": [
      {
        "key": "A",
        "text": "方程只要符合阶条件，就一定符合秩条件"
      },
      {
        "key": "B",
        "text": "方程只要符合秩条件，就一定可以识别"
      },
      {
        "key": "C",
        "text": "方程识别的阶条件和秩条件相互独立"
      },
      {
        "key": "D",
        "text": "秩条件成立时，根据阶条件判断方程是恰好识别还是过度识别"
      }
    ],
    "answer": [
      "B",
      "D"
    ],
    "explanation": "秩条件是识别的充要条件，满足秩条件方程即可识别；阶条件只是必要条件，满足阶条件未必满足秩条件。秩条件成立后，再按阶条件的等号或大于号区分恰好识别与过度识别。",
    "tags": [
      "第九章 联立方程与模型应用"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_199",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "对于 C-D 生产函数模型 Y = A·L^α·K^β·e^μ，下列说法中正确的有（ ）。",
    "options": [
      {
        "key": "A",
        "text": "参数 A 反映广义的技术进步水平"
      },
      {
        "key": "B",
        "text": "资本要素的产出弹性 E_K = β"
      },
      {
        "key": "C",
        "text": "劳动要素的产出弹性 E_L = α"
      },
      {
        "key": "D",
        "text": "α + β 必定等于 1"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "取对数后α、β分别是劳动和资本的产出弹性，A反映广义技术进步水平。α+β是规模报酬参数，可大于、小于或等于1，只有施加规模报酬不变假定时才等于1，故D错误。",
    "tags": [
      "第九章 联立方程与模型应用"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_200",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "对于线性生产函数模型 Y = α₀ + α₁K + α₂L + μ，下列说法中正确的有（ ）。",
    "options": [
      {
        "key": "A",
        "text": "假设资本 K 与劳动 L 之间是完全可替代的"
      },
      {
        "key": "B",
        "text": "资本要素的边际产量 MP_K = α₁"
      },
      {
        "key": "C",
        "text": "劳动要素的边际产量 MP_L = α₂"
      },
      {
        "key": "D",
        "text": "劳动和资本要素的替代弹性 σ = ∞"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D"
    ],
    "explanation": "线性生产函数中边际产量为常数，MP_K=α₁、MP_L=α₂；等产量线是直线，资本与劳动完全可替代，替代弹性σ=∞。四项说法均成立。",
    "tags": [
      "第九章 联立方程与模型应用"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_201",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "关于绝对收入假设消费函数模型 Cₜ = α + β₀Yₜ + β₁Yₜ² + μₜ (t=1,2,…,T)，下列说法正确的有（ ）。",
    "options": [
      {
        "key": "A",
        "text": "参数 α 表示自发性消费"
      },
      {
        "key": "B",
        "text": "参数 α > 0"
      },
      {
        "key": "C",
        "text": "参数 β₀ 表示边际消费倾向"
      },
      {
        "key": "D",
        "text": "参数 β₁ < 0"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D"
    ],
    "explanation": "α是收入为零时的自发性消费且大于零；β₀刻画边际消费倾向，β₁<0表示收入越高边际消费倾向递减，符合绝对收入假设下消费函数凹向横轴的形状。",
    "tags": [
      "第九章 联立方程与模型应用"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_202",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "建立生产函数模型时，样本数据的质量问题包括（ ）。",
    "options": [
      {
        "key": "A",
        "text": "线性"
      },
      {
        "key": "B",
        "text": "完整性"
      },
      {
        "key": "C",
        "text": "准确性"
      },
      {
        "key": "D",
        "text": "可比性"
      },
      {
        "key": "E",
        "text": "一致性"
      }
    ],
    "answer": [
      "B",
      "C",
      "D",
      "E"
    ],
    "explanation": "样本数据质量要求包括完整性、准确性、可比性和一致性，数据口径与统计范围须统一。“线性”是模型形式或变量关系的要求，不是数据质量问题，故A不选。",
    "tags": [
      "第九章 联立方程与模型应用"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_203",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "经济计量分析工作的基本步骤是________。",
    "options": [
      {
        "key": "A",
        "text": "模型设定"
      },
      {
        "key": "B",
        "text": "估计参数"
      },
      {
        "key": "C",
        "text": "模型检验"
      },
      {
        "key": "D",
        "text": "模型应用"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D"
    ],
    "explanation": "经济计量分析四步：模型设定→估计参数→模型检验→模型应用，顺序固定。本题四项全选；与单选题里更细的五步说法相比，这里把收集资料并入了设定环节。",
    "tags": [
      "第一章 绪论"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_204",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "构成计量经济模型的基本要素？",
    "options": [
      {
        "key": "A",
        "text": "经济变量"
      },
      {
        "key": "B",
        "text": "经济参数"
      },
      {
        "key": "C",
        "text": "随机扰动项"
      },
      {
        "key": "D",
        "text": "数据"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "构成计量经济模型的基本要素是经济变量、经济参数和随机扰动项。数据是估计模型时用的样本资料，是建模输入而非模型本身的构成要素，故D不选。",
    "tags": [
      "第一章 绪论"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_205",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "在分布滞后模型 yₜ = α + b₀xₜ + b₁xₜ₋₁ + … + bₖxₜ₋ₖ + uₜ 中，延期过渡性乘数（ ）。",
    "options": [
      {
        "key": "A",
        "text": "b₀"
      },
      {
        "key": "B",
        "text": "bᵢ (i=1,2,…,k)"
      },
      {
        "key": "C",
        "text": "∑(i=1→k) bᵢ"
      },
      {
        "key": "D",
        "text": "∑(i=0→k) bᵢ"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "延期过渡性乘数指Xₜ变化一单位对以后各期Y的影响，逐期就是bᵢ（i=1,2,…,k）。b₀是短期乘数，∑bᵢ（i=0到k）是长期乘数，不要把单个乘数与求和混淆。",
    "tags": [
      "第七章 滞后变量模型"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_206",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "在分布滞后模型的估计中，使用时间序列资料可能存在的序列相关问题就表现为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "异方差问题"
      },
      {
        "key": "B",
        "text": "自相关问题"
      },
      {
        "key": "C",
        "text": "多重共线性问题"
      },
      {
        "key": "D",
        "text": "随机解释变量问题"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "滞后解释变量xₜ、xₜ₋₁…因时间序列的序列相关而彼此高度相关，在分布滞后模型中就表现为多重共线性，使各期系数难以精确估计。原模型中x仍假定外生，不是随机解释变量问题。",
    "tags": [
      "第七章 滞后变量模型"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_207",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "对于有限分布滞后模型 Yₜ = α + β₀Xₜ + β₁Xₜ₋₁ + β₂Xₜ₋₂ + … + βₛXₜ₋ₛ + uₜ，在一定条件下，参数 βᵢ 可近似用一个关于 i 的多项式表示 (i=0,1,2,…,k)，其中多项式的阶数 m 必须满足（ ）",
    "options": [
      {
        "key": "A",
        "text": "m < k"
      },
      {
        "key": "B",
        "text": "m = k"
      },
      {
        "key": "C",
        "text": "m > k"
      },
      {
        "key": "D",
        "text": "m ≥ k"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "Almon多项式的阶数m必须小于滞后长度k，这样才能用m+1个多项式系数约束k+1个βᵢ、真正减少参数；m≥k则没有起到降维作用。实际常取m=2或3。",
    "tags": [
      "第七章 滞后变量模型"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_208",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "自适应预期模型基于如下的理论假设：影响被解释变量 Yₜ 的因素不是 Xₜ，而是关于 Xₜ 的预期 X*ₜ，且预期 X*ₜ 形成的过程是 X*ₜ - X*ₜ₋₁ = γ(Xₜ - X*ₜ₋₁)，其中 0 < γ < 1，γ 被称为（ ）",
    "options": [
      {
        "key": "A",
        "text": "衰减率"
      },
      {
        "key": "B",
        "text": "调节系数"
      },
      {
        "key": "C",
        "text": "调整因子"
      },
      {
        "key": "D",
        "text": "预期误差"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "γ表示预期根据上期预期误差修正的比例，称为调节系数，γ越大预期调整越快。衰减率是Koyck模型中的λ，预期误差是Xₜ-X*ₜ₋₁本身，别把三者混淆。",
    "tags": [
      "第七章 滞后变量模型"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_209",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "Koyck 变换是将无限分布滞后模型 Yₜ = α + ∑(i=0→∞) βᵢXₜ₋ᵢ + μₜ 转换为自回归模型，然后进行估计，这里假设偏回归系数按几何衰减即 βᵢ = β₀λⁱ，0 < λ < 1，1 - λ 称为（ ）",
    "options": [
      {
        "key": "A",
        "text": "衰减率"
      },
      {
        "key": "B",
        "text": "调整速率"
      },
      {
        "key": "C",
        "text": "预期系数"
      },
      {
        "key": "D",
        "text": "待估参数"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "βᵢ=β₀λⁱ中λ称为衰减率（衰减因子），1-λ表示影响随时间消退的快慢，称为调整速率。λ越小衰减越快、1-λ越大，长期乘数β₀/(1-λ)也越接近短期乘数。",
    "tags": [
      "第七章 滞后变量模型"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_210",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "关于自适应预期模型和局部调整模型，下列说法错误的有（ ）",
    "options": [
      {
        "key": "A",
        "text": "它们都是由某种期望模型演变形成的"
      },
      {
        "key": "B",
        "text": "它们最终都是一阶自回归模型"
      },
      {
        "key": "C",
        "text": "它们都满足古典线性回归模型的所有假设，从而可直接 OLS 方法进行估计"
      },
      {
        "key": "D",
        "text": "它们的经济背景不同"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "C错误：自适应预期模型变换后误差项与Yₜ₋₁相关，不能直接OLS，须用工具变量法；只有部分调整模型在原误差独立时可OLS。两者形式都是一阶自回归，但经济背景不同。",
    "tags": [
      "第七章 滞后变量模型"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_211",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "下列哪个模型的一阶线性自相关问题可用 D-W 检验（ ）。",
    "options": [
      {
        "key": "A",
        "text": "有限多项式分布滞后模型"
      },
      {
        "key": "B",
        "text": "自适应预期模型"
      },
      {
        "key": "C",
        "text": "库伊克变换模型"
      },
      {
        "key": "D",
        "text": "局部调整模型"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "含滞后被解释变量Yₜ₋₁的模型中DW统计量偏向2、检验失效，须用Durbin h统计量。自适应预期、Koyck、局部调整都含Yₜ₋₁；有限多项式分布滞后只有X的滞后，可用DW检验。",
    "tags": [
      "第七章 滞后变量模型"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_212",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "对于 Koyck 变换后自回归模型与自适应预期模型，估计方法可采用（ ）",
    "options": [
      {
        "key": "A",
        "text": "加权最小二乘法"
      },
      {
        "key": "B",
        "text": "广义差分法"
      },
      {
        "key": "C",
        "text": "普通最小二乘法"
      },
      {
        "key": "D",
        "text": "工具变量法"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "两者变换后都含Yₜ₋₁且误差项与之相关，OLS有偏且不一致，应采用工具变量法。加权最小二乘治异方差、广义差分治序列相关，都解决不了这种相关性。",
    "tags": [
      "第七章 滞后变量模型"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_213",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "不能直接应用 OLS 估计分布滞后模型的原因有（ ）",
    "options": [
      {
        "key": "A",
        "text": "对于无限期滞后模型，没有足够的样本"
      },
      {
        "key": "B",
        "text": "对于有限期滞后模型，没有先验准则确定滞后期的长度"
      },
      {
        "key": "C",
        "text": "可能存在多重共线性问题"
      },
      {
        "key": "D",
        "text": "滞后期较长的分布滞后模型，缺乏足够的自由度进行统计检验"
      },
      {
        "key": "E",
        "text": "解释变量与随机干扰项相关"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D"
    ],
    "explanation": "无限滞后没有足够样本，有限滞后又无先验准则定滞后期，滞后项多还带来多重共线性和自由度不足，故不能直接OLS。E不对：原分布滞后模型假定X外生，与误差不相关，那是变换成自回归模型后才出现的问题。",
    "tags": [
      "第七章 滞后变量模型"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_214",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "有限分布滞后模型的修正估计方法有（ ）",
    "options": [
      {
        "key": "A",
        "text": "经验加权法"
      },
      {
        "key": "B",
        "text": "Almon 多项式法"
      },
      {
        "key": "C",
        "text": "Koyck 变换法"
      },
      {
        "key": "D",
        "text": "工具变量法"
      },
      {
        "key": "E",
        "text": "普通最小二乘法"
      }
    ],
    "answer": [
      "A",
      "B"
    ],
    "explanation": "有限分布滞后模型的修正估计方法主要是经验加权法和Almon多项式法，前者按经验给βᵢ赋权、后者用多项式约束βᵢ。Koyck变换针对无限分布滞后，工具变量法用于含Yₜ₋₁的自回归模型。",
    "tags": [
      "第七章 滞后变量模型"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_215",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "下列各回归方程中，哪一个必定是错误的？（ ）",
    "options": [
      {
        "key": "A",
        "text": "Yi = 50 + 0.6Xi，rXY = 0.8"
      },
      {
        "key": "B",
        "text": "Yi = -14 + 0.8Xi，rXY = 0.87"
      },
      {
        "key": "C",
        "text": "Yi = 15 - 1.2Xi，rXY = 0.89"
      },
      {
        "key": "D",
        "text": "Yi = -18 - 5.3Xi，rXY = -0.96"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "斜率β̂1与相关系数r同号，因为β̂1=r·(Sy/Sx)，标准差之比为正。C斜率为-1.2而r=0.89为正，符号矛盾，必定错误；其余三项符号一致。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_216",
    "subjectId": "sub_econometrics",
    "type": "boolean",
    "stem": "随机误差项 ui 与残差项 ei 是一回事。",
    "options": [
      {
        "key": "A",
        "text": "正确"
      },
      {
        "key": "B",
        "text": "错误"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "错。ui是总体模型中不可观测的随机扰动项，ei=Yi-Ŷi是样本回归的残差，是ui的估计，二者概念不同、数值也不相等，只是ei可用来估计ui的方差。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_217",
    "subjectId": "sub_econometrics",
    "type": "boolean",
    "stem": "总体回归函数给出了对应于每一个自变量的因变量的值。",
    "options": [
      {
        "key": "A",
        "text": "正确"
      },
      {
        "key": "B",
        "text": "错误"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "错。总体回归函数E(Y|X)=β0+β1X给出的是每个X下Y的条件期望（平均值），不是Y的实际值；实际值还要加上扰动项，围绕条件期望上下波动。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_218",
    "subjectId": "sub_econometrics",
    "type": "boolean",
    "stem": "线性回归模型意味着因变量是自变量的线性函数。",
    "options": [
      {
        "key": "A",
        "text": "正确"
      },
      {
        "key": "B",
        "text": "错误"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "错。“线性”指模型对参数线性，如lnY=β0+β1lnX+u中Y对X非线性但对参数线性，仍是线性回归模型。判断标准看参数，不看变量的函数形式。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_219",
    "subjectId": "sub_econometrics",
    "type": "boolean",
    "stem": "在线性回归模型中，解释变量是原因，被解释变量是结果。",
    "options": [
      {
        "key": "A",
        "text": "正确"
      },
      {
        "key": "B",
        "text": "错误"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "对。按教材表述，解释变量是原因、被解释变量是结果，回归刻画X对Y的影响方向。注意这说的是模型设定中的因果方向，单靠回归结果本身并不能证明因果。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_220",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "判定系数 R²=0.8，说明回归直线能解释被解释变量总变差的：（ ）",
    "options": [
      {
        "key": "A",
        "text": "80%"
      },
      {
        "key": "B",
        "text": "64%"
      },
      {
        "key": "C",
        "text": "20%"
      },
      {
        "key": "D",
        "text": "89%"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "R²=ESS/TSS=0.8，表示总变差中80%能被回归解释，剩下20%是残差。不要再平方成64%，R²本身已是比例。",
    "tags": [
      "第三章 多元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_221",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "在多元线性回归中，判定系数 R² 随着解释变量数目的增加而（ ）",
    "options": [
      {
        "key": "A",
        "text": "减少"
      },
      {
        "key": "B",
        "text": "增加"
      },
      {
        "key": "C",
        "text": "不变"
      },
      {
        "key": "D",
        "text": "变化不定"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "加变量只会让RSS不增、ESS不减，故R²只增不减，哪怕加的是无关变量。这正是要用调整R̄²比较模型的原因。",
    "tags": [
      "第三章 多元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_222",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "对两个包含的解释变量个数不同的回归模型进行拟合优度比较时，应比较它们的：（ ）",
    "options": [
      {
        "key": "A",
        "text": "判定系数"
      },
      {
        "key": "B",
        "text": "调整后判定系数"
      },
      {
        "key": "C",
        "text": "标准误差"
      },
      {
        "key": "D",
        "text": "估计标准误差"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "解释变量个数不同时R²不可比，加变量必然抬高它；调整R̄²扣除了自由度惩罚，应比较调整后判定系数，选B。",
    "tags": [
      "第三章 多元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_223",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "对模型进行总体显著性 F 检验，检验的零假设是（ ）",
    "options": [
      {
        "key": "A",
        "text": "β1 = β2 = 0"
      },
      {
        "key": "B",
        "text": "β1 = 0"
      },
      {
        "key": "C",
        "text": "β2 = 0"
      },
      {
        "key": "D",
        "text": "β0 = 0 或 β1 = 0"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "总体F检验的原假设是所有斜率同时为零，即β₁=β₂=0，截距β₀不在检验之列。B、C是单个参数的t检验假设。",
    "tags": [
      "第三章 多元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_224",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "用一组有 30 个观测值的样本估计模型 Yi = β1 + β2X2i + β3X3i + ui，并在 0.05 的显著性水平下对总体显著性作 F 检验，则检验拒绝零假设的条件是统计量 F 大于（ ）",
    "options": [
      {
        "key": "A",
        "text": "F0.05(3, 30)"
      },
      {
        "key": "B",
        "text": "F0.025(3, 30)"
      },
      {
        "key": "C",
        "text": "F0.05(2, 27)"
      },
      {
        "key": "D",
        "text": "F0.025(2, 27)"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "2个解释变量，F自由度为(2,n−3)=(2,27)；F检验是右侧单侧检验，显著性0.05直接取F₀.₀₅(2,27)，不用再除以2。",
    "tags": [
      "第三章 多元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_225",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "在多元线性回归模型中对样本容量的基本要求是（k 为待估参数个数）：（ ）",
    "options": [
      {
        "key": "A",
        "text": "n ≥ k"
      },
      {
        "key": "B",
        "text": "n < k"
      },
      {
        "key": "C",
        "text": "n ≥ 30 或 n ≥ 3k"
      },
      {
        "key": "D",
        "text": "n ≥ 30"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "本题k为待估参数个数（含截距），经验要求n≥30或n≥3k。与k表示解释变量个数时写n≥3(k+1)是同一句话，先看清k的定义。",
    "tags": [
      "第三章 多元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_226",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "残差平方和是指（ ）",
    "options": [
      {
        "key": "A",
        "text": "随机因素影响所引起的被解释变量的变差"
      },
      {
        "key": "B",
        "text": "解释变量变动所引起的被解释变量的变差"
      },
      {
        "key": "C",
        "text": "被解释变量的变差中，回归方程不能作出解释的部分"
      },
      {
        "key": "D",
        "text": "被解释变量的总变差与回归平方和之差"
      },
      {
        "key": "E",
        "text": "被解释变量的实际值与拟合值的离差平方和"
      }
    ],
    "answer": [
      "A",
      "C",
      "D",
      "E"
    ],
    "explanation": "残差平方和RSS是随机因素造成、回归解释不了的变差，等于TSS−ESS=∑(Yᵢ−Ŷᵢ)²。B是解释变量引起的回归变差。",
    "tags": [
      "第三章 多元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_227",
    "subjectId": "sub_econometrics",
    "type": "boolean",
    "stem": "满足基本假设条件下，样本容量略大于解释变量个数时，可以得到各参数的唯一确定的估计值，但参数估计结果的可靠性得不到保证。",
    "options": [
      {
        "key": "A",
        "text": "正确"
      },
      {
        "key": "B",
        "text": "错误"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "正确。n略大于参数个数时方程可解、估计值唯一，但自由度太小，估计方差大、检验不可靠，所以教材才要求n≥30或n≥3倍参数数。",
    "tags": [
      "第三章 多元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_228",
    "subjectId": "sub_econometrics",
    "type": "boolean",
    "stem": "在多元线性回归中，t 检验和 F 检验缺一不可。",
    "options": [
      {
        "key": "A",
        "text": "正确"
      },
      {
        "key": "B",
        "text": "错误"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "正确。F检验管总体线性关系是否显著，t检验管单个变量是否显著，两者回答的问题不同，多元回归中缺一不可。",
    "tags": [
      "第三章 多元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_229",
    "subjectId": "sub_econometrics",
    "type": "boolean",
    "stem": "回归方程总体线性显著性检验的原假设是模型中所有的回归参数同时为零。",
    "options": [
      {
        "key": "A",
        "text": "正确"
      },
      {
        "key": "B",
        "text": "错误"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "错误。原假设是所有斜率系数同时为零，不包括截距项；说“所有回归参数”把截距也算进去就错了，这是常见偷换。",
    "tags": [
      "第三章 多元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_230",
    "subjectId": "sub_econometrics",
    "type": "boolean",
    "stem": "多元线性回归中，可决系数是评价模型拟合优度好坏的最佳标准。",
    "options": [
      {
        "key": "A",
        "text": "正确"
      },
      {
        "key": "B",
        "text": "错误"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "错误。R²随变量个数增加只增不减，会鼓励乱加变量；评价拟合优度应看调整R̄²，并结合经济意义与显著性检验。",
    "tags": [
      "第三章 多元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_231",
    "subjectId": "sub_econometrics",
    "type": "boolean",
    "stem": "多元线性回归模型中的偏回归系数，表示在其他解释变量保持不变的情况下，对应解释变量每变化一个单位时，被解释变量的变动。",
    "options": [
      {
        "key": "A",
        "text": "正确"
      },
      {
        "key": "B",
        "text": "错误"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "正确。这正是偏回归系数的定义：其他解释变量保持不变时，该变量变动1单位引起被解释变量的平均变动，区别于简单回归系数。",
    "tags": [
      "第三章 多元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_232",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "在线性回归模型中，若解释变量 X1 和 X2 的观测值成比例，其中 k 为非零常数，则表明模型中存在（ ）",
    "options": [
      {
        "key": "A",
        "text": "方差非齐性"
      },
      {
        "key": "B",
        "text": "多重共线性"
      },
      {
        "key": "C",
        "text": "序列相关"
      },
      {
        "key": "D",
        "text": "设定误差"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "X1与X2观测值成比例即存在精确线性关系，属于完全多重共线性。方差非齐性、序列相关是误差项问题，设定误差指模型形式或变量取舍错误，都不是这里的情形。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_233",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "在下列多重共线性产生的原因中，不正确的是（ ）",
    "options": [
      {
        "key": "A",
        "text": "经济变量大多存在共同变化趋势"
      },
      {
        "key": "B",
        "text": "模型中大量采用滞后变量"
      },
      {
        "key": "C",
        "text": "在建模过程中由于解释变量选择不当，引起了变量之间的多重共线性"
      },
      {
        "key": "D",
        "text": "解释变量与随机误差项相关"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "共同变化趋势、大量滞后变量、解释变量选择不当都是共线性成因。解释变量与随机误差项相关是随机解释变量（内生性）问题，不是多重共线性的成因，故D不正确。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_234",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "如果回归模型中解释变量之间存在完全的多重共线性，则最小二乘估计量（ ）",
    "options": [
      {
        "key": "A",
        "text": "不确定，方差无限大"
      },
      {
        "key": "B",
        "text": "确定，方差无限大"
      },
      {
        "key": "C",
        "text": "不确定，方差最小"
      },
      {
        "key": "D",
        "text": "确定，方差最小"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "完全多重共线性时X'X不可逆，参数估计量不唯一、不确定，方差趋于无限大。记住这与不完全共线性“能估计但方差变大”不同，完全共线性是根本估不出来。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_235",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "如果模型中的解释变量存在完全的多重共线性，参数的最小二乘估计量是（ ）",
    "options": [
      {
        "key": "A",
        "text": "无偏的"
      },
      {
        "key": "B",
        "text": "有偏的"
      },
      {
        "key": "C",
        "text": "不确定"
      },
      {
        "key": "D",
        "text": "确定的"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "完全多重共线性下正规方程有无穷多解，最小二乘估计量不确定。此时谈无偏、有偏都无从谈起，因为连唯一的估计值都不存在，只能估计参数的线性组合。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_236",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "经验认为，某个解释变量与其他解释变量间多重共线性严重的情况是这个解释变量的 VIF（ ）",
    "options": [
      {
        "key": "A",
        "text": "大于 1"
      },
      {
        "key": "B",
        "text": "小于 1"
      },
      {
        "key": "C",
        "text": "大于 10"
      },
      {
        "key": "D",
        "text": "小于 10"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "经验上VIF大于10（对应辅助回归R²>0.9）认为多重共线性严重，这是李子奈教材常用界限；也有用大于5的较严口径。VIF最小为1，不存在小于1的情形。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_237",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "当 r12=0.15 时，与 r12=0 相比，估计量的方差将是原来的（ ）",
    "options": [
      {
        "key": "A",
        "text": "1 倍"
      },
      {
        "key": "B",
        "text": "1.023 倍"
      },
      {
        "key": "C",
        "text": "1.96 倍"
      },
      {
        "key": "D",
        "text": "2 倍"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "方差膨胀因子为1/(1-r₁₂²)，r₁₂=0.15时为1/(1-0.0225)≈1.023，即方差只比不相关时大2.3%。相关系数较小时膨胀很轻微，别误算成接近2倍。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_238",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "用 t 检验与 F 检验综合法检验（ ）",
    "options": [
      {
        "key": "A",
        "text": "多重共线性"
      },
      {
        "key": "B",
        "text": "自相关性"
      },
      {
        "key": "C",
        "text": "异方差性"
      },
      {
        "key": "D",
        "text": "非正态性"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "F检验显著而各t检验不显著、或R²高而t值普遍小，是多重共线性的典型信号，故t与F综合判断法用于检验共线性。自相关、异方差各有DW、White等专门检验。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_239",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "简单相关系数矩阵方法主要用于检验（ ）",
    "options": [
      {
        "key": "A",
        "text": "异方差性"
      },
      {
        "key": "B",
        "text": "自相关性"
      },
      {
        "key": "C",
        "text": "随机解释变量"
      },
      {
        "key": "D",
        "text": "多重共线性"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "简单相关系数矩阵看解释变量两两相关程度，用于初步检验多重共线性。异方差、自相关、随机解释变量检验的都是误差项或解释变量与误差项的关系，对象不同。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_240",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "逐步回归法既检验又修正了（ ）",
    "options": [
      {
        "key": "A",
        "text": "异方差性"
      },
      {
        "key": "B",
        "text": "自相关性"
      },
      {
        "key": "C",
        "text": "随机解释变量"
      },
      {
        "key": "D",
        "text": "多重共线性"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "逐步回归法逐个引入变量并观察显著性与拟合变化，既能发现共线性又能剔除冗余变量，起到检验加修正的双重作用。它不是异方差、自相关或内生性的处理方法。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_241",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "多重共线性产生的经济背景主要有几种情形：（ ）",
    "options": [
      {
        "key": "A",
        "text": "经济变量之间具有共同变化趋势"
      },
      {
        "key": "B",
        "text": "模型中包含滞后变量"
      },
      {
        "key": "C",
        "text": "利用截面数据建立模型也可能出现多重共线性"
      },
      {
        "key": "D",
        "text": "样本数据自身的原因"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D"
    ],
    "explanation": "共同变化趋势、含滞后变量、截面数据中变量规模相关、样本数据自身原因，都可能造成多重共线性，故全选。共线性本质是样本现象，经济背景和数据来源都会影响它。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_242",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "多重共线性产生的原因有（ ）",
    "options": [
      {
        "key": "A",
        "text": "遗漏或删除变量"
      },
      {
        "key": "B",
        "text": "经济变量存在共同变化的趋势"
      },
      {
        "key": "C",
        "text": "模型中大量采用了滞后变量"
      },
      {
        "key": "D",
        "text": "残差的均值为零"
      },
      {
        "key": "E",
        "text": "在建模过程中由于解释变量选择不当，引起了变量之间的多重共线性"
      }
    ],
    "answer": [
      "B",
      "C",
      "E"
    ],
    "explanation": "共同变化趋势、大量滞后变量、解释变量选择不当是共线性成因。遗漏变量造成的是设定误差与有偏，残差均值为零是OLS的代数性质，都不是共线性产生的原因。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_243",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "不完全多重共线性产生的后果（ ）",
    "options": [
      {
        "key": "A",
        "text": "参数估计值的方差与协方差增大"
      },
      {
        "key": "B",
        "text": "参数估计值的方差无限大"
      },
      {
        "key": "C",
        "text": "对参数区间估计时，置信区间趋于变大"
      },
      {
        "key": "D",
        "text": "假设检验容易作出错误的判断"
      },
      {
        "key": "E",
        "text": "可能造成可决系数较高，但对各个参数单独的 t 检验却可能不显著，甚至可能使估计的回归系数符号相反，得出完全错误的结论"
      },
      {
        "key": "F",
        "text": "参数的估计值不确定"
      }
    ],
    "answer": [
      "A",
      "C",
      "D",
      "E"
    ],
    "explanation": "不完全共线性使方差协方差增大、置信区间变宽、检验易误判，还可能出现R²高但t不显著甚至系数符号相反。方差无限大和估计值不确定是完全共线性的后果，别混进来。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_244",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "如果模型中解释变量之间存在不完全多重共线性，则会引起如下哪些后果（ ）",
    "options": [
      {
        "key": "A",
        "text": "可以确定参数估计值"
      },
      {
        "key": "B",
        "text": "参数估计值不确定"
      },
      {
        "key": "C",
        "text": "参数估计值的方差趋于无限大"
      },
      {
        "key": "D",
        "text": "参数的经济意义不正确"
      },
      {
        "key": "E",
        "text": "DW 统计量落在了不能判定的区域"
      }
    ],
    "answer": [
      "A",
      "D"
    ],
    "explanation": "不完全共线性下参数估计值仍可确定，但系数可能符号反常、经济意义不正确，故A、D成立。估计不确定、方差无限大属于完全共线性；DW落入不能判定区是自相关检验的问题。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_245",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "常用多重共线性的检验方法：（ ）",
    "options": [
      {
        "key": "A",
        "text": "简单相关系数检验法"
      },
      {
        "key": "B",
        "text": "方差扩大（膨胀）因子法"
      },
      {
        "key": "C",
        "text": "直观判断法"
      },
      {
        "key": "D",
        "text": "逐步回归法"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D"
    ],
    "explanation": "简单相关系数法、方差膨胀因子法、直观判断法（R²高而t不显著等）和逐步回归法都是常用共线性检验方法，故全选。前三者偏诊断，逐步回归兼具修正功能。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_246",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "能够检验多重共线性的方法有（ ）",
    "options": [
      {
        "key": "A",
        "text": "简单相关系数矩阵法"
      },
      {
        "key": "B",
        "text": "DW 检验法"
      },
      {
        "key": "C",
        "text": "t 检验与 F 检验综合判断法"
      },
      {
        "key": "D",
        "text": "ARCH 检验法"
      },
      {
        "key": "E",
        "text": "辅助回归法（又待定系数法）"
      },
      {
        "key": "F",
        "text": "逐步回归法"
      }
    ],
    "answer": [
      "A",
      "C",
      "E",
      "F"
    ],
    "explanation": "相关系数矩阵、t与F综合判断、辅助回归、逐步回归都能检验多重共线性。DW检验查序列相关，ARCH检验查条件异方差，两者检验对象是误差项，不能选。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_247",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "多重共线性的补救措施有（ ）",
    "options": [
      {
        "key": "A",
        "text": "剔除变量法"
      },
      {
        "key": "B",
        "text": "增大样本容量"
      },
      {
        "key": "C",
        "text": "变换模型形式"
      },
      {
        "key": "D",
        "text": "利用非样本先验信息"
      },
      {
        "key": "E",
        "text": "横截面数据与时序数据并用"
      },
      {
        "key": "F",
        "text": "变量变换"
      },
      {
        "key": "G",
        "text": "逐步回归法"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D",
      "E",
      "F",
      "G"
    ],
    "explanation": "剔除变量、增大样本、变换模型形式、利用先验信息、截面与时序数据并用、变量变换、逐步回归，都是教材的补救措施，故全选。思路无非增加信息、减少冗余、改变变量形式。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_248",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "能够修正多重共线性的方法有（ ）",
    "options": [
      {
        "key": "A",
        "text": "增加样本容量"
      },
      {
        "key": "B",
        "text": "数据的结合"
      },
      {
        "key": "C",
        "text": "变换模型的函数形式"
      },
      {
        "key": "D",
        "text": "逐步回归法"
      },
      {
        "key": "E",
        "text": "差分模型"
      },
      {
        "key": "F",
        "text": "两阶段最小二乘法"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "explanation": "增加样本、数据结合、变换函数形式、逐步回归、差分模型都能缓解多重共线性。两阶段最小二乘法解决的是解释变量与误差项相关的内生性问题，对共线性无能为力。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_249",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "下列关于多重共线性的说法正确的是（ ）",
    "options": [
      {
        "key": "A",
        "text": "多重共线性产生的原因有模型中大量采用滞后变量"
      },
      {
        "key": "B",
        "text": "多重共线性是样本现象"
      },
      {
        "key": "C",
        "text": "检验多重共线性的方法有 DW 检验法"
      },
      {
        "key": "D",
        "text": "修正多重共线性的方法有增加样本容量"
      }
    ],
    "answer": [
      "A",
      "B",
      "D"
    ],
    "explanation": "滞后变量多是共线性成因之一，共线性是样本现象，增加样本容量可修正，故A、B、D正确。DW检验法查的是序列相关，不是共线性检验方法，C错误。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_250",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "下列说法正确的是（ ）（第4章 多重共线性）",
    "options": [
      {
        "key": "A",
        "text": "多重共线性分为完全和不完全"
      },
      {
        "key": "B",
        "text": "多重共线性是一种样本现象"
      },
      {
        "key": "C",
        "text": "在共线性程度不严重的时候可进行预测分析"
      },
      {
        "key": "D",
        "text": "修正多重共线性的方法有增加样本容量"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D"
    ],
    "explanation": "多重共线性分完全与不完全两类，是样本现象；程度不严重时可用于预测分析；增加样本容量是修正方法之一。四项说法均正确，故全选。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_251",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "下列说法不正确的是（ ）（第4章 多重共线性）",
    "options": [
      {
        "key": "A",
        "text": "多重共线性是总体现象"
      },
      {
        "key": "B",
        "text": "只有完全多重共线性一种类型"
      },
      {
        "key": "C",
        "text": "多重共线性是一种样本现象"
      },
      {
        "key": "D",
        "text": "在共线性程度不严重的时候可进行结构分析"
      }
    ],
    "answer": [
      "A",
      "B"
    ],
    "explanation": "多重共线性是样本现象而非总体现象，且分完全与不完全两类，故A、B不正确。C正确；程度不严重时参数仍可解释，可进行结构分析，D的说法成立不选。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_252",
    "subjectId": "sub_econometrics",
    "type": "boolean",
    "stem": "尽管有完全的多重共线性，OLS 估计量仍然是最优线性无偏估计量。",
    "options": [
      {
        "key": "A",
        "text": "正确"
      },
      {
        "key": "B",
        "text": "错误"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "错误。完全多重共线性时X'X不可逆，OLS估计量根本不唯一，谈不上最优线性无偏。BLUE结论只适用于不完全共线性（且满足其他经典假定）时。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_253",
    "subjectId": "sub_econometrics",
    "type": "boolean",
    "stem": "在高度多重共线的情形中，要评价一个或多个偏回归系数的个别显著性是不可能的。",
    "options": [
      {
        "key": "A",
        "text": "正确"
      },
      {
        "key": "B",
        "text": "错误"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "正确。高度共线性使偏回归系数标准误膨胀、t值失真，单个变量的偏效应无法与相关变量分开，个别显著性难以评价；但变量整体的联合显著性仍可用F检验判断。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_254",
    "subjectId": "sub_econometrics",
    "type": "boolean",
    "stem": "变量的两两高度相关并不表示高度多重共线性。",
    "options": [
      {
        "key": "A",
        "text": "正确"
      },
      {
        "key": "B",
        "text": "错误"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "按本题答案判错误：解释变量两两高度相关本身就是多重共线性的直接信号。注意反过来不成立——两两相关不高，也可能存在一个变量被多个变量线性组合表出的共线性。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_255",
    "subjectId": "sub_econometrics",
    "type": "boolean",
    "stem": "如果分析的目的仅仅是预测，则多重共线性是无害的。",
    "options": [
      {
        "key": "A",
        "text": "正确"
      },
      {
        "key": "B",
        "text": "错误"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "正确。若目的仅是预测且共线性结构在预测期保持稳定，参数单独不精确不影响整体拟合与预测精度，多重共线性基本无害；但做结构分析、解释单个系数时则有害。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_256",
    "subjectId": "sub_econometrics",
    "type": "boolean",
    "stem": "在多元回归中，根据通常的 t 检验，每个参数都是统计上不显著的，你就不会得到一个高的 R² 值。",
    "options": [
      {
        "key": "A",
        "text": "正确"
      },
      {
        "key": "B",
        "text": "错误"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "错误。高R²与各t检验不显著并存正是多重共线性的典型表现：变量整体解释力强，但单个变量的贡献分不清。看到这种组合应先怀疑共线性，而不是断定R²低。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_257",
    "subjectId": "sub_econometrics",
    "type": "boolean",
    "stem": "变量不存在两两高度相关表示不存在高度多重共线性。",
    "options": [
      {
        "key": "A",
        "text": "正确"
      },
      {
        "key": "B",
        "text": "错误"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "错误。两两相关不高不代表不存在共线性，因为某个变量可能近似等于其他多个变量的线性组合，辅助回归R²仍可很高。判断要看辅助回归或VIF，不能只看两两相关。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_258",
    "subjectId": "sub_econometrics",
    "type": "boolean",
    "stem": "为了避免多重共线性，可以将原模型变换模型形式。这时，差分法是一个较为常用的方法，但具体运用时要慎重。",
    "options": [
      {
        "key": "A",
        "text": "正确"
      },
      {
        "key": "B",
        "text": "错误"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "正确。变换模型形式是补救共线性的常用办法，差分能削弱变量的共同趋势、降低相关程度；但差分会改变经济含义并可能引入序列相关，具体运用要慎重。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_259",
    "subjectId": "sub_econometrics",
    "type": "boolean",
    "stem": "当模型出现多重共线性，又想避免因删除重要解释变量而引起的设定误差等其他问题，那么可以考虑将变量进行对数变换。",
    "options": [
      {
        "key": "A",
        "text": "正确"
      },
      {
        "key": "B",
        "text": "错误"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "按本题答案判正确：对数变换可改变变量间的线性关系、缓和共线性，又不必删掉重要变量而引入设定误差。实际效果需结合VIF等指标验证，并非对所有情形都有效。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_260",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "对于随机误差项，同方差性内涵指（ ）",
    "options": [
      {
        "key": "A",
        "text": "随机误差项的均值为零"
      },
      {
        "key": "B",
        "text": "所有随机误差都有相同的方差"
      },
      {
        "key": "C",
        "text": "两个随机误差互不相关"
      },
      {
        "key": "D",
        "text": "误差项服从正态分布"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "同方差指每个随机误差项的方差都等于同一常数σ²，即B。A是零均值假定，C是无自相关假定，D是正态性假定，四条假定别串位。",
    "tags": [
      "第五章 异方差"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_261",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "容易产生异方差的数据是（ ）",
    "options": [
      {
        "key": "A",
        "text": "时间序列数据"
      },
      {
        "key": "B",
        "text": "修匀数据"
      },
      {
        "key": "C",
        "text": "横截面数据"
      },
      {
        "key": "D",
        "text": "年度数据"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "横截面数据中个体规模、收入等差异大，误差方差容易随个体变化，最易出现异方差。时间序列数据更易出现自相关，年度、修匀数据本身不决定异方差。",
    "tags": [
      "第五章 异方差"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_262",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "设回归模型为 Yi = α + βXi + ui，其中 var(ui)≠常数，则 β 的普通最小二乘估计量为（ ）",
    "options": [
      {
        "key": "A",
        "text": "无偏且有效"
      },
      {
        "key": "B",
        "text": "无偏但非有效"
      },
      {
        "key": "C",
        "text": "有偏但有效"
      },
      {
        "key": "D",
        "text": "有偏且非有效"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "var(uᵢ)非常数即异方差。此时OLS仍无偏、一致，但方差不是最小，失去有效性，故选B。有偏是内生性或遗漏变量的后果，不是异方差的。",
    "tags": [
      "第五章 异方差"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_263",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "异方差的检验方法有（ ）",
    "options": [
      {
        "key": "A",
        "text": "图示检验法"
      },
      {
        "key": "B",
        "text": "Glejser 检验"
      },
      {
        "key": "C",
        "text": "White 检验"
      },
      {
        "key": "D",
        "text": "D.W. 检验"
      },
      {
        "key": "E",
        "text": "Goldfeld-Quandt 检验"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "E"
    ],
    "explanation": "图示法看残差散点是否呈喇叭形，Glejser、White、Goldfeld-Quandt都是正式的异方差检验。D.W.检验查一阶自相关，是本题唯一的异类。",
    "tags": [
      "第五章 异方差"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_264",
    "subjectId": "sub_econometrics",
    "type": "boolean",
    "stem": "如果回归模型遗漏一个重要的变量，则 OLS 残差很可能表现出异方差的特点。",
    "options": [
      {
        "key": "A",
        "text": "正确"
      },
      {
        "key": "B",
        "text": "错误"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "正确。遗漏的重要变量的影响被并入随机误差项，若该变量随解释变量系统变化，残差的离散程度也会系统变化，表现出异方差的特点。",
    "tags": [
      "第五章 异方差"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_265",
    "subjectId": "sub_econometrics",
    "type": "boolean",
    "stem": "在异方差情况下，通常预测失效。",
    "options": [
      {
        "key": "A",
        "text": "正确"
      },
      {
        "key": "B",
        "text": "错误"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "正确。异方差下OLS点预测仍无偏，但预测误差的方差估计失真，预测区间不可靠，通常说法是预测失效；失效的是区间预测，不是点预测本身。",
    "tags": [
      "第五章 异方差"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_266",
    "subjectId": "sub_econometrics",
    "type": "boolean",
    "stem": "当异方差出现时，常用的 t 检验和 F 检验失效。",
    "options": [
      {
        "key": "A",
        "text": "正确"
      },
      {
        "key": "B",
        "text": "错误"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "正确。异方差使参数估计量的标准误估计有偏，t、F统计量不再服从原分布，常用t检验和F检验随之失效，需改用WLS或稳健标准误。",
    "tags": [
      "第五章 异方差"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_267",
    "subjectId": "sub_econometrics",
    "type": "boolean",
    "stem": "存在异方差情况下，普通最小二乘估计量依然是无偏和有效的。",
    "options": [
      {
        "key": "A",
        "text": "正确"
      },
      {
        "key": "B",
        "text": "错误"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "错误。异方差下OLS依然无偏（也一致），但不再具有最小方差性，即非有效。题干把“无偏”与“有效”捆在一起，前半对、后半错，整体判错。",
    "tags": [
      "第五章 异方差"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_268",
    "subjectId": "sub_econometrics",
    "type": "boolean",
    "stem": "广义最小二乘法可消除异方差。",
    "options": [
      {
        "key": "A",
        "text": "正确"
      },
      {
        "key": "B",
        "text": "错误"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "错误（按本题口径）。教材分工是异方差用加权最小二乘法处理，广义最小二乘法/广义差分法主要针对序列相关；答题时按“异方差—WLS”对应记。",
    "tags": [
      "第五章 异方差"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_269",
    "subjectId": "sub_econometrics",
    "type": "boolean",
    "stem": "Goldfeld-Quandt 检验异方差时，排序后去掉中间 c 个变量，c 为样本容量的 1/5~1/4。",
    "options": [
      {
        "key": "A",
        "text": "正确"
      },
      {
        "key": "B",
        "text": "错误"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "正确。G-Q检验先按解释变量排序，去掉中间c个观测以拉开两组方差差异，c通常取样本容量的1/5～1/4，再对两端子样本分别回归比较残差方差。",
    "tags": [
      "第五章 异方差"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_270",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "在下列引起序列自相关的原因中，正确的有几个？（ ）\n(1) 经济变量具有惯性作用 (2) 经济行为的滞后性 (3) 设定偏误 (4) 解释变量之间的共线性",
    "options": [
      {
        "key": "A",
        "text": "1 个"
      },
      {
        "key": "B",
        "text": "4 个"
      },
      {
        "key": "C",
        "text": "2 个"
      },
      {
        "key": "D",
        "text": "3 个"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "自相关成因包括经济变量惯性、经济行为滞后性和模型设定偏误，共3个。解释变量共线性是多重共线性问题，与误差项跨期相关无关。",
    "tags": [
      "第六章 自相关"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_271",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "DW 值的取值范围是（ ）",
    "options": [
      {
        "key": "A",
        "text": "[-1, 0]"
      },
      {
        "key": "B",
        "text": "[-1, 1]"
      },
      {
        "key": "C",
        "text": "[-2, 2]"
      },
      {
        "key": "D",
        "text": "[0, 4]"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "DW是残差差分平方和与残差平方和之比，约等于2(1-ρ)，ρ∈[-1,1]，故DW∈[0,4]。[-1,1]是ρ的范围，别张冠李戴。",
    "tags": [
      "第六章 自相关"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_272",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "已知 DW 统计量的值接近于 2，则样本回归模型残差的一阶自相关系数 ρ 近似等于（ ）",
    "options": [
      {
        "key": "A",
        "text": "0"
      },
      {
        "key": "B",
        "text": "-1"
      },
      {
        "key": "C",
        "text": "1"
      },
      {
        "key": "D",
        "text": "0.5"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "由DW≈2(1-ρ)，DW接近2时1-ρ≈1，得ρ≈0，即基本不存在一阶自相关。ρ=1时DW≈0，ρ=-1时DW≈4。",
    "tags": [
      "第六章 自相关"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_273",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "自相关的原因（ ）",
    "options": [
      {
        "key": "A",
        "text": "经济系统的惯性"
      },
      {
        "key": "B",
        "text": "经济活动的滞后性"
      },
      {
        "key": "C",
        "text": "数据处理造成的相关"
      },
      {
        "key": "D",
        "text": "蛛网现象"
      },
      {
        "key": "E",
        "text": "模型设定偏误"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "explanation": "教材列的自相关成因全在选项里：经济惯性、行为滞后、数据处理(如插值平滑)造成的相关、蛛网现象和模型设定偏误，故全选。",
    "tags": [
      "第六章 自相关"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_274",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "自相关的后果（ ）",
    "options": [
      {
        "key": "A",
        "text": "参数估计有偏"
      },
      {
        "key": "B",
        "text": "参数估计无效"
      },
      {
        "key": "C",
        "text": "模型检验显著性低估"
      },
      {
        "key": "D",
        "text": "模型检验显著性夸大"
      },
      {
        "key": "E",
        "text": "预测精度增加"
      },
      {
        "key": "F",
        "text": "预测精度降低"
      }
    ],
    "answer": [
      "B",
      "D",
      "F"
    ],
    "explanation": "自相关下OLS仍无偏但无效(B)，且通常低估标准误、夸大t值使显著性被夸大(D)，预测精度降低(F)。A说有偏、E说精度增加都反了。",
    "tags": [
      "第六章 自相关"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_275",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "关于 D.W. 检验下列说法正确的（ ）",
    "options": [
      {
        "key": "A",
        "text": "只适用于一阶线性自回归形式的序列相关检验，且样本容量要充分大"
      },
      {
        "key": "B",
        "text": "D.W. 统计量的取值区间是 [0, 4]"
      },
      {
        "key": "C",
        "text": "当 D.W.=2 时，对应的相关系数为 0，表明不存在序列相关"
      },
      {
        "key": "D",
        "text": "当 D.W. 统计量的值落在区间 [dL, dU] 或者 [4-dU, 4-dL] 上时，无法确定随机误差项是否存在自相关"
      },
      {
        "key": "E",
        "text": "当 D.W. 接近于 4 时，相关系数接近 1，表明可能存在完全正的一阶自相关"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D"
    ],
    "explanation": "A、B、C、D都是DW检验的正确表述。E错在方向：DW接近4对应ρ接近-1，是完全负自相关；完全正自相关对应DW接近0。",
    "tags": [
      "第六章 自相关"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_276",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "下列哪些方法可克服序列相关性（ ）",
    "options": [
      {
        "key": "A",
        "text": "差分法"
      },
      {
        "key": "B",
        "text": "加权最小二乘法"
      },
      {
        "key": "C",
        "text": "工具变量法"
      },
      {
        "key": "D",
        "text": "广义最小二乘法"
      }
    ],
    "answer": [
      "A",
      "D"
    ],
    "explanation": "差分法(广义差分)和广义最小二乘法都能消除序列相关，前者是后者在自相关情形下的具体实现。加权最小二乘治异方差，工具变量法治内生性。",
    "tags": [
      "第六章 自相关"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_277",
    "subjectId": "sub_econometrics",
    "type": "boolean",
    "stem": "当存在序列相关时，OLS 估计量是有偏的并且也是无效的。",
    "options": [
      {
        "key": "A",
        "text": "正确"
      },
      {
        "key": "B",
        "text": "错误"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "说法错误：存在序列相关时OLS估计量仍是无偏的，失去的只是有效性，且标准误估计有偏、t检验失效。把“无效”扩大成“有偏且无效”是常见偷换。",
    "tags": [
      "第六章 自相关"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_278",
    "subjectId": "sub_econometrics",
    "type": "boolean",
    "stem": "两个模型，一个是一阶差分形式，一个是水平形式，这两个模型的 R² 是不可以直接比较的。",
    "options": [
      {
        "key": "A",
        "text": "正确"
      },
      {
        "key": "B",
        "text": "错误"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "说法正确：差分模型的被解释变量是Δy、水平模型是y，两者总离差平方和口径不同，R²不可直接比较，要比也须换算回同一口径。",
    "tags": [
      "第六章 自相关"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_279",
    "subjectId": "sub_econometrics",
    "type": "boolean",
    "stem": "当模型存在自相关时，可用 D-W 法进行检验，不需要任何前提条件。",
    "options": [
      {
        "key": "A",
        "text": "正确"
      },
      {
        "key": "B",
        "text": "错误"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "说法错误：DW检验有前提——只测一阶线性自相关、解释变量非随机、含截距、样本容量充分大、不能含滞后被解释变量，缺一不可靠。",
    "tags": [
      "第六章 自相关"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_280",
    "subjectId": "sub_econometrics",
    "type": "boolean",
    "stem": "D.W. 值在 0 和 4 之间，数值越小说明正相关程度越大，数值越大说明负相关程度越大。",
    "options": [
      {
        "key": "A",
        "text": "正确"
      },
      {
        "key": "B",
        "text": "错误"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "说法正确：DW≈2(1-ρ)，DW越小ρ越接近1、正相关越强；DW越大ρ越接近-1、负相关越强；DW=2时ρ=0。",
    "tags": [
      "第六章 自相关"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_281",
    "subjectId": "sub_econometrics",
    "type": "boolean",
    "stem": "用滞后的被解释变量作解释变量，模型随机干扰项必然存在序列相关，这时 D-W 检验就不适用了。",
    "options": [
      {
        "key": "A",
        "text": "正确"
      },
      {
        "key": "B",
        "text": "错误"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "说法正确(按教材口径)：含滞后被解释变量时DW统计量偏向2，会掩盖自相关，检验失效，应改用Durbin h检验或LM检验。",
    "tags": [
      "第六章 自相关"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_282",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "若随着解释变量的变动，被解释变量的变动存在两个转折点，即有三种变动模式，则在分段线性回归模型中应引入虚拟变量的个数为（ ）",
    "options": [
      {
        "key": "A",
        "text": "1"
      },
      {
        "key": "B",
        "text": "2"
      },
      {
        "key": "C",
        "text": "3"
      },
      {
        "key": "D",
        "text": "4"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "两个转折点把变动分成三段，需要2个虚拟变量分别在越过各转折点后切换斜率。一般规律是n个转折点引入n个虚拟变量，而不是按模式数引入3个。",
    "tags": [
      "第八章 虚拟变量"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_283",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "设个人消费函数 Yi=C0+C1Xi+ui 中，消费支出 Y 不仅同收入 X 有关，而且与消费者的年龄构成有关，年龄构成可分为青年、中年和老年三个层次，假设边际消费倾向不变，则考虑年龄因素的影响，该消费函数引入虚拟变量的个数应为（ ）",
    "options": [
      {
        "key": "A",
        "text": "1"
      },
      {
        "key": "B",
        "text": "2"
      },
      {
        "key": "C",
        "text": "3"
      },
      {
        "key": "D",
        "text": "4"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "年龄有青年、中年、老年3个层次，模型含截距时按m−1原则引入2个虚拟变量，余下一层作基础类别。边际消费倾向不变，只允许截距随年龄层变动。",
    "tags": [
      "第八章 虚拟变量"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_284",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "为了考虑“地区”因素（北方、南方），在回归模型中引入 2 个虚拟变量形成截距变动模型，则会产生（ ）",
    "options": [
      {
        "key": "A",
        "text": "序列的完全相关"
      },
      {
        "key": "B",
        "text": "序列的不完全相关"
      },
      {
        "key": "C",
        "text": "完全多重共线性"
      },
      {
        "key": "D",
        "text": "不完全多重共线性"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "北方、南方共2类，含截距模型只能引入1个虚拟变量。引入2个会使两虚拟变量之和恒等于截距列，产生完全多重共线性，参数无法分别估计。",
    "tags": [
      "第八章 虚拟变量"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_285",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "为了考虑“季节”因素（春、夏、秋、冬四个不同的状态），在需求函数回归模型中引入 4 个虚拟变量形成截距变动模型，则模型的（ ）",
    "options": [
      {
        "key": "A",
        "text": "参数估计量将达到最大精度"
      },
      {
        "key": "B",
        "text": "参数估计量是有偏估计量"
      },
      {
        "key": "C",
        "text": "参数估计量是非一致估计量"
      },
      {
        "key": "D",
        "text": "参数将无法估计"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "四季共4类却引入4个虚拟变量，又保留截距项，四个虚拟变量之和恒为1，与截距完全共线。此时不是有偏或精度问题，而是参数根本无法估计，应只引入3个。",
    "tags": [
      "第八章 虚拟变量"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_286",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "在某商品需求函数中，为了考虑“地区”（农村、城市）和“季节”（春、夏、秋、冬）两个因素的影响，拟引入虚拟变量，则应引入虚拟变量的个数为（ ）",
    "options": [
      {
        "key": "A",
        "text": "2"
      },
      {
        "key": "B",
        "text": "4"
      },
      {
        "key": "C",
        "text": "5"
      },
      {
        "key": "D",
        "text": "6"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "地区2类需2−1=1个，季节4类需4−1=3个，两个因素分别按m−1原则设置，合计4个。不能把类别总数2+4直接相加，否则每个因素都会落入虚拟变量陷阱。",
    "tags": [
      "第八章 虚拟变量"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_287",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "在线性模型中引入虚拟变量，可以反映（ ）",
    "options": [
      {
        "key": "A",
        "text": "截距项变动"
      },
      {
        "key": "B",
        "text": "斜率变动"
      },
      {
        "key": "C",
        "text": "截距项和斜率同时变动"
      },
      {
        "key": "D",
        "text": "分段回归"
      },
      {
        "key": "E",
        "text": "以上都可以"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "explanation": "加法方式反映截距变动，乘法方式反映斜率变动，两者结合可使截距和斜率同时变动，分段回归也是其应用，故A至E都对。关键是看虚拟变量以何种方式进入模型。",
    "tags": [
      "第八章 虚拟变量"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_288",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "关于虚拟变量设置原则，下列表述正确的有（ ）",
    "options": [
      {
        "key": "A",
        "text": "当定性因素有 m 个类别时，引入 m-1 个虚拟变量"
      },
      {
        "key": "B",
        "text": "当定性因素有 m 个类别时，引入 m 个虚拟变量，会产生多重共线性问题"
      },
      {
        "key": "C",
        "text": "虚拟变量的值只能取 0 和 1"
      },
      {
        "key": "D",
        "text": "在虚拟变量的设置中，基础类别一般取值为 0"
      },
      {
        "key": "E",
        "text": "以上说法都正确"
      }
    ],
    "answer": [
      "A",
      "B",
      "D"
    ],
    "explanation": "含截距时m个类别引入m−1个虚拟变量，引入m个会完全共线，基础类别一般取0，A、B、D正确。C说“只能取0和1”太绝对，取值也可放大或缩小、只影响系数尺度，故C、E不选。",
    "tags": [
      "第八章 虚拟变量"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_289",
    "subjectId": "sub_econometrics",
    "type": "boolean",
    "stem": "在回归模型中，如果虚拟变量的取值为 0 或 2，而非通常情况下的 0 或 1，那么，参数 β0、β1、β2 的估计值将减半。",
    "options": [
      {
        "key": "A",
        "text": "正确"
      },
      {
        "key": "B",
        "text": "错误"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "判错。理由：只是虚拟变量对应参数的估计值减半，其余参数的估计值不变。虚拟变量取值由1放大为2，相当于解释变量尺度扩大一倍，其系数相应缩小一半，截距和其他斜率不受影响。",
    "tags": [
      "第八章 虚拟变量"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_290",
    "subjectId": "sub_econometrics",
    "type": "boolean",
    "stem": "在引入虚拟变量后，OLS 估计量的性质受到了影响。",
    "options": [
      {
        "key": "A",
        "text": "正确"
      },
      {
        "key": "B",
        "text": "错误"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "判错。理由：虚拟变量的引入并没有违背OLS法的基本假设条件，所以其估计值仍是无偏的。只要设置正确、不落入虚拟变量陷阱，OLS的无偏性、有效性等性质照常成立。",
    "tags": [
      "第八章 虚拟变量"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796436925153
  },
  {
    "id": "q_econ_291",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "用一组有 20 个观测值的样本估计模型 Yₜ = β₀ + β₁Xₜ + uₜ，在 0.1 的显著性水平下对 β₁ 的显著性作 t 检验，则 β₁ 显著地不等于零的条件是其统计量 |t| 大于（ ）。",
    "options": [
      {
        "key": "A",
        "text": "t₀.₁(20)"
      },
      {
        "key": "B",
        "text": "t₀.₀₅(20)"
      },
      {
        "key": "C",
        "text": "t₀.₁(18)"
      },
      {
        "key": "D",
        "text": "t₀.₀₅(18)"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "n=20，自由度n-2=18；双侧检验α=0.1，每侧0.05，临界值取t0.05(18)，|t|大于它才拒绝β1=0。自由度与分侧概率两个地方都容易错，选D。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796646638725
  },
  {
    "id": "q_econ_292",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "对于总体平方和 TSS、回归平方和 ESS 和残差平方和 RSS 的相互关系，正确的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "TSS > RSS + ESS"
      },
      {
        "key": "B",
        "text": "TSS = RSS + ESS"
      },
      {
        "key": "C",
        "text": "TSS < RSS + ESS"
      },
      {
        "key": "D",
        "text": "TSS² = RSS² + ESS²"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "总离差平方和分解为回归平方和与残差平方和：TSS=ESS+RSS，靠的是∑ei=0与∑eiŶi=0使交叉项为0。是平方和相加，不是平方后再相加，选B。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796646638735
  },
  {
    "id": "q_econ_293",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "普通最小二乘法要求模型误差项 uᵢ 满足某些基本假定，下列结论中错误的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "E(uᵢ) = 0"
      },
      {
        "key": "B",
        "text": "E(uᵢ²) = σᵢ²"
      },
      {
        "key": "C",
        "text": "E(uᵢuⱼ) = 0 (i ≠ j)"
      },
      {
        "key": "D",
        "text": "uᵢ ~ N(0, σ²)"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "同方差假设是E(ui²)=σ²（同一常数），B写成σi²意味着方差随i变化，即异方差，故B错误。零均值、无自相关、正态性都是经典假设。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796646638745
  },
  {
    "id": "q_econ_294",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "以 X 为解释变量，Y 为被解释变量，将 X、Y 的观测值分别取对数，如果这些对数值描成的散点图近似形成为一条直线，则适宜配合下面哪一模型形式？（ ）",
    "options": [
      {
        "key": "A",
        "text": "Yᵢ = β₀ + β₁Xᵢ + uᵢ"
      },
      {
        "key": "B",
        "text": "ln Yᵢ = β₀ + β₁Xᵢ + uᵢ"
      },
      {
        "key": "C",
        "text": "Yᵢ = β₀ + β₁ ln Xᵢ + uᵢ"
      },
      {
        "key": "D",
        "text": "ln Yᵢ = β₀ + β₁ ln Xᵢ + uᵢ"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "lnX与lnY的散点近似成直线，说明lnY与lnX线性相关，应配双对数模型lnYi=β0+β1lnXi+ui。B、C是半对数模型，只对一个变量取了对数，选D。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796646638755
  },
  {
    "id": "q_econ_295",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "用一元线性回归模型进行区间预测时，干扰项 μ 方差的无偏估计量应为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "σ̂μ² = ∑e² / (n - 1)"
      },
      {
        "key": "B",
        "text": "σ̂μ² = ∑e² / (n - 2)"
      },
      {
        "key": "C",
        "text": "σ̂μ² = ∑e² / n"
      },
      {
        "key": "D",
        "text": "σ̂μ² = ∑e² / (n - 3)"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "σ²的无偏估计量为σ̂²=∑e²/(n-2)，分母扣掉估计的2个参数，这也是估计标准误差的来源。除以n是极大似然估计，有偏；n-1、n-3都不对。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796646638765
  },
  {
    "id": "q_econ_296",
    "subjectId": "sub_econometrics",
    "type": "multiple",
    "stem": "一元线性回归模型 Yᵢ = β₁ + β₂Xᵢ + uᵢ 的经典假设包括（ ）。",
    "options": [
      {
        "key": "A",
        "text": "E(uᵢ) = 0"
      },
      {
        "key": "B",
        "text": "Var(uᵢ) = σ²（常数）"
      },
      {
        "key": "C",
        "text": "cov(uᵢ, uⱼ) = 0 (i ≠ j)"
      },
      {
        "key": "D",
        "text": "uᵢ ~ N(0, 1)"
      },
      {
        "key": "E",
        "text": "X 为非随机变量，且 cov(Xᵢ, uᵢ) = 0"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "E"
    ],
    "explanation": "经典假设为零均值、同方差、无自相关、X非随机且与u不相关，选A、B、C、E。注意D项为ui~N(0,1)而非N(0,σ²)，故不选D；正态假设的方差应是σ²。",
    "tags": [
      "第二章 一元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796646638775
  },
  {
    "id": "q_econ_297",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "已知三元线性回归模型估计的残差平方和为 ∑eₜ² = 800，估计用样本容量为 n = 24，则随机误差项 uₜ 的方差估计量 σ̂² 为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "33.33"
      },
      {
        "key": "B",
        "text": "40"
      },
      {
        "key": "C",
        "text": "38.09"
      },
      {
        "key": "D",
        "text": "36.36"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "三元线性回归模型含截距项共4个待估参数，自由度为n−4=20，故σ̂²=∑eₜ²/20=800/20=40。易错在直接除以n得33.33。",
    "tags": [
      "第三章 多元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796646638785
  },
  {
    "id": "q_econ_298",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "关于可决系数 R²，以下说法中错误的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "可决系数 R² 的定义为被回归方程已经解释的变差与总变差之比；"
      },
      {
        "key": "B",
        "text": "R² ∈ [0, 1]；"
      },
      {
        "key": "C",
        "text": "可决系数 R² 反映了样本回归线对样本观测值拟合优劣程度的一种描述；"
      },
      {
        "key": "D",
        "text": "可决系数 R² 的大小不受到回归模型中所包含的解释变量个数的影响。"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "D错误：加解释变量会使R²只增不减，它明显受变量个数影响。A、B、C都是R²的正确表述，题干问“错误的是”，选D。",
    "tags": [
      "第三章 多元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796646638795
  },
  {
    "id": "q_econ_299",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "调整的判定系数 R̄² 与多重判定系数 R² 之间有如下关系（ ）。",
    "options": [
      {
        "key": "A",
        "text": "R̄² = R² · (n - 1)/(n - k)"
      },
      {
        "key": "B",
        "text": "R̄² = 1 - R² · (n - 1)/(n - k)"
      },
      {
        "key": "C",
        "text": "R̄² = 1 - (1 + R²) · (n - 1)/(n - k)"
      },
      {
        "key": "D",
        "text": "R̄² = 1 - (1 - R²) · (n - 1)/(n - k)"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "R̄²=1−(1−R²)(n−1)/(n−k)，选D。注：本题中k表示回归模型待估参数个数（含截距项）；若k表示解释变量个数，则分母为n−k−1。",
    "tags": [
      "第三章 多元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796646638805
  },
  {
    "id": "q_econ_300",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "在多元回归中，调整后的判定系数 R̄² 与判定系数 R² 的关系有（ ）。",
    "options": [
      {
        "key": "A",
        "text": "R² < R̄²"
      },
      {
        "key": "B",
        "text": "R² > R̄²"
      },
      {
        "key": "C",
        "text": "R² = R̄²"
      },
      {
        "key": "D",
        "text": "R² 与 R̄² 的关系不能确定"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "调整R̄²对未解释部分乘了大于1的自由度惩罚因子，故R̄²<R²，即R²>R̄²，选B。变量越多、n越小，两者差距越大。",
    "tags": [
      "第三章 多元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796646638815
  },
  {
    "id": "q_econ_301",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "对多元线性回归方程的显著性检验，所用的 F 统计量可表示为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "[ESS/(n - k)] / [RSS/(k - 1)]"
      },
      {
        "key": "B",
        "text": "[ESS/(k - 1)] / [RSS/(n - k)]"
      },
      {
        "key": "C",
        "text": "[R²/(n - k)] / [(1 - R²)/(k - 1)]"
      },
      {
        "key": "D",
        "text": "ESS / [RSS/(n - k)]"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "k为含截距参数个数时，F=[ESS/(k−1)]/[RSS/(n−k)]，选B。A、C分子分母自由度互换，D漏了ESS的自由度k−1。",
    "tags": [
      "第三章 多元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796646638825
  },
  {
    "id": "q_econ_302",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "对于二元线性回归模型的总体显著性检验的 F 统计量，正确的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "F = (ESS/2) / [RSS/(n - 2)]"
      },
      {
        "key": "B",
        "text": "F = (RSS/1) / [TSS/(n - 2)]"
      },
      {
        "key": "C",
        "text": "F = (ESS/2) / [RSS/(n - 3)]"
      },
      {
        "key": "D",
        "text": "F = (RSS/2) / [TSS/(n - 2)]"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "二元回归有2个斜率、3个参数，F=(ESS/2)/[RSS/(n−3)]，选C。分母自由度n−3而非n−2，n−2是一元回归的。",
    "tags": [
      "第三章 多元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796646638835
  },
  {
    "id": "q_econ_303",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "对于 Yᵢ = β̂₁ + β̂₂X₂ᵢ + β̂₃X₃ᵢ + … + β̂ₖXₖᵢ + eᵢ，统计量 [∑(Ŷᵢ - Ȳ)²/(k - 1)] / [∑(Yᵢ - Ŷᵢ)²/(n - k)] 服从（ ）。",
    "options": [
      {
        "key": "A",
        "text": "t(n - k)"
      },
      {
        "key": "B",
        "text": "t(n - k - 1)"
      },
      {
        "key": "C",
        "text": "F(k - 1, n - k)"
      },
      {
        "key": "D",
        "text": "F(k, n - k - 1)"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "该统计量正是总体显著性F统计量，分子自由度k−1（斜率个数），分母自由度n−k，服从F(k−1,n−k)，选C。",
    "tags": [
      "第三章 多元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796646638845
  },
  {
    "id": "q_econ_304",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "在模型 Yₜ = β₁ + β₂X₂ₜ + β₃X₃ₜ + uₜ 的回归分析结果报告中，有 F = 263489.23，F 的 p 值 = 0.000000，则表明（ ）。",
    "options": [
      {
        "key": "A",
        "text": "解释变量 X₂ₜ 对 Yₜ 的影响是显著的"
      },
      {
        "key": "B",
        "text": "解释变量 X₃ₜ 对 Yₜ 的影响是显著的"
      },
      {
        "key": "C",
        "text": "解释变量 X₂ₜ 和 X₃ₜ 对 Yₜ 的联合影响是显著的"
      },
      {
        "key": "D",
        "text": "解释变量 X₂ₜ 和 X₃ₜ 对 Yₜ 的影响是均不显著"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "F检验p值≈0说明拒绝β₂=β₃=0，X₂与X₃对Y的联合影响显著，选C。它不能单独断定某一个变量显著，那要看各自的t检验。",
    "tags": [
      "第三章 多元线性回归"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796646638855
  },
  {
    "id": "q_econ_305",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "所谓不完全多重共线性是指存在不全为零的数 λ₁, λ₂, …, λₖ，有（ ）。（式中 v 是随机误差项）",
    "options": [
      {
        "key": "A",
        "text": "λ₁x₁ + λ₂x₂ + … + λₖxₖ + v = 0"
      },
      {
        "key": "B",
        "text": "λ₁x₁ + λ₂x₂ + … + λₖxₖ = 0"
      },
      {
        "key": "C",
        "text": "λ₁x₁ + λ₂x₂ + … + λₖxₖ + v = e^(∑x)"
      },
      {
        "key": "D",
        "text": "λ₁x₁ + λ₂x₂ + … + λₖxₖ + v = e^(∫x₁…xₖ)"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "不完全（近似）多重共线性指解释变量间存在近似线性关系：λ₁x₁+…+λₖxₖ+v=0，v为随机误差项。B是完全共线性的精确关系式，C、D的指数形式与定义无关。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796646638865
  },
  {
    "id": "q_econ_306",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "设 x₁, x₂ 为全部的解释变量，则完全多重共线性是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "x₁ + (1/2)x₂ = 0"
      },
      {
        "key": "B",
        "text": "x₁e^(x₂) = 0"
      },
      {
        "key": "C",
        "text": "x₁ + (1/2)x₂ + v = 0（v 为随机误差项）"
      },
      {
        "key": "D",
        "text": "x₁ + e^(x₂) = 0"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "完全多重共线性要求解释变量间有精确线性关系，x₁+(1/2)x₂=0正是线性组合等于零。带随机误差项v的是近似共线性；含e^(x₂)的非线性式不构成线性相关。",
    "tags": [
      "第四章 多重共线性"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796646638875
  },
  {
    "id": "q_econ_307",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "线性模型 Yᵢ = β₀ + β₁X₁ᵢ + β₂X₂ᵢ + uᵢ 不满足哪一假定称为异方差现象？（ ）",
    "options": [
      {
        "key": "A",
        "text": "Cov(uᵢ, uⱼ) = 0"
      },
      {
        "key": "B",
        "text": "Var(uᵢ) = σ²"
      },
      {
        "key": "C",
        "text": "Cov(Xᵢ, uᵢ) = 0"
      },
      {
        "key": "D",
        "text": "Cov(X₁ᵢ, X₂ᵢ) = 0"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "异方差指随机误差项方差不为常数，违反的正是Var(uᵢ)=σ²这一同方差假定，选B。A是无自相关，C是外生性，D涉及解释变量相关（多重共线性）。",
    "tags": [
      "第五章 异方差"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796646638885
  },
  {
    "id": "q_econ_308",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "以 σ₁² 表示包含较小解释变量的子样本方差，σ₂² 表示包含较大解释变量的子样本方差，则检验异方差的戈德菲尔德—匡特检验法的零假设是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "σ₁² = 0"
      },
      {
        "key": "B",
        "text": "σ₂² = 0"
      },
      {
        "key": "C",
        "text": "σ₁² ≠ σ₂² = 0"
      },
      {
        "key": "D",
        "text": "σ₁² = σ₂²"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "G-Q检验的零假设是同方差，即两子样本方差相等σ₁²=σ₂²，选D；备择假设是两者不等。用F统计量比较两组残差平方和，显著则拒绝零假设。",
    "tags": [
      "第五章 异方差"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796646638895
  },
  {
    "id": "q_econ_309",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "假设回归模型为 Yᵢ = α + βXᵢ + uᵢ，其中 var(uᵢ) = σ²Xᵢ²，则使用加权最小二乘法估计模型时，应将模型变换为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "Y/√X = α/√X + β√X + u/√X"
      },
      {
        "key": "B",
        "text": "y/√X = α/√X + β + u/√X"
      },
      {
        "key": "C",
        "text": "Y/X = α/X + β + u/X"
      },
      {
        "key": "D",
        "text": "y/X² = α/X² + β/X + u/X²"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "var(uᵢ)=σ²Xᵢ²，误差标准差∝Xᵢ，模型两边同除Xᵢ：Y/X=α/X+β+u/X，变换后误差方差为常数σ²，选C。A、B除√X对应var∝X的情形，D除多了。",
    "tags": [
      "第五章 异方差"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796646638905
  },
  {
    "id": "q_econ_310",
    "subjectId": "sub_econometrics",
    "type": "single",
    "stem": "根据样本资料建立某消费函数如下：Ĉₜ = 100.50 + 55.35D + 0.45Xₜ，其中 C 为消费，X 为收入，虚拟变量 D = 1（城镇家庭）或 0（农村家庭），所有参数均检验显著，则城镇家庭的消费函数为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "Ĉₜ = 155.85 + 0.45Xₜ"
      },
      {
        "key": "B",
        "text": "Ĉₜ = 100.50 + 0.45Xₜ"
      },
      {
        "key": "C",
        "text": "Ĉₜ = 100.50 + 55.35Xₜ"
      },
      {
        "key": "D",
        "text": "Ĉₜ = 100.95 + 55.35Xₜ"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "加法方式只改变截距：城镇家庭取D=1，截距项为100.50+55.35=155.85，斜率仍为0.45，故Ĉₜ=155.85+0.45Xₜ。B是农村家庭（D=0）的函数，C、D误把55.35当成了斜率。",
    "tags": [
      "第八章 虚拟变量"
    ],
    "starred": false,
    "stats": {
      "attempts": 0,
      "correct": 0,
      "wrong": 0,
      "lastPracticedAt": null,
      "mastery": 0
    },
    "createdAt": 1796646638915
  }
];

  StudyApp.BuiltinPacks.push({
    id: 'econometrics_v3',
    label: '计量经济学（全套单选/多选/判断）',
    subjects: [
      {
        id: SUBJECT_ID,
        name: '计量经济学',
        description: '计量经济学题库（仅包含单项选择题、多项选择题与判断题，已跨来源去重）',
        color: '#f59e0b',
        icon: '📈',
        createdAt: now,
        updatedAt: now
      }
    ],
    questions: rawQuestions
  });
})(typeof window !== 'undefined' ? window : globalThis);
