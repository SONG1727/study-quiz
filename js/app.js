(function (root) {
  'use strict';

  var StudyApp = (root.StudyApp = root.StudyApp || {});
  var Storage = StudyApp.Storage;
  var Parser = StudyApp.Parser;
  var Engine = StudyApp.PracticeEngine;
  var Auth = StudyApp.Auth;
  var escapeHtml = Parser.escapeHtml;

  var SUBJECT_COLORS = [
    '#3b6ff5', '#10b981', '#8b5cf6', '#f59e0b',
    '#ef4444', '#06b6d4', '#ec4899', '#64748b'
  ];

  var SUBJECT_ICONS = ['📘', '💻', '🔤', '🌍', '📐', '🧪', '⚖️', '🧠', '🎯', '📝'];

  var STATE = {
    view: 'dashboard',
    subjects: [],
    questions: [],
    sessions: [],
    settings: {},
    // Bank view state
    bankSubjectId: 'all',
    bankTag: 'all',
    bankSearch: '',
    bankType: 'all',
    bankMastery: 'all',
    bankSelectedIds: {},
    bankStudyMode: false,
    bankRevealedIds: {},
    bankExpandedIds: {},
    // Practice view state
    practicePhase: 'setup', // 'setup' | 'running' | 'summary'
    practiceFontSize: 'md', // 'sm' | 'md' | 'lg'
    practiceAutoNext: false,
    practiceFocusMode: false,
    practiceMapOpen: false,
    practiceExpandedSubjects: {},
    autoNextTimerId: null,
    practiceConfig: {
      scopeMode: 'all', // 'all' | 'custom'
      subjectScopes: {}, // { [subjectId]: 'all' | string[] }
      subjectId: 'all',
      strategy: 'random',
      types: ['single', 'multiple', 'boolean', 'short'],
      tag: 'all',
      count: '10',
      customCount: 15,
      mode: 'instant', // 'instant' | 'exam'
      shuffleOptions: true
    },
    practiceSession: null,
    practiceTimerId: null,
    summaryFilter: 'all', // 'all' | 'wrong'
    summaryExpandedIds: {},
    // Import view state
    importTab: 'text', // 'text' | 'csv' | 'json'
    importTargetSubjectId: '',
    importNewSubjectName: '',
    importRawText: '',
    importPreview: null, // { valid: [], errors: [] }
    // Mistakes view state
    mistakesTab: 'wrong', // 'wrong' | 'starred'
    mistakesSubjectId: 'all',
    mistakesExpandedIds: {}
  };

  var modalConfirmHandler = null;

  function $(id) {
    return document.getElementById(id);
  }

  function showToast(message, type) {
    var container = $('toastContainer');
    if (!container) return;
    var el = document.createElement('div');
    el.className = 'toast ' + (type || '');
    el.textContent = message;
    container.appendChild(el);
    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 3000);
  }

  function openModal(options) {
    var overlay = $('modalOverlay');
    var dialog = $('modalDialog');
    $('modalTitle').textContent = options.title || '';
    $('modalBody').innerHTML = options.bodyHtml || '';
    $('modalFooter').innerHTML = options.footerHtml || '';
    dialog.style.maxWidth = options.width || '600px';
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    modalConfirmHandler = options.onMount || null;
    if (typeof modalConfirmHandler === 'function') {
      modalConfirmHandler();
    }
  }

  function closeModal() {
    var overlay = $('modalOverlay');
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    $('modalBody').innerHTML = '';
    $('modalFooter').innerHTML = '';
    modalConfirmHandler = null;
  }

  function confirmDialog(title, message, confirmLabel, danger) {
    return new Promise(function (resolve) {
      openModal({
        title: title,
        width: '440px',
        bodyHtml: '<p style="margin:0;line-height:1.6;">' + escapeHtml(message) + '</p>',
        footerHtml:
          '<button type="button" class="btn btn-secondary" id="modalCancelAction">取消</button>' +
          '<button type="button" class="btn ' + (danger ? 'btn-danger' : 'btn-primary') + '" id="modalOkAction">' +
          escapeHtml(confirmLabel || '确认') +
          '</button>',
        onMount: function () {
          $('modalCancelAction').onclick = function () {
            closeModal();
            resolve(false);
          };
          $('modalOkAction').onclick = function () {
            closeModal();
            resolve(true);
          };
        }
      });
    });
  }

  function formatDuration(sec) {
    var s = Math.max(0, Math.floor(sec || 0));
    var m = Math.floor(s / 60);
    var rem = s % 60;
    return (m < 10 ? '0' : '') + m + ':' + (rem < 10 ? '0' : '') + rem;
  }

  function formatDate(ts) {
    if (!ts) return '-';
    var d = new Date(ts);
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    var hh = String(d.getHours()).padStart(2, '0');
    var mm = String(d.getMinutes()).padStart(2, '0');
    return y + '-' + m + '-' + day + ' ' + hh + ':' + mm;
  }

  function getSubjectById(id) {
    for (var i = 0; i < STATE.subjects.length; i++) {
      if (STATE.subjects[i].id === id) return STATE.subjects[i];
    }
    return null;
  }

  function getQuestionSubjectName(subjectId) {
    var sub = getSubjectById(subjectId);
    return sub ? sub.name : '未分类科目';
  }

  function formatAnswerDisplay(q) {
    if (!q) return '';
    if (q.type === 'boolean') {
      return Array.isArray(q.answer) && q.answer[0] === 'A' ? '正确' : '错误';
    }
    if (q.type === 'short') {
      return String(q.answer || '');
    }
    if (Array.isArray(q.answer)) {
      return q.answer.join(', ');
    }
    return String(q.answer || '');
  }

  function applyTheme(theme) {
    var t = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
    var themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', t === 'dark' ? '#0b1017' : '#eff2f5');
    }
    var label = $('themeSwitchLabel');
    if (label) {
      label.textContent = t === 'dark' ? '浅色模式' : '深色模式';
    }
    var iconSvg =
      t === 'dark'
        ? '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>'
        : '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
    var mobileBtn = $('mobileThemeBtn');
    if (mobileBtn) mobileBtn.innerHTML = iconSvg;
    var desktopIcon = document.querySelector('#desktopThemeBtn .theme-switch-icon');
    if (desktopIcon) desktopIcon.innerHTML = iconSvg;
  }

  function reloadData() {
    return Promise.all([
      Storage.getSubjects(),
      Storage.getQuestions(),
      Storage.getSessions(),
      Storage.getSettings()
    ]).then(function (res) {
      STATE.subjects = res[0];
      STATE.questions = res[1];
      STATE.sessions = res[2];
      STATE.settings = res[3];
      if (STATE.settings && STATE.settings.practiceFontSize) {
        STATE.practiceFontSize = STATE.settings.practiceFontSize;
      }
      if (STATE.settings && typeof STATE.settings.practiceAutoNext === 'boolean') {
        STATE.practiceAutoNext = STATE.settings.practiceAutoNext;
      }
      if (!STATE.importTargetSubjectId && STATE.subjects.length) {
        STATE.importTargetSubjectId = STATE.subjects[0].id;
      }
      renderSidebarSubjects();
    });
  }

  var SAMPLE_SUBJECT_IDS = ['sub_cs_basics', 'sub_english_grammar', 'sub_world_history'];

  function cleanupSampleSubjectsIfNeeded() {
    return Storage.getSettings().then(function (currentSettings) {
      if (currentSettings && currentSettings.sampleCleanedV1) {
        return false;
      }

      var sampleSet = {};
      SAMPLE_SUBJECT_IDS.forEach(function (id) { sampleSet[id] = true; });

      return Promise.all([
        Storage.getSubjects(),
        Storage.getQuestions()
      ]).then(function (res) {
        var subs = res[0] || [];
        var qs = res[1] || [];
        var subsToDelete = subs.filter(function (s) { return Boolean(sampleSet[s.id]); });
        var orphanQIds = qs
          .filter(function (q) { return Boolean(sampleSet[q.subjectId]); })
          .map(function (q) { return q.id; });

        return Promise.all(
          subsToDelete.map(function (s) { return Storage.deleteSubject(s.id); })
        )
          .then(function () {
            return orphanQIds.length ? Storage.bulkDeleteQuestions(orphanQIds) : Promise.resolve();
          })
          .then(function () {
            var nextSettings = Object.assign({}, currentSettings || STATE.settings, {
              seeded: true,
              sampleCleanedV1: true
            });
            return Storage.saveSettings(nextSettings);
          })
          .then(reloadData)
          .then(function () {
            if (sampleSet[STATE.importTargetSubjectId]) {
              STATE.importTargetSubjectId = STATE.subjects.length ? STATE.subjects[0].id : '';
            }
            if (sampleSet[STATE.bankSubjectId]) {
              STATE.bankSubjectId = 'all';
            }
            return subsToDelete.length > 0 || orphanQIds.length > 0;
          });
      });
    });
  }

  function normalizeCompareText(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/[\s，。、；：！？,.;:!?'"“”‘’（）()\[\]【】《》<>+\-—_]/g, '');
  }

  function buildQuestionDedupKey(q) {
    var stem = normalizeCompareText(q && q.stem);
    var opts = ((q && q.options) || [])
      .map(function (o) { return normalizeCompareText(o && o.text); })
      .sort()
      .join('|');
    return stem + '||' + opts;
  }

  function syncBuiltinPacksIfNeeded(forceMerge) {
    var packs = StudyApp.BuiltinPacks || [];
    if (!packs.length) return Promise.resolve(0);

    return Promise.all([
      Storage.getSubjects(),
      Storage.getQuestions(),
      Storage.getSettings()
    ]).then(function (res) {
      var existingSubjects = res[0] || [];
      var existingQuestions = res[1] || [];
      var currentSettings = res[2] || STATE.settings || {};
      var importedMap = Object.assign({}, currentSettings.importedPacks || {});

      var pending = packs.filter(function (pack) {
        return forceMerge || !importedMap[pack.id];
      });
      if (!pending.length) return 0;

      var existingById = {};
      var existingKeyBySubject = {};
      existingQuestions.forEach(function (q) {
        existingById[q.id] = q;
        if (!existingKeyBySubject[q.subjectId]) existingKeyBySubject[q.subjectId] = {};
        existingKeyBySubject[q.subjectId][buildQuestionDedupKey(q)] = true;
      });

      var chain = Promise.resolve(0);
      pending.forEach(function (pack) {
        chain = chain.then(function (accCount) {
          var subjectIdMap = {};
          var newSubjects = [];

          (pack.subjects || []).forEach(function (packSub) {
            var packName = String(packSub.name || '').trim();
            var matched = null;
            for (var i = 0; i < existingSubjects.length; i++) {
              if (existingSubjects[i].id === packSub.id) {
                matched = existingSubjects[i];
                break;
              }
            }
            if (!matched && packName) {
              for (var j = 0; j < existingSubjects.length; j++) {
                if (String(existingSubjects[j].name || '').trim() === packName) {
                  matched = existingSubjects[j];
                  break;
                }
              }
            }

            if (matched) {
              subjectIdMap[packSub.id] = matched.id;
              if (
                packSub.description &&
                matched.description !== packSub.description &&
                (matched.description === '金融科技第一章至第七章完整题库（支持按章节标签筛选抽题）' ||
                 matched.description === '金融科技第一章至第八章完整题库（支持按章节标签筛选抽题）' ||
                 matched.description === '金融科技第一章至第九章完整题库（支持按章节标签筛选抽题）' ||
                 matched.description === '金融市场学完整题库（涵盖金融市场概述、金融工具、货币市场、债券市场、股票市场、投资基金市场与外汇市场，支持按专题筛选抽题）' ||
                 !matched.description)
              ) {
                matched.description = packSub.description;
                newSubjects.push(matched);
              }
            } else {
              subjectIdMap[packSub.id] = packSub.id;
              existingSubjects.push(packSub);
              newSubjects.push(packSub);
            }
          });

          var targetSubjectSet = {};
          Object.keys(subjectIdMap).forEach(function (k) {
            targetSubjectSet[subjectIdMap[k]] = true;
          });
          var obsoleteIds = [];
          if (pack.obsoleteQuestionIdPattern) {
            var obsoleteRe = new RegExp(pack.obsoleteQuestionIdPattern);
            Object.keys(existingById).forEach(function (existingId) {
              var oldQ = existingById[existingId];
              if (oldQ && targetSubjectSet[oldQ.subjectId] && obsoleteRe.test(existingId)) {
                obsoleteIds.push(existingId);
                if (existingKeyBySubject[oldQ.subjectId]) {
                  delete existingKeyBySubject[oldQ.subjectId][buildQuestionDedupKey(oldQ)];
                }
                delete existingById[existingId];
              }
            });
          }

          var toSave = [];
          var addedCount = 0;
          (pack.questions || []).forEach(function (q) {
            var targetSubId = subjectIdMap[q.subjectId] || q.subjectId;
            if (!existingKeyBySubject[targetSubId]) existingKeyBySubject[targetSubId] = {};
            var dedupKey = buildQuestionDedupKey(q);
            var existingQ = existingById[q.id];
            if (existingQ) {
              var changed =
                existingQ.type !== q.type ||
                existingQ.stem !== q.stem ||
                JSON.stringify(existingQ.options || []) !== JSON.stringify(q.options || []) ||
                JSON.stringify(existingQ.answer) !== JSON.stringify(q.answer) ||
                JSON.stringify(existingQ.tags || []) !== JSON.stringify(q.tags || []) ||
                (q.explanation && String(existingQ.explanation || '') !== String(q.explanation || ''));
              if (changed) {
                var updated = Object.assign({}, existingQ, {
                  type: q.type,
                  stem: q.stem,
                  options: q.options,
                  answer: q.answer,
                  tags: q.tags,
                  explanation: q.explanation ? q.explanation : (existingQ.explanation || '')
                });
                existingById[q.id] = updated;
                existingKeyBySubject[targetSubId][dedupKey] = true;
                toSave.push(updated);
              }
              return;
            }
            if (existingKeyBySubject[targetSubId][dedupKey]) {
              return;
            }
            var created = Object.assign({}, q, { subjectId: targetSubId });
            existingById[q.id] = created;
            existingKeyBySubject[targetSubId][dedupKey] = true;
            toSave.push(created);
            addedCount += 1;
          });

          return Promise.all(newSubjects.map(function (s) { return Storage.saveSubject(s); }))
            .then(function () {
              return obsoleteIds.length ? Storage.bulkDeleteQuestions(obsoleteIds) : null;
            })
            .then(function () {
              return toSave.length ? Storage.bulkSaveQuestions(toSave) : [];
            })
            .then(function () {
              importedMap[pack.id] = true;
              return accCount + addedCount;
            });
        });
      });

      return chain.then(function (totalAdded) {
        var nextSettings = Object.assign({}, currentSettings, { importedPacks: importedMap });
        return Storage.saveSettings(nextSettings).then(reloadData).then(function () {
          return totalAdded;
        });
      });
    });
  }

  var VIEW_TITLES = {
    dashboard: '学习总览',
    practice: '随机抽题练习',
    bank: '科目与题库',
    import: '导入与备份',
    mistakes: '错题与收藏'
  };

  function setNavActive(viewName) {
    var items = document.querySelectorAll('.nav-item');
    items.forEach(function (btn) {
      if (btn.getAttribute('data-view') === viewName) {
        btn.classList.add('active');
        btn.setAttribute('aria-current', 'page');
      } else {
        btn.classList.remove('active');
        btn.removeAttribute('aria-current');
      }
    });
    var topTitle = $('topbarViewTitle');
    if (topTitle) {
      topTitle.textContent = VIEW_TITLES[viewName] || '智学题库';
    }
  }

  function renderSidebarSubjects() {
    var container = $('sidebarSubjects');
    if (!container) return;
    if (!STATE.subjects || !STATE.subjects.length) {
      container.innerHTML = '<div class="sidebar-empty-hint">暂无科目</div>';
      return;
    }
    container.innerHTML = STATE.subjects
      .map(function (sub) {
        var count = STATE.questions.filter(function (q) { return q.subjectId === sub.id; }).length;
        var isActive = STATE.view === 'bank' && STATE.bankSubjectId === sub.id;
        return (
          '<button type="button" class="sidebar-sub-item' + (isActive ? ' active' : '') + '" data-sidebar-sub="' + escapeHtml(sub.id) + '">' +
          '  <span class="sidebar-sub-icon" aria-hidden="true">' + escapeHtml(sub.icon || '📘') + '</span>' +
          '  <span class="sidebar-sub-name">' + escapeHtml(sub.name) + '</span>' +
          '  <span class="sidebar-sub-count">' + count + '</span>' +
          '</button>'
        );
      })
      .join('');

    container.querySelectorAll('.sidebar-sub-item').forEach(function (btn) {
      btn.onclick = function () {
        STATE.bankSubjectId = btn.getAttribute('data-sidebar-sub');
        STATE.bankTag = 'all';
        navigateTo('bank');
      };
    });
  }

  function closeMobileDrawer() {
    var sidebar = $('sidebar');
    var backdrop = $('sidebarBackdrop');
    if (sidebar) sidebar.classList.remove('open');
    if (backdrop) backdrop.classList.remove('open');
  }

  function clearAutoNextTimer() {
    if (STATE.autoNextTimerId) {
      clearTimeout(STATE.autoNextTimerId);
      STATE.autoNextTimerId = null;
    }
  }

  function exitFocusMode() {
    STATE.practiceFocusMode = false;
    if (typeof document !== 'undefined' && document.body && document.body.classList) {
      document.body.classList.remove('focus-mode');
    }
  }

  function stopPracticeTimer() {
    if (STATE.practiceTimerId) {
      clearInterval(STATE.practiceTimerId);
      STATE.practiceTimerId = null;
    }
    clearAutoNextTimer();
  }

  function navigateTo(viewName) {
    if (STATE.view === 'practice' && STATE.practicePhase === 'running' && viewName !== 'practice') {
      stopPracticeTimer();
      exitFocusMode();
    } else if (viewName !== 'practice') {
      exitFocusMode();
    }
    STATE.view = viewName;
    setNavActive(viewName);
    closeMobileDrawer();
    renderCurrentView();
  }

  function renderCurrentView() {
    renderSidebarSubjects();
    var main = $('mainContent');
    if (!main) return;
    if (STATE.view === 'dashboard') {
      renderDashboard(main);
    } else if (STATE.view === 'practice') {
      renderPractice(main);
    } else if (STATE.view === 'bank') {
      renderBank(main);
    } else if (STATE.view === 'import') {
      renderImport(main);
    } else if (STATE.view === 'mistakes') {
      renderMistakes(main);
    }
  }

  // =========================================================================
  // 1. 学习总览 (Dashboard & Study Analytics)
  // =========================================================================
  function localDateKey(ts) {
    var d = new Date(ts || Date.now());
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function computeStudyActivity() {
    var todayStr = localDateKey(Date.now());
    var activeDays = {};
    var todaySessionTotal = 0;
    var todayQuestionsTouched = 0;

    (STATE.sessions || []).forEach(function (ses) {
      if (!ses || !ses.finishedAt) return;
      var k = localDateKey(ses.finishedAt);
      activeDays[k] = true;
      if (k === todayStr) {
        todaySessionTotal += Number(ses.total) || 0;
      }
    });

    (STATE.questions || []).forEach(function (q) {
      var ts = q && q.stats && q.stats.lastPracticedAt;
      if (ts) {
        var k = localDateKey(ts);
        activeDays[k] = true;
        if (k === todayStr) {
          todayQuestionsTouched += 1;
        }
      }
    });

    var streakDays = 0;
    var cursor = new Date();
    cursor.setHours(12, 0, 0, 0);
    if (!activeDays[localDateKey(cursor.getTime())]) {
      cursor.setDate(cursor.getDate() - 1);
    }
    while (activeDays[localDateKey(cursor.getTime())]) {
      streakDays += 1;
      cursor.setDate(cursor.getDate() - 1);
    }

    return {
      todayCount: Math.max(todaySessionTotal, todayQuestionsTouched),
      streakDays: streakDays
    };
  }

  function computeWeakChapters(limit) {
    var buckets = {};
    (STATE.questions || []).forEach(function (q) {
      if (!q || !Array.isArray(q.tags) || !q.tags.length) return;
      var st = q.stats || {};
      var sub = getSubjectById(q.subjectId);
      var subName = sub ? sub.name : getQuestionSubjectName(q.subjectId);
      var subColor = (sub && sub.color) || '#1b4fd8';

      q.tags.forEach(function (tag) {
        var key = q.subjectId + '||' + tag;
        if (!buckets[key]) {
          buckets[key] = {
            subjectId: q.subjectId,
            subjectName: subName,
            color: subColor,
            tag: tag,
            count: 0,
            practiced: 0,
            wrong: 0,
            masterySum: 0
          };
        }
        var b = buckets[key];
        b.count += 1;
        b.masterySum += typeof st.mastery === 'number' ? st.mastery : 0;
        if ((st.attempts || 0) > 0) b.practiced += 1;
        if ((st.wrong || 0) > 0) b.wrong += st.wrong;
      });
    });

    var list = Object.keys(buckets)
      .map(function (k) {
        var b = buckets[k];
        return {
          subjectId: b.subjectId,
          subjectName: b.subjectName,
          color: b.color,
          tag: b.tag,
          count: b.count,
          practiced: b.practiced,
          wrong: b.wrong,
          avgMastery: b.count > 0 ? Math.round(b.masterySum / b.count) : 0
        };
      })
      .filter(function (item) {
        return item.wrong > 0 || (item.practiced > 0 && item.avgMastery < 75);
      });

    list.sort(function (a, b) {
      if ((b.wrong > 0) !== (a.wrong > 0)) return b.wrong > 0 ? 1 : -1;
      if (a.avgMastery !== b.avgMastery) return a.avgMastery - b.avgMastery;
      return b.wrong - a.wrong;
    });

    return list.slice(0, limit || 3);
  }

  function computeRecommendedPractice(wrongQCount) {
    if (!STATE.subjects.length || !STATE.questions.length) {
      return {
        empty: true,
        kicker: '开始备考',
        title: '创建或导入你的第一份题库',
        desc: '建立学习科目并导入选择题或判断题后，即可开始随机抽题与智能薄弱训练。',
        ctaLabel: '前往导入题库'
      };
    }

    if (wrongQCount >= 3) {
      return {
        subjectId: 'all',
        strategy: 'wrong',
        count: Math.min(10, wrongQCount),
        kicker: '错题清零建议',
        title: '专项复盘 ' + wrongQCount + ' 道待攻克错题',
        desc: '系统已汇总你历史答错的题目，建议先完成一轮 10 题错题专项巩固。',
        ctaLabel: '开始错题专项'
      };
    }

    var candidates = STATE.subjects
      .map(function (sub) {
        var qs = STATE.questions.filter(function (q) { return q.subjectId === sub.id; });
        var practiced = qs.filter(function (q) { return q.stats && q.stats.attempts > 0; }).length;
        var sumM = qs.reduce(function (acc, q) { return acc + ((q.stats && q.stats.mastery) || 0); }, 0);
        return {
          sub: sub,
          total: qs.length,
          unpracticed: qs.length - practiced,
          avgMastery: qs.length ? sumM / qs.length : 100
        };
      })
      .filter(function (c) { return c.total > 0; });

    candidates.sort(function (a, b) {
      if (a.avgMastery !== b.avgMastery) return a.avgMastery - b.avgMastery;
      return b.unpracticed - a.unpracticed;
    });

    var pick = candidates[0];
    return {
      subjectId: pick.sub.id,
      strategy: 'smart',
      count: Math.min(10, pick.total),
      kicker: '推荐下一轮练习',
      title: pick.sub.name + '：还有 ' + pick.unpracticed + ' 题未覆盖',
      desc: '按薄弱优先策略随机抽取 10 题，未练过与掌握度偏低的题目将优先出现。',
      ctaLabel: '开始 ' + pick.sub.name + ' 10 题'
    };
  }

  function startChapterPractice(subjectId, tag) {
    var sid = subjectId || 'all';
    var nextTag = tag || 'all';
    if (sid !== 'all') {
      STATE.practiceConfig.scopeMode = 'custom';
      STATE.practiceConfig.subjectScopes = {};
      STATE.practiceConfig.subjectScopes[sid] = nextTag !== 'all' ? [nextTag] : 'all';
      STATE.practiceExpandedSubjects = {};
      STATE.practiceExpandedSubjects[sid] = true;
    } else {
      STATE.practiceConfig.scopeMode = 'all';
      STATE.practiceConfig.subjectScopes = {};
    }
    syncLegacyPracticeScopeFields(STATE.practiceConfig);
    STATE.practiceConfig.strategy = 'smart';
    STATE.practiceConfig.types = ['single', 'multiple', 'boolean', 'short'];
    STATE.practiceConfig.count = '10';
    beginPracticeSession(STATE.practiceConfig);
  }

  function renderDashboard(container) {
    var totalQ = STATE.questions.length;
    var practicedQ = 0;
    var totalAttempts = 0;
    var totalCorrect = 0;
    var wrongQCount = 0;

    STATE.questions.forEach(function (q) {
      var st = q.stats || {};
      if (st.attempts > 0) practicedQ += 1;
      totalAttempts += st.attempts || 0;
      totalCorrect += st.correct || 0;
      if (st.wrong > 0) wrongQCount += 1;
    });

    var coveragePct = totalQ > 0 ? Math.round((practicedQ / totalQ) * 100) : 0;
    var accuracyPct = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;
    var activity = computeStudyActivity();
    var rec = computeRecommendedPractice(wrongQCount);
    var weakChapters = computeWeakChapters(3);

    var heroHtml =
      '<section class="study-hero" aria-label="今日备考焦点台">' +
      '  <div class="hero-focus-pane">' +
      '    <div>' +
      '      <div class="hero-context-line">' + escapeHtml(rec.kicker) + '</div>' +
      '      <h1 class="hero-title">' + escapeHtml(rec.title) + '</h1>' +
      '      <p class="hero-desc">' + escapeHtml(rec.desc) + '</p>' +
      '    </div>' +
      '    <div class="hero-cta-row">' +
      '      <button type="button" class="btn btn-primary btn-lg" id="dashHeroStartBtn">' + escapeHtml(rec.ctaLabel) + '</button>' +
      (wrongQCount > 0 && rec.strategy !== 'wrong'
        ? '<button type="button" class="btn btn-secondary" id="dashHeroWrongBtn">错题专项 (' + wrongQCount + ')</button>'
        : '<button type="button" class="btn btn-secondary" id="dashStartRandomBtn">全科随机抽题</button>') +
      '      <button type="button" class="btn btn-secondary" id="dashHeroExamBtn">模拟测验</button>' +
      '    </div>' +
      '  </div>' +
      '  <div class="hero-ledger-pane">' +
      '    <div>' +
      '      <div class="hero-ledger-head">' +
      '        <span class="hero-ledger-label">总题库覆盖进度</span>' +
      '        <span class="hero-ledger-pct">' + coveragePct + '%</span>' +
      '      </div>' +
      '      <div class="hero-ledger-track"><div class="hero-ledger-fill" style="width:' + coveragePct + '%"></div></div>' +
      '    </div>' +
      '    <div class="hero-ledger-metrics">' +
      '      <div><div class="ledger-metric-label">题库总题数</div><div class="ledger-metric-val">' + totalQ + '</div></div>' +
      '      <div><div class="ledger-metric-label">已覆盖题目</div><div class="ledger-metric-val">' + practicedQ + '</div></div>' +
      '      <div><div class="ledger-metric-label">历史正确率</div><div class="ledger-metric-val">' + accuracyPct + '%</div></div>' +
      '      <div><div class="ledger-metric-label">待攻克错题</div><div class="ledger-metric-val" style="color:' + (wrongQCount ? 'var(--danger)' : 'var(--success)') + '">' + wrongQCount + '</div></div>' +
      '    </div>' +
      '    <div class="hero-ledger-streak">' +
      '      <span>今日已刷 <strong>' + activity.todayCount + '</strong> 题</span>' +
      '      <span>连续学习 <strong>' + activity.streakDays + '</strong> 天</span>' +
      '    </div>' +
      '  </div>' +
      '</section>';

    var subjectsHtml = '';
    if (STATE.subjects.length === 0) {
      subjectsHtml =
        '<div class="card empty-state">' +
        '<h3>还没有创建任何科目</h3>' +
        '<p>创建一个科目，然后导入你的题库即可开始随机抽题练习。</p>' +
        '<button type="button" class="btn btn-primary" id="dashCreateSubBtn">新建科目</button>' +
        '</div>';
    } else {
      subjectsHtml = '<div class="subjects-grid">';
      STATE.subjects.forEach(function (sub) {
        var qs = STATE.questions.filter(function (q) { return q.subjectId === sub.id; });
        var subMastery = 0;
        var subPracticed = 0;
        if (qs.length > 0) {
          var sum = 0;
          qs.forEach(function (q) {
            sum += (q.stats && q.stats.mastery) || 0;
            if (q.stats && q.stats.attempts > 0) subPracticed += 1;
          });
          subMastery = Math.round(sum / qs.length);
        }

        var tags = collectTagsForSubject(sub.id);
        var chapterChipsHtml = '';
        if (tags.length > 0) {
          chapterChipsHtml = '<div class="chapter-chip-row">';
          tags.slice(0, 4).forEach(function (tag) {
            var tagCnt = qs.filter(function (q) { return Array.isArray(q.tags) && q.tags.indexOf(tag) !== -1; }).length;
            chapterChipsHtml +=
              '<button type="button" class="chapter-chip dash-chapter-btn" data-sub="' + escapeHtml(sub.id) + '" data-tag="' + escapeHtml(tag) + '" title="点击直接抽取该章节题目">' +
              '  <span>' + escapeHtml(tag) + '</span>' +
              '  <span class="chapter-chip-count">' + tagCnt + '</span>' +
              '</button>';
          });
          if (tags.length > 4) {
            chapterChipsHtml +=
              '<button type="button" class="chapter-chip dash-manage-sub" data-sub="' + escapeHtml(sub.id) + '">+' + (tags.length - 4) + ' 章</button>';
          }
          chapterChipsHtml += '</div>';
        }

        var subAccent = escapeHtml(sub.color || '#1b4fd8');
        subjectsHtml +=
          '<div class="subject-card" style="--sub-accent:' + subAccent + '">' +
          '  <div class="subject-top">' +
          '    <div class="subject-badge-icon" style="background:' + subAccent + '">' + escapeHtml(sub.icon || '📘') + '</div>' +
          '    <div class="subject-meta">' +
          '      <h3 class="subject-title">' + escapeHtml(sub.name) + '</h3>' +
          '      <p class="subject-desc">' + escapeHtml(sub.description || '暂无科目简介') + '</p>' +
          '    </div>' +
          '    <span class="badge">' + qs.length + ' 题</span>' +
          '  </div>' +
          '  <div class="progress-wrap">' +
          '    <div class="progress-meta"><span>已覆盖 ' + subPracticed + '/' + qs.length + '</span><strong>掌握度 ' + subMastery + '%</strong></div>' +
          '    <div class="progress-track"><div class="progress-fill" style="width:' + subMastery + '%;background:' + subAccent + '"></div></div>' +
          '  </div>' +
          chapterChipsHtml +
          '  <div class="subject-actions">' +
          '    <button type="button" class="btn btn-secondary btn-sm dash-quick-quiz" data-sub="' + escapeHtml(sub.id) + '">抽 10 题</button>' +
          '    <button type="button" class="btn btn-outline btn-sm dash-manage-sub" data-sub="' + escapeHtml(sub.id) + '">浏览与背题</button>' +
          '  </div>' +
          '</div>';
      });
      subjectsHtml += '</div>';
    }

    var weaknessHtml = '';
    if (weakChapters.length > 0) {
      weaknessHtml =
        '<div class="weakness-section">' +
        '  <div class="section-title"><span>薄弱章节诊断</span><span style="font-size:12.5px;font-weight:500;color:var(--text-muted);">按错题频次与低掌握度排序</span></div>' +
        '  <div class="weakness-grid">' +
        weakChapters
          .map(function (w) {
            return (
              '<div class="weakness-card">' +
              '  <div>' +
              '    <div class="weakness-sub">' + escapeHtml(w.subjectName) + '</div>' +
              '    <div class="weakness-tag" title="' + escapeHtml(w.tag) + '">' + escapeHtml(w.tag) + '</div>' +
              '  </div>' +
              '  <div class="weakness-foot">' +
              '    <span style="color:var(--text-secondary);">掌握度 <strong>' + w.avgMastery + '%</strong>' + (w.wrong > 0 ? ' / 错 ' + w.wrong + ' 次' : '') + '</span>' +
              '    <button type="button" class="btn btn-secondary btn-sm dash-chapter-btn" data-sub="' + escapeHtml(w.subjectId) + '" data-tag="' + escapeHtml(w.tag) + '">专项攻克</button>' +
              '  </div>' +
              '</div>'
            );
          })
          .join('') +
        '  </div>' +
        '</div>';
    }

    var sessionsHtml = '';
    if (STATE.sessions.length === 0) {
      sessionsHtml = '<div class="empty-state" style="padding:22px 10px;"><p style="margin:0;">暂无练习记录，点击上方按钮开始你的第一轮刷题。</p></div>';
    } else {
      sessionsHtml =
        '<div class="preview-table-wrap"><table class="data-table"><thead><tr>' +
        '<th>练习时间</th><th>科目</th><th>策略</th><th>题数</th><th>正确率</th><th>用时</th>' +
        '</tr></thead><tbody>';
      STATE.sessions.slice(0, 8).forEach(function (ses) {
        sessionsHtml +=
          '<tr>' +
          '<td>' + escapeHtml(formatDate(ses.finishedAt)) + '</td>' +
          '<td>' + escapeHtml(ses.subjectName || '全科混合') + '</td>' +
          '<td><span class="badge">' + escapeHtml(ses.strategyLabel || '随机抽题') + '</span></td>' +
          '<td>' + ses.correct + ' / ' + ses.total + '</td>' +
          '<td><strong style="color:' + (ses.accuracy >= 70 ? 'var(--success)' : 'var(--warning)') + '">' + ses.accuracy + '%</strong></td>' +
          '<td>' + escapeHtml(formatDuration(ses.durationSec)) + '</td>' +
          '</tr>';
      });
      sessionsHtml += '</tbody></table></div>';
    }

    container.innerHTML =
      heroHtml +
      '<div class="section-title">' +
      '  <span>学科进度矩阵</span>' +
      '  <div style="display:flex;gap:8px;flex-wrap:wrap;">' +
      '    <button type="button" class="btn btn-outline btn-sm" id="dashImportBtn">导入题库</button>' +
      '    <button type="button" class="btn btn-secondary btn-sm" id="dashNewSubjectBtn">+ 新建科目</button>' +
      '  </div>' +
      '</div>' +
      subjectsHtml +
      weaknessHtml +
      '<div class="card">' +
      '  <div class="section-title" style="margin-bottom:10px;"><span>最近练习记录</span></div>' +
      sessionsHtml +
      '</div>';

    var heroStartBtn = $('dashHeroStartBtn');
    if (heroStartBtn) {
      heroStartBtn.onclick = function () {
        if (rec.empty) navigateTo('import');
        else startQuickPractice(rec.subjectId, rec.strategy, rec.count);
      };
    }
    var heroWrongBtn = $('dashHeroWrongBtn');
    if (heroWrongBtn) {
      heroWrongBtn.onclick = function () {
        startQuickPractice('all', 'wrong', 10);
      };
    }
    var heroExamBtn = $('dashHeroExamBtn');
    if (heroExamBtn) {
      heroExamBtn.onclick = function () {
        STATE.practiceConfig.mode = 'exam';
        STATE.practicePhase = 'setup';
        navigateTo('practice');
      };
    }
    $('dashImportBtn').onclick = function () { navigateTo('import'); };
    var startRandBtn = $('dashStartRandomBtn');
    if (startRandBtn) {
      startRandBtn.onclick = function () {
        startQuickPractice('all', 'random', 10);
      };
    }
    var newSubBtn = $('dashNewSubjectBtn');
    if (newSubBtn) newSubBtn.onclick = function () { openSubjectModal(null); };
    var emptySubBtn = $('dashCreateSubBtn');
    if (emptySubBtn) emptySubBtn.onclick = function () { openSubjectModal(null); };

    container.querySelectorAll('.dash-quick-quiz').forEach(function (btn) {
      btn.onclick = function () {
        startQuickPractice(btn.getAttribute('data-sub'), 'smart', 10);
      };
    });
    container.querySelectorAll('.dash-manage-sub').forEach(function (btn) {
      btn.onclick = function () {
        STATE.bankSubjectId = btn.getAttribute('data-sub');
        STATE.bankTag = 'all';
        navigateTo('bank');
      };
    });
    container.querySelectorAll('.dash-chapter-btn').forEach(function (btn) {
      btn.onclick = function () {
        startChapterPractice(btn.getAttribute('data-sub'), btn.getAttribute('data-tag'));
      };
    });
  }

  function startQuickPractice(subjectId, strategy, count, customIds) {
    var sid = subjectId || 'all';
    if (customIds) {
      beginPracticeSession({
        scopeMode: 'all',
        subjectId: sid,
        strategy: strategy || 'random',
        questionIds: customIds,
        count: 'all',
        mode: STATE.practiceConfig.mode,
        shuffleOptions: STATE.practiceConfig.shuffleOptions
      });
      return;
    }

    if (sid !== 'all') {
      STATE.practiceConfig.scopeMode = 'custom';
      STATE.practiceConfig.subjectScopes = {};
      STATE.practiceConfig.subjectScopes[sid] = 'all';
      STATE.practiceExpandedSubjects = {};
      STATE.practiceExpandedSubjects[sid] = true;
    } else {
      STATE.practiceConfig.scopeMode = 'all';
      STATE.practiceConfig.subjectScopes = {};
    }
    syncLegacyPracticeScopeFields(STATE.practiceConfig);
    STATE.practiceConfig.strategy = strategy || 'random';
    STATE.practiceConfig.types = ['single', 'multiple', 'boolean', 'short'];
    STATE.practiceConfig.count = String(count || 10);
    beginPracticeSession(STATE.practiceConfig);
  }

  // =========================================================================
  // 2. 随机抽题练习 (Practice)
  // =========================================================================
  var STRATEGY_LABELS = {
    random: '随机抽题',
    smart: '智能薄弱优先',
    wrong: '错题专项抽测',
    starred: '收藏夹抽测',
    sequential: '顺序刷题'
  };

  var CHINESE_DIGITS = {
    '零': 0, '〇': 0, '一': 1, '二': 2, '两': 2, '三': 3, '四': 4,
    '五': 5, '六': 6, '七': 7, '八': 8, '九': 9
  };

  function chineseNumToInt(str) {
    if (/^\d+$/.test(str)) return Number(str);
    if (str === '十') return 10;
    if (str.length === 2 && str[0] === '十' && CHINESE_DIGITS[str[1]] != null) {
      return 10 + CHINESE_DIGITS[str[1]];
    }
    if (str.length === 2 && str[1] === '十' && CHINESE_DIGITS[str[0]] != null) {
      return CHINESE_DIGITS[str[0]] * 10;
    }
    if (str.length === 3 && str[1] === '十' && CHINESE_DIGITS[str[0]] != null && CHINESE_DIGITS[str[2]] != null) {
      return CHINESE_DIGITS[str[0]] * 10 + CHINESE_DIGITS[str[2]];
    }
    if (str.length === 1 && CHINESE_DIGITS[str] != null) {
      return CHINESE_DIGITS[str];
    }
    return null;
  }

  function sortTagsNaturally(tags) {
    return (tags || []).slice().sort(function (a, b) {
      var ma = String(a).match(/^第([一二三四五六七八九十零〇两\d]+)章/);
      var mb = String(b).match(/^第([一二三四五六七八九十零〇两\d]+)章/);
      if (ma && mb) {
        var na = chineseNumToInt(ma[1]);
        var nb = chineseNumToInt(mb[1]);
        if (na != null && nb != null && na !== nb) return na - nb;
      } else if (ma) {
        return -1;
      } else if (mb) {
        return 1;
      }
      return String(a).localeCompare(String(b), 'zh-CN');
    });
  }

  function collectTagsForSubject(subjectId) {
    var tagSet = {};
    STATE.questions.forEach(function (q) {
      if (subjectId === 'all' || q.subjectId === subjectId) {
        (q.tags || []).forEach(function (t) { tagSet[t] = true; });
      }
    });
    return sortTagsNaturally(Object.keys(tagSet));
  }

  function collectSubjectChapterMeta(subjectId) {
    var total = 0;
    var tagCounts = {};
    var untaggedCount = 0;
    STATE.questions.forEach(function (q) {
      if (q.subjectId !== subjectId) return;
      total += 1;
      var qTags = Array.isArray(q.tags) ? q.tags.filter(function (t) { return Boolean(t); }) : [];
      if (qTags.length === 0) {
        untaggedCount += 1;
      } else {
        var seen = {};
        qTags.forEach(function (t) {
          if (seen[t]) return;
          seen[t] = true;
          tagCounts[t] = (tagCounts[t] || 0) + 1;
        });
      }
    });
    var sortedTags = sortTagsNaturally(Object.keys(tagCounts));
    var tags = sortedTags.map(function (t) {
      return { key: t, label: t, count: tagCounts[t] };
    });
    var allKeys = sortedTags.concat(untaggedCount > 0 ? [Engine.UNTAGGED_KEY] : []);
    return {
      total: total,
      tags: tags,
      untaggedCount: untaggedCount,
      allKeys: allKeys
    };
  }

  function syncLegacyPracticeScopeFields(cfg) {
    if (!cfg) return;
    if (cfg.scopeMode !== 'custom') {
      cfg.subjectId = 'all';
      cfg.tag = 'all';
      return;
    }
    var scopes = cfg.subjectScopes && typeof cfg.subjectScopes === 'object' ? cfg.subjectScopes : {};
    var subIds = Object.keys(scopes).filter(function (id) {
      var sc = scopes[id];
      return sc === 'all' || (Array.isArray(sc) && sc.length > 0);
    });
    if (subIds.length === 1) {
      var onlyId = subIds[0];
      var onlyScope = scopes[onlyId];
      cfg.subjectId = onlyId;
      if (Array.isArray(onlyScope) && onlyScope.length === 1 && onlyScope[0] !== Engine.UNTAGGED_KEY) {
        cfg.tag = onlyScope[0];
      } else {
        cfg.tag = 'all';
      }
    } else {
      cfg.subjectId = 'all';
      cfg.tag = 'all';
    }
  }

  function sanitizePracticeScopes(cfg) {
    if (!cfg) return;
    if (cfg.scopeMode !== 'all' && cfg.scopeMode !== 'custom') {
      cfg.scopeMode = 'all';
    }
    if (!cfg.subjectScopes || typeof cfg.subjectScopes !== 'object' || Array.isArray(cfg.subjectScopes)) {
      cfg.subjectScopes = {};
    }
    var validSubSet = {};
    STATE.subjects.forEach(function (s) { validSubSet[s.id] = true; });
    Object.keys(cfg.subjectScopes).forEach(function (subId) {
      if (!validSubSet[subId]) {
        delete cfg.subjectScopes[subId];
        return;
      }
      var scope = cfg.subjectScopes[subId];
      var meta = collectSubjectChapterMeta(subId);
      if (meta.total === 0) {
        delete cfg.subjectScopes[subId];
        return;
      }
      if (scope === 'all') return;
      if (!Array.isArray(scope)) {
        delete cfg.subjectScopes[subId];
        return;
      }
      var allowed = {};
      meta.allKeys.forEach(function (k) { allowed[k] = true; });
      var seen = {};
      var cleaned = [];
      meta.allKeys.forEach(function (k) {
        if (scope.indexOf(k) !== -1 && allowed[k] && !seen[k]) {
          seen[k] = true;
          cleaned.push(k);
        }
      });
      if (cleaned.length === 0) {
        delete cfg.subjectScopes[subId];
      } else if (meta.allKeys.length > 0 && cleaned.length === meta.allKeys.length) {
        cfg.subjectScopes[subId] = 'all';
      } else {
        cfg.subjectScopes[subId] = cleaned;
      }
    });
    syncLegacyPracticeScopeFields(cfg);
  }

  function countSubjectScopeQuestions(subjectId, scope) {
    if (!scope) return 0;
    var map = {};
    map[subjectId] = scope;
    return Engine.filterQuestions(STATE.questions, {
      scopeMode: 'custom',
      subjectScopes: map
    }).length;
  }

  function toggleSubjectWholeScope(cfg, subjectId) {
    if (cfg.scopeMode === 'all') {
      cfg.scopeMode = 'custom';
      cfg.subjectScopes = {};
      cfg.subjectScopes[subjectId] = 'all';
    } else {
      if (!cfg.subjectScopes || typeof cfg.subjectScopes !== 'object') {
        cfg.subjectScopes = {};
      }
      if (cfg.subjectScopes[subjectId] === 'all') {
        delete cfg.subjectScopes[subjectId];
      } else {
        cfg.subjectScopes[subjectId] = 'all';
      }
    }
    syncLegacyPracticeScopeFields(cfg);
  }

  function toggleChapterScope(cfg, subjectId, tagKey) {
    var meta = collectSubjectChapterMeta(subjectId);
    if (meta.allKeys.indexOf(tagKey) === -1) return;

    if (cfg.scopeMode === 'all') {
      cfg.scopeMode = 'custom';
      cfg.subjectScopes = {};
      cfg.subjectScopes[subjectId] = (meta.allKeys.length === 1 && meta.allKeys[0] === tagKey) ? 'all' : [tagKey];
    } else {
      if (!cfg.subjectScopes || typeof cfg.subjectScopes !== 'object') {
        cfg.subjectScopes = {};
      }
      var cur = cfg.subjectScopes[subjectId];
      var selected = cur === 'all' ? meta.allKeys.slice() : (Array.isArray(cur) ? cur.slice() : []);
      var idx = selected.indexOf(tagKey);
      if (idx === -1) selected.push(tagKey);
      else selected.splice(idx, 1);

      if (selected.length === 0) {
        delete cfg.subjectScopes[subjectId];
      } else {
        var ordered = meta.allKeys.filter(function (k) { return selected.indexOf(k) !== -1; });
        if (ordered.length === 0) {
          delete cfg.subjectScopes[subjectId];
        } else if (ordered.length === meta.allKeys.length) {
          cfg.subjectScopes[subjectId] = 'all';
        } else {
          cfg.subjectScopes[subjectId] = ordered;
        }
      }
    }
    syncLegacyPracticeScopeFields(cfg);
  }

  function invertSubjectScope(cfg, subjectId) {
    var meta = collectSubjectChapterMeta(subjectId);
    if (!meta.allKeys.length) return;
    if (cfg.scopeMode === 'all') {
      cfg.scopeMode = 'custom';
      cfg.subjectScopes = {};
      cfg.subjectScopes[subjectId] = 'all';
    } else {
      if (!cfg.subjectScopes || typeof cfg.subjectScopes !== 'object') {
        cfg.subjectScopes = {};
      }
      var cur = cfg.subjectScopes[subjectId];
      var curArr = cur === 'all' ? meta.allKeys : (Array.isArray(cur) ? cur : []);
      var inverted = meta.allKeys.filter(function (k) { return curArr.indexOf(k) === -1; });
      if (inverted.length === 0) {
        delete cfg.subjectScopes[subjectId];
      } else if (inverted.length === meta.allKeys.length) {
        cfg.subjectScopes[subjectId] = 'all';
      } else {
        cfg.subjectScopes[subjectId] = inverted;
      }
    }
    syncLegacyPracticeScopeFields(cfg);
  }

  function describePracticeScope(rawCfg) {
    var cfg = rawCfg || {};
    if (cfg.subjectName) {
      return {
        subjectId: cfg.subjectId || 'all',
        subjectName: cfg.subjectName
      };
    }

    var hasScopesObj = cfg.subjectScopes && typeof cfg.subjectScopes === 'object';
    var useScopes =
      !cfg.questionIds &&
      (cfg.scopeMode === 'custom' ||
        (hasScopesObj && cfg.scopeMode !== 'all' && Object.keys(cfg.subjectScopes).length > 0));

    if (useScopes) {
      var scopes = hasScopesObj ? cfg.subjectScopes : {};
      var subIds = [];
      var seenSub = {};
      STATE.subjects.forEach(function (s) {
        var sc = scopes[s.id];
        if (sc === 'all' || (Array.isArray(sc) && sc.length > 0)) {
          subIds.push(s.id);
          seenSub[s.id] = true;
        }
      });
      Object.keys(scopes).forEach(function (id) {
        if (seenSub[id]) return;
        var sc = scopes[id];
        if (sc === 'all' || (Array.isArray(sc) && sc.length > 0)) {
          subIds.push(id);
        }
      });

      if (subIds.length === 0) {
        return { subjectId: 'all', subjectName: '未选范围' };
      }

      if (subIds.length === 1) {
        var sid = subIds[0];
        var subName = getQuestionSubjectName(sid);
        var scope = scopes[sid];
        if (scope === 'all') {
          return { subjectId: sid, subjectName: subName };
        }
        var labels = scope.map(function (k) { return k === Engine.UNTAGGED_KEY ? '未分类' : k; });
        if (labels.length === 1) {
          return { subjectId: sid, subjectName: subName + ' · ' + labels[0] };
        }
        if (labels.length <= 3 && labels.every(function (l) { return l.length <= 6; })) {
          return { subjectId: sid, subjectName: subName + ' · ' + labels.join('/') };
        }
        return { subjectId: sid, subjectName: subName + '（已选 ' + labels.length + ' 章）' };
      }

      var nonEmptySubs = STATE.subjects.filter(function (s) {
        return STATE.questions.some(function (q) { return q.subjectId === s.id; });
      });
      var isFullAll = nonEmptySubs.length > 0 && nonEmptySubs.every(function (s) {
        return scopes[s.id] === 'all';
      });
      if (isFullAll) {
        return { subjectId: 'all', subjectName: '全科混合' };
      }

      if (subIds.length === 2) {
        var sc1 = scopes[subIds[0]];
        var sc2 = scopes[subIds[1]];
        var n1 = getQuestionSubjectName(subIds[0]);
        var n2 = getQuestionSubjectName(subIds[1]);
        if (sc1 === 'all' && sc2 === 'all') {
          return { subjectId: 'all', subjectName: '跨科混合：' + n1 + ' + ' + n2 };
        }
        var p1 = n1 + (sc1 === 'all' ? '(整科)' : '(' + sc1.length + '章)');
        var p2 = n2 + (sc2 === 'all' ? '(整科)' : '(' + sc2.length + '章)');
        return { subjectId: 'all', subjectName: '跨科混合：' + p1 + ' + ' + p2 };
      }

      return {
        subjectId: 'all',
        subjectName:
          '跨科混合（' +
          getQuestionSubjectName(subIds[0]) +
          '、' +
          getQuestionSubjectName(subIds[1]) +
          ' 等 ' +
          subIds.length +
          ' 科）'
      };
    }

    if (cfg.subjectId && cfg.subjectId !== 'all') {
      var legacyName = getQuestionSubjectName(cfg.subjectId);
      if (cfg.tag && cfg.tag !== 'all') {
        legacyName += ' · ' + cfg.tag;
      }
      return { subjectId: cfg.subjectId, subjectName: legacyName };
    }
    return { subjectId: 'all', subjectName: '全科混合' };
  }

  function getMatchingPoolCount(cfg) {
    var pool = Engine.filterQuestions(STATE.questions, cfg);
    if (cfg.strategy === 'wrong') {
      pool = pool.filter(function (q) { return q.stats && q.stats.wrong > 0; });
    } else if (cfg.strategy === 'starred') {
      pool = pool.filter(function (q) { return Boolean(q.starred); });
    }
    return pool.length;
  }

  function renderPractice(container) {
    if (STATE.practicePhase === 'running' && STATE.practiceSession) {
      renderPracticeRunning(container);
    } else if (STATE.practicePhase === 'summary' && STATE.practiceSession) {
      renderPracticeSummary(container);
    } else {
      renderPracticeSetup(container);
    }
  }

  function renderPracticeSetup(container) {
    var cfg = STATE.practiceConfig;
    sanitizePracticeScopes(cfg);
    var scopePoolCount = Engine.filterQuestions(STATE.questions, {
      scopeMode: cfg.scopeMode,
      subjectScopes: cfg.subjectScopes,
      subjectId: cfg.subjectId,
      tag: cfg.tag
    }).length;
    var matchCount = getMatchingPoolCount(cfg);

    var isAllMode = cfg.scopeMode === 'all';
    var customSubIds = Object.keys(cfg.subjectScopes || {}).filter(function (id) {
      var sc = cfg.subjectScopes[id];
      return sc === 'all' || (Array.isArray(sc) && sc.length > 0);
    });
    var expandableSubs = STATE.subjects.filter(function (s) {
      return collectSubjectChapterMeta(s.id).tags.length > 0;
    });
    var allExpanded = expandableSubs.length > 0 && expandableSubs.every(function (s) {
      return Boolean(STATE.practiceExpandedSubjects[s.id]);
    });

    var summaryBarHtml = '';
    if (isAllMode) {
      summaryBarHtml =
        '<div class="scope-summary-bar">' +
        '  <span class="scope-summary-text">当前范围：<strong>全部科目 · 全部章节</strong>（共 <strong>' + STATE.questions.length + '</strong> 题）— 勾选下方科目整科刷题，或展开选择指定章节自由混合</span>' +
        '</div>';
    } else if (customSubIds.length === 0) {
      summaryBarHtml =
        '<div class="scope-summary-bar is-empty">' +
        '  <span class="scope-summary-text">尚未选择任何科目或章节，请在下方勾选，或点击右上角「全科混合」</span>' +
        '</div>';
    } else {
      var pillsHtml = STATE.subjects
        .filter(function (s) { return customSubIds.indexOf(s.id) !== -1; })
        .map(function (s) {
          var sc = cfg.subjectScopes[s.id];
          var meta = collectSubjectChapterMeta(s.id);
          var pillMeta = sc === 'all' ? '整科' : (sc.length + '/' + meta.allKeys.length + ' 章');
          return (
            '<span class="scope-summary-pill">' +
            '  <button type="button" class="scope-summary-pill-body" data-focus-sub="' + escapeHtml(s.id) + '" title="点击展开该科章节">' +
            '    <span>' + escapeHtml(s.icon) + '</span>' +
            '    <strong>' + escapeHtml(s.name) + '</strong>' +
            '    <span class="scope-summary-pill-meta">' + escapeHtml(pillMeta) + '</span>' +
            '  </button>' +
            '  <button type="button" class="scope-summary-pill-remove" data-remove-sub="' + escapeHtml(s.id) + '" aria-label="移除 ' + escapeHtml(s.name) + '">×</button>' +
            '</span>'
          );
        })
        .join('');
      var filterDiffHint = matchCount !== scopePoolCount
        ? '（符合当前题型/策略 <strong>' + matchCount + '</strong> 题）'
        : '';
      summaryBarHtml =
        '<div class="scope-summary-bar">' +
        '  <div class="scope-summary-pills">' + pillsHtml + '</div>' +
        '  <span class="scope-summary-count">已选范围共 <strong>' + scopePoolCount + '</strong> 题' + filterDiffHint + '</span>' +
        '</div>';
    }

    var subjectListHtml = '';
    if (STATE.subjects.length === 0) {
      subjectListHtml = '<div class="scope-empty-subjects">暂无科目，请先创建科目并导入题库。</div>';
    } else {
      subjectListHtml = STATE.subjects
        .map(function (s) {
          var meta = collectSubjectChapterMeta(s.id);
          var hasTags = meta.tags.length > 0;
          var isDisabled = meta.total === 0;
          var sc = isAllMode ? null : cfg.subjectScopes[s.id];
          var isSelectedAll = !isAllMode && sc === 'all';
          var isSelectedPartial = !isAllMode && Array.isArray(sc) && sc.length > 0;
          var isExpanded = hasTags && Boolean(STATE.practiceExpandedSubjects[s.id]);
          var cardCls = 'scope-subject-card';
          if (isSelectedAll) cardCls += ' is-selected-all';
          else if (isSelectedPartial) cardCls += ' is-selected-partial';
          if (isExpanded) cardCls += ' is-expanded';
          if (isDisabled) cardCls += ' is-disabled';

          var selectedCount = 0;
          var statusBadgeHtml = '';
          if (isDisabled) {
            statusBadgeHtml = '<span class="badge">暂无题目</span>';
          } else if (isSelectedAll) {
            selectedCount = meta.total;
            statusBadgeHtml = '<span class="badge badge-primary">整科已选 · ' + selectedCount + ' 题</span>';
          } else if (isSelectedPartial) {
            selectedCount = countSubjectScopeQuestions(s.id, sc);
            statusBadgeHtml = '<span class="badge badge-primary">已选 ' + sc.length + '/' + meta.allKeys.length + ' 章 · ' + selectedCount + ' 题</span>';
          } else if (isAllMode) {
            statusBadgeHtml = '<span class="badge">已含于全科 · ' + meta.total + ' 题</span>';
          }

          var expandCtrlHtml = hasTags
            ? '<button type="button" class="scope-expand-btn" data-toggle-expand="' + escapeHtml(s.id) + '" aria-expanded="' + (isExpanded ? 'true' : 'false') + '">' +
              '<span>' + (isExpanded ? '收起章节' : '选择章节 (' + meta.allKeys.length + ')') + '</span>' +
              '<span class="scope-chevron" aria-hidden="true">▾</span>' +
              '</button>'
            : '<span class="scope-no-tags">' + (isDisabled ? '' : '暂无章节标签') + '</span>';

          var chapterPanelHtml = '';
          if (hasTags && isExpanded) {
            var chipsHtml = meta.tags
              .map(function (t) {
                var active = !isAllMode && (sc === 'all' || (Array.isArray(sc) && sc.indexOf(t.key) !== -1));
                return (
                  '<button type="button" class="scope-chapter-chip' + (active ? ' active' : '') + '" data-sub="' + escapeHtml(s.id) + '" data-tag="' + escapeHtml(t.key) + '" aria-pressed="' + (active ? 'true' : 'false') + '">' +
                  (active ? '<span class="scope-chip-check" aria-hidden="true">✓</span>' : '') +
                  '<span class="scope-chip-label">' + escapeHtml(t.label) + '</span>' +
                  '<span class="scope-chip-count">' + t.count + '</span>' +
                  '</button>'
                );
              })
              .join('');
            if (meta.untaggedCount > 0) {
              var untaggedKey = Engine.UNTAGGED_KEY;
              var untaggedActive = !isAllMode && (sc === 'all' || (Array.isArray(sc) && sc.indexOf(untaggedKey) !== -1));
              chipsHtml +=
                '<button type="button" class="scope-chapter-chip' + (untaggedActive ? ' active' : '') + '" data-sub="' + escapeHtml(s.id) + '" data-tag="' + escapeHtml(untaggedKey) + '" aria-pressed="' + (untaggedActive ? 'true' : 'false') + '">' +
                (untaggedActive ? '<span class="scope-chip-check" aria-hidden="true">✓</span>' : '') +
                '<span class="scope-chip-label">未分类章节</span>' +
                '<span class="scope-chip-count">' + meta.untaggedCount + '</span>' +
                '</button>';
            }
            chapterPanelHtml =
              '<div class="scope-chapter-panel">' +
              '  <div class="scope-chapter-toolbar">' +
              '    <span class="scope-chapter-hint">点击章节标签可多选组合，也可与其他科目章节混合</span>' +
              '    <div class="scope-chapter-actions">' +
              '      <button type="button" class="scope-link-btn" data-sub-all="' + escapeHtml(s.id) + '">全选本科</button>' +
              '      <button type="button" class="scope-link-btn" data-sub-invert="' + escapeHtml(s.id) + '">反选</button>' +
              '      <button type="button" class="scope-link-btn" data-sub-clear="' + escapeHtml(s.id) + '">清空本科</button>' +
              '    </div>' +
              '  </div>' +
              '  <div class="scope-chapter-grid">' + chipsHtml + '</div>' +
              '</div>';
          }

          return (
            '<div class="' + cardCls + '" data-sub-card="' + escapeHtml(s.id) + '" style="--sub-accent:' + escapeHtml(s.color || 'var(--primary)') + '">' +
            '  <div class="scope-subject-head" data-head-sub="' + escapeHtml(s.id) + '">' +
            '    <label class="scope-subject-check">' +
            '      <input type="checkbox" class="scope-sub-cb" data-sub="' + escapeHtml(s.id) + '"' +
            (isSelectedAll ? ' checked' : '') +
            (isSelectedPartial ? ' data-indeterminate="true"' : '') +
            (isDisabled ? ' disabled' : '') + '>' +
            '      <span class="scope-subject-icon" style="background:' + escapeHtml(s.color || 'var(--primary)') + '">' + escapeHtml(s.icon) + '</span>' +
            '      <span class="scope-subject-info">' +
            '        <span class="scope-subject-name">' + escapeHtml(s.name) + '</span>' +
            '        <span class="scope-subject-total">共 ' + meta.total + ' 题' + (hasTags ? ' · ' + meta.allKeys.length + ' 个章节' : '') + '</span>' +
            '      </span>' +
            '    </label>' +
            '    <div class="scope-subject-head-right">' +
            statusBadgeHtml +
            expandCtrlHtml +
            '    </div>' +
            '  </div>' +
            chapterPanelHtml +
            '</div>'
          );
        })
        .join('');
    }

    var strategies = [
      { id: 'random', title: '纯随机抽题', desc: '全池等概率打乱抽取，检验真实掌握面' },
      { id: 'smart', title: '智能薄弱优先', desc: '优先抽取未做过、错误率高或久未复习的题目' },
      { id: 'wrong', title: '错题专项', desc: '仅从历史做错过的题目中随机抽取' },
      { id: 'starred', title: '收藏夹抽测', desc: '仅抽取你标星收藏的重点题目' },
      { id: 'sequential', title: '顺序练习', desc: '按题库顺序逐题推进' }
    ];

    var strategyHtml = '<div class="pill-group">';
    strategies.forEach(function (st) {
      strategyHtml +=
        '<button type="button" class="pill-btn setup-strategy-btn ' + (cfg.strategy === st.id ? 'active' : '') + '" data-strategy="' + st.id + '" title="' + escapeHtml(st.desc) + '">' +
        escapeHtml(st.title) +
        '</button>';
    });
    strategyHtml += '</div>';
    var currentStrategyObj = strategies.filter(function (s) { return s.id === cfg.strategy; })[0];

    var typeList = [
      { id: 'single', label: '单选题' },
      { id: 'multiple', label: '多选题' },
      { id: 'boolean', label: '判断题' },
      { id: 'short', label: '简答题' }
    ];
    var typesHtml = '<div class="pill-group">';
    typeList.forEach(function (tp) {
      var checked = cfg.types.indexOf(tp.id) !== -1;
      typesHtml +=
        '<label class="checkbox-row pill-btn ' + (checked ? 'active' : '') + '">' +
        '<input type="checkbox" class="setup-type-cb" value="' + tp.id + '"' + (checked ? ' checked' : '') + '> ' +
        escapeHtml(tp.label) +
        '</label>';
    });
    typesHtml += '</div>';

    var countOptions = [
      { id: '5', label: '5 题' },
      { id: '10', label: '10 题' },
      { id: '20', label: '20 题' },
      { id: '50', label: '50 题' },
      { id: 'all', label: '全部 (' + matchCount + ')' },
      { id: 'custom', label: '自定义' }
    ];
    var countHtml = '<div class="pill-group">';
    countOptions.forEach(function (co) {
      countHtml +=
        '<button type="button" class="pill-btn setup-count-btn ' + (cfg.count === co.id ? 'active' : '') + '" data-count="' + co.id + '">' +
        escapeHtml(co.label) +
        '</button>';
    });
    countHtml += '</div>';

    container.innerHTML =
      '<div class="practice-shell">' +
      '  <div class="page-header">' +
      '    <div><h1 class="page-title">随机抽题练习</h1><p class="page-subtitle">支持单科多章或跨学科自由组合，自定义策略与题量即刻刷题</p></div>' +
      '  </div>' +
      '  <div class="card">' +
      '    <div class="form-group scope-picker-group">' +
      '      <div class="scope-picker-header">' +
      '        <div>' +
      '          <label class="form-label" style="display:block;margin-bottom:2px;">选择科目与章节</label>' +
      '          <div class="scope-picker-subtitle">支持单科多章、整科勾选或跨学科自由混合</div>' +
      '        </div>' +
      '        <div class="scope-picker-actions">' +
      '          <button type="button" class="pill-btn' + (isAllMode ? ' active' : '') + '" id="scopeSelectAllBtn">全科混合（' + STATE.questions.length + ' 题）</button>' +
      (expandableSubs.length > 0
        ? '<button type="button" class="btn btn-outline btn-sm" id="scopeExpandAllBtn">' + (allExpanded ? '收起全部' : '展开全部') + '</button>'
        : '') +
      (!isAllMode && customSubIds.length > 0
        ? '<button type="button" class="btn btn-outline btn-sm" id="scopeClearBtn">清空已选</button>'
        : '') +
      '        </div>' +
      '      </div>' +
      summaryBarHtml +
      '      <div class="scope-subject-list">' + subjectListHtml + '</div>' +
      '    </div>' +
      '    <div class="form-group" style="margin-top:8px;">' +
      '      <label class="form-label">抽题策略</label>' +
      strategyHtml +
      '      <div style="font-size:12px;color:var(--text-muted);margin-top:4px;">' + escapeHtml(currentStrategyObj ? currentStrategyObj.desc : '') + '</div>' +
      '    </div>' +
      '    <div class="form-group">' +
      '      <label class="form-label">包含题型</label>' +
      typesHtml +
      '    </div>' +
      '    <div class="form-group">' +
      '      <label class="form-label">抽取题数（当前符合条件：<strong style="color:var(--primary)">' + matchCount + '</strong> 题）</label>' +
      countHtml +
      (cfg.count === 'custom'
        ? '<div style="margin-top:10px;max-width:180px;"><input type="number" min="1" max="500" class="input" id="setupCustomCount" value="' + escapeHtml(cfg.customCount) + '" placeholder="输入题数"></div>'
        : '') +
      '    </div>' +
      '    <div class="form-grid" style="margin-top:14px;">' +
      '      <div class="form-group">' +
      '        <label class="form-label">作答模式</label>' +
      '        <div class="pill-group">' +
      '          <button type="button" class="pill-btn setup-mode-btn ' + (cfg.mode === 'instant' ? 'active' : '') + '" data-mode="instant">即时解析模式</button>' +
      '          <button type="button" class="pill-btn setup-mode-btn ' + (cfg.mode === 'exam' ? 'active' : '') + '" data-mode="exam">模拟测验模式（交卷后出分）</button>' +
      '        </div>' +
      '      </div>' +
      '      <div class="form-group">' +
      '        <label class="form-label">防背位置</label>' +
      '        <label class="checkbox-row" style="margin-top:6px;">' +
      '          <input type="checkbox" id="setupShuffleOpts"' + (cfg.shuffleOptions ? ' checked' : '') + '>' +
      '          <span>打乱选择题选项顺序（A/B/C/D 自动重排）</span>' +
      '        </label>' +
      '      </div>' +
      '    </div>' +
      '    <div style="margin-top:22px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">' +
      '      <span style="font-size:13px;color:var(--text-muted);">提示：练习时可使用快捷键 1-8 / A-H 选答案、Enter 提交/下一题、S 收藏</span>' +
      '      <button type="button" class="btn btn-primary btn-lg" id="startPracticeBtn"' + (matchCount === 0 ? ' disabled' : '') + '>开始抽题练习</button>' +
      '    </div>' +
      '  </div>' +
      '</div>';

    var selectAllBtn = $('scopeSelectAllBtn');
    if (selectAllBtn) {
      selectAllBtn.onclick = function () {
        cfg.scopeMode = 'all';
        cfg.subjectScopes = {};
        syncLegacyPracticeScopeFields(cfg);
        renderPracticeSetup(container);
      };
    }
    var expandAllBtn = $('scopeExpandAllBtn');
    if (expandAllBtn) {
      expandAllBtn.onclick = function () {
        var nextOpen = !allExpanded;
        expandableSubs.forEach(function (s) {
          if (nextOpen) STATE.practiceExpandedSubjects[s.id] = true;
          else delete STATE.practiceExpandedSubjects[s.id];
        });
        renderPracticeSetup(container);
      };
    }
    var clearBtn = $('scopeClearBtn');
    if (clearBtn) {
      clearBtn.onclick = function () {
        cfg.scopeMode = 'custom';
        cfg.subjectScopes = {};
        syncLegacyPracticeScopeFields(cfg);
        renderPracticeSetup(container);
      };
    }
    container.querySelectorAll('.scope-sub-cb').forEach(function (cb) {
      cb.indeterminate = cb.getAttribute('data-indeterminate') === 'true';
      cb.onchange = function () {
        toggleSubjectWholeScope(cfg, cb.getAttribute('data-sub'));
        renderPracticeSetup(container);
      };
    });
    container.querySelectorAll('.scope-expand-btn').forEach(function (btn) {
      btn.onclick = function () {
        var sid = btn.getAttribute('data-toggle-expand');
        if (STATE.practiceExpandedSubjects[sid]) delete STATE.practiceExpandedSubjects[sid];
        else STATE.practiceExpandedSubjects[sid] = true;
        renderPracticeSetup(container);
      };
    });
    container.querySelectorAll('.scope-subject-head').forEach(function (head) {
      head.onclick = function (e) {
        var target = e && e.target;
        if (target && typeof target.closest === 'function' && target.closest('label, input, button')) {
          return;
        }
        var sid = head.getAttribute('data-head-sub');
        if (collectSubjectChapterMeta(sid).tags.length === 0) return;
        if (STATE.practiceExpandedSubjects[sid]) delete STATE.practiceExpandedSubjects[sid];
        else STATE.practiceExpandedSubjects[sid] = true;
        renderPracticeSetup(container);
      };
    });
    container.querySelectorAll('.scope-chapter-chip').forEach(function (chip) {
      chip.onclick = function () {
        toggleChapterScope(cfg, chip.getAttribute('data-sub'), chip.getAttribute('data-tag'));
        renderPracticeSetup(container);
      };
    });
    container.querySelectorAll('[data-sub-all]').forEach(function (btn) {
      btn.onclick = function () {
        var sid = btn.getAttribute('data-sub-all');
        if (cfg.scopeMode === 'all') {
          cfg.scopeMode = 'custom';
          cfg.subjectScopes = {};
        }
        cfg.subjectScopes[sid] = 'all';
        syncLegacyPracticeScopeFields(cfg);
        renderPracticeSetup(container);
      };
    });
    container.querySelectorAll('[data-sub-invert]').forEach(function (btn) {
      btn.onclick = function () {
        invertSubjectScope(cfg, btn.getAttribute('data-sub-invert'));
        renderPracticeSetup(container);
      };
    });
    container.querySelectorAll('[data-sub-clear]').forEach(function (btn) {
      btn.onclick = function () {
        var sid = btn.getAttribute('data-sub-clear');
        if (cfg.scopeMode === 'all') {
          cfg.scopeMode = 'custom';
          cfg.subjectScopes = {};
        } else {
          delete cfg.subjectScopes[sid];
        }
        syncLegacyPracticeScopeFields(cfg);
        renderPracticeSetup(container);
      };
    });
    container.querySelectorAll('[data-remove-sub]').forEach(function (btn) {
      btn.onclick = function () {
        var sid = btn.getAttribute('data-remove-sub');
        delete cfg.subjectScopes[sid];
        syncLegacyPracticeScopeFields(cfg);
        renderPracticeSetup(container);
      };
    });
    container.querySelectorAll('[data-focus-sub]').forEach(function (btn) {
      btn.onclick = function () {
        var sid = btn.getAttribute('data-focus-sub');
        if (collectSubjectChapterMeta(sid).tags.length > 0) {
          STATE.practiceExpandedSubjects[sid] = true;
          renderPracticeSetup(container);
        }
      };
    });
    container.querySelectorAll('.setup-strategy-btn').forEach(function (btn) {
      btn.onclick = function () {
        cfg.strategy = btn.getAttribute('data-strategy');
        renderPracticeSetup(container);
      };
    });
    container.querySelectorAll('.setup-type-cb').forEach(function (cb) {
      cb.onchange = function () {
        var selected = [];
        container.querySelectorAll('.setup-type-cb:checked').forEach(function (el) {
          selected.push(el.value);
        });
        if (selected.length === 0) {
          cb.checked = true;
          showToast('至少需要保留一种题型', 'warning');
          return;
        }
        cfg.types = selected;
        renderPracticeSetup(container);
      };
    });
    container.querySelectorAll('.setup-count-btn').forEach(function (btn) {
      btn.onclick = function () {
        cfg.count = btn.getAttribute('data-count');
        renderPracticeSetup(container);
      };
    });
    var customInput = $('setupCustomCount');
    if (customInput) {
      customInput.oninput = function () {
        cfg.customCount = Math.max(1, parseInt(customInput.value, 10) || 1);
      };
    }
    container.querySelectorAll('.setup-mode-btn').forEach(function (btn) {
      btn.onclick = function () {
        cfg.mode = btn.getAttribute('data-mode');
        renderPracticeSetup(container);
      };
    });
    $('setupShuffleOpts').onchange = function (e) {
      cfg.shuffleOptions = e.target.checked;
    };
    $('startPracticeBtn').onclick = function () {
      beginPracticeSession(cfg);
    };
  }

  function beginPracticeSession(rawCfg) {
    if (rawCfg === STATE.practiceConfig) {
      sanitizePracticeScopes(rawCfg);
    }
    var effectiveCount = rawCfg.count === 'custom' ? (Number(rawCfg.customCount) || 10) : rawCfg.count;
    var hasCustomIds = Array.isArray(rawCfg.questionIds) && rawCfg.questionIds.length > 0;
    var selected = Engine.selectQuestions(STATE.questions, {
      scopeMode: hasCustomIds ? 'all' : rawCfg.scopeMode,
      subjectScopes: hasCustomIds ? null : rawCfg.subjectScopes,
      subjectId: rawCfg.subjectId,
      strategy: rawCfg.strategy,
      types: rawCfg.types,
      tag: rawCfg.tag,
      count: effectiveCount,
      questionIds: rawCfg.questionIds
    });

    if (!selected.length) {
      showToast('当前筛选条件下没有可抽取的题目', 'warning');
      return;
    }

    var scopeDesc = describePracticeScope(rawCfg);
    var items = Engine.prepareSessionItems(selected, rawCfg.shuffleOptions);
    stopPracticeTimer();

    STATE.practiceSession = {
      subjectId: scopeDesc.subjectId,
      subjectName: scopeDesc.subjectName,
      strategy: rawCfg.strategy || 'random',
      strategyLabel: rawCfg.questionIds ? '错题重练' : (STRATEGY_LABELS[rawCfg.strategy] || '随机抽题'),
      mode: rawCfg.mode || 'instant',
      shuffleOptions: Boolean(rawCfg.shuffleOptions),
      items: items,
      currentIndex: 0,
      startedAt: Date.now(),
      elapsedSec: 0
    };
    STATE.practicePhase = 'running';
    STATE.view = 'practice';
    setNavActive('practice');

    STATE.practiceTimerId = setInterval(function () {
      if (STATE.practiceSession && STATE.practicePhase === 'running') {
        STATE.practiceSession.elapsedSec = Math.floor((Date.now() - STATE.practiceSession.startedAt) / 1000);
        var timerEl = $('practiceTimerText');
        if (timerEl) timerEl.textContent = formatDuration(STATE.practiceSession.elapsedSec);
      }
    }, 1000);

    renderCurrentView();
  }

  function renderPracticeRunning(container) {
    var ses = STATE.practiceSession;
    var item = ses.items[ses.currentIndex];
    var q = item.question;
    var total = ses.items.length;
    var pct = Math.round(((ses.currentIndex + 1) / total) * 100);
    var isExam = ses.mode === 'exam';
    var showFeedback = isExam ? false : item.submitted;

    var optionsHtml = '';
    if (q.type === 'short') {
      optionsHtml =
        '<div class="short-answer-box">' +
        '  <textarea class="textarea" id="shortAnswerInput" rows="4" placeholder="在此输入你的答案或核心思路（也可直接点击下方查看参考答案）..."' +
        (item.submitted && !isExam ? ' readonly' : '') + '>' + escapeHtml(item.userText || '') + '</textarea>';
      if (!isExam && !item.submitted) {
        optionsHtml +=
          '<div style="display:flex;gap:10px;flex-wrap:wrap;">' +
          '  <button type="button" class="btn btn-primary" id="revealShortBtn">查看参考答案并自评</button>' +
          '</div>';
      }
      if (!isExam && item.revealed && !item.submitted) {
        var checkResult = Engine.gradeItem(item, { text: item.userText });
        var matchHint =
          checkResult.autoMatchScore >= 0.6
            ? '<span class="badge badge-success">关键词匹配度较高</span>'
            : '<span class="badge badge-info">请对照参考答案自评</span>';
        optionsHtml +=
          '<div class="explanation-box">' +
          '  <div class="explanation-header"><span>参考答案</span>' + matchHint + '</div>' +
          '  <p class="explanation-text">' + escapeHtml(q.answer) + '</p>' +
          (q.explanation ? '<p class="explanation-text" style="margin-top:8px;color:var(--text-secondary);">解析：' + escapeHtml(q.explanation) + '</p>' : '') +
          '  <div style="display:flex;gap:10px;margin-top:14px;flex-wrap:wrap;">' +
          '    <button type="button" class="btn btn-success" id="selfCorrectBtn">我答对了 / 已掌握</button>' +
          '    <button type="button" class="btn btn-danger" id="selfWrongBtn">没记住 / 记入错题</button>' +
          '  </div>' +
          '</div>';
      }
      optionsHtml += '</div>';
    } else {
      optionsHtml = '<div class="options-list">';
      item.displayOptions.forEach(function (opt) {
        var isSelected = item.userSelected.indexOf(opt.displayKey) !== -1;
        var isRightKey = item.correctDisplayKeys.indexOf(opt.displayKey) !== -1;
        var cls = 'option-item';
        var statusIcon = '';
        if (showFeedback) {
          if (isRightKey) {
            cls += ' correct';
            statusIcon = '<span class="option-status" aria-label="正确选项">✓</span>';
          } else if (isSelected && !isRightKey) {
            cls += ' wrong';
            statusIcon = '<span class="option-status" aria-label="错选选项">✕</span>';
          }
        } else if (isSelected) {
          cls += ' selected';
        }
        optionsHtml +=
          '<button type="button" class="' + cls + '" data-opt-key="' + escapeHtml(opt.displayKey) + '"' + (showFeedback ? ' disabled' : '') + '>' +
          '  <span class="option-key">' + escapeHtml(opt.displayKey) + '</span>' +
          '  <span class="option-text">' + escapeHtml(opt.text) + '</span>' +
          statusIcon +
          '</button>';
      });
      optionsHtml += '</div>';
    }

    var feedbackHtml = '';
    if (showFeedback) {
      var resCls = item.isCorrect ? 'is-correct' : 'is-wrong';
      var resTitle = item.isCorrect ? '回答正确' : '回答有误';
      var ansSummary = q.type === 'short' ? String(q.answer) : item.correctDisplayKeys.join(', ');
      feedbackHtml =
        '<div class="explanation-box ' + resCls + '">' +
        '  <div class="explanation-header">' +
        '    <span>' + resTitle + '</span>' +
        '    <span>正确答案：' + escapeHtml(ansSummary) + '</span>' +
        '  </div>' +
        (q.explanation ? '<p class="explanation-text">' + escapeHtml(q.explanation) + '</p>' : '<p class="explanation-text" style="color:var(--text-secondary);">暂无文字解析</p>') +
        '</div>';
    }

    var tagsHtml = '';
    if (q.tags && q.tags.length) {
      tagsHtml = '<div class="tag-list" style="margin-top:14px;">' + q.tags.map(function (t) {
        return '<span class="tag-chip"># ' + escapeHtml(t) + '</span>';
      }).join('') + '</div>';
    }

    var needSubmitBtn = !isExam && q.type !== 'short' && !item.submitted;
    var isLast = ses.currentIndex === total - 1;
    var answeredCount = ses.items.filter(function (it) {
      return isExam ? (it.userSelected.length > 0 || (it.userText || '').trim().length > 0) : it.submitted;
    }).length;
    var gradedItems = ses.items.filter(function (it) { return it.submitted; });
    var liveCorrect = gradedItems.filter(function (it) { return it.isCorrect; }).length;
    var liveAcc = gradedItems.length > 0 ? Math.round((liveCorrect / gradedItems.length) * 100) : 0;

    var qmapCellsHtml = ses.items
      .map(function (it, idx) {
        var cls = 'qmap-cell';
        if (idx === ses.currentIndex) cls += ' is-current';
        if (it.question && it.question.starred) cls += ' is-starred';
        if (isExam) {
          if (it.userSelected.length > 0 || (it.userText || '').trim().length > 0) cls += ' is-answered';
        } else if (it.submitted) {
          cls += it.isCorrect ? ' is-correct' : ' is-wrong';
        }
        return '<button type="button" class="' + cls + '" data-qmap-idx="' + idx + '" aria-label="第 ' + (idx + 1) + ' 题">' + (idx + 1) + '</button>';
      })
      .join('');

    var qmapPanelHtml =
      '<aside class="question-map-panel' + (STATE.practiceMapOpen ? ' is-open' : '') + '" id="questionMapPanel" aria-label="答题卡">' +
      '  <div class="qmap-header">' +
      '    <span class="qmap-title">答题卡</span>' +
      '    <span class="qmap-count">' + answeredCount + ' / ' + total + '</span>' +
      '  </div>' +
      '  <div class="qmap-grid">' + qmapCellsHtml + '</div>' +
      '  <div class="qmap-stats">' +
      (!isExam
        ? '<div>实时正确率：<strong>' + liveAcc + '%</strong>（对 ' + liveCorrect + ' / 已评 ' + gradedItems.length + '）</div>'
        : '<div>已作答：<strong>' + answeredCount + '</strong> / ' + total + ' 题</div>') +
      '    <div class="qmap-legend">' +
      (!isExam
        ? '<span><i class="qmap-legend-dot" style="background:var(--success-fill)"></i>正确</span>' +
          '<span><i class="qmap-legend-dot" style="background:var(--danger-fill)"></i>错误</span>'
        : '<span><i class="qmap-legend-dot" style="background:var(--primary)"></i>已选</span>') +
      '      <span><i class="qmap-legend-dot" style="background:var(--warning-fill)"></i>标星</span>' +
      '    </div>' +
      '  </div>' +
      '  <button type="button" class="btn btn-secondary btn-sm" id="qmapFinishBtn">交卷查看结果</button>' +
      '</aside>';

    container.innerHTML =
      '<div class="practice-layout font-scale-' + escapeHtml(STATE.practiceFontSize || 'md') + '">' +
      '  <div class="practice-shell">' +
      '    <div class="practice-topbar">' +
      '      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
      '        <button type="button" class="btn btn-outline btn-sm" id="exitPracticeBtn">退出练习</button>' +
      '        <span class="badge badge-primary">' + escapeHtml(ses.subjectName) + '</span>' +
      '        <span class="badge">' + escapeHtml(ses.strategyLabel) + '</span>' +
      '      </div>' +
      '      <div style="display:flex;align-items:center;gap:12px;">' +
      '        <span style="font-variant-numeric:tabular-nums;">第 <strong>' + (ses.currentIndex + 1) + '</strong> / ' + total + ' 题</span>' +
      '        <span class="badge" id="practiceTimerText">' + escapeHtml(formatDuration(ses.elapsedSec)) + '</span>' +
      '      </div>' +
      '    </div>' +
      '    <div class="reading-toolbar">' +
      '      <div class="reading-toolbar-group">' +
      '        <div class="font-scale-group" role="group" aria-label="字号调节">' +
      '          <button type="button" class="font-scale-btn' + (STATE.practiceFontSize === 'sm' ? ' active' : '') + '" data-fscale="sm">小</button>' +
      '          <button type="button" class="font-scale-btn' + (STATE.practiceFontSize === 'md' ? ' active' : '') + '" data-fscale="md">标准</button>' +
      '          <button type="button" class="font-scale-btn' + (STATE.practiceFontSize === 'lg' ? ' active' : '') + '" data-fscale="lg">大</button>' +
      '        </div>' +
      (!isExam
        ? '<label class="reading-toggle-pill' + (STATE.practiceAutoNext ? ' active' : '') + '">' +
          '  <input type="checkbox" id="toggleAutoNextCb"' + (STATE.practiceAutoNext ? ' checked' : '') + '>' +
          '  <span>答对自动跳题</span>' +
          '</label>'
        : '') +
      '      </div>' +
      '      <div class="reading-toolbar-group">' +
      '        <button type="button" class="btn btn-outline btn-sm qmap-mobile-toggle" id="toggleQMapBtn">' + (STATE.practiceMapOpen ? '收起答题卡' : '答题卡 (' + answeredCount + '/' + total + ')') + '</button>' +
      '        <button type="button" class="btn ' + (STATE.practiceFocusMode ? 'btn-primary' : 'btn-secondary') + ' btn-sm" id="toggleFocusModeBtn">' + (STATE.practiceFocusMode ? '退出专注' : '专注模式') + '</button>' +
      '      </div>' +
      '    </div>' +
      '    <div class="practice-progress-bar"><div class="practice-progress-fill" style="width:' + pct + '%"></div></div>' +
      '    <div class="question-card">' +
      '      <div class="question-meta-row">' +
      '        <div class="question-meta-left">' +
      '          <span class="badge badge-info">' + escapeHtml(Parser.TYPE_LABELS[q.type] || q.type) + '</span>' +
      '          <span class="badge">' + escapeHtml(getQuestionSubjectName(q.subjectId)) + '</span>' +
      (q.type === 'multiple' ? '<span class="badge badge-warning">可多选</span>' : '') +
      '        </div>' +
      '        <button type="button" class="icon-btn ' + (q.starred ? 'starred' : '') + '" id="toggleStarPracticeBtn" title="收藏/取消收藏 (S)">' +
      (q.starred ? '★' : '☆') +
      '        </button>' +
      '      </div>' +
      '      <h2 class="question-stem">' + escapeHtml(q.stem) + '</h2>' +
      optionsHtml +
      feedbackHtml +
      tagsHtml +
      '    </div>' +
      '    <div class="practice-controls">' +
      '      <button type="button" class="btn btn-secondary" id="prevQuestionBtn"' + (ses.currentIndex === 0 ? ' disabled' : '') + '>上一题</button>' +
      '      <div style="display:flex;gap:10px;flex-wrap:wrap;">' +
      (needSubmitBtn ? '<button type="button" class="btn btn-primary" id="submitAnswerBtn">确认提交</button>' : '') +
      (isLast
        ? '<button type="button" class="btn btn-success" id="finishPracticeBtn">交卷查看结果</button>'
        : '<button type="button" class="btn ' + (needSubmitBtn ? 'btn-outline' : 'btn-primary') + '" id="nextQuestionBtn">下一题</button>') +
      '      </div>' +
      '    </div>' +
      '    <div class="kbd-hint-bar">' +
      '      <span><span class="kbd">1-8</span> / <span class="kbd">A-H</span> 选择选项</span>' +
      '      <span><span class="kbd">Enter</span> 提交或下一题</span>' +
      '      <span><span class="kbd">Space</span> 查看参考答案</span>' +
      '      <span><span class="kbd">S</span> 收藏题目</span>' +
      '    </div>' +
      '  </div>' +
      qmapPanelHtml +
      '</div>';

    bindPracticeRunningEvents(container);
  }

  function bindPracticeRunningEvents(container) {
    var ses = STATE.practiceSession;
    var item = ses.items[ses.currentIndex];
    var q = item.question;
    var isExam = ses.mode === 'exam';

    $('exitPracticeBtn').onclick = function () {
      confirmDialog('退出当前练习', '当前练习尚未交卷，确定要返回抽题配置吗？', '确认退出', false).then(function (ok) {
        if (ok) {
          stopPracticeTimer();
          exitFocusMode();
          STATE.practiceSession = null;
          STATE.practicePhase = 'setup';
          renderCurrentView();
        }
      });
    };

    container.querySelectorAll('[data-fscale]').forEach(function (btn) {
      btn.onclick = function () {
        var nextSize = btn.getAttribute('data-fscale');
        STATE.practiceFontSize = nextSize;
        STATE.settings.practiceFontSize = nextSize;
        Storage.saveSettings(STATE.settings);
        renderPracticeRunning(container);
      };
    });

    var autoNextCb = $('toggleAutoNextCb');
    if (autoNextCb) {
      autoNextCb.onchange = function () {
        STATE.practiceAutoNext = autoNextCb.checked;
        STATE.settings.practiceAutoNext = autoNextCb.checked;
        if (!autoNextCb.checked) clearAutoNextTimer();
        Storage.saveSettings(STATE.settings);
        renderPracticeRunning(container);
      };
    }

    var focusBtn = $('toggleFocusModeBtn');
    if (focusBtn) {
      focusBtn.onclick = function () {
        STATE.practiceFocusMode = !STATE.practiceFocusMode;
        if (document.body && document.body.classList) {
          document.body.classList.toggle('focus-mode', STATE.practiceFocusMode);
        }
        renderPracticeRunning(container);
      };
    }

    var toggleMapBtn = $('toggleQMapBtn');
    if (toggleMapBtn) {
      toggleMapBtn.onclick = function () {
        STATE.practiceMapOpen = !STATE.practiceMapOpen;
        renderPracticeRunning(container);
      };
    }

    container.querySelectorAll('[data-qmap-idx]').forEach(function (btn) {
      btn.onclick = function () {
        clearAutoNextTimer();
        var nextIdx = parseInt(btn.getAttribute('data-qmap-idx'), 10);
        if (!isNaN(nextIdx) && nextIdx >= 0 && nextIdx < ses.items.length) {
          ses.currentIndex = nextIdx;
          STATE.practiceMapOpen = false;
          renderPracticeRunning(container);
        }
      };
    });

    var qmapFinishBtn = $('qmapFinishBtn');
    if (qmapFinishBtn) {
      qmapFinishBtn.onclick = function () {
        finishPracticeSession();
      };
    }

    $('toggleStarPracticeBtn').onclick = function () {
      toggleQuestionStar(q.id);
    };

    container.querySelectorAll('.option-item').forEach(function (btn) {
      btn.onclick = function () {
        var key = btn.getAttribute('data-opt-key');
        handleSelectOption(key);
      };
    });

    var shortInput = $('shortAnswerInput');
    if (shortInput) {
      shortInput.oninput = function () {
        item.userText = shortInput.value;
      };
    }

    var revealBtn = $('revealShortBtn');
    if (revealBtn) {
      revealBtn.onclick = function () {
        item.revealed = true;
        renderPracticeRunning(container);
      };
    }

    var selfCorrectBtn = $('selfCorrectBtn');
    if (selfCorrectBtn) {
      selfCorrectBtn.onclick = function () {
        submitShortSelfGrade(true);
      };
    }

    var selfWrongBtn = $('selfWrongBtn');
    if (selfWrongBtn) {
      selfWrongBtn.onclick = function () {
        submitShortSelfGrade(false);
      };
    }

    var submitBtn = $('submitAnswerBtn');
    if (submitBtn) {
      submitBtn.onclick = function () {
        submitCurrentChoiceAnswer();
      };
    }

    $('prevQuestionBtn').onclick = function () {
      clearAutoNextTimer();
      if (ses.currentIndex > 0) {
        ses.currentIndex -= 1;
        renderPracticeRunning(container);
      }
    };

    var nextBtn = $('nextQuestionBtn');
    if (nextBtn) {
      nextBtn.onclick = function () {
        clearAutoNextTimer();
        if (ses.currentIndex < ses.items.length - 1) {
          ses.currentIndex += 1;
          renderPracticeRunning(container);
        }
      };
    }

    var finishBtn = $('finishPracticeBtn');
    if (finishBtn) {
      finishBtn.onclick = function () {
        finishPracticeSession();
      };
    }
  }

  function handleSelectOption(displayKey) {
    var ses = STATE.practiceSession;
    if (!ses || STATE.practicePhase !== 'running') return;
    var item = ses.items[ses.currentIndex];
    var q = item.question;
    if (ses.mode !== 'exam' && item.submitted) return;
    if (q.type === 'short') return;

    var validKeys = item.displayOptions.map(function (o) { return o.displayKey; });
    if (validKeys.indexOf(displayKey) === -1) return;

    if (q.type === 'single' || q.type === 'boolean') {
      item.userSelected = [displayKey];
      if (ses.mode === 'instant') {
        submitCurrentChoiceAnswer();
        return;
      }
    } else {
      var idx = item.userSelected.indexOf(displayKey);
      if (idx === -1) item.userSelected.push(displayKey);
      else item.userSelected.splice(idx, 1);
      item.userSelected.sort();
    }

    renderPracticeRunning($('mainContent'));
  }

  function submitCurrentChoiceAnswer() {
    clearAutoNextTimer();
    var ses = STATE.practiceSession;
    var activeIndex = ses.currentIndex;
    var item = ses.items[activeIndex];
    if (!item.userSelected.length) {
      showToast('请先选择一个选项', 'warning');
      return;
    }
    var graded = Engine.gradeItem(item, { selected: item.userSelected });
    item.submitted = true;
    item.isCorrect = graded.isCorrect;

    persistQuestionStats(item.question, graded.isCorrect).then(function () {
      renderPracticeRunning($('mainContent'));
      if (
        STATE.practiceAutoNext &&
        ses.mode === 'instant' &&
        (item.question.type === 'single' || item.question.type === 'boolean') &&
        graded.isCorrect &&
        activeIndex < ses.items.length - 1
      ) {
        STATE.autoNextTimerId = setTimeout(function () {
          STATE.autoNextTimerId = null;
          if (
            STATE.view === 'practice' &&
            STATE.practicePhase === 'running' &&
            STATE.practiceSession === ses &&
            ses.currentIndex === activeIndex &&
            ses.currentIndex < ses.items.length - 1
          ) {
            ses.currentIndex += 1;
            renderPracticeRunning($('mainContent'));
          }
        }, 900);
      }
    });
  }

  function submitShortSelfGrade(isCorrect) {
    var ses = STATE.practiceSession;
    var item = ses.items[ses.currentIndex];
    item.revealed = true;
    item.submitted = true;
    item.isCorrect = Boolean(isCorrect);

    persistQuestionStats(item.question, item.isCorrect).then(function () {
      renderPracticeRunning($('mainContent'));
    });
  }

  function persistQuestionStats(question, isCorrect) {
    var updatedStats = Engine.computeUpdatedStats(question, isCorrect);
    question.stats = updatedStats;
    for (var i = 0; i < STATE.questions.length; i++) {
      if (STATE.questions[i].id === question.id) {
        STATE.questions[i].stats = updatedStats;
        break;
      }
    }
    return Storage.saveQuestion(question);
  }

  function finishPracticeSession() {
    var ses = STATE.practiceSession;
    if (!ses) return;
    stopPracticeTimer();
    exitFocusMode();

    var statPromises = [];
    ses.items.forEach(function (item) {
      if (!item.submitted) {
        if (item.question.type === 'short') {
          var gradedShort = Engine.gradeItem(item, { text: item.userText, selfGraded: item.userText.trim().length > 0 });
          item.submitted = true;
          item.isCorrect = Boolean(gradedShort.isCorrect);
        } else if (item.userSelected.length > 0) {
          var graded = Engine.gradeItem(item, { selected: item.userSelected });
          item.submitted = true;
          item.isCorrect = graded.isCorrect;
        } else {
          item.submitted = true;
          item.isCorrect = false;
        }
        statPromises.push(persistQuestionStats(item.question, item.isCorrect));
      }
    });

    var total = ses.items.length;
    var correct = ses.items.filter(function (it) { return it.isCorrect; }).length;
    var wrong = total - correct;
    var accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;

    Promise.all(statPromises)
      .then(function () {
        return Storage.addSession({
          subjectId: ses.subjectId,
          subjectName: ses.subjectName,
          strategy: ses.strategy,
          strategyLabel: ses.strategyLabel,
          mode: ses.mode,
          total: total,
          correct: correct,
          wrong: wrong,
          accuracy: accuracy,
          durationSec: ses.elapsedSec
        });
      })
      .then(reloadData)
      .then(function () {
        STATE.practicePhase = 'summary';
        STATE.summaryFilter = 'all';
        STATE.summaryExpandedIds = {};
        renderCurrentView();
        var CloudSync = StudyApp.CloudSync;
        if (CloudSync && CloudSync.isAutoSyncEnabled()) {
          CloudSync.syncNow(Storage)
            .then(function () {
              return reloadData().then(function () {
                showToast('已自动云同步最新进度', 'success');
              });
            })
            .catch(function () {
              // 断网或同步失败不阻塞交卷
            });
        }
      });
  }

  function renderSummaryOptionsHtml(item) {
    var q = item.question;
    var parts = [];
    if (q.type === 'short') {
      var userText = item.userText ? escapeHtml(item.userText) : '（未作答）';
      var refText = escapeHtml(typeof q.answer === 'string' ? q.answer : formatAnswerDisplay(q));
      parts.push(
        '<div class="review-short-block">' +
        '  <div class="review-short-label">你的作答</div>' +
        '  <div class="review-short-text">' + userText + '</div>' +
        '</div>' +
        '<div class="review-short-block is-answer">' +
        '  <div class="review-short-label">参考答案</div>' +
        '  <div class="review-short-text">' + refText + '</div>' +
        '</div>'
      );
    } else {
      var opts = Array.isArray(item.displayOptions) && item.displayOptions.length
        ? item.displayOptions
        : (q.options || []).map(function (o) {
          return { displayKey: o.key, originalKey: o.key, text: o.text };
        });
      var correctKeys = Array.isArray(item.correctDisplayKeys) ? item.correctDisplayKeys : [];
      var userPicked = Array.isArray(item.userSelected) ? item.userSelected : [];
      parts.push('<div class="review-options-list">');
      opts.forEach(function (opt) {
        var key = opt.displayKey;
        var isCorrectOpt = correctKeys.indexOf(key) !== -1;
        var isUserPicked = userPicked.indexOf(key) !== -1;
        var cls = '';
        var tagHtml = '';
        if (isCorrectOpt && isUserPicked) {
          cls = ' is-correct';
          tagHtml = '<span class="review-opt-tag">已选 · 正确</span>';
        } else if (isCorrectOpt && !isUserPicked) {
          cls = ' is-correct-missed';
          tagHtml = '<span class="review-opt-tag">' + (userPicked.length ? '正确答案 · 漏选' : '正确答案') + '</span>';
        } else if (!isCorrectOpt && isUserPicked) {
          cls = ' is-wrong-picked';
          tagHtml = '<span class="review-opt-tag">你的选择 · 错误</span>';
        }
        parts.push(
          '<div class="review-opt-item' + cls + '">' +
          '  <span class="review-opt-key">' + escapeHtml(key) + '</span>' +
          '  <span class="review-opt-text">' + escapeHtml(opt.text) + '</span>' +
          tagHtml +
          '</div>'
        );
      });
      parts.push('</div>');
    }
    if (q.explanation) {
      parts.push('<div class="review-explanation-box"><strong>解析：</strong>' + escapeHtml(q.explanation) + '</div>');
    }
    return parts.join('');
  }

  function renderQuestionDetailHtml(q) {
    var parts = [];
    if (q.type === 'short') {
      var refText = escapeHtml(typeof q.answer === 'string' ? q.answer : formatAnswerDisplay(q));
      parts.push(
        '<div class="review-short-block is-answer">' +
        '  <div class="review-short-label">参考答案</div>' +
        '  <div class="review-short-text">' + refText + '</div>' +
        '</div>'
      );
    } else if (Array.isArray(q.options) && q.options.length > 0) {
      var ansArr = Array.isArray(q.answer) ? q.answer : [String(q.answer || '')];
      parts.push('<div class="review-options-list">');
      q.options.forEach(function (o) {
        var isHit = ansArr.indexOf(o.key) !== -1;
        parts.push(
          '<div class="review-opt-item' + (isHit ? ' is-correct' : '') + '">' +
          '  <span class="review-opt-key">' + escapeHtml(o.key) + '</span>' +
          '  <span class="review-opt-text">' + escapeHtml(o.text) + '</span>' +
          (isHit ? '<span class="review-opt-tag">正确答案</span>' : '') +
          '</div>'
        );
      });
      parts.push('</div>');
    }
    if (q.explanation) {
      parts.push('<div class="review-explanation-box"><strong>解析：</strong>' + escapeHtml(q.explanation) + '</div>');
    }
    if (q.stats && q.stats.attempts > 0) {
      var st = q.stats;
      var mastery = typeof st.mastery === 'number' ? st.mastery : 0;
      parts.push(
        '<div class="review-meta-stats">已练习 ' + st.attempts + ' 次 · 答对 ' + (st.correct || 0) + ' 次 · 答错 ' + (st.wrong || 0) + ' 次 · 掌握度 ' + mastery + '%</div>'
      );
    }
    return parts.join('');
  }

  function bindExpandableRowToggle(container, stateMap, toggleAllBtnId, rowSelector) {
    var rows = container.querySelectorAll(rowSelector);
    var toggleAllBtn = toggleAllBtnId ? $(toggleAllBtnId) : null;

    function updateToggleAllBtnText() {
      if (!toggleAllBtn || !rows.length) return;
      var allExpanded = true;
      rows.forEach(function (row) {
        var qid = row.getAttribute('data-expand-id');
        if (!stateMap[qid]) allExpanded = false;
      });
      toggleAllBtn.textContent = allExpanded ? '收起全部选项' : '展开全部选项';
    }

    function setRowExpanded(row, expanded) {
      var qid = row.getAttribute('data-expand-id');
      if (expanded) {
        stateMap[qid] = true;
        row.classList.add('is-expanded');
      } else {
        delete stateMap[qid];
        row.classList.remove('is-expanded');
      }
      var btn = row.querySelector('.row-expand-toggle');
      if (btn) {
        btn.textContent = expanded ? '收起选项 ▴' : '查看选项 ▾';
        btn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
      }
    }

    rows.forEach(function (row) {
      row.onclick = function (e) {
        var target = e && e.target;
        if (target && typeof target.closest === 'function') {
          if (target.closest('button:not(.row-expand-toggle), input, a, label, textarea, select')) {
            return;
          }
          if (!target.closest('.question-row-main') && !target.closest('.row-expand-toggle')) {
            return;
          }
        }
        var qid = row.getAttribute('data-expand-id');
        setRowExpanded(row, !stateMap[qid]);
        updateToggleAllBtnText();
      };
    });

    if (toggleAllBtn) {
      updateToggleAllBtnText();
      toggleAllBtn.onclick = function () {
        var allExpanded = rows.length > 0;
        rows.forEach(function (row) {
          if (!stateMap[row.getAttribute('data-expand-id')]) allExpanded = false;
        });
        var nextState = !allExpanded;
        rows.forEach(function (row) {
          setRowExpanded(row, nextState);
        });
        updateToggleAllBtnText();
      };
    }
  }

  function renderPracticeSummary(container) {
    var ses = STATE.practiceSession;
    var total = ses.items.length;
    var correct = ses.items.filter(function (it) { return it.isCorrect; }).length;
    var wrongItems = ses.items.filter(function (it) { return !it.isCorrect; });
    var accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
    var deg = Math.round((accuracy / 100) * 360);
    var ringColor = accuracy >= 80 ? 'var(--success)' : accuracy >= 60 ? 'var(--primary)' : 'var(--danger)';

    var reviewList = STATE.summaryFilter === 'wrong' ? wrongItems : ses.items;
    var allSummaryExpanded = reviewList.length > 0 && reviewList.every(function (it) {
      return Boolean(STATE.summaryExpandedIds[it.questionId]);
    });
    var reviewHtml = '';
    if (reviewList.length === 0) {
      reviewHtml = '<div class="empty-state" style="padding:26px;"><h3>本轮零失误，全部答对！</h3></div>';
    } else {
      reviewList.forEach(function (it, idx) {
        var q = it.question;
        var userAns = q.type === 'short' ? (it.userText || '（未作答）') : (it.userSelected.length ? it.userSelected.join(', ') : '（未作答）');
        var rightAns = q.type === 'short' ? String(q.answer) : it.correctDisplayKeys.join(', ');
        var isExpanded = Boolean(STATE.summaryExpandedIds[it.questionId]);
        reviewHtml +=
          '<div class="question-row is-expandable' + (isExpanded ? ' is-expanded' : '') + '" data-expand-id="' + escapeHtml(it.questionId) + '">' +
          '  <div class="question-row-main">' +
          '    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
          '      <span class="badge ' + (it.isCorrect ? 'badge-success' : 'badge-danger') + '">' + (it.isCorrect ? '正确' : '错误') + '</span>' +
          '      <span class="badge">' + escapeHtml(Parser.TYPE_LABELS[q.type] || q.type) + '</span>' +
          '      <span class="badge">' + escapeHtml(getQuestionSubjectName(q.subjectId)) + '</span>' +
          '    </div>' +
          '    <div class="question-row-stem">' + (idx + 1) + '. ' + escapeHtml(q.stem) + '</div>' +
          '    <div class="question-row-answer">你的答案：<strong>' + escapeHtml(userAns) + '</strong> ｜ 参考答案：<strong style="color:var(--success)">' + escapeHtml(rightAns) + '</strong></div>' +
          '    <div class="question-detail-drawer">' + renderSummaryOptionsHtml(it) + '</div>' +
          '  </div>' +
          '  <div class="question-row-actions">' +
          '    <button type="button" class="icon-btn summary-star-btn ' + (q.starred ? 'starred' : '') + '" data-qid="' + escapeHtml(it.questionId) + '" title="收藏">' + (q.starred ? '★' : '☆') + '</button>' +
          '    <button type="button" class="btn btn-outline btn-sm row-expand-toggle" aria-expanded="' + (isExpanded ? 'true' : 'false') + '">' + (isExpanded ? '收起选项 ▴' : '查看选项 ▾') + '</button>' +
          '  </div>' +
          '</div>';
      });
    }

    container.innerHTML =
      '<div class="practice-shell">' +
      '  <div class="page-header">' +
      '    <div><h1 class="page-title">练习成绩单</h1><p class="page-subtitle">' + escapeHtml(ses.subjectName + ' - ' + ses.strategyLabel) + '</p></div>' +
      '    <div class="header-actions">' +
      '      <button type="button" class="btn btn-outline" id="summaryBackSetupBtn">返回配置</button>' +
      (wrongItems.length > 0 ? '<button type="button" class="btn btn-danger" id="retryWrongBtn">重练本轮错题 (' + wrongItems.length + ')</button>' : '') +
      '      <button type="button" class="btn btn-primary" id="retryAnotherBtn">再来一组随机抽题</button>' +
      '    </div>' +
      '  </div>' +
      '  <div class="card" style="margin-bottom:18px;">' +
      '    <div class="summary-hero">' +
      '      <div class="ring-chart" style="background:conic-gradient(' + ringColor + ' ' + deg + 'deg, var(--bg-muted) 0deg);">' +
      '        <div class="ring-inner"><div class="ring-pct">' + accuracy + '%</div><div class="ring-label">正确率</div></div>' +
      '      </div>' +
      '      <div style="flex:1;min-width:220px;">' +
      '        <div class="stats-grid" style="margin-bottom:0;grid-template-columns:repeat(3,minmax(0,1fr));">' +
      '          <div><div class="stat-label">答对题数</div><div class="stat-value" style="color:var(--success)">' + correct + '</div></div>' +
      '          <div><div class="stat-label">答错题数</div><div class="stat-value" style="color:var(--danger)">' + wrongItems.length + '</div></div>' +
      '          <div><div class="stat-label">总计用时</div><div class="stat-value">' + escapeHtml(formatDuration(ses.elapsedSec)) + '</div></div>' +
      '        </div>' +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '  <div class="card">' +
      '    <div class="summary-review-toolbar">' +
      '      <div class="tabs" style="margin-bottom:0;border-bottom:none;">' +
      '        <button type="button" class="tab-btn ' + (STATE.summaryFilter === 'all' ? 'active' : '') + '" data-sum-filter="all">全部复盘 (' + total + ')</button>' +
      '        <button type="button" class="tab-btn ' + (STATE.summaryFilter === 'wrong' ? 'active' : '') + '" data-sum-filter="wrong">仅看错题 (' + wrongItems.length + ')</button>' +
      '      </div>' +
      (reviewList.length > 0 ? '<button type="button" class="btn btn-outline btn-sm" id="summaryToggleAllBtn">' + (allSummaryExpanded ? '收起全部选项' : '展开全部选项') + '</button>' : '') +
      '    </div>' +
      '    <div class="question-list">' + reviewHtml + '</div>' +
      '  </div>' +
      '</div>';

    $('summaryBackSetupBtn').onclick = function () {
      STATE.practicePhase = 'setup';
      STATE.practiceSession = null;
      renderCurrentView();
    };
    $('retryAnotherBtn').onclick = function () {
      beginPracticeSession(STATE.practiceConfig);
    };
    var retryWrongBtn = $('retryWrongBtn');
    if (retryWrongBtn) {
      retryWrongBtn.onclick = function () {
        var ids = wrongItems.map(function (it) { return it.questionId; });
        beginPracticeSession({
          scopeMode: 'all',
          subjectId: ses.subjectId || 'all',
          subjectName: ses.subjectName,
          strategy: 'random',
          questionIds: ids,
          count: 'all',
          mode: STATE.practiceConfig.mode,
          shuffleOptions: STATE.practiceConfig.shuffleOptions
        });
      };
    }
    container.querySelectorAll('[data-sum-filter]').forEach(function (btn) {
      btn.onclick = function () {
        STATE.summaryFilter = btn.getAttribute('data-sum-filter');
        renderPracticeSummary(container);
      };
    });
    container.querySelectorAll('.summary-star-btn').forEach(function (btn) {
      btn.onclick = function () {
        toggleQuestionStar(btn.getAttribute('data-qid'));
      };
    });
    bindExpandableRowToggle(container, STATE.summaryExpandedIds, 'summaryToggleAllBtn', '.question-row.is-expandable');
  }

  function toggleQuestionStar(questionId) {
    var target = null;
    for (var i = 0; i < STATE.questions.length; i++) {
      if (STATE.questions[i].id === questionId) {
        target = STATE.questions[i];
        break;
      }
    }
    if (!target) return;
    target.starred = !target.starred;
    if (STATE.practiceSession) {
      STATE.practiceSession.items.forEach(function (it) {
        if (it.questionId === questionId) it.question.starred = target.starred;
      });
    }
    Storage.saveQuestion(target).then(function () {
      showToast(target.starred ? '已加入收藏夹' : '已取消收藏', 'success');
      renderCurrentView();
    });
  }

  // =========================================================================
  // 3. 科目与题库管理 (Bank)
  // =========================================================================
  function getFilteredBankQuestions() {
    var kw = STATE.bankSearch.trim().toLowerCase();
    return STATE.questions.filter(function (q) {
      if (STATE.bankSubjectId !== 'all' && q.subjectId !== STATE.bankSubjectId) return false;
      if (STATE.bankTag !== 'all' && (!Array.isArray(q.tags) || q.tags.indexOf(STATE.bankTag) === -1)) return false;
      if (STATE.bankType !== 'all' && q.type !== STATE.bankType) return false;
      var mastery = (q.stats && q.stats.mastery) || 0;
      if (STATE.bankMastery === 'unpracticed' && q.stats && q.stats.attempts > 0) return false;
      if (STATE.bankMastery === 'weak' && (mastery >= 60 || !(q.stats && q.stats.attempts > 0))) return false;
      if (STATE.bankMastery === 'mastered' && mastery < 60) return false;
      if (kw) {
        var hay = (q.stem + ' ' + (q.explanation || '') + ' ' + (q.tags || []).join(' ')).toLowerCase();
        if (hay.indexOf(kw) === -1) return false;
      }
      return true;
    });
  }

  function renderBank(container) {
    var subOptions = '<option value="all"' + (STATE.bankSubjectId === 'all' ? ' selected' : '') + '>全部科目</option>';
    STATE.subjects.forEach(function (s) {
      subOptions += '<option value="' + escapeHtml(s.id) + '"' + (STATE.bankSubjectId === s.id ? ' selected' : '') + '>' + escapeHtml(s.icon + ' ' + s.name) + '</option>';
    });

    var bankTags = collectTagsForSubject(STATE.bankSubjectId);
    if (STATE.bankTag !== 'all' && bankTags.indexOf(STATE.bankTag) === -1) {
      STATE.bankTag = 'all';
    }
    var bankTagOptions = '<option value="all"' + (STATE.bankTag === 'all' ? ' selected' : '') + '>全部章节/标签</option>';
    bankTags.forEach(function (t) {
      bankTagOptions += '<option value="' + escapeHtml(t) + '"' + (STATE.bankTag === t ? ' selected' : '') + '>' + escapeHtml(t) + '</option>';
    });

    var filtered = getFilteredBankQuestions();
    var selectedCount = Object.keys(STATE.bankSelectedIds).filter(function (id) { return STATE.bankSelectedIds[id]; }).length;
    var activeSub = STATE.bankSubjectId !== 'all' ? getSubjectById(STATE.bankSubjectId) : null;
    var allBankExpanded = !STATE.bankStudyMode && filtered.length > 0 && filtered.every(function (q) {
      return Boolean(STATE.bankExpandedIds[q.id]);
    });

    var listHtml = '';
    if (filtered.length === 0) {
      listHtml =
        '<div class="card empty-state">' +
        '  <h3>当前筛选下没有题目</h3>' +
        '  <p>你可以新增单道题目，或前往「导入与备份」批量粘贴/导入题库。</p>' +
        '  <div style="display:flex;gap:10px;justify-content:center;">' +
        '    <button type="button" class="btn btn-primary" id="bankEmptyAddBtn">新增题目</button>' +
        '    <button type="button" class="btn btn-outline" id="bankEmptyImportBtn">批量导入</button>' +
        '  </div>' +
        '</div>';
    } else {
      listHtml = '<div class="question-list">';
      filtered.forEach(function (q) {
        var checked = Boolean(STATE.bankSelectedIds[q.id]);
        var mastery = (q.stats && q.stats.mastery) || 0;
        var isRevealed = !STATE.bankStudyMode || Boolean(STATE.bankRevealedIds[q.id]);
        var isExpanded = !STATE.bankStudyMode && Boolean(STATE.bankExpandedIds[q.id]);

        var optsPreviewHtml = '';
        if (STATE.bankStudyMode && Array.isArray(q.options) && q.options.length > 0) {
          var ansArr = Array.isArray(q.answer) ? q.answer : [String(q.answer || '')];
          optsPreviewHtml = '<div class="study-options-preview">' + q.options.map(function (o) {
            var hit = isRevealed && ansArr.indexOf(o.key) !== -1;
            return '<div class="study-opt-line' + (hit ? ' is-answer-hit' : '') + '">' + escapeHtml(o.key + '. ' + o.text) + '</div>';
          }).join('') + '</div>';
        }

        var answerBlockHtml = '';
        var detailDrawerHtml = '';
        if (STATE.bankStudyMode) {
          if (!isRevealed) {
            answerBlockHtml =
              '<button type="button" class="study-reveal-btn" data-reveal-qid="' + escapeHtml(q.id) + '">点击查看答案与解析</button>';
          } else {
            answerBlockHtml =
              '<div class="study-answer-panel">' +
              '  <div>参考答案：<strong style="color:var(--success)">' + escapeHtml(formatAnswerDisplay(q)) + '</strong></div>' +
              (q.explanation ? '<div style="margin-top:4px;color:var(--text-secondary);">解析：' + escapeHtml(q.explanation) + '</div>' : '') +
              '  <button type="button" class="study-reveal-btn" data-reveal-qid="' + escapeHtml(q.id) + '">收起答案</button>' +
              '</div>';
          }
        } else {
          answerBlockHtml =
            '<div class="question-row-answer">答案：<strong>' + escapeHtml(formatAnswerDisplay(q)) + '</strong>' +
            (q.explanation ? ' ｜ 含解析' : '') + '</div>';
          detailDrawerHtml = '<div class="question-detail-drawer">' + renderQuestionDetailHtml(q) + '</div>';
        }

        listHtml +=
          '<div class="question-row' + (!STATE.bankStudyMode ? ' is-expandable' + (isExpanded ? ' is-expanded' : '') : '') + '" data-expand-id="' + escapeHtml(q.id) + '">' +
          '  <input type="checkbox" class="bank-row-cb" data-qid="' + escapeHtml(q.id) + '" style="margin-top:5px;"' + (checked ? ' checked' : '') + '>' +
          '  <div class="question-row-main">' +
          '    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
          '      <span class="badge badge-info">' + escapeHtml(Parser.TYPE_LABELS[q.type] || q.type) + '</span>' +
          '      <span class="badge">' + escapeHtml(getQuestionSubjectName(q.subjectId)) + '</span>' +
          '      <span class="badge ' + (mastery >= 70 ? 'badge-success' : mastery > 0 ? 'badge-warning' : '') + '">掌握度 ' + mastery + '%</span>' +
          (q.tags && q.tags.length ? q.tags.map(function (t) { return '<span class="tag-chip">' + escapeHtml(t) + '</span>'; }).join('') : '') +
          '    </div>' +
          '    <div class="question-row-stem">' + escapeHtml(q.stem) + '</div>' +
          optsPreviewHtml +
          answerBlockHtml +
          detailDrawerHtml +
          '  </div>' +
          '  <div class="question-row-actions">' +
          (!STATE.bankStudyMode ? '<button type="button" class="btn btn-outline btn-sm row-expand-toggle" aria-expanded="' + (isExpanded ? 'true' : 'false') + '">' + (isExpanded ? '收起选项 ▴' : '查看选项 ▾') + '</button>' : '') +
          '    <button type="button" class="icon-btn bank-star-btn ' + (q.starred ? 'starred' : '') + '" data-qid="' + escapeHtml(q.id) + '" title="收藏">' + (q.starred ? '★' : '☆') + '</button>' +
          '    <button type="button" class="btn btn-outline btn-sm bank-edit-btn" data-qid="' + escapeHtml(q.id) + '">编辑</button>' +
          '    <button type="button" class="btn btn-danger btn-sm bank-del-btn" data-qid="' + escapeHtml(q.id) + '">删除</button>' +
          '  </div>' +
          '</div>';
      });
      listHtml += '</div>';
    }

    container.innerHTML =
      '<div class="page-header">' +
      '  <div><h1 class="page-title">科目与题库管理</h1><p class="page-subtitle">管理你的分科题库、切换背题模式或按筛选直接抽题</p></div>' +
      '  <div class="header-actions">' +
      '    <button type="button" class="btn ' + (STATE.bankStudyMode ? 'btn-primary' : 'btn-secondary') + '" id="bankStudyModeBtn">' + (STATE.bankStudyMode ? '退出背题模式' : '背题模式') + '</button>' +
      (filtered.length > 0 ? '<button type="button" class="btn btn-secondary" id="bankDrillFilteredBtn">刷这组题 (' + Math.min(20, filtered.length) + ')</button>' : '') +
      '    <button type="button" class="btn btn-outline" id="bankNewSubBtn">+ 新建科目</button>' +
      '    <button type="button" class="btn btn-primary" id="bankNewQBtn">+ 新增题目</button>' +
      '  </div>' +
      '</div>' +
      '<div class="card" style="margin-bottom:16px;">' +
      '  <div class="toolbar">' +
      '    <select class="select" id="bankSubjectSelect" style="width:auto;min-width:180px;">' + subOptions + '</select>' +
      '    <select class="select" id="bankTagSelect" style="width:auto;min-width:140px;">' + bankTagOptions + '</select>' +
      '    <select class="select" id="bankTypeSelect" style="width:auto;">' +
      '      <option value="all"' + (STATE.bankType === 'all' ? ' selected' : '') + '>全部题型</option>' +
      '      <option value="single"' + (STATE.bankType === 'single' ? ' selected' : '') + '>单选题</option>' +
      '      <option value="multiple"' + (STATE.bankType === 'multiple' ? ' selected' : '') + '>多选题</option>' +
      '      <option value="boolean"' + (STATE.bankType === 'boolean' ? ' selected' : '') + '>判断题</option>' +
      '      <option value="short"' + (STATE.bankType === 'short' ? ' selected' : '') + '>简答题</option>' +
      '    </select>' +
      '    <select class="select" id="bankMasterySelect" style="width:auto;">' +
      '      <option value="all"' + (STATE.bankMastery === 'all' ? ' selected' : '') + '>全部掌握度</option>' +
      '      <option value="unpracticed"' + (STATE.bankMastery === 'unpracticed' ? ' selected' : '') + '>未练习</option>' +
      '      <option value="weak"' + (STATE.bankMastery === 'weak' ? ' selected' : '') + '>较薄弱 (&lt;60%)</option>' +
      '      <option value="mastered"' + (STATE.bankMastery === 'mastered' ? ' selected' : '') + '>已掌握 (≥60%)</option>' +
      '    </select>' +
      '    <input type="search" class="input search-input" id="bankSearchInput" placeholder="搜索题干、解析或标签..." value="' + escapeHtml(STATE.bankSearch) + '">' +
      '  </div>' +
      '  <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;font-size:13px;color:var(--text-secondary);">' +
      '    <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">' +
      '      <span>共找到 <strong>' + filtered.length + '</strong> 道题</span>' +
      (activeSub
        ? '<button type="button" class="btn btn-secondary btn-sm" id="bankEditSubBtn">编辑科目「' + escapeHtml(activeSub.name) + '」</button>' +
          '<button type="button" class="btn btn-danger btn-sm" id="bankDelSubBtn">删除该科目</button>'
        : '') +
      '    </div>' +
      '    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
      (!STATE.bankStudyMode && filtered.length > 0 ? '<button type="button" class="btn btn-outline btn-sm" id="bankToggleAllBtn">' + (allBankExpanded ? '收起全部选项' : '展开全部选项') + '</button>' : '') +
      (filtered.length > 0 ? '<button type="button" class="btn btn-outline btn-sm" id="bankSelectAllBtn">全选/反选</button>' : '') +
      (selectedCount > 0 ? '<button type="button" class="btn btn-danger btn-sm" id="bankBulkDelBtn">批量删除 (' + selectedCount + ')</button>' : '') +
      '    </div>' +
      '  </div>' +
      '</div>' +
      listHtml;

    $('bankSubjectSelect').onchange = function (e) {
      STATE.bankSubjectId = e.target.value;
      STATE.bankTag = 'all';
      STATE.bankSelectedIds = {};
      STATE.bankExpandedIds = {};
      renderBank(container);
    };
    $('bankTagSelect').onchange = function (e) {
      STATE.bankTag = e.target.value;
      STATE.bankSelectedIds = {};
      STATE.bankExpandedIds = {};
      renderBank(container);
    };
    $('bankTypeSelect').onchange = function (e) {
      STATE.bankType = e.target.value;
      STATE.bankExpandedIds = {};
      renderBank(container);
    };
    $('bankMasterySelect').onchange = function (e) {
      STATE.bankMastery = e.target.value;
      STATE.bankExpandedIds = {};
      renderBank(container);
    };
    $('bankSearchInput').oninput = function (e) {
      STATE.bankSearch = e.target.value;
      renderBank(container);
    };
    $('bankNewSubBtn').onclick = function () { openSubjectModal(null); };
    $('bankNewQBtn').onclick = function () { openQuestionModal(null); };
    var studyModeBtn = $('bankStudyModeBtn');
    if (studyModeBtn) {
      studyModeBtn.onclick = function () {
        STATE.bankStudyMode = !STATE.bankStudyMode;
        STATE.bankRevealedIds = {};
        STATE.bankExpandedIds = {};
        renderBank(container);
      };
    }
    var drillFilteredBtn = $('bankDrillFilteredBtn');
    if (drillFilteredBtn) {
      drillFilteredBtn.onclick = function () {
        var ids = filtered.slice(0, 20).map(function (q) { return q.id; });
        startQuickPractice(STATE.bankSubjectId, 'random', ids.length, ids);
      };
    }
    container.querySelectorAll('[data-reveal-qid]').forEach(function (btn) {
      btn.onclick = function () {
        var qid = btn.getAttribute('data-reveal-qid');
        STATE.bankRevealedIds[qid] = !STATE.bankRevealedIds[qid];
        renderBank(container);
      };
    });

    var editSubBtn = $('bankEditSubBtn');
    if (editSubBtn && activeSub) {
      editSubBtn.onclick = function () { openSubjectModal(activeSub); };
    }
    var delSubBtn = $('bankDelSubBtn');
    if (delSubBtn && activeSub) {
      delSubBtn.onclick = function () {
        confirmDialog('删除科目', '确定要删除科目「' + activeSub.name + '」及其名下所有题目吗？此操作不可撤销。', '确认删除', true).then(function (ok) {
          if (!ok) return;
          Storage.deleteSubject(activeSub.id).then(function () {
            STATE.bankSubjectId = 'all';
            return reloadData();
          }).then(function () {
            showToast('已删除科目', 'success');
            renderCurrentView();
          });
        });
      };
    }

    var emptyAdd = $('bankEmptyAddBtn');
    if (emptyAdd) emptyAdd.onclick = function () { openQuestionModal(null); };
    var emptyImp = $('bankEmptyImportBtn');
    if (emptyImp) emptyImp.onclick = function () { navigateTo('import'); };

    var selectAllBtn = $('bankSelectAllBtn');
    if (selectAllBtn) {
      selectAllBtn.onclick = function () {
        var allSelected = filtered.length > 0 && filtered.every(function (q) { return STATE.bankSelectedIds[q.id]; });
        filtered.forEach(function (q) {
          if (allSelected) delete STATE.bankSelectedIds[q.id];
          else STATE.bankSelectedIds[q.id] = true;
        });
        renderBank(container);
      };
    }

    var bulkDelBtn = $('bankBulkDelBtn');
    if (bulkDelBtn) {
      bulkDelBtn.onclick = function () {
        var ids = Object.keys(STATE.bankSelectedIds).filter(function (id) { return STATE.bankSelectedIds[id]; });
        confirmDialog('批量删除题目', '确定要删除选中的 ' + ids.length + ' 道题目吗？', '删除', true).then(function (ok) {
          if (!ok) return;
          Storage.bulkDeleteQuestions(ids).then(function () {
            STATE.bankSelectedIds = {};
            return reloadData();
          }).then(function () {
            showToast('已删除 ' + ids.length + ' 道题目', 'success');
            renderCurrentView();
          });
        });
      };
    }

    container.querySelectorAll('.bank-row-cb').forEach(function (cb) {
      cb.onchange = function () {
        var qid = cb.getAttribute('data-qid');
        if (cb.checked) STATE.bankSelectedIds[qid] = true;
        else delete STATE.bankSelectedIds[qid];
        renderBank(container);
      };
    });

    container.querySelectorAll('.bank-star-btn').forEach(function (btn) {
      btn.onclick = function () { toggleQuestionStar(btn.getAttribute('data-qid')); };
    });

    container.querySelectorAll('.bank-edit-btn').forEach(function (btn) {
      btn.onclick = function () {
        var qid = btn.getAttribute('data-qid');
        var q = STATE.questions.filter(function (x) { return x.id === qid; })[0];
        if (q) openQuestionModal(q);
      };
    });

    container.querySelectorAll('.bank-del-btn').forEach(function (btn) {
      btn.onclick = function () {
        var qid = btn.getAttribute('data-qid');
        confirmDialog('删除题目', '确定要删除这道题目吗？', '删除', true).then(function (ok) {
          if (!ok) return;
          Storage.deleteQuestion(qid).then(reloadData).then(function () {
            showToast('题目已删除', 'success');
            renderCurrentView();
          });
        });
      };
    });

    if (!STATE.bankStudyMode) {
      bindExpandableRowToggle(container, STATE.bankExpandedIds, 'bankToggleAllBtn', '.question-row.is-expandable');
    }
  }

  function openSubjectModal(existing) {
    var sub = existing || { name: '', description: '', color: SUBJECT_COLORS[0], icon: SUBJECT_ICONS[0] };
    var swatchesHtml = SUBJECT_COLORS.map(function (c) {
      return '<button type="button" class="swatch-btn ' + (sub.color === c ? 'active' : '') + '" data-color="' + c + '" style="background:' + c + ';"></button>';
    }).join('');
    var iconsHtml = SUBJECT_ICONS.map(function (ic) {
      return '<button type="button" class="emoji-btn ' + (sub.icon === ic ? 'active' : '') + '" data-icon="' + ic + '">' + ic + '</button>';
    }).join('');

    openModal({
      title: existing ? '编辑科目' : '新建学习科目',
      width: '500px',
      bodyHtml:
        '<div class="form-group"><label class="form-label" for="modalSubName">科目名称 *</label>' +
        '<input type="text" class="input" id="modalSubName" value="' + escapeHtml(sub.name) + '" placeholder="例如：高等数学、数据结构、英语四级"></div>' +
        '<div class="form-group"><label class="form-label" for="modalSubDesc">科目简介</label>' +
        '<textarea class="textarea" id="modalSubDesc" rows="2" placeholder="可选：记录考试范围或学习目标">' + escapeHtml(sub.description) + '</textarea></div>' +
        '<div class="form-group"><label class="form-label">主题色</label><div class="swatch-grid" id="modalColorGrid">' + swatchesHtml + '</div></div>' +
        '<div class="form-group"><label class="form-label">图标</label><div class="emoji-grid" id="modalIconGrid">' + iconsHtml + '</div></div>',
      footerHtml:
        '<button type="button" class="btn btn-secondary" id="modalSubCancel">取消</button>' +
        '<button type="button" class="btn btn-primary" id="modalSubSave">保存科目</button>',
      onMount: function () {
        var chosenColor = sub.color || SUBJECT_COLORS[0];
        var chosenIcon = sub.icon || SUBJECT_ICONS[0];
        document.querySelectorAll('#modalColorGrid .swatch-btn').forEach(function (b) {
          b.onclick = function () {
            chosenColor = b.getAttribute('data-color');
            document.querySelectorAll('#modalColorGrid .swatch-btn').forEach(function (x) { x.classList.remove('active'); });
            b.classList.add('active');
          };
        });
        document.querySelectorAll('#modalIconGrid .emoji-btn').forEach(function (b) {
          b.onclick = function () {
            chosenIcon = b.getAttribute('data-icon');
            document.querySelectorAll('#modalIconGrid .emoji-btn').forEach(function (x) { x.classList.remove('active'); });
            b.classList.add('active');
          };
        });
        $('modalSubCancel').onclick = closeModal;
        $('modalSubSave').onclick = function () {
          var name = $('modalSubName').value.trim();
          if (!name) {
            showToast('请输入科目名称', 'warning');
            return;
          }
          var payload = Object.assign({}, existing || {}, {
            name: name,
            description: $('modalSubDesc').value.trim(),
            color: chosenColor,
            icon: chosenIcon
          });
          Storage.saveSubject(payload).then(function (saved) {
            closeModal();
            return reloadData().then(function () { return saved; });
          }).then(function (saved) {
            if (!STATE.importTargetSubjectId) STATE.importTargetSubjectId = saved.id;
            showToast(existing ? '科目已更新' : '科目创建成功', 'success');
            renderCurrentView();
          });
        };
      }
    });
  }

  function openQuestionModal(existing) {
    if (STATE.subjects.length === 0) {
      showToast('请先创建一个科目，再添加题目', 'warning');
      openSubjectModal(null);
      return;
    }

    var defaultSubId = existing
      ? existing.subjectId
      : (STATE.bankSubjectId !== 'all' ? STATE.bankSubjectId : STATE.subjects[0].id);

    var q = existing
      ? JSON.parse(JSON.stringify(existing))
      : {
          subjectId: defaultSubId,
          type: 'single',
          stem: '',
          options: [
            { key: 'A', text: '' },
            { key: 'B', text: '' },
            { key: 'C', text: '' },
            { key: 'D', text: '' }
          ],
          answer: ['A'],
          explanation: '',
          tags: []
        };

    function buildBody() {
      var subOpts = STATE.subjects.map(function (s) {
        return '<option value="' + escapeHtml(s.id) + '"' + (q.subjectId === s.id ? ' selected' : '') + '>' + escapeHtml(s.name) + '</option>';
      }).join('');

      var typeOpts = ['single', 'multiple', 'boolean', 'short'].map(function (t) {
        return '<option value="' + t + '"' + (q.type === t ? ' selected' : '') + '>' + Parser.TYPE_LABELS[t] + '</option>';
      }).join('');

      var dynamicFields = '';
      if (q.type === 'single' || q.type === 'multiple') {
        var optRows = q.options.map(function (o, idx) {
          var isAns = Array.isArray(q.answer) && q.answer.indexOf(o.key) !== -1;
          return (
            '<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">' +
            '  <label class="checkbox-row" title="设为正确答案" style="min-width:52px;">' +
            '    <input type="' + (q.type === 'single' ? 'radio' : 'checkbox') + '" name="modalAnsChoice" class="modal-ans-choice" value="' + o.key + '"' + (isAns ? ' checked' : '') + '>' +
            '    <strong>' + o.key + '</strong>' +
            '  </label>' +
            '  <input type="text" class="input modal-opt-input" data-idx="' + idx + '" value="' + escapeHtml(o.text) + '" placeholder="输入选项 ' + o.key + ' 内容">' +
            '</div>'
          );
        }).join('');
        dynamicFields =
          '<div class="form-group"><label class="form-label">选项与正确答案（勾选左侧框标记正确答案）</label>' + optRows + '</div>';
      } else if (q.type === 'boolean') {
        var boolAns = Array.isArray(q.answer) && q.answer[0] === 'B' ? 'B' : 'A';
        dynamicFields =
          '<div class="form-group"><label class="form-label">正确答案</label>' +
          '<div class="pill-group">' +
          '<label class="checkbox-row pill-btn ' + (boolAns === 'A' ? 'active' : '') + '"><input type="radio" name="modalBoolAns" value="A"' + (boolAns === 'A' ? ' checked' : '') + '> 正确</label>' +
          '<label class="checkbox-row pill-btn ' + (boolAns === 'B' ? 'active' : '') + '"><input type="radio" name="modalBoolAns" value="B"' + (boolAns === 'B' ? ' checked' : '') + '> 错误</label>' +
          '</div></div>';
      } else {
        dynamicFields =
          '<div class="form-group"><label class="form-label" for="modalShortAns">参考答案 *</label>' +
          '<textarea class="textarea" id="modalShortAns" rows="3" placeholder="输入简答题标准参考答案">' + escapeHtml(typeof q.answer === 'string' ? q.answer : '') + '</textarea></div>';
      }

      return (
        '<div class="form-grid">' +
        '  <div class="form-group"><label class="form-label" for="modalQSub">所属科目</label><select class="select" id="modalQSub">' + subOpts + '</select></div>' +
        '  <div class="form-group"><label class="form-label" for="modalQType">题型</label><select class="select" id="modalQType">' + typeOpts + '</select></div>' +
        '</div>' +
        '<div class="form-group"><label class="form-label" for="modalQStem">题干 *</label>' +
        '<textarea class="textarea" id="modalQStem" rows="3" placeholder="输入题目正文...">' + escapeHtml(q.stem) + '</textarea></div>' +
        '<div id="modalDynamicArea">' + dynamicFields + '</div>' +
        '<div class="form-group"><label class="form-label" for="modalQExp">题目解析（可选）</label>' +
        '<textarea class="textarea" id="modalQExp" rows="2" placeholder="输入知识点解析，答完题后展示">' + escapeHtml(q.explanation || '') + '</textarea></div>' +
        '<div class="form-group"><label class="form-label" for="modalQTags">标签（用逗号分隔，可选）</label>' +
        '<input type="text" class="input" id="modalQTags" value="' + escapeHtml((q.tags || []).join(', ')) + '" placeholder="例如：重点, 第一章, 易错"></div>'
      );
    }

    function syncFieldsFromDom() {
      q.subjectId = $('modalQSub').value;
      q.stem = $('modalQStem').value;
      q.explanation = $('modalQExp').value;
      q.tags = $('modalQTags').value.split(/[,，]+/).map(function (x) { return x.trim(); }).filter(Boolean);
      if (q.type === 'single' || q.type === 'multiple') {
        document.querySelectorAll('.modal-opt-input').forEach(function (inp) {
          var idx = Number(inp.getAttribute('data-idx'));
          if (q.options[idx]) q.options[idx].text = inp.value;
        });
        var checked = [];
        document.querySelectorAll('.modal-ans-choice:checked').forEach(function (cb) {
          checked.push(cb.value);
        });
        q.answer = checked;
      } else if (q.type === 'boolean') {
        var r = document.querySelector('input[name="modalBoolAns"]:checked');
        q.answer = [r ? r.value : 'A'];
      } else {
        var sa = $('modalShortAns');
        q.answer = sa ? sa.value : '';
      }
    }

    function mountModal() {
      $('modalQType').onchange = function (e) {
        syncFieldsFromDom();
        q.type = e.target.value;
        if ((q.type === 'single' || q.type === 'multiple') && (!q.options || q.options.length < 2)) {
          q.options = [
            { key: 'A', text: '' },
            { key: 'B', text: '' },
            { key: 'C', text: '' },
            { key: 'D', text: '' }
          ];
          q.answer = ['A'];
        } else if (q.type === 'boolean') {
          q.options = Parser.defaultBooleanOptions();
          q.answer = ['A'];
        } else if (q.type === 'short') {
          q.options = [];
          q.answer = typeof q.answer === 'string' ? q.answer : '';
        }
        $('modalBody').innerHTML = buildBody();
        mountModal();
      };
      $('modalQCancel').onclick = closeModal;
      $('modalQSave').onclick = function () {
        syncFieldsFromDom();
        var raw = {
          type: q.type,
          stem: q.stem,
          options: q.type === 'single' || q.type === 'multiple' ? q.options.filter(function (o) { return o.text.trim(); }) : q.options,
          answer: q.answer,
          explanation: q.explanation,
          tags: q.tags
        };
        var validated = Parser.buildValidatedQuestion(raw, q.subjectId, 0);
        if (!validated.question) {
          showToast(validated.error, 'warning');
          return;
        }
        var finalObj = Object.assign({}, existing || {}, validated.question);
        Storage.saveQuestion(finalObj).then(function () {
          closeModal();
          return reloadData();
        }).then(function () {
          showToast(existing ? '题目已更新' : '题目添加成功', 'success');
          renderCurrentView();
        });
      };
    }

    openModal({
      title: existing ? '编辑题目' : '新增题目',
      width: '660px',
      bodyHtml: buildBody(),
      footerHtml:
        '<button type="button" class="btn btn-secondary" id="modalQCancel">取消</button>' +
        '<button type="button" class="btn btn-primary" id="modalQSave">保存题目</button>',
      onMount: mountModal
    });
  }

  // =========================================================================
  // 4. 导入与备份 (Import & Export)
  // =========================================================================
  function downloadTextFile(filename, content, mimeType) {
    var blob = new Blob([content], { type: mimeType || 'text/plain;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function renderImport(container) {
    var subOptions = '<option value="__new__">+ 创建新科目...</option>';
    STATE.subjects.forEach(function (s) {
      subOptions +=
        '<option value="' + escapeHtml(s.id) + '"' + (STATE.importTargetSubjectId === s.id ? ' selected' : '') + '>' +
        escapeHtml(s.icon + ' ' + s.name) + '</option>';
    });
    if (!STATE.importTargetSubjectId && STATE.subjects.length > 0) {
      STATE.importTargetSubjectId = STATE.subjects[0].id;
    } else if (STATE.subjects.length === 0) {
      STATE.importTargetSubjectId = '__new__';
    }

    var tabContentHtml = '';
    if (STATE.importTab === 'text') {
      tabContentHtml =
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:8px;">' +
        '  <span style="font-size:13px;color:var(--text-secondary);">支持粘贴常规题库文本（题号 + 选项 A/B/C/D + 答案：+ 解析：），自动识别单选/多选/判断/简答</span>' +
        '  <button type="button" class="btn btn-outline btn-sm" id="fillSampleTextBtn">填入示例文本</button>' +
        '</div>' +
        '<textarea class="textarea" id="importTextArea" rows="10" placeholder="示例：\n1. JavaScript 中声明常量使用哪个关键字？\nA. var\nB. let\nC. const\nD. static\n答案：C\n解析：const 用于声明只读常量。">' + escapeHtml(STATE.importRawText) + '</textarea>' +
        '<div style="margin-top:12px;"><button type="button" class="btn btn-primary" id="parseTextBtn">解析预览</button></div>';
    } else if (STATE.importTab === 'csv') {
      tabContentHtml =
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px;">' +
        '  <span style="font-size:13px;color:var(--text-secondary);">支持 Excel 另存为的 UTF-8 CSV 表格，包含：题型,题干,选项A-F,答案,解析,标签</span>' +
        '  <button type="button" class="btn btn-outline btn-sm" id="dlCsvTemplateBtn">下载 CSV 模板</button>' +
        '</div>' +
        '<div class="dropzone" id="csvDropzone">' +
        '  <p style="margin:0 0 8px;font-weight:600;">点击选择 CSV 文件，或将文件拖拽到此处</p>' +
        '  <p style="margin:0;font-size:13px;color:var(--text-muted);">自动兼容 UTF-8 BOM 及带换行、引号的单元格</p>' +
        '  <input type="file" id="csvFileInput" accept=".csv,text/csv" style="display:none;">' +
        '</div>';
    } else {
      tabContentHtml =
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px;">' +
        '  <span style="font-size:13px;color:var(--text-secondary);">支持上传或粘贴 JSON 数组 / { "questions": [...] } 格式题库</span>' +
        '  <div style="display:flex;gap:8px;">' +
        '    <button type="button" class="btn btn-outline btn-sm" id="fillSampleJsonBtn">填入示例 JSON</button>' +
        '    <button type="button" class="btn btn-outline btn-sm" id="dlJsonTemplateBtn">下载 JSON 模板</button>' +
        '  </div>' +
        '</div>' +
        '<div class="dropzone" id="jsonDropzone" style="margin-bottom:12px;padding:16px;">' +
        '  <span>点击选择 .json 文件（或直接粘贴到下方文本框）</span>' +
        '  <input type="file" id="jsonFileInput" accept=".json,application/json" style="display:none;">' +
        '</div>' +
        '<textarea class="textarea" id="importJsonArea" rows="7" placeholder="粘贴 JSON 内容...">' + escapeHtml(STATE.importRawText) + '</textarea>' +
        '<div style="margin-top:12px;"><button type="button" class="btn btn-primary" id="parseJsonBtn">解析预览</button></div>';
    }

    var previewHtml = '';
    if (STATE.importPreview) {
      var pv = STATE.importPreview;
      var counts = { single: 0, multiple: 0, boolean: 0, short: 0 };
      pv.valid.forEach(function (q) { counts[q.type] = (counts[q.type] || 0) + 1; });

      var rowsHtml = pv.valid.slice(0, 12).map(function (q, idx) {
        return (
          '<tr>' +
          '<td>' + (idx + 1) + '</td>' +
          '<td><span class="badge badge-info">' + escapeHtml(Parser.TYPE_LABELS[q.type] || q.type) + '</span></td>' +
          '<td>' + escapeHtml(q.stem) + '</td>' +
          '<td>' + escapeHtml(formatAnswerDisplay(q)) + '</td>' +
          '<td>' + escapeHtml((q.tags || []).join(', ')) + '</td>' +
          '</tr>'
        );
      }).join('');

      var errHtml = '';
      if (pv.errors.length > 0) {
        errHtml =
          '<div class="explanation-box is-wrong" style="margin-top:12px;">' +
          '  <div class="explanation-header"><span>以下 ' + pv.errors.length + ' 条未能识别（已跳过）</span></div>' +
          pv.errors.slice(0, 8).map(function (er) {
            return '<div style="font-size:13px;">• ' + escapeHtml(er.message) + '</div>';
          }).join('') +
          '</div>';
      }

      previewHtml =
        '<div class="card" style="margin-top:18px;">' +
        '  <div class="section-title">' +
        '    <span>解析结果预览（有效 ' + pv.valid.length + ' 题）</span>' +
        '    <div style="display:flex;gap:6px;flex-wrap:wrap;">' +
        '      <span class="badge">单选 ' + counts.single + '</span>' +
        '      <span class="badge">多选 ' + counts.multiple + '</span>' +
        '      <span class="badge">判断 ' + counts.boolean + '</span>' +
        '      <span class="badge">简答 ' + counts.short + '</span>' +
        '    </div>' +
        '  </div>' +
        (pv.valid.length > 0
          ? '<div class="preview-table-wrap"><table class="data-table"><thead><tr><th>#</th><th>题型</th><th>题干</th><th>答案</th><th>标签</th></tr></thead><tbody>' +
            rowsHtml +
            '</tbody></table></div>' +
            (pv.valid.length > 12 ? '<div style="font-size:12px;color:var(--text-muted);margin-top:6px;">仅预览前 12 题，全部 ' + pv.valid.length + ' 题均会导入。</div>' : '')
          : '') +
        errHtml +
        '  <div style="margin-top:16px;display:flex;justify-content:flex-end;gap:10px;">' +
        '    <button type="button" class="btn btn-secondary" id="clearPreviewBtn">清空预览</button>' +
        '    <button type="button" class="btn btn-success" id="confirmImportBtn"' + (pv.valid.length === 0 ? ' disabled' : '') + '>确认导入到目标科目</button>' +
        '  </div>' +
        '</div>';
    }

    var exportSubjectOpts = '<option value="all">全部科目 (' + STATE.questions.length + ' 题)</option>';
    STATE.subjects.forEach(function (s) {
      var cnt = STATE.questions.filter(function (q) { return q.subjectId === s.id; }).length;
      exportSubjectOpts += '<option value="' + escapeHtml(s.id) + '">' + escapeHtml(s.name) + ' (' + cnt + ' 题)</option>';
    });

    var CloudSync = StudyApp.CloudSync;
    var syncCfg = CloudSync ? CloudSync.getConfig() : { token: '', gistId: '', username: '', autoSync: true, lastSyncedAt: null };

    container.innerHTML =
      '<div class="page-header">' +
      '  <div><h1 class="page-title">题库导入与备份</h1><p class="page-subtitle">支持批量文本粘贴、CSV 表格、JSON 导入、全库备份与多端云同步</p></div>' +
      '</div>' +
      '<div class="card">' +
      '  <div class="form-grid" style="margin-bottom:14px;">' +
      '    <div class="form-group">' +
      '      <label class="form-label" for="importTargetSubject">导入目标科目</label>' +
      '      <select class="select" id="importTargetSubject">' + subOptions + '</select>' +
      '    </div>' +
      (STATE.importTargetSubjectId === '__new__'
        ? '<div class="form-group"><label class="form-label" for="importNewSubInput">新科目名称 *</label>' +
          '<input type="text" class="input" id="importNewSubInput" value="' + escapeHtml(STATE.importNewSubjectName) + '" placeholder="输入要新建的科目名称"></div>'
        : '') +
      '  </div>' +
      '  <div class="tabs">' +
      '    <button type="button" class="tab-btn ' + (STATE.importTab === 'text' ? 'active' : '') + '" data-imp-tab="text">智能文本粘贴</button>' +
      '    <button type="button" class="tab-btn ' + (STATE.importTab === 'csv' ? 'active' : '') + '" data-imp-tab="csv">CSV / Excel 导入</button>' +
      '    <button type="button" class="tab-btn ' + (STATE.importTab === 'json' ? 'active' : '') + '" data-imp-tab="json">JSON 导入</button>' +
      '  </div>' +
      tabContentHtml +
      '</div>' +
      previewHtml +
      '<div class="card" style="margin-top:18px;">' +
      '  <div class="section-title"><span>导出题库与全库备份</span></div>' +
      '  <div class="form-grid">' +
      '    <div class="form-group">' +
      '      <label class="form-label" for="exportSubSelect">按科目导出题目</label>' +
      '      <select class="select" id="exportSubSelect">' + exportSubjectOpts + '</select>' +
      '      <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;">' +
      '        <button type="button" class="btn btn-outline btn-sm" id="exportCsvBtn">导出 CSV (Excel)</button>' +
      '        <button type="button" class="btn btn-outline btn-sm" id="exportJsonBtn">导出 JSON</button>' +
      '      </div>' +
      '    </div>' +
      '    <div class="form-group">' +
      '      <label class="form-label">整站学习进度与题库备份</label>' +
      '      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px;">' +
      '        <button type="button" class="btn btn-secondary btn-sm" id="backupExportBtn">导出全库备份 (.json)</button>' +
      '        <button type="button" class="btn btn-secondary btn-sm" id="backupImportBtn">恢复全库备份</button>' +
      '        <button type="button" class="btn btn-outline btn-sm" id="syncBuiltinPacksBtn">重新同步内置题库</button>' +
      '        <input type="file" id="backupFileInput" accept=".json,application/json" style="display:none;">' +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '</div>' +
      '<details class="card advanced-disclosure" style="margin-top:18px;">' +
      '  <summary>' +
      '    <span>高级备份：GitHub 私有 Gist 双向同步（可选）</span>' +
      (syncCfg.username ? '<span class="badge badge-success">已连接 @' + escapeHtml(syncCfg.username) + '</span>' : '<span class="badge">点击展开配置</span>') +
      '  </summary>' +
      '  <p style="margin:0 0 12px;font-size:13px;color:var(--text-secondary);line-height:1.6;">' +
      '    你已开启云端账号同步；如需额外备份到个人 GitHub 私有 Gist，可在此填写仅含 <code>gist</code> 权限的 Token，凭据仅保存在当前设备本地。' +
      '  </p>' +
      '  <div class="form-grid">' +
      '    <div class="form-group">' +
      '      <label class="form-label" for="cloudTokenInput">GitHub Token (gist 权限)</label>' +
      '      <input type="password" class="input" id="cloudTokenInput" value="' + escapeHtml(syncCfg.token || '') + '" placeholder="ghp_... 或 github_pat_...">' +
      '    </div>' +
      '    <div class="form-group">' +
      '      <label class="form-label">同步状态</label>' +
      '      <div style="font-size:13px;color:var(--text-secondary);padding:8px 0;">' +
      (syncCfg.gistId ? 'Gist ID: <code>' + escapeHtml(syncCfg.gistId) + '</code><br>' : '首次同步将自动创建私有 Gist<br>') +
      '上次同步：' + escapeHtml(syncCfg.lastSyncedAt ? formatDate(syncCfg.lastSyncedAt) : '尚未同步') +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '  <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-top:6px;">' +
      '    <label class="checkbox-row">' +
      '      <input type="checkbox" id="cloudAutoSyncCb"' + (syncCfg.autoSync ? ' checked' : '') + '>' +
      '      <span>每次练习交卷后自动云同步</span>' +
      '    </label>' +
      '    <div style="display:flex;gap:8px;flex-wrap:wrap;">' +
      (syncCfg.token ? '<button type="button" class="btn btn-danger btn-sm" id="cloudClearBtn">清除云同步配置</button>' : '') +
      '      <button type="button" class="btn btn-primary btn-sm" id="cloudSyncNowBtn">保存并立即双向同步</button>' +
      '    </div>' +
      '  </div>' +
      '</details>';

    bindImportEvents(container);
  }

  function bindImportEvents(container) {
    $('importTargetSubject').onchange = function (e) {
      STATE.importTargetSubjectId = e.target.value;
      renderImport(container);
    };
    var newSubInp = $('importNewSubInput');
    if (newSubInp) {
      newSubInp.oninput = function () { STATE.importNewSubjectName = newSubInp.value; };
    }
    container.querySelectorAll('[data-imp-tab]').forEach(function (btn) {
      btn.onclick = function () {
        STATE.importTab = btn.getAttribute('data-imp-tab');
        STATE.importPreview = null;
        renderImport(container);
      };
    });

    if (STATE.importTab === 'text') {
      $('importTextArea').oninput = function (e) { STATE.importRawText = e.target.value; };
      $('fillSampleTextBtn').onclick = function () {
        STATE.importRawText = Parser.getSampleText();
        $('importTextArea').value = STATE.importRawText;
      };
      $('parseTextBtn').onclick = function () {
        STATE.importRawText = $('importTextArea').value;
        STATE.importPreview = Parser.parseSmartText(STATE.importRawText, '');
        renderImport(container);
      };
    } else if (STATE.importTab === 'csv') {
      $('dlCsvTemplateBtn').onclick = function () {
        downloadTextFile('题库导入模板.csv', Parser.getSampleCSV(), 'text/csv;charset=utf-8');
      };
      var csvDz = $('csvDropzone');
      var csvInp = $('csvFileInput');
      csvDz.onclick = function () { csvInp.click(); };
      csvDz.ondragover = function (e) { e.preventDefault(); csvDz.classList.add('dragover'); };
      csvDz.ondragleave = function () { csvDz.classList.remove('dragover'); };
      csvDz.ondrop = function (e) {
        e.preventDefault();
        csvDz.classList.remove('dragover');
        if (e.dataTransfer.files && e.dataTransfer.files[0]) readAndParseCsvFile(e.dataTransfer.files[0], container);
      };
      csvInp.onchange = function () {
        if (csvInp.files && csvInp.files[0]) readAndParseCsvFile(csvInp.files[0], container);
      };
    } else {
      $('importJsonArea').oninput = function (e) { STATE.importRawText = e.target.value; };
      $('fillSampleJsonBtn').onclick = function () {
        STATE.importRawText = Parser.getSampleJSON();
        $('importJsonArea').value = STATE.importRawText;
      };
      $('dlJsonTemplateBtn').onclick = function () {
        downloadTextFile('题库导入模板.json', Parser.getSampleJSON(), 'application/json;charset=utf-8');
      };
      var jsonDz = $('jsonDropzone');
      var jsonInp = $('jsonFileInput');
      jsonDz.onclick = function () { jsonInp.click(); };
      jsonInp.onchange = function () {
        if (jsonInp.files && jsonInp.files[0]) {
          var reader = new FileReader();
          reader.onload = function () {
            STATE.importRawText = String(reader.result || '');
            STATE.importPreview = Parser.parseJSON(STATE.importRawText, '');
            renderImport(container);
          };
          reader.readAsText(jsonInp.files[0], 'utf-8');
        }
      };
      $('parseJsonBtn').onclick = function () {
        STATE.importRawText = $('importJsonArea').value;
        STATE.importPreview = Parser.parseJSON(STATE.importRawText, '');
        renderImport(container);
      };
    }

    var clearPv = $('clearPreviewBtn');
    if (clearPv) {
      clearPv.onclick = function () {
        STATE.importPreview = null;
        renderImport(container);
      };
    }

    var confirmImp = $('confirmImportBtn');
    if (confirmImp) {
      confirmImp.onclick = function () {
        if (!STATE.importPreview || !STATE.importPreview.valid.length) return;
        var ensureSubjectPromise;
        if (STATE.importTargetSubjectId === '__new__') {
          var newName = STATE.importNewSubjectName.trim();
          if (!newName) {
            showToast('请输入要新建的科目名称', 'warning');
            return;
          }
          ensureSubjectPromise = Storage.saveSubject({
            name: newName,
            color: SUBJECT_COLORS[STATE.subjects.length % SUBJECT_COLORS.length],
            icon: SUBJECT_ICONS[STATE.subjects.length % SUBJECT_ICONS.length]
          }).then(function (s) { return s.id; });
        } else {
          ensureSubjectPromise = Promise.resolve(STATE.importTargetSubjectId);
        }

        ensureSubjectPromise.then(function (targetSubId) {
          var toSave = STATE.importPreview.valid.map(function (q) {
            return Object.assign({}, q, { subjectId: targetSubId });
          });
          return Storage.bulkSaveQuestions(toSave).then(function () {
            return targetSubId;
          });
        }).then(function (targetSubId) {
          var importedCount = STATE.importPreview.valid.length;
          STATE.importPreview = null;
          STATE.importRawText = '';
          STATE.importNewSubjectName = '';
          STATE.importTargetSubjectId = targetSubId;
          return reloadData().then(function () {
            showToast('成功导入 ' + importedCount + ' 道题目', 'success');
            renderCurrentView();
          });
        });
      };
    }

    $('exportCsvBtn').onclick = function () {
      var sid = $('exportSubSelect').value;
      var qs = sid === 'all' ? STATE.questions : STATE.questions.filter(function (q) { return q.subjectId === sid; });
      if (!qs.length) {
        showToast('所选范围没有可导出的题目', 'warning');
        return;
      }
      var name = sid === 'all' ? '全部题库' : getQuestionSubjectName(sid);
      downloadTextFile(name + '.csv', Parser.exportToCSV(qs), 'text/csv;charset=utf-8');
    };

    $('exportJsonBtn').onclick = function () {
      var sid = $('exportSubSelect').value;
      var qs = sid === 'all' ? STATE.questions : STATE.questions.filter(function (q) { return q.subjectId === sid; });
      if (!qs.length) {
        showToast('所选范围没有可导出的题目', 'warning');
        return;
      }
      var sub = sid === 'all' ? null : getSubjectById(sid);
      var name = sub ? sub.name : '全部题库';
      downloadTextFile(name + '.json', Parser.exportToJSON(sub, qs), 'application/json;charset=utf-8');
    };

    $('backupExportBtn').onclick = function () {
      Storage.exportBackup().then(function (data) {
        var stamp = new Date().toISOString().slice(0, 10);
        downloadTextFile('智学题库备份_' + stamp + '.json', JSON.stringify(data, null, 2), 'application/json;charset=utf-8');
        showToast('全库备份已导出', 'success');
      });
    };

    $('backupImportBtn').onclick = function () { $('backupFileInput').click(); };
    $('backupFileInput').onchange = function () {
      var file = $('backupFileInput').files && $('backupFileInput').files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var parsed = JSON.parse(String(reader.result || ''));
          confirmDialog('恢复全库备份', '选择「确认覆盖」将用备份文件替换当前本地所有科目、题目与记录。确定继续吗？', '确认覆盖恢复', true)
            .then(function (ok) {
              if (!ok) return;
              Storage.importBackup(parsed, 'replace').then(reloadData).then(function () {
                showToast('备份恢复成功', 'success');
                renderCurrentView();
              });
            });
        } catch (err) {
          showToast('备份文件解析失败：' + err.message, 'error');
        }
      };
      reader.readAsText(file, 'utf-8');
    };

    $('syncBuiltinPacksBtn').onclick = function () {
      confirmDialog('重新同步内置题库', '将合并同步全部内置题库（金融科技、金融风险管理、计量经济学、金融市场学），自动匹配已有同名科目并跳过重复题目，不会删除你已有的自建数据。', '确认同步', false)
        .then(function (ok) {
          if (!ok) return;
          syncBuiltinPacksIfNeeded(true).then(function (count) {
            showToast(count > 0 ? '已新增同步 ' + count + ' 道内置题目' : '内置题库已是最新，无新增题目', 'success');
            renderCurrentView();
          });
        });
    };

    var cloudAutoCb = $('cloudAutoSyncCb');
    if (cloudAutoCb && StudyApp.CloudSync) {
      cloudAutoCb.onchange = function () {
        StudyApp.CloudSync.saveConfig({ autoSync: cloudAutoCb.checked });
      };
    }

    var cloudClearBtn = $('cloudClearBtn');
    if (cloudClearBtn && StudyApp.CloudSync) {
      cloudClearBtn.onclick = function () {
        confirmDialog('清除云同步配置', '仅移除当前设备保存的 GitHub Token 与同步记录，不会删除本地题库或 GitHub 上的私有 Gist。确定清除吗？', '确认清除', true)
          .then(function (ok) {
            if (!ok) return;
            StudyApp.CloudSync.clearConfig();
            showToast('已清除云同步配置', 'success');
            renderImport(container);
          });
      };
    }

    var cloudSyncBtn = $('cloudSyncNowBtn');
    if (cloudSyncBtn && StudyApp.CloudSync) {
      cloudSyncBtn.onclick = function () {
        var tokenVal = ($('cloudTokenInput').value || '').trim();
        if (!tokenVal) {
          showToast('请输入带有 gist 权限的 GitHub Token', 'warning');
          return;
        }
        StudyApp.CloudSync.saveConfig({
          token: tokenVal,
          autoSync: cloudAutoCb ? cloudAutoCb.checked : true
        });
        cloudSyncBtn.disabled = true;
        cloudSyncBtn.textContent = '正在同步...';
        StudyApp.CloudSync.syncNow(Storage)
          .then(function (summary) {
            return reloadData().then(function () { return summary; });
          })
          .then(function (summary) {
            showToast('同步成功！共 ' + summary.subjects + ' 个科目，' + summary.questions + ' 道题目', 'success');
            renderImport(container);
          })
          .catch(function (err) {
            showToast('云同步失败：' + err.message, 'error');
            renderImport(container);
          });
      };
    }
  }

  function readAndParseCsvFile(file, container) {
    var reader = new FileReader();
    reader.onload = function () {
      var text = String(reader.result || '');
      STATE.importPreview = Parser.parseCSV(text, '');
      renderImport(container);
    };
    reader.readAsText(file, 'utf-8');
  }

  // =========================================================================
  // 5. 错题本与收藏 (Mistakes & Starred)
  // =========================================================================
  function renderMistakes(container) {
    var subOpts = '<option value="all"' + (STATE.mistakesSubjectId === 'all' ? ' selected' : '') + '>全部科目</option>';
    STATE.subjects.forEach(function (s) {
      subOpts += '<option value="' + escapeHtml(s.id) + '"' + (STATE.mistakesSubjectId === s.id ? ' selected' : '') + '>' + escapeHtml(s.name) + '</option>';
    });

    var list = STATE.questions.filter(function (q) {
      if (STATE.mistakesSubjectId !== 'all' && q.subjectId !== STATE.mistakesSubjectId) return false;
      if (STATE.mistakesTab === 'wrong') return q.stats && q.stats.wrong > 0;
      return Boolean(q.starred);
    });

    if (STATE.mistakesTab === 'wrong') {
      list.sort(function (a, b) { return (b.stats.wrong || 0) - (a.stats.wrong || 0); });
    }

    var allMistakesExpanded = list.length > 0 && list.every(function (q) {
      return Boolean(STATE.mistakesExpandedIds[q.id]);
    });
    var cardsHtml = '';
    if (list.length === 0) {
      cardsHtml =
        '<div class="card empty-state">' +
        '  <h3>' + (STATE.mistakesTab === 'wrong' ? '错题本目前为空' : '还没有收藏任何题目') + '</h3>' +
        '  <p>' + (STATE.mistakesTab === 'wrong' ? '继续保持！做错的题目会自动汇总到这里方便复盘。' : '刷题时点击右上角星标（或按 S 键）即可收藏重点题目。') + '</p>' +
        '</div>';
    } else {
      cardsHtml = '<div class="question-list">';
      list.forEach(function (q) {
        var isExpanded = Boolean(STATE.mistakesExpandedIds[q.id]);
        cardsHtml +=
          '<div class="question-row is-expandable' + (isExpanded ? ' is-expanded' : '') + '" data-expand-id="' + escapeHtml(q.id) + '">' +
          '  <div class="question-row-main">' +
          '    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
          '      <span class="badge badge-info">' + escapeHtml(Parser.TYPE_LABELS[q.type] || q.type) + '</span>' +
          '      <span class="badge">' + escapeHtml(getQuestionSubjectName(q.subjectId)) + '</span>' +
          (q.stats && q.stats.wrong > 0 ? '<span class="badge badge-danger">做错 ' + q.stats.wrong + ' 次</span>' : '') +
          '    </div>' +
          '    <div class="question-row-stem">' + escapeHtml(q.stem) + '</div>' +
          '    <div class="question-row-answer">参考答案：<strong style="color:var(--success)">' + escapeHtml(formatAnswerDisplay(q)) + '</strong>' +
          (q.explanation ? ' ｜ 含解析' : '') + '</div>' +
          '    <div class="question-detail-drawer">' + renderQuestionDetailHtml(q) + '</div>' +
          '  </div>' +
          '  <div class="question-row-actions">' +
          '    <button type="button" class="btn btn-outline btn-sm row-expand-toggle" aria-expanded="' + (isExpanded ? 'true' : 'false') + '">' + (isExpanded ? '收起选项 ▴' : '查看选项 ▾') + '</button>' +
          (STATE.mistakesTab === 'wrong'
            ? '<button type="button" class="btn btn-outline btn-sm clear-wrong-btn" data-qid="' + escapeHtml(q.id) + '">移出错题本</button>'
            : '<button type="button" class="btn btn-outline btn-sm unstar-btn" data-qid="' + escapeHtml(q.id) + '">取消收藏</button>') +
          '  </div>' +
          '</div>';
      });
      cardsHtml += '</div>';
    }

    container.innerHTML =
      '<div class="page-header">' +
      '  <div><h1 class="page-title">错题本与收藏</h1><p class="page-subtitle">集中复盘易错知识点，一键发起专项随机抽测</p></div>' +
      '  <div class="header-actions">' +
      '    <button type="button" class="btn btn-primary" id="startMistakeQuizBtn"' + (list.length === 0 ? ' disabled' : '') + '>' +
      (STATE.mistakesTab === 'wrong' ? '错题随机抽测 (' + list.length + ')' : '收藏随机抽测 (' + list.length + ')') +
      '    </button>' +
      '  </div>' +
      '</div>' +
      '<div class="card" style="margin-bottom:16px;">' +
      '  <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">' +
      '    <div class="tabs" style="margin-bottom:0;border-bottom:none;">' +
      '      <button type="button" class="tab-btn ' + (STATE.mistakesTab === 'wrong' ? 'active' : '') + '" data-mk-tab="wrong">错题本</button>' +
      '      <button type="button" class="tab-btn ' + (STATE.mistakesTab === 'starred' ? 'active' : '') + '" data-mk-tab="starred">我的收藏</button>' +
      '    </div>' +
      '    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
      (list.length > 0 ? '<button type="button" class="btn btn-outline btn-sm" id="mistakesToggleAllBtn">' + (allMistakesExpanded ? '收起全部选项' : '展开全部选项') + '</button>' : '') +
      '      <select class="select" id="mistakesSubSelect" style="width:auto;min-width:180px;">' + subOpts + '</select>' +
      '    </div>' +
      '  </div>' +
      '</div>' +
      cardsHtml;

    container.querySelectorAll('[data-mk-tab]').forEach(function (btn) {
      btn.onclick = function () {
        STATE.mistakesTab = btn.getAttribute('data-mk-tab');
        STATE.mistakesExpandedIds = {};
        renderMistakes(container);
      };
    });
    $('mistakesSubSelect').onchange = function (e) {
      STATE.mistakesSubjectId = e.target.value;
      STATE.mistakesExpandedIds = {};
      renderMistakes(container);
    };
    $('startMistakeQuizBtn').onclick = function () {
      var strategy = STATE.mistakesTab === 'wrong' ? 'wrong' : 'starred';
      startQuickPractice(STATE.mistakesSubjectId, strategy, Math.min(20, list.length));
    };

    container.querySelectorAll('.clear-wrong-btn').forEach(function (btn) {
      btn.onclick = function () {
        var qid = btn.getAttribute('data-qid');
        var q = STATE.questions.filter(function (x) { return x.id === qid; })[0];
        if (!q) return;
        q.stats = Object.assign({}, q.stats, { wrong: 0, mastery: Math.max(60, (q.stats && q.stats.mastery) || 0) });
        Storage.saveQuestion(q).then(reloadData).then(function () {
          showToast('已从错题本移除', 'success');
          renderMistakes(container);
        });
      };
    });

    container.querySelectorAll('.unstar-btn').forEach(function (btn) {
      btn.onclick = function () {
        toggleQuestionStar(btn.getAttribute('data-qid'));
      };
    });

    bindExpandableRowToggle(container, STATE.mistakesExpandedIds, 'mistakesToggleAllBtn', '.question-row.is-expandable');
  }

  // =========================================================================
  // 全局事件与键盘快捷键
  // =========================================================================
  function isInputFocused(target) {
    if (!target) return false;
    var tag = target.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
  }

  function bindGlobalEvents() {
    document.querySelectorAll('.nav-item').forEach(function (btn) {
      btn.onclick = function () {
        navigateTo(btn.getAttribute('data-view'));
      };
    });

    var menuBtn = $('mobileMenuBtn');
    if (menuBtn) {
      menuBtn.onclick = function () {
        $('sidebar').classList.toggle('open');
        $('sidebarBackdrop').classList.toggle('open');
      };
    }
    var backdropEl = $('sidebarBackdrop');
    if (backdropEl) backdropEl.onclick = closeMobileDrawer;

    var accountBtn = $('accountPillBtn');
    if (accountBtn) {
      accountBtn.onclick = function () {
        if (Auth && Auth.getSession()) {
          openAccountModal();
        } else {
          openAuthModal('login');
        }
      };
    }

    var collapseBtn = $('sidebarCollapseBtn');
    if (collapseBtn) {
      collapseBtn.onclick = function () {
        var collapsed = document.body.classList.toggle('sidebar-collapsed');
        collapseBtn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      };
    }

    document.querySelectorAll('.theme-toggle-btn').forEach(function (btn) {
      btn.onclick = function () {
        var next = STATE.settings.theme === 'dark' ? 'light' : 'dark';
        STATE.settings.theme = next;
        applyTheme(next);
        Storage.saveSettings(STATE.settings);
      };
    });

    $('modalCloseBtn').onclick = closeModal;
    $('modalOverlay').onclick = function (e) {
      if (e.target === $('modalOverlay')) closeModal();
    };

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && $('modalOverlay').classList.contains('open')) {
        closeModal();
        return;
      }
      if (e.key === 'Escape' && STATE.practiceFocusMode) {
        exitFocusMode();
        if (STATE.view === 'practice' && STATE.practicePhase === 'running') {
          renderPracticeRunning($('mainContent'));
        }
        return;
      }
      if (STATE.view !== 'practice' || STATE.practicePhase !== 'running' || !STATE.practiceSession) return;
      if ($('modalOverlay').classList.contains('open')) return;
      if (isInputFocused(e.target)) return;

      var ses = STATE.practiceSession;
      var item = ses.items[ses.currentIndex];
      var q = item.question;
      var keyUpper = e.key.toUpperCase();

      if (/^[1-8]$/.test(e.key)) {
        var letter = String.fromCharCode(64 + Number(e.key));
        handleSelectOption(letter);
        return;
      }
      if (/^[A-H]$/.test(keyUpper)) {
        handleSelectOption(keyUpper);
        return;
      }
      if (e.key === 's' || e.key === 'S') {
        e.preventDefault();
        toggleQuestionStar(q.id);
        return;
      }
      if (e.key === ' ') {
        if (q.type === 'short' && !item.revealed && ses.mode !== 'exam') {
          e.preventDefault();
          item.revealed = true;
          renderPracticeRunning($('mainContent'));
        }
        return;
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        if (ses.mode !== 'exam' && q.type !== 'short' && !item.submitted) {
          submitCurrentChoiceAnswer();
        } else if (ses.currentIndex < ses.items.length - 1) {
          ses.currentIndex += 1;
          renderPracticeRunning($('mainContent'));
        } else {
          finishPracticeSession();
        }
      }
    });
  }

  function registerServiceWorkerSafely() {
    if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;
    if (typeof location === 'undefined') return;
    var isSecureOrLocal =
      location.protocol === 'https:' ||
      location.hostname === 'localhost' ||
      location.hostname === '127.0.0.1';
    if (!isSecureOrLocal) return;

    navigator.serviceWorker.register('./sw.js').catch(function () {
      // 忽略本地调试或无权限时的注册失败
    });
  }

  function getEffectiveAuth() {
    return StudyApp.Auth || Auth;
  }

  function applyInitialTheme() {
    var prefersDark =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-color-scheme: dark)').matches;
    var initialTheme =
      STATE.settings && STATE.settings.theme
        ? STATE.settings.theme
        : prefersDark
          ? 'dark'
          : 'light';
    applyTheme(initialTheme);
  }

  function updateStorageBadge(info) {
    var badgeText = $('storageBadgeText');
    if (badgeText && info) {
      badgeText.textContent = info.mode === 'IndexedDB' ? 'IndexedDB 本地存储' : 'LocalStorage 兼容模式';
    }
  }

  function renderAccountPill() {
    var btn = $('accountPillBtn');
    if (!btn) return;
    var authApi = getEffectiveAuth();
    var ses = authApi && authApi.getSession();
    if (!ses || !ses.user) {
      btn.innerHTML =
        '<span class="account-avatar guest" aria-hidden="true">' +
        '  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
        '    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>' +
        '    <circle cx="12" cy="7" r="4"></circle>' +
        '  </svg>' +
        '</span>' +
        '<span class="account-name">登录</span>';
      btn.setAttribute('title', '登录或注册账号以跨设备同步数据');
      return;
    }

    var name = ses.user.displayName || ses.user.rawIdentifier || '用户';
    var initial = String(name).trim().charAt(0).toUpperCase() || 'U';
    var st = authApi.getStatus ? authApi.getStatus() : { state: 'idle' };
    var dotCls = 'account-sync-dot';
    var dotTitle = '已登录';
    if (st.state === 'syncing') {
      dotCls += ' syncing';
      dotTitle = '正在同步云端数据...';
    } else if (st.state === 'synced') {
      dotCls += ' synced';
      dotTitle = '云端已同步';
    } else if (st.state === 'offline' || st.state === 'error') {
      dotCls += ' ' + st.state;
      dotTitle = st.error || '离线/同步待重试';
    }

    btn.innerHTML =
      '<span class="account-avatar" aria-hidden="true">' + escapeHtml(initial) + '</span>' +
      '<span class="account-name">' + escapeHtml(name) + '</span>' +
      '<span class="' + dotCls + '" title="' + escapeHtml(dotTitle) + '" aria-hidden="true"></span>';
    btn.setAttribute('title', name + ' · ' + dotTitle);
  }

  function hasMeaningfulProgress(backup) {
    if (!backup) return false;
    if (Array.isArray(backup.sessions) && backup.sessions.length > 0) return true;
    return (backup.questions || []).some(function (q) {
      return q.starred || (q.stats && q.stats.attempts > 0);
    });
  }

  function importGuestDataIntoCurrentAccount() {
    if (typeof Storage.exportLegacyGuestBackup !== 'function') {
      return Promise.resolve({ merged: false });
    }
    return Promise.all([
      Storage.exportBackup(),
      Storage.exportLegacyGuestBackup()
    ]).then(function (res) {
      var cur = res[0];
      var guest = res[1];
      if (!guest || ((!guest.subjects || !guest.subjects.length) && (!guest.questions || !guest.questions.length))) {
        return { merged: false };
      }
      var merged =
        StudyApp.CloudSync && typeof StudyApp.CloudSync.mergeDatasets === 'function'
          ? StudyApp.CloudSync.mergeDatasets(cur, guest)
          : cur;
      Storage.setSyncMute(true);
      return Storage.importBackup(merged, 'replace')
        .then(function () {
          Storage.setSyncMute(false);
          return { merged: true, sessions: (merged.sessions || []).length };
        })
        .catch(function (err) {
          Storage.setSyncMute(false);
          throw err;
        });
    });
  }

  function resetTransientViewState() {
    stopPracticeTimer();
    exitFocusMode();
    STATE.practiceSession = null;
    STATE.practicePhase = 'setup';
    STATE.practiceMapOpen = false;
    STATE.practiceExpandedSubjects = {};
    STATE.practiceConfig.scopeMode = 'all';
    STATE.practiceConfig.subjectScopes = {};
    STATE.practiceConfig.subjectId = 'all';
    STATE.practiceConfig.tag = 'all';
    STATE.bankSelectedIds = {};
    STATE.bankRevealedIds = {};
    STATE.bankExpandedIds = {};
    STATE.summaryExpandedIds = {};
    STATE.mistakesExpandedIds = {};
    STATE.importTargetSubjectId = '';
    STATE.bankSubjectId = 'all';
    STATE.bankTag = 'all';
  }

  function activateUserWorkspace(session, importGuestData) {
    var authApi = getEffectiveAuth();
    if (!session || !session.user || !session.user.id) return Promise.resolve();
    resetTransientViewState();
    Storage.setNamespace('u_' + session.user.id);

    return Storage.init()
      .then(function (info) {
        updateStorageBadge(info);
        return reloadData();
      })
      .then(cleanupSampleSubjectsIfNeeded)
      .then(function () {
        return syncBuiltinPacksIfNeeded(false);
      })
      .then(function () {
        return importGuestData ? importGuestDataIntoCurrentAccount() : { merged: false };
      })
      .then(function () {
        return reloadData();
      })
      .then(function () {
        applyInitialTheme();
        renderAccountPill();
        renderCurrentView();
        if (authApi && authApi.isConfigured()) {
          return authApi
            .syncNow(Storage)
            .then(function () {
              return reloadData();
            })
            .then(function () {
              applyInitialTheme();
              renderAccountPill();
              renderCurrentView();
            })
            .catch(function () {
              renderAccountPill();
            });
        }
      });
  }

  function openAuthModal(defaultTab, options) {
    var authApi = getEffectiveAuth();
    var opts = options || {};
    var activeTab = defaultTab === 'register' ? 'register' : 'login';
    var errorMsg = '';
    var busy = false;
    var hasGuest = false;
    var savedIdentifier = '';
    var savedNickname = '';

    function renderModalContent() {
      var configured = authApi ? authApi.isConfigured() : false;
      var subtitle = opts.welcome
        ? '登录后，你的做题进度、错题本与自建题库将云端独立保存，电脑与 iPad 随时同步。'
        : '切换或注册个人学习账号，每位用户的做题数据互相独立。';

      var configBanner = !configured
        ? '<div class="auth-warn-banner">当前尚未填入 Supabase 项目地址与 Key，暂无法连接云端注册/登录。请先点击下方「先以访客模式使用」。</div>'
        : '';
      var errBanner = errorMsg
        ? '<div class="auth-error-banner" role="alert">' + escapeHtml(errorMsg) + '</div>'
        : '';

      var bodyHtml =
        '<div class="auth-hero">' +
        '  <div class="auth-hero-icon" aria-hidden="true">' +
        '    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
        '      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>' +
        '      <circle cx="12" cy="7" r="4"></circle>' +
        '    </svg>' +
        '  </div>' +
        '  <h4 class="auth-hero-title">' + (activeTab === 'login' ? '登录智学题库' : '创建个人学习账号') + '</h4>' +
        '  <p class="auth-hero-sub">' + escapeHtml(subtitle) + '</p>' +
        '</div>' +
        '<div class="tabs auth-tabs" role="tablist">' +
        '  <button type="button" class="tab-btn' + (activeTab === 'login' ? ' active' : '') + '" id="authTabLogin" role="tab">登录</button>' +
        '  <button type="button" class="tab-btn' + (activeTab === 'register' ? ' active' : '') + '" id="authTabRegister" role="tab">注册新账号</button>' +
        '</div>' +
        configBanner +
        errBanner +
        '<form id="authModalForm" novalidate>' +
        '  <div class="form-group">' +
        '    <label class="form-label" for="authIdentifierInput">账号或邮箱</label>' +
        '    <input class="input" id="authIdentifierInput" type="text" autocomplete="username" placeholder="如：alice123 或 name@example.com" value="' + escapeHtml(savedIdentifier) + '">' +
        '    <div class="auth-hint">支持 3-24 位字母/数字/下划线账号，或直接输入邮箱</div>' +
        '  </div>' +
        (activeTab === 'register'
          ? '<div class="form-group">' +
            '  <label class="form-label" for="authNicknameInput">昵称（选填）</label>' +
            '  <input class="input" id="authNicknameInput" type="text" placeholder="用于右上角头像与欢迎语展示" value="' + escapeHtml(savedNickname) + '">' +
            '</div>'
          : '') +
        '  <div class="form-group">' +
        '    <label class="form-label" for="authPasswordInput">密码</label>' +
        '    <input class="input" id="authPasswordInput" type="password" autocomplete="' + (activeTab === 'login' ? 'current-password' : 'new-password') + '" placeholder="至少 6 位密码">' +
        '  </div>' +
        (hasGuest
          ? '<div class="form-group" style="margin-top:8px;">' +
            '  <label class="checkbox-row">' +
            '    <input type="checkbox" id="authMergeGuestCb">' +
            '    <span>将本机原有访客做题记录合并到此账号</span>' +
            '  </label>' +
            '</div>'
          : '') +
        '</form>';

      return bodyHtml;
    }

    function renderFooterHtml() {
      var configured = authApi ? authApi.isConfigured() : false;
      return (
        '<button type="button" class="btn btn-secondary" id="authGuestBtn">先以访客模式使用</button>' +
        '<button type="button" class="btn btn-primary" id="authSubmitBtn"' + (!configured || busy ? ' disabled' : '') + '>' +
        (busy ? (activeTab === 'login' ? '登录中...' : '注册中...') : (activeTab === 'login' ? '登录' : '注册并进入')) +
        '</button>'
      );
    }

    function mountAuthEvents() {
      var idEl = $('authIdentifierInput');
      var nickEl = $('authNicknameInput');
      var pwdEl = $('authPasswordInput');
      var formEl = $('authModalForm');
      var loginTab = $('authTabLogin');
      var regTab = $('authTabRegister');
      var guestBtn = $('authGuestBtn');
      var submitBtn = $('authSubmitBtn');

      function preserveDraft() {
        if (idEl) savedIdentifier = idEl.value || '';
        if (nickEl) savedNickname = nickEl.value || '';
      }

      if (loginTab) {
        loginTab.onclick = function () {
          if (busy || activeTab === 'login') return;
          preserveDraft();
          errorMsg = '';
          activeTab = 'login';
          refreshModal();
        };
      }
      if (regTab) {
        regTab.onclick = function () {
          if (busy || activeTab === 'register') return;
          preserveDraft();
          errorMsg = '';
          activeTab = 'register';
          refreshModal();
        };
      }
      if (guestBtn) {
        guestBtn.onclick = function () {
          if (authApi && authApi.setGuestDismissed) authApi.setGuestDismissed(true);
          closeModal();
        };
      }

      function handleSubmit() {
        if (busy || !authApi || !authApi.isConfigured()) return;
        preserveDraft();
        var identifier = idEl ? idEl.value : '';
        var password = pwdEl ? pwdEl.value : '';
        var nickname = nickEl ? nickEl.value : '';
        var mergeGuest = Boolean($('authMergeGuestCb') && $('authMergeGuestCb').checked);

        errorMsg = '';
        busy = true;
        refreshModal();

        var op =
          activeTab === 'login'
            ? authApi.signIn(identifier, password)
            : authApi.signUp(identifier, password, nickname);

        op.then(function (res) {
          if (res && res.needsEmailConfirm) {
            busy = false;
            errorMsg = '账号已创建，请先查收验证邮件后再登录。';
            activeTab = 'login';
            refreshModal();
            return;
          }
          if (!res || !res.session) {
            throw new Error('未能获取有效会话');
          }
          return activateUserWorkspace(res.session, mergeGuest).then(function () {
            busy = false;
            closeModal();
            showToast('欢迎回来，' + (res.session.user.displayName || '同学'), 'success');
          });
        }).catch(function (err) {
          busy = false;
          errorMsg = (err && err.message) || '操作失败，请重试';
          refreshModal();
        });
      }

      if (submitBtn) submitBtn.onclick = handleSubmit;
      if (formEl) {
        formEl.onsubmit = function (e) {
          e.preventDefault();
          handleSubmit();
        };
      }
      if (pwdEl) {
        pwdEl.onkeydown = function (e) {
          if (e.key === 'Enter') {
            e.preventDefault();
            handleSubmit();
          }
        };
      }
    }

    function refreshModal() {
      var body = $('modalBody');
      var footer = $('modalFooter');
      if (!body || !footer) return;
      body.innerHTML = renderModalContent();
      footer.innerHTML = renderFooterHtml();
      mountAuthEvents();
    }

    openModal({
      title: '个人账号',
      width: '440px',
      bodyHtml: renderModalContent(),
      footerHtml: renderFooterHtml(),
      onMount: function () {
        mountAuthEvents();
        if (typeof Storage.exportLegacyGuestBackup === 'function') {
          Storage.exportLegacyGuestBackup()
            .then(function (guestBackup) {
              if (hasMeaningfulProgress(guestBackup)) {
                hasGuest = true;
                if ($('modalOverlay') && $('modalOverlay').classList.contains('open')) {
                  refreshModal();
                }
              }
            })
            .catch(function () {});
        }
      }
    });
  }

  function openAccountModal() {
    var authApi = getEffectiveAuth();
    var ses = authApi && authApi.getSession();
    if (!ses || !ses.user) {
      openAuthModal('login');
      return;
    }

    var st = authApi.getStatus ? authApi.getStatus() : { state: 'idle' };
    var name = ses.user.displayName || ses.user.rawIdentifier || '学习者';
    var initial = String(name).trim().charAt(0).toUpperCase() || 'U';
    var statusLabel = '等待同步';
    var badgeCls = 'badge';
    if (st.state === 'synced') {
      statusLabel = '云端已同步';
      badgeCls = 'badge badge-success';
    } else if (st.state === 'syncing') {
      statusLabel = '正在同步...';
      badgeCls = 'badge badge-primary';
    } else if (st.state === 'offline' || st.state === 'error') {
      statusLabel = st.error || '离线（已暂存本地）';
      badgeCls = 'badge badge-warning';
    }
    var lastTime = st.lastSyncedAt ? formatDate(st.lastSyncedAt) : '尚未同步';

    var bodyHtml =
      '<div class="account-profile-card">' +
      '  <span class="account-avatar lg" aria-hidden="true">' + escapeHtml(initial) + '</span>' +
      '  <div class="account-profile-meta">' +
      '    <div class="account-profile-name">' + escapeHtml(name) + '</div>' +
      '    <div class="account-profile-id">' + escapeHtml(ses.user.rawIdentifier || ses.user.email || '') + '</div>' +
      '  </div>' +
      '  <span class="' + badgeCls + '">' + escapeHtml(statusLabel) + '</span>' +
      '</div>' +
      '<div class="account-sync-card">' +
      '  <div class="account-sync-row"><span style="color:var(--text-secondary);">最近云端同步</span><strong>' + escapeHtml(lastTime) + '</strong></div>' +
      '  <div class="account-sync-row" style="margin-top:8px;"><span style="color:var(--text-secondary);">当前本地空间</span><span>' + escapeHtml(String(STATE.questions.length)) + ' 题 / ' + escapeHtml(String(STATE.sessions.length)) + ' 次练习</span></div>' +
      '</div>' +
      '<div class="account-actions-stack">' +
      '  <button type="button" class="btn btn-primary" id="acctSyncNowBtn">立即云端双向同步</button>' +
      '  <button type="button" class="btn btn-secondary" id="acctSwitchBtn">切换其他账号</button>' +
      '  <button type="button" class="btn btn-danger" id="acctLogoutBtn">退出登录</button>' +
      '</div>';

    openModal({
      title: '账号与云端同步',
      width: '440px',
      bodyHtml: bodyHtml,
      footerHtml: '<button type="button" class="btn btn-secondary" id="acctCloseBtn">完成</button>',
      onMount: function () {
        var closeBtn = $('acctCloseBtn');
        if (closeBtn) closeBtn.onclick = closeModal;

        var syncBtn = $('acctSyncNowBtn');
        if (syncBtn) {
          syncBtn.onclick = function () {
            if (!authApi.isConfigured()) {
              showToast('尚未配置 Supabase，无法同步云端', 'warning');
              return;
            }
            syncBtn.disabled = true;
            syncBtn.textContent = '正在同步...';
            authApi
              .syncNow(Storage)
              .then(function () {
                return reloadData();
              })
              .then(function () {
                renderAccountPill();
                renderCurrentView();
                showToast('云端数据同步成功', 'success');
                openAccountModal();
              })
              .catch(function (err) {
                syncBtn.disabled = false;
                syncBtn.textContent = '立即云端双向同步';
                renderAccountPill();
                showToast((err && err.message) || '同步失败', 'error');
              });
          };
        }

        var switchBtn = $('acctSwitchBtn');
        if (switchBtn) {
          switchBtn.onclick = function () {
            openAuthModal('login');
          };
        }

        var logoutBtn = $('acctLogoutBtn');
        if (logoutBtn) {
          logoutBtn.onclick = function () {
            logoutBtn.disabled = true;
            logoutBtn.textContent = '正在安全退出...';
            var flush =
              authApi.isConfigured()
                ? authApi.syncNow(Storage).catch(function () {})
                : Promise.resolve();

            flush
              .then(function () {
                return authApi.signOut();
              })
              .then(function () {
                resetTransientViewState();
                Storage.setNamespace(null);
                return Storage.init();
              })
              .then(function (info) {
                updateStorageBadge(info);
                return reloadData();
              })
              .then(cleanupSampleSubjectsIfNeeded)
              .then(function () {
                return syncBuiltinPacksIfNeeded(false);
              })
              .then(function () {
                return reloadData();
              })
              .then(function () {
                applyInitialTheme();
                renderAccountPill();
                renderCurrentView();
                closeModal();
                showToast('已退出登录，当前为访客模式', 'info');
              })
              .catch(function (err) {
                logoutBtn.disabled = false;
                logoutBtn.textContent = '退出登录';
                showToast((err && err.message) || '退出失败', 'error');
              });
          };
        }
      }
    });
  }

  function bootstrap() {
    var authApi = getEffectiveAuth();
    Storage.onMutate(function () {
      var curAuth = getEffectiveAuth();
      if (curAuth && curAuth.getSession()) {
        curAuth.scheduleSync(Storage);
      }
    });
    if (authApi && authApi.onStatusChange) {
      authApi.onStatusChange(renderAccountPill);
    }

    var sessionCheck = authApi ? authApi.ensureValidSession() : Promise.resolve(null);
    var activeSession = null;

    sessionCheck
      .then(function (ses) {
        activeSession = ses;
        if (ses && ses.user && ses.user.id) {
          Storage.setNamespace('u_' + ses.user.id);
        } else {
          Storage.setNamespace(null);
        }
        return Storage.init();
      })
      .then(function (info) {
        updateStorageBadge(info);
        return reloadData();
      })
      .then(cleanupSampleSubjectsIfNeeded)
      .then(function () {
        return syncBuiltinPacksIfNeeded(false);
      })
      .then(function (addedCount) {
        applyInitialTheme();
        setNavActive(STATE.view);
        bindGlobalEvents();
        renderAccountPill();
        renderCurrentView();
        registerServiceWorkerSafely();
        if (addedCount > 0) {
          showToast('已自动同步新题库（+' + addedCount + ' 题）', 'success');
        }
        if (activeSession && authApi && authApi.isConfigured()) {
          authApi
            .syncNow(Storage)
            .then(function () {
              return reloadData();
            })
            .then(function () {
              applyInitialTheme();
              renderAccountPill();
              renderCurrentView();
            })
            .catch(function () {
              renderAccountPill();
            });
        } else if (!activeSession && authApi && authApi.isConfigured() && !authApi.isGuestDismissed()) {
          openAuthModal('login', { welcome: true });
        }
      })
      .catch(function (err) {
        $('mainContent').innerHTML =
          '<div class="card empty-state"><h3>初始化失败</h3><p>' + escapeHtml(err.message) + '</p></div>';
      });
  }

  if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  }

  StudyApp.App = {
    navigateTo: navigateTo,
    sortTagsNaturally: sortTagsNaturally,
    syncBuiltinPacks: syncBuiltinPacksIfNeeded,
    cleanupSampleSubjects: cleanupSampleSubjectsIfNeeded,
    openAuthModal: openAuthModal,
    openAccountModal: openAccountModal,
    activateUserWorkspace: activateUserWorkspace,
    renderAccountPill: renderAccountPill,
    computeStudyActivity: computeStudyActivity,
    computeWeakChapters: computeWeakChapters,
    startChapterPractice: startChapterPractice,
    exitFocusMode: exitFocusMode
  };
})(typeof window !== 'undefined' ? window : globalThis);
