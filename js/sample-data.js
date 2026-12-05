(function (root) {
  'use strict';

  var StudyApp = (root.StudyApp = root.StudyApp || {});

  function getSampleDataset() {
    var now = Date.now();
    var subjects = [
      {
        id: 'sub_cs_basics',
        name: '计算机基础',
        description: '数据结构、操作系统、计算机网络与 Web 核心概念',
        color: '#3b6ff5',
        icon: '💻',
        createdAt: now - 3000,
        updatedAt: now - 3000
      },
      {
        id: 'sub_english_grammar',
        name: '英语核心语法与词汇',
        description: '高频时态、从句、虚拟语气及学术词汇辨析',
        color: '#10b981',
        icon: '🔤',
        createdAt: now - 2000,
        updatedAt: now - 2000
      },
      {
        id: 'sub_world_history',
        name: '世界历史与通识',
        description: '近代科技革命、历史节点与人文社科通识',
        color: '#8b5cf6',
        icon: '🌍',
        createdAt: now - 1000,
        updatedAt: now - 1000
      }
    ];

    var questions = [
      // 计算机基础 (8题)
      {
        id: 'q_cs_1',
        subjectId: 'sub_cs_basics',
        type: 'single',
        stem: '在 HTTP 协议中，下列哪个状态码表示“资源未找到（Not Found）”？',
        options: [
          { key: 'A', text: '301' },
          { key: 'B', text: '403' },
          { key: 'C', text: '404' },
          { key: 'D', text: '502' }
        ],
        answer: ['C'],
        explanation: '404 表示服务器无法根据客户端请求找到对应资源；403 表示禁止访问，502 表示网关错误，301 表示永久重定向。',
        tags: ['网络', 'HTTP'],
        starred: false
      },
      {
        id: 'q_cs_2',
        subjectId: 'sub_cs_basics',
        type: 'single',
        stem: '二分查找（Binary Search）算法要求线性表必须满足什么条件？',
        options: [
          { key: 'A', text: '以链表存储且元素无序' },
          { key: 'B', text: '顺序存储且元素按关键字有序' },
          { key: 'C', text: '树形结构且平衡' },
          { key: 'D', text: '哈希存储且无冲突' }
        ],
        answer: ['B'],
        explanation: '二分查找需要支持随机访问（O(1) 定位中间元素）并且数据按关键字有序排列，时间复杂度为 O(log n)。',
        tags: ['算法', '数据结构'],
        starred: true
      },
      {
        id: 'q_cs_3',
        subjectId: 'sub_cs_basics',
        type: 'multiple',
        stem: '以下哪些属于操作系统中产生死锁（Deadlock）的四个必要条件？',
        options: [
          { key: 'A', text: '互斥条件（Mutual Exclusion）' },
          { key: 'B', text: '请求与保持（Hold and Wait）' },
          { key: 'C', text: '不可剥夺（No Preemption）' },
          { key: 'D', text: '时间片轮转（Round Robin）' },
          { key: 'E', text: '循环等待（Circular Wait）' }
        ],
        answer: ['A', 'B', 'C', 'E'],
        explanation: '死锁的四个必要条件是：互斥、请求与保持、不可剥夺、循环等待。时间片轮转是 CPU 调度算法，不属于死锁条件。',
        tags: ['操作系统'],
        starred: false
      },
      {
        id: 'q_cs_4',
        subjectId: 'sub_cs_basics',
        type: 'boolean',
        stem: 'TCP 协议是面向连接的、提供可靠传输的传输层协议，而 UDP 是无连接的。',
        options: [
          { key: 'A', text: '正确' },
          { key: 'B', text: '错误' }
        ],
        answer: ['A'],
        explanation: 'TCP 通过三次握手建立连接，并借助确认应答、重传、流量控制和拥塞控制保证可靠传输；UDP 无连接且开销更小。',
        tags: ['网络', 'TCP/UDP'],
        starred: false
      },
      {
        id: 'q_cs_5',
        subjectId: 'sub_cs_basics',
        type: 'single',
        stem: '在 HTML 中，下面哪个标签最适合用来表示页面中的独立文章内容？',
        options: [
          { key: 'A', text: '<div>' },
          { key: 'B', text: '<article>' },
          { key: 'C', text: '<span>' },
          { key: 'D', text: '<br>' }
        ],
        answer: ['B'],
        explanation: '<article> 是语义化标签，专门用于表示文档、页面或站点中独立完整的文章或内容块。',
        tags: ['Web', 'HTML'],
        starred: false
      },
      {
        id: 'q_cs_6',
        subjectId: 'sub_cs_basics',
        type: 'multiple',
        stem: '关于栈（Stack）和队列（Queue），下列说法正确的有？',
        options: [
          { key: 'A', text: '栈遵循后进先出（LIFO）原则' },
          { key: 'B', text: '队列遵循先进先出（FIFO）原则' },
          { key: 'C', text: '函数调用栈通常用于管理子程序返回地址与局部变量' },
          { key: 'D', text: '广度优先搜索（BFS）一般使用栈来实现' }
        ],
        answer: ['A', 'B', 'C'],
        explanation: '广度优先搜索（BFS）通常使用队列实现，深度优先搜索（DFS）使用栈或递归实现。其余三项均正确。',
        tags: ['数据结构'],
        starred: false
      },
      {
        id: 'q_cs_7',
        subjectId: 'sub_cs_basics',
        type: 'boolean',
        stem: '哈希表在任何情况下的查找时间复杂度都严格等于 O(1)。',
        options: [
          { key: 'A', text: '正确' },
          { key: 'B', text: '错误' }
        ],
        answer: ['B'],
        explanation: '哈希表平均查找时间复杂度为 O(1)，但在极端哈希冲突下（例如拉链法所有键映射到同一桶），最坏时间复杂度可能退化为 O(n)。',
        tags: ['数据结构', '复杂度'],
        starred: false
      },
      {
        id: 'q_cs_8',
        subjectId: 'sub_cs_basics',
        type: 'short',
        stem: '请简述浏览器从输入 URL 到页面渲染呈现过程中，DNS 解析的主要作用是什么？',
        options: [],
        answer: '将人类可读的域名（如 example.com）解析为服务器对应的 IP 地址，以便建立网络连接。',
        explanation: '核心要点：域名与 IP 地址的映射转换（Domain Name System），支持本地缓存、递归查询与迭代查询。',
        tags: ['网络', 'DNS'],
        starred: false
      },

      // 英语核心语法与词汇 (6题)
      {
        id: 'q_en_1',
        subjectId: 'sub_english_grammar',
        type: 'single',
        stem: 'By the time we arrived at the station, the train ____ already ____.',
        options: [
          { key: 'A', text: 'has / left' },
          { key: 'B', text: 'had / left' },
          { key: 'C', text: 'will / leave' },
          { key: 'D', text: 'was / leaving' }
        ],
        answer: ['B'],
        explanation: 'by the time + 一般过去时从句，主句表示“在过去某个动作之前已经完成”，需使用过去完成时 had + 过去分词。',
        tags: ['时态', '过去完成时'],
        starred: false
      },
      {
        id: 'q_en_2',
        subjectId: 'sub_english_grammar',
        type: 'single',
        stem: 'If I ____ you, I would reconsider that offer carefully.',
        options: [
          { key: 'A', text: 'am' },
          { key: 'B', text: 'was' },
          { key: 'C', text: 'were' },
          { key: 'D', text: 'be' }
        ],
        answer: ['C'],
        explanation: '表示与现在事实相反的虚拟语气，条件句中 be 动词统一用 were（即使主语是第一、三人称单数）。',
        tags: ['虚拟语气'],
        starred: true
      },
      {
        id: 'q_en_3',
        subjectId: 'sub_english_grammar',
        type: 'multiple',
        stem: '下列哪些动词后面通常只能接动名词（doing）作宾语，而不能直接接不定式（to do）？',
        options: [
          { key: 'A', text: 'enjoy' },
          { key: 'B', text: 'avoid' },
          { key: 'C', text: 'decide' },
          { key: 'D', text: 'suggest' }
        ],
        answer: ['A', 'B', 'D'],
        explanation: 'enjoy / avoid / suggest 后面常接动名词 doing；而 decide 后通常接不定式 decide to do sth.。',
        tags: ['非谓语动词'],
        starred: false
      },
      {
        id: 'q_en_4',
        subjectId: 'sub_english_grammar',
        type: 'boolean',
        stem: '在非限制性定语从句中，可以用关系代词 that 来指代前面整个句子的内容。',
        options: [
          { key: 'A', text: '正确' },
          { key: 'B', text: '错误' }
        ],
        answer: ['B'],
        explanation: '非限制性定语从句（逗号隔开）中不能使用 that，指代前面整句话通常使用 which 或 as。',
        tags: ['定语从句'],
        starred: false
      },
      {
        id: 'q_en_5',
        subjectId: 'sub_english_grammar',
        type: 'single',
        stem: '词汇辨析：The new policy will have a profound ____ on local small businesses.',
        options: [
          { key: 'A', text: 'affect' },
          { key: 'B', text: 'effect' },
          { key: 'C', text: 'effort' },
          { key: 'D', text: 'afford' }
        ],
        answer: ['B'],
        explanation: '此处需要名词作宾语，effect 常用作名词表示“影响、效果”（have an effect on）；affect 主要是动词。',
        tags: ['词汇辨析'],
        starred: false
      },
      {
        id: 'q_en_6',
        subjectId: 'sub_english_grammar',
        type: 'short',
        stem: '请写出单词 "ubiquitous" 的中文核心释义，并造一个简短英文例句。',
        options: [],
        answer: '无处不在的、普遍存在的。例句：Smartphones have become ubiquitous in modern daily life.',
        explanation: 'ubiquitous /juːˈbɪk.wɪ.təs/ 形容词，意为“到处存在的、无所不在的”。',
        tags: ['高阶词汇'],
        starred: false
      },

      // 世界历史与通识 (6题)
      {
        id: 'q_his_1',
        subjectId: 'sub_world_history',
        type: 'single',
        stem: '第一次工业革命最先发端于哪个国家，且以哪一行业的技术革新为起点？',
        options: [
          { key: 'A', text: '法国 · 化学工业' },
          { key: 'B', text: '英国 · 棉纺织业' },
          { key: 'C', text: '德国 · 电力工业' },
          { key: 'D', text: '美国 · 汽车制造' }
        ],
        answer: ['B'],
        explanation: '18世纪60年代，第一次工业革命首先在英国开始，珍妮纺纱机标志着棉纺织业机械化的开端，随后蒸汽机得到广泛改良与应用。',
        tags: ['近代史', '工业革命'],
        starred: false
      },
      {
        id: 'q_his_2',
        subjectId: 'sub_world_history',
        type: 'single',
        stem: '欧洲文艺复兴运动（Renaissance）最早兴起于 14 世纪的哪个地区？',
        options: [
          { key: 'A', text: '意大利' },
          { key: 'B', text: '西班牙' },
          { key: 'C', text: '荷兰' },
          { key: 'D', text: '英格兰' }
        ],
        answer: ['A'],
        explanation: '文艺复兴起源于意大利佛罗伦萨等商业繁荣的城邦，核心思想是人文主义（Humanism）。',
        tags: ['文艺复兴'],
        starred: false
      },
      {
        id: 'q_his_3',
        subjectId: 'sub_world_history',
        type: 'multiple',
        stem: '下列哪些发明属于中国古代“四大发明”？',
        options: [
          { key: 'A', text: '造纸术' },
          { key: 'B', text: '印刷术' },
          { key: 'C', text: '地动仪' },
          { key: 'D', text: '指南针' },
          { key: 'E', text: '火药' }
        ],
        answer: ['A', 'B', 'D', 'E'],
        explanation: '四大发明是造纸术、印刷术、指南针、火药。地动仪为东汉张衡所创，不属于四大发明之列。',
        tags: ['科技史'],
        starred: false
      },
      {
        id: 'q_his_4',
        subjectId: 'sub_world_history',
        type: 'boolean',
        stem: '1969 年美国阿波罗 11 号任务成功实现了人类历史上首次载人登月。',
        options: [
          { key: 'A', text: '正确' },
          { key: 'B', text: '错误' }
        ],
        answer: ['A'],
        explanation: '1969 年 7 月，阿波罗 11 号宇航员尼尔·阿姆斯特朗和巴兹·奥尔德林先后踏上月球表面。',
        tags: ['现代史', '航天'],
        starred: false
      },
      {
        id: 'q_his_5',
        subjectId: 'sub_world_history',
        type: 'single',
        stem: '下列哪部文献被广泛认为是现代经济学诞生的标志性著作？',
        options: [
          { key: 'A', text: '《君主论》' },
          { key: 'B', text: '《国富论》' },
          { key: 'C', text: '《社会契约论》' },
          { key: 'D', text: '《论法的精神》' }
        ],
        answer: ['B'],
        explanation: '亚当·斯密于 1776 年出版的《国富论》系统阐述了分工与“看不见的手”等古典经济学理论。',
        tags: ['经济学', '通识'],
        starred: false
      },
      {
        id: 'q_his_6',
        subjectId: 'sub_world_history',
        type: 'short',
        stem: '简述启蒙运动（Enlightenment）的核心精神及其对现代社会制度的影响。',
        options: [],
        answer: '以理性主义为核心，反对封建专制与愚昧迷信，提倡天赋人权、自由平等、法治与三权分立，奠定了现代民主与宪政制度的思想基础。',
        explanation: '代表人物包括伏尔泰、孟德斯鸠、卢梭、康德等。',
        tags: ['思想史'],
        starred: false
      }
    ];

    questions.forEach(function (q, idx) {
      q.stats = { attempts: 0, correct: 0, wrong: 0, lastPracticedAt: null, mastery: 0 };
      q.createdAt = now - (questions.length - idx) * 100;
    });

    return { subjects: subjects, questions: questions };
  }

  StudyApp.SampleData = {
    getSampleDataset: getSampleDataset
  };
})(typeof window !== 'undefined' ? window : globalThis);
