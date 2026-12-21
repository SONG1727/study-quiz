(function (root) {
  'use strict';

  var StudyApp = (root.StudyApp = root.StudyApp || {});
  var UNTAGGED_KEY = '__untagged__';

  function shuffleArray(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function computeQuestionWeight(q, now) {
    var stats = q.stats || {};
    var attempts = stats.attempts || 0;
    var wrong = stats.wrong || 0;
    var mastery = typeof stats.mastery === 'number' ? stats.mastery : 0;

    if (attempts === 0) {
      return 12;
    }

    var wrongRatio = wrong / attempts;
    var daysSince = stats.lastPracticedAt ? (now - stats.lastPracticedAt) / 86400000 : 7;
    var recencyBoost = Math.min(4, Math.max(0.5, daysSince * 0.6));
    var masteryFactor = (100 - mastery) / 15 + 1;

    return Math.max(1, (1 + wrongRatio * 8) * masteryFactor * recencyBoost);
  }

  function weightedRandomPick(items, count, weightFn) {
    var pool = items.slice();
    var picked = [];
    var target = Math.min(count, pool.length);

    while (picked.length < target && pool.length > 0) {
      var totalWeight = 0;
      var weights = pool.map(function (item) {
        var w = Math.max(0.01, weightFn(item));
        totalWeight += w;
        return w;
      });

      var r = Math.random() * totalWeight;
      var acc = 0;
      var chosenIdx = pool.length - 1;
      for (var i = 0; i < pool.length; i++) {
        acc += weights[i];
        if (r <= acc) {
          chosenIdx = i;
          break;
        }
      }
      picked.push(pool[chosenIdx]);
      pool.splice(chosenIdx, 1);
    }

    return picked;
  }

  function filterQuestions(allQuestions, config) {
    var cfg = config || {};
    var res = (allQuestions || []).slice();

    var hasScopesObj = cfg.subjectScopes && typeof cfg.subjectScopes === 'object';
    var useScopes =
      cfg.scopeMode === 'custom' ||
      (hasScopesObj && cfg.scopeMode !== 'all' && Object.keys(cfg.subjectScopes).length > 0);

    if (useScopes) {
      var scopes = hasScopesObj ? cfg.subjectScopes : {};
      res = res.filter(function (q) {
        var scope = scopes[q.subjectId];
        if (!scope) return false;
        if (scope === 'all') return true;
        if (Array.isArray(scope)) {
          if (scope.length === 0) return false;
          var qTags = Array.isArray(q.tags) ? q.tags : [];
          if (qTags.length === 0) {
            return scope.indexOf(UNTAGGED_KEY) !== -1;
          }
          for (var i = 0; i < qTags.length; i++) {
            if (scope.indexOf(qTags[i]) !== -1) return true;
          }
          return false;
        }
        return false;
      });
    } else {
      if (cfg.subjectId && cfg.subjectId !== 'all') {
        res = res.filter(function (q) { return q.subjectId === cfg.subjectId; });
      }

      if (cfg.tag && cfg.tag !== 'all') {
        res = res.filter(function (q) {
          return Array.isArray(q.tags) && q.tags.indexOf(cfg.tag) !== -1;
        });
      }
    }

    if (Array.isArray(cfg.types) && cfg.types.length > 0 && cfg.types.length < 4) {
      var typeSet = {};
      cfg.types.forEach(function (t) { typeSet[t] = true; });
      res = res.filter(function (q) { return typeSet[q.type]; });
    }

    if (Array.isArray(cfg.questionIds) && cfg.questionIds.length > 0) {
      var idSet = {};
      cfg.questionIds.forEach(function (id) { idSet[id] = true; });
      res = res.filter(function (q) { return idSet[q.id]; });
    }

    return res;
  }

  function selectQuestions(allQuestions, config) {
    var cfg = config || {};
    var strategy = cfg.strategy || 'random';
    var pool = filterQuestions(allQuestions, cfg);

    if (strategy === 'wrong') {
      pool = pool.filter(function (q) {
        return q.stats && q.stats.wrong > 0;
      });
    } else if (strategy === 'starred') {
      pool = pool.filter(function (q) {
        return Boolean(q.starred);
      });
    }

    if (!pool.length) return [];

    var count = cfg.count === 'all' || !cfg.count ? pool.length : Math.min(pool.length, Number(cfg.count) || pool.length);

    if (strategy === 'sequential') {
      var sorted = pool.slice().sort(function (a, b) {
        return (a.createdAt || 0) - (b.createdAt || 0);
      });
      return sorted.slice(0, count);
    }

    if (strategy === 'smart') {
      var now = Date.now();
      return weightedRandomPick(pool, count, function (q) {
        return computeQuestionWeight(q, now);
      });
    }

    // random / wrong / starred 默认采用 Fisher-Yates 随机抽题
    return shuffleArray(pool).slice(0, count);
  }

  function prepareSessionItems(selectedQuestions, shuffleOptions) {
    var shouldShuffle = Boolean(shuffleOptions);

    return (selectedQuestions || []).map(function (q) {
      var displayOptions = [];
      var displayToOriginal = {};
      var originalToDisplay = {};

      if (q.type === 'single' || q.type === 'multiple') {
        var sourceOpts = (q.options || []).map(function (o) {
          return { key: o.key, text: o.text };
        });
        var ordered = shouldShuffle ? shuffleArray(sourceOpts) : sourceOpts;
        ordered.forEach(function (opt, idx) {
          var displayKey = String.fromCharCode(65 + idx);
          displayToOriginal[displayKey] = opt.key;
          originalToDisplay[opt.key] = displayKey;
          displayOptions.push({
            displayKey: displayKey,
            originalKey: opt.key,
            text: opt.text
          });
        });
      } else if (q.type === 'boolean') {
        var boolOpts = q.options && q.options.length >= 2
          ? q.options
          : [{ key: 'A', text: '正确' }, { key: 'B', text: '错误' }];
        boolOpts.forEach(function (opt) {
          displayToOriginal[opt.key] = opt.key;
          originalToDisplay[opt.key] = opt.key;
          displayOptions.push({
            displayKey: opt.key,
            originalKey: opt.key,
            text: opt.text
          });
        });
      }

      var correctDisplayKeys = [];
      if (Array.isArray(q.answer)) {
        correctDisplayKeys = q.answer
          .map(function (origKey) { return originalToDisplay[origKey] || origKey; })
          .sort();
      }

      return {
        questionId: q.id,
        question: q,
        displayOptions: displayOptions,
        displayToOriginal: displayToOriginal,
        originalToDisplay: originalToDisplay,
        correctDisplayKeys: correctDisplayKeys,
        userSelected: [],
        userText: '',
        revealed: false,
        submitted: false,
        isCorrect: null
      };
    });
  }

  function normalizeTextForCompare(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/[\s，。、；：！？,.;:!?'"“”‘’（）()\[\]【】]/g, '');
  }

  function gradeItem(item, response) {
    var q = item.question;
    if (q.type === 'short') {
      var userText = response && typeof response.text === 'string' ? response.text : item.userText || '';
      var refText = String(q.answer || '');
      var isCorrect = response && typeof response.selfGraded === 'boolean' ? response.selfGraded : null;

      var normUser = normalizeTextForCompare(userText);
      var normRef = normalizeTextForCompare(refText);
      var autoMatchScore = 0;
      if (normUser && normRef) {
        if (normRef.indexOf(normUser) !== -1 || normUser.indexOf(normRef) !== -1) {
          autoMatchScore = 1;
        } else {
          var tokens = refText.split(/[\s，。、；,;()（）]+/).filter(function (t) { return t.length >= 2; });
          if (tokens.length > 0) {
            var hits = tokens.filter(function (t) {
              return userText.toLowerCase().indexOf(t.toLowerCase()) !== -1;
            }).length;
            autoMatchScore = hits / tokens.length;
          }
        }
      }

      return {
        isCorrect: isCorrect,
        correctDisplayKeys: [],
        referenceAnswer: refText,
        autoMatchScore: autoMatchScore
      };
    }

    var selected = Array.isArray(response && response.selected)
      ? response.selected.slice().sort()
      : (item.userSelected || []).slice().sort();

    var expected = (item.correctDisplayKeys || []).slice().sort();
    var same = selected.length === expected.length && selected.every(function (k, idx) {
      return k === expected[idx];
    });

    return {
      isCorrect: same,
      correctDisplayKeys: expected,
      referenceAnswer: expected.join(', ')
    };
  }

  function computeUpdatedStats(question, isCorrect) {
    var prev = (question && question.stats) || {};
    var attempts = (prev.attempts || 0) + 1;
    var correct = (prev.correct || 0) + (isCorrect ? 1 : 0);
    var wrong = (prev.wrong || 0) + (isCorrect ? 0 : 1);
    var prevMastery = typeof prev.mastery === 'number' ? prev.mastery : 0;
    var nextMastery = isCorrect
      ? Math.min(100, prevMastery + (attempts === 1 ? 65 : 28))
      : Math.max(0, prevMastery - 30);

    return {
      attempts: attempts,
      correct: correct,
      wrong: wrong,
      lastPracticedAt: Date.now(),
      mastery: Math.round(nextMastery)
    };
  }

  StudyApp.PracticeEngine = {
    UNTAGGED_KEY: UNTAGGED_KEY,
    shuffleArray: shuffleArray,
    computeQuestionWeight: computeQuestionWeight,
    filterQuestions: filterQuestions,
    selectQuestions: selectQuestions,
    prepareSessionItems: prepareSessionItems,
    gradeItem: gradeItem,
    computeUpdatedStats: computeUpdatedStats
  };
})(typeof window !== 'undefined' ? window : globalThis);
