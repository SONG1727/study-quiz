(function (root) {
  'use strict';

  var StudyApp = (root.StudyApp = root.StudyApp || {});

  var TYPE_LABELS = {
    single: '单选题',
    multiple: '多选题',
    boolean: '判断题',
    short: '简答题'
  };

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function stripBom(str) {
    if (!str) return '';
    return str.charCodeAt(0) === 0xfeff ? str.slice(1) : str;
  }

  function normalizeType(raw) {
    var s = String(raw || '').trim().toLowerCase();
    if (!s) return '';
    if (s === 'single' || s === '单选' || s === '单选题' || s === 'choice') return 'single';
    if (s === 'multiple' || s === 'multi' || s === '多选' || s === '多选题') return 'multiple';
    if (s === 'boolean' || s === 'bool' || s === 'judge' || s === '判断' || s === '判断题' || s === '对错') return 'boolean';
    if (s === 'short' || s === 'essay' || s === 'fill' || s === '简答' || s === '简答题' || s === '填空' || s === '填空题' || s === '问答') return 'short';
    return '';
  }

  function normalizeTags(raw) {
    if (Array.isArray(raw)) {
      return raw.map(function (t) { return String(t).trim(); }).filter(Boolean);
    }
    if (!raw) return [];
    return String(raw)
      .split(/[,，;；|]+/)
      .map(function (t) { return t.trim(); })
      .filter(Boolean);
  }

  function parseAnswerLetters(raw) {
    if (Array.isArray(raw)) {
      return raw
        .map(function (x) { return String(x).trim().toUpperCase(); })
        .filter(function (x) { return /^[A-Z]$/.test(x); });
    }
    var s = String(raw || '').trim().toUpperCase();
    if (!s) return [];
    var letters = s.match(/[A-H]/g);
    if (!letters) return [];
    var seen = {};
    var unique = [];
    letters.forEach(function (ch) {
      if (!seen[ch]) {
        seen[ch] = true;
        unique.push(ch);
      }
    });
    unique.sort();
    return unique;
  }

  function parseBooleanAnswer(raw) {
    var s = String(Array.isArray(raw) ? raw[0] || '' : raw || '').trim().toLowerCase();
    if (!s) return [];
    if (s === 'a' || s === 'true' || s === 't' || s === '1' || s === '对' || s === '正确' || s === '是' || s === '√' || s === 'yes') {
      return ['A'];
    }
    if (s === 'b' || s === 'false' || s === 'f' || s === '0' || s === '错' || s === '错误' || s === '否' || s === '×' || s === 'no') {
      return ['B'];
    }
    return [];
  }

  function defaultBooleanOptions() {
    return [
      { key: 'A', text: '正确' },
      { key: 'B', text: '错误' }
    ];
  }

  function buildValidatedQuestion(rawItem, subjectId, index) {
    if (!rawItem || typeof rawItem !== 'object') {
      return { error: '第 ' + (index + 1) + ' 条数据不是有效对象' };
    }
    var stem = String(rawItem.stem || rawItem.question || rawItem.title || '').trim();
    if (!stem) {
      return { error: '第 ' + (index + 1) + ' 题缺少题干' };
    }

    var options = [];
    if (Array.isArray(rawItem.options)) {
      rawItem.options.forEach(function (opt, idx) {
        if (opt && typeof opt === 'object') {
          var txt = String(opt.text != null ? opt.text : opt.label || '').trim();
          var key = String(opt.key || String.fromCharCode(65 + idx)).trim().toUpperCase();
          if (txt) options.push({ key: key, text: txt });
        } else {
          var plain = String(opt || '').trim();
          if (plain) options.push({ key: String.fromCharCode(65 + idx), text: plain });
        }
      });
    } else if (rawItem.options && typeof rawItem.options === 'object') {
      Object.keys(rawItem.options).sort().forEach(function (k) {
        var val = String(rawItem.options[k] || '').trim();
        if (val) options.push({ key: String(k).trim().toUpperCase(), text: val });
      });
    }

    var type = normalizeType(rawItem.type);
    var rawAnswer = rawItem.answer != null ? rawItem.answer : rawItem.correct;

    if (!type) {
      if (options.length === 0) {
        var boolGuess = parseBooleanAnswer(rawAnswer);
        if (boolGuess.length && /^(true|false|正确|错误|对|错|√|×)$/i.test(String(rawAnswer || '').trim())) {
          type = 'boolean';
        } else {
          type = 'short';
        }
      } else {
        var ansLetters = parseAnswerLetters(rawAnswer);
        type = ansLetters.length > 1 ? 'multiple' : 'single';
      }
    }

    var finalAnswer;
    if (type === 'boolean') {
      if (options.length < 2) {
        options = defaultBooleanOptions();
      } else {
        options = options.slice(0, 2);
        options[0].key = 'A';
        options[1].key = 'B';
      }
      finalAnswer = parseBooleanAnswer(rawAnswer);
      if (!finalAnswer.length) {
        return { error: '第 ' + (index + 1) + ' 题（判断题）答案无效，请填写 正确/错误 或 A/B' };
      }
    } else if (type === 'short') {
      options = [];
      finalAnswer = String(Array.isArray(rawAnswer) ? rawAnswer.join('；') : (rawAnswer || '')).trim();
      if (!finalAnswer) {
        return { error: '第 ' + (index + 1) + ' 题（简答题）缺少参考答案' };
      }
    } else {
      if (options.length < 2) {
        return { error: '第 ' + (index + 1) + ' 题（选择题）至少需要 2 个选项' };
      }
      var validKeys = {};
      options.forEach(function (o, idx) {
        if (!/^[A-H]$/.test(o.key)) o.key = String.fromCharCode(65 + idx);
        validKeys[o.key] = true;
      });
      var letters = parseAnswerLetters(rawAnswer).filter(function (k) { return validKeys[k]; });
      if (!letters.length) {
        return { error: '第 ' + (index + 1) + ' 题答案与选项不匹配（未找到有效选项字母）' };
      }
      if (type === 'single' && letters.length > 1) {
        type = 'multiple';
      }
      finalAnswer = letters;
    }

    return {
      question: {
        subjectId: subjectId || rawItem.subjectId || '',
        type: type,
        stem: stem,
        options: options,
        answer: finalAnswer,
        explanation: String(rawItem.explanation || rawItem.analysis || '').trim(),
        tags: normalizeTags(rawItem.tags),
        starred: Boolean(rawItem.starred)
      }
    };
  }

  function parseJSON(text, subjectId) {
    var cleaned = stripBom(String(text || '')).trim();
    if (!cleaned) {
      return { valid: [], errors: [{ index: 0, message: 'JSON 内容为空' }] };
    }
    var parsed;
    try {
      parsed = JSON.parse(cleaned);
    } catch (e) {
      return { valid: [], errors: [{ index: 0, message: 'JSON 格式解析失败：' + e.message }] };
    }

    var list;
    if (Array.isArray(parsed)) {
      list = parsed;
    } else if (parsed && Array.isArray(parsed.questions)) {
      list = parsed.questions;
    } else {
      return { valid: [], errors: [{ index: 0, message: 'JSON 根节点需为数组或包含 questions 数组的对象' }] };
    }

    var valid = [];
    var errors = [];
    list.forEach(function (item, idx) {
      var res = buildValidatedQuestion(item, subjectId, idx);
      if (res.question) valid.push(res.question);
      else errors.push({ index: idx + 1, message: res.error, raw: item });
    });

    return { valid: valid, errors: errors };
  }

  // RFC 4180 CSV 解析器
  function parseCsvRows(text) {
    var input = stripBom(String(text || ''));
    var rows = [];
    var row = [];
    var field = '';
    var inQuotes = false;
    var i = 0;

    while (i < input.length) {
      var ch = input.charAt(i);
      if (inQuotes) {
        if (ch === '"') {
          if (i + 1 < input.length && input.charAt(i + 1) === '"') {
            field += '"';
            i += 2;
          } else {
            inQuotes = false;
            i += 1;
          }
        } else {
          field += ch;
          i += 1;
        }
      } else {
        if (ch === '"') {
          inQuotes = true;
          i += 1;
        } else if (ch === ',') {
          row.push(field);
          field = '';
          i += 1;
        } else if (ch === '\r') {
          if (i + 1 < input.length && input.charAt(i + 1) === '\n') {
            i += 2;
          } else {
            i += 1;
          }
          row.push(field);
          rows.push(row);
          row = [];
          field = '';
        } else if (ch === '\n') {
          row.push(field);
          rows.push(row);
          row = [];
          field = '';
          i += 1;
        } else {
          field += ch;
          i += 1;
        }
      }
    }

    if (field.length > 0 || row.length > 0) {
      row.push(field);
      rows.push(row);
    }

    return rows.filter(function (r) {
      return r.some(function (cell) { return String(cell).trim() !== ''; });
    });
  }

  function mapHeaderColumn(name) {
    var k = String(name || '').trim().toLowerCase().replace(/\s+/g, '');
    if (k === '题型' || k === 'type') return 'type';
    if (k === '题干' || k === '题目' || k === 'stem' || k === 'question') return 'stem';
    if (k === '选项a' || k === 'optiona' || k === 'a') return 'optionA';
    if (k === '选项b' || k === 'optionb' || k === 'b') return 'optionB';
    if (k === '选项c' || k === 'optionc' || k === 'c') return 'optionC';
    if (k === '选项d' || k === 'optiond' || k === 'd') return 'optionD';
    if (k === '选项e' || k === 'optione' || k === 'e') return 'optionE';
    if (k === '选项f' || k === 'optionf' || k === 'f') return 'optionF';
    if (k === '答案' || k === '参考答案' || k === 'answer' || k === 'correct') return 'answer';
    if (k === '解析' || k === '答案解析' || k === 'explanation' || k === 'analysis') return 'explanation';
    if (k === '标签' || k === '知识点' || k === 'tags' || k === 'tag') return 'tags';
    return '';
  }

  function parseCSV(text, subjectId) {
    var rows = parseCsvRows(text);
    if (!rows.length) {
      return { valid: [], errors: [{ index: 0, message: 'CSV 文件为空' }] };
    }

    var headers = rows[0].map(mapHeaderColumn);
    var hasHeader = headers.indexOf('stem') !== -1 || headers.indexOf('answer') !== -1;

    var colMap = {};
    var startRow = 0;
    if (hasHeader) {
      headers.forEach(function (mapped, idx) {
        if (mapped) colMap[mapped] = idx;
      });
      startRow = 1;
    } else {
      colMap = {
        type: 0,
        stem: 1,
        optionA: 2,
        optionB: 3,
        optionC: 4,
        optionD: 5,
        optionE: 6,
        optionF: 7,
        answer: 8,
        explanation: 9,
        tags: 10
      };
    }

    var valid = [];
    var errors = [];
    var optKeys = ['A', 'B', 'C', 'D', 'E', 'F'];

    for (var r = startRow; r < rows.length; r++) {
      var cells = rows[r];
      var getCell = function (fieldName) {
        var idx = colMap[fieldName];
        return idx != null && idx < cells.length ? String(cells[idx] || '').trim() : '';
      };

      var options = [];
      optKeys.forEach(function (k) {
        var val = getCell('option' + k);
        if (val) options.push({ key: k, text: val });
      });

      var rawObj = {
        type: getCell('type'),
        stem: getCell('stem'),
        options: options,
        answer: getCell('answer'),
        explanation: getCell('explanation'),
        tags: getCell('tags')
      };

      var res = buildValidatedQuestion(rawObj, subjectId, r - startRow);
      if (res.question) valid.push(res.question);
      else errors.push({ index: r + 1, message: '第 ' + (r + 1) + ' 行：' + res.error, raw: cells });
    }

    return { valid: valid, errors: errors };
  }

  function splitSmartBlocks(text) {
    var lines = stripBom(String(text || '')).replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
    var blocks = [];
    var current = [];
    var numberedStartRe = /^(?:\d{1,4}[\.\、\)\）]\s*|第\s*\d+\s*题[\s\:\：]?)/;

    lines.forEach(function (line) {
      var trimmed = line.trim();
      if (!trimmed) {
        if (current.length) {
          blocks.push(current);
          current = [];
        }
        return;
      }

      if (current.length > 0 && numberedStartRe.test(trimmed)) {
        var hasContent = current.some(function (l) {
          return /^(?:答案|参考答案|解析|答案解析|A[\.\、\)\）\:\：])/i.test(l.trim());
        });
        if (hasContent) {
          blocks.push(current);
          current = [line];
          return;
        }
      }
      current.push(line);
    });

    if (current.length) {
      blocks.push(current);
    }
    return blocks;
  }

  function parseSmartText(text, subjectId) {
    var blocks = splitSmartBlocks(text);
    if (!blocks.length) {
      return { valid: [], errors: [{ index: 0, message: '未检测到有效题目文本' }] };
    }

    var valid = [];
    var errors = [];

    var typeHintRe = /^[\[\【\(（](单选题|单选|多选题|多选|判断题|判断|简答题|简答|填空题|填空)[\]\】\)）]\s*/;
    var numberPrefixRe = /^(?:\d{1,4}[\.\、\)\）]\s*|第\s*\d+\s*题[\s\:\：]?)/;
    var optionLineRe = /^([A-Fa-f])[\.\、\)\）\:\：]\s*(.+)$/;
    var answerLineRe = /^(?:参考答案|正确答案|答案)\s*[\:\：]\s*(.*)$/i;
    var explainLineRe = /^(?:答案解析|题目解析|解析|详解)\s*[\:\：]\s*(.*)$/i;
    var tagsLineRe = /^(?:标签|知识点|Tag|Tags)\s*[\:\：]\s*(.*)$/i;

    blocks.forEach(function (lines, idx) {
      var explicitType = '';
      var stemParts = [];
      var options = [];
      var answerParts = [];
      var explainParts = [];
      var tagsText = '';
      var section = 'stem';

      lines.forEach(function (rawLine, lineIdx) {
        var line = rawLine.trim();
        if (!line) return;

        if (lineIdx === 0) {
          line = line.replace(numberPrefixRe, '').trim();
          var typeMatch = line.match(typeHintRe);
          if (typeMatch) {
            explicitType = normalizeType(typeMatch[1]);
            line = line.slice(typeMatch[0].length).trim();
          } else {
            var postMatch = line.match(/\s*[\[\【\(（](单选题|单选|多选题|多选|判断题|判断|简答题|简答)[\]\】\)）]$/);
            if (postMatch) {
              explicitType = normalizeType(postMatch[1]);
              line = line.slice(0, line.length - postMatch[0].length).trim();
            }
          }
        }

        var ansMatch = line.match(answerLineRe);
        if (ansMatch) {
          section = 'answer';
          if (ansMatch[1]) answerParts.push(ansMatch[1].trim());
          return;
        }

        var expMatch = line.match(explainLineRe);
        if (expMatch) {
          section = 'explain';
          if (expMatch[1]) explainParts.push(expMatch[1].trim());
          return;
        }

        var tagMatch = line.match(tagsLineRe);
        if (tagMatch) {
          section = 'tags';
          tagsText += (tagsText ? ',' : '') + tagMatch[1].trim();
          return;
        }

        var optMatch = line.match(optionLineRe);
        if (optMatch && (section === 'stem' || section === 'options')) {
          section = 'options';
          // 检查同一行是否内联了多个选项，例如 "A. foo B. bar C. baz D. qux"
          var inlineParts = line.split(/\s+(?=[A-F][\.\、\)\）\:\：])/);
          if (inlineParts.length > 1) {
            inlineParts.forEach(function (p) {
              var m = p.trim().match(optionLineRe);
              if (m) {
                options.push({ key: m[1].toUpperCase(), text: m[2].trim() });
              }
            });
          } else {
            options.push({ key: optMatch[1].toUpperCase(), text: optMatch[2].trim() });
          }
          return;
        }

        if (section === 'stem') {
          stemParts.push(line);
        } else if (section === 'options' && options.length > 0) {
          options[options.length - 1].text += '\n' + line;
        } else if (section === 'answer') {
          answerParts.push(line);
        } else if (section === 'explain') {
          explainParts.push(line);
        }
      });

      var rawItem = {
        type: explicitType,
        stem: stemParts.join('\n').trim(),
        options: options,
        answer: answerParts.join('\n').trim(),
        explanation: explainParts.join('\n').trim(),
        tags: tagsText
      };

      var res = buildValidatedQuestion(rawItem, subjectId, idx);
      if (res.question) valid.push(res.question);
      else errors.push({ index: idx + 1, message: res.error, raw: lines.join('\n') });
    });

    return { valid: valid, errors: errors };
  }

  function escapeCsvCell(val) {
    var s = String(val == null ? '' : val);
    if (/[",\r\n]/.test(s)) {
      return '"' + s.replace(/"/g, '""') + '"';
    }
    return s;
  }

  function exportToCSV(questions) {
    var headers = ['题型', '题干', '选项A', '选项B', '选项C', '选项D', '选项E', '选项F', '答案', '解析', '标签'];
    var lines = [headers.map(escapeCsvCell).join(',')];

    (questions || []).forEach(function (q) {
      var optMap = {};
      (q.options || []).forEach(function (o) {
        optMap[o.key] = o.text;
      });
      var answerStr;
      if (q.type === 'boolean') {
        answerStr = Array.isArray(q.answer) && q.answer[0] === 'A' ? '正确' : '错误';
      } else if (Array.isArray(q.answer)) {
        answerStr = q.answer.join('');
      } else {
        answerStr = String(q.answer || '');
      }

      var row = [
        TYPE_LABELS[q.type] || q.type,
        q.stem || '',
        optMap.A || '',
        optMap.B || '',
        optMap.C || '',
        optMap.D || '',
        optMap.E || '',
        optMap.F || '',
        answerStr,
        q.explanation || '',
        (q.tags || []).join(',')
      ];
      lines.push(row.map(escapeCsvCell).join(','));
    });

    return '\uFEFF' + lines.join('\r\n');
  }

  function exportToJSON(subject, questions) {
    var payload = {
      subject: subject ? { name: subject.name, description: subject.description || '' } : null,
      exportedAt: new Date().toISOString(),
      questions: (questions || []).map(function (q) {
        return {
          type: q.type,
          stem: q.stem,
          options: q.options || [],
          answer: q.answer,
          explanation: q.explanation || '',
          tags: q.tags || []
        };
      })
    };
    return JSON.stringify(payload, null, 2);
  }

  function getSampleText() {
    return [
      '1. [单选] JavaScript 中用于将 JSON 字符串解析为对象的方法是？',
      'A. JSON.stringify()',
      'B. JSON.parse()',
      'C. Object.assign()',
      'D. Array.from()',
      '答案：B',
      '解析：JSON.parse() 用于反序列化 JSON 字符串；JSON.stringify() 用于将对象序列化为 JSON 字符串。',
      '标签：前端, JavaScript',
      '',
      '2. [多选] 下列哪些 HTTP 请求方法通常被认为是幂等的（Idempotent）？',
      'A. GET',
      'B. POST',
      'C. PUT',
      'D. DELETE',
      '答案：A, C, D',
      '解析：多次执行相同的 GET、PUT、DELETE 请求对服务器资源状态产生的副作用相同，而 POST 通常不具备幂等性。',
      '标签：网络, HTTP',
      '',
      '3. [判断] CSS 中 position: sticky 的元素在任何父容器设置了 overflow: hidden 时依然能够正常吸顶。',
      '答案：错误',
      '解析：如果祖先元素设置了 overflow: hidden / auto / scroll 且限制了滚动上下文，sticky 定位可能会失效。',
      '标签：CSS',
      '',
      '4. [简答] 什么是数据库事务的 ACID 特性？请简要列出四个单词的含义。',
      '答案：原子性（Atomicity）、一致性（Consistency）、隔离性（Isolation）、持久性（Durability）。',
      '解析：ACID 是关系型数据库保证事务可靠执行的四大核心属性。',
      '标签：数据库'
    ].join('\n');
  }

  function getSampleCSV() {
    return exportToCSV([
      {
        type: 'single',
        stem: '在 Git 中，用于查看当前工作区与暂存区状态的核心命令是？',
        options: [
          { key: 'A', text: 'git status' },
          { key: 'B', text: 'git commit' },
          { key: 'C', text: 'git branch' },
          { key: 'D', text: 'git merge' }
        ],
        answer: ['A'],
        explanation: 'git status 可以列出未跟踪文件、已修改但未暂存的文件以及已暂存待提交的变更。',
        tags: ['Git', '工具']
      },
      {
        type: 'boolean',
        stem: 'HTTPS 默认使用 443 端口进行通信，而 HTTP 默认使用 80 端口。',
        options: defaultBooleanOptions(),
        answer: ['A'],
        explanation: 'HTTP 默认端口为 80，HTTPS（基于 TLS/SSL）默认端口为 443。',
        tags: ['网络']
      }
    ]);
  }

  function getSampleJSON() {
    return JSON.stringify(
      [
        {
          type: 'single',
          stem: '计算机存储容量的基本单位是？',
          options: [
            { key: 'A', text: '位（bit）' },
            { key: 'B', text: '字节（Byte）' },
            { key: 'C', text: '千字节（KB）' },
            { key: 'D', text: '兆字节（MB）' }
          ],
          answer: ['B'],
          explanation: '位（bit）是最小信息单位，字节（Byte，1 Byte = 8 bits）是计算机存储容量的基本单位。',
          tags: ['计算机基础']
        },
        {
          type: 'multiple',
          stem: '以下哪些属于常见的关系型数据库？',
          options: [
            { key: 'A', text: 'PostgreSQL' },
            { key: 'B', text: 'MySQL' },
            { key: 'C', text: 'Redis' },
            { key: 'D', text: 'SQLite' }
          ],
          answer: ['A', 'B', 'D'],
          explanation: 'PostgreSQL、MySQL、SQLite 均为关系型数据库；Redis 是内存键值数据库。',
          tags: ['数据库']
        }
      ],
      null,
      2
    );
  }

  StudyApp.Parser = {
    TYPE_LABELS: TYPE_LABELS,
    escapeHtml: escapeHtml,
    normalizeType: normalizeType,
    parseAnswerLetters: parseAnswerLetters,
    parseBooleanAnswer: parseBooleanAnswer,
    defaultBooleanOptions: defaultBooleanOptions,
    buildValidatedQuestion: buildValidatedQuestion,
    parseJSON: parseJSON,
    parseCSV: parseCSV,
    parseCsvRows: parseCsvRows,
    parseSmartText: parseSmartText,
    exportToCSV: exportToCSV,
    exportToJSON: exportToJSON,
    getSampleText: getSampleText,
    getSampleCSV: getSampleCSV,
    getSampleJSON: getSampleJSON
  };
})(typeof window !== 'undefined' ? window : globalThis);
