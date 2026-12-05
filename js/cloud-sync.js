(function (root) {
  'use strict';

  var StudyApp = (root.StudyApp = root.StudyApp || {});

  var CONFIG_KEY = 'StudyQuiz_GitHubSync_v1';
  var GIST_FILENAME = 'study-quiz-sync.json';
  var API_BASE = 'https://api.github.com';

  function defaultConfig() {
    return {
      token: '',
      gistId: '',
      username: '',
      autoSync: true,
      lastSyncedAt: null
    };
  }

  function getConfig() {
    try {
      var raw = root.localStorage.getItem(CONFIG_KEY);
      if (!raw) return defaultConfig();
      var parsed = JSON.parse(raw);
      return Object.assign(defaultConfig(), parsed || {});
    } catch (e) {
      return defaultConfig();
    }
  }

  function saveConfig(partial) {
    var next = Object.assign(getConfig(), partial || {});
    try {
      root.localStorage.setItem(CONFIG_KEY, JSON.stringify(next));
    } catch (e) {
      throw new Error('保存云同步配置失败：' + e.message);
    }
    return next;
  }

  function clearConfig() {
    try {
      root.localStorage.removeItem(CONFIG_KEY);
    } catch (e) {
      // ignore
    }
    return defaultConfig();
  }

  function isAutoSyncEnabled() {
    var cfg = getConfig();
    return Boolean(cfg.token && cfg.autoSync);
  }

  function normText(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/[\s，。、；：！？,.;:!?'"“”‘’（）()\[\]【】《》<>+\-—_]/g, '');
  }

  function questionContentKey(q) {
    var stem = normText(q && q.stem);
    var opts = ((q && q.options) || [])
      .map(function (o) { return normText(o && o.text); })
      .sort()
      .join('|');
    return stem + '||' + opts;
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function mergeStats(sA, sB) {
    var a = sA || {};
    var b = sB || {};
    var attA = Number(a.attempts) || 0;
    var attB = Number(b.attempts) || 0;
    var tsA = Number(a.lastPracticedAt) || 0;
    var tsB = Number(b.lastPracticedAt) || 0;

    var pickB = false;
    if (attB > attA) {
      pickB = true;
    } else if (attB === attA) {
      if (tsB > tsA) pickB = true;
      else if (tsB === tsA && (Number(b.mastery) || 0) > (Number(a.mastery) || 0)) pickB = true;
    }

    var chosen = pickB ? b : a;
    return {
      winner: pickB ? 'b' : 'a',
      stats: {
        attempts: Number(chosen.attempts) || 0,
        correct: Number(chosen.correct) || 0,
        wrong: Number(chosen.wrong) || 0,
        lastPracticedAt: chosen.lastPracticedAt || null,
        mastery: typeof chosen.mastery === 'number' ? Math.max(0, Math.min(100, chosen.mastery)) : 0
      }
    };
  }

  function mergeTags(tA, tB) {
    var seen = {};
    var out = [];
    (tA || []).concat(tB || []).forEach(function (t) {
      var s = String(t || '').trim();
      if (s && !seen[s]) {
        seen[s] = true;
        out.push(s);
      }
    });
    return out;
  }

  function mergeDatasets(localData, remoteData) {
    var loc = localData || {};
    var rem = remoteData || {};

    var localSubs = Array.isArray(loc.subjects) ? loc.subjects : [];
    var remoteSubs = Array.isArray(rem.subjects) ? rem.subjects : [];

    var mergedSubs = [];
    var subById = {};
    var subByName = {};
    var remoteSubIdMap = {};

    localSubs.forEach(function (s) {
      var copy = clone(s);
      mergedSubs.push(copy);
      subById[copy.id] = copy;
      var nameKey = String(copy.name || '').trim();
      if (nameKey) subByName[nameKey] = copy;
      remoteSubIdMap[copy.id] = copy.id;
    });

    remoteSubs.forEach(function (rs) {
      var nameKey = String(rs.name || '').trim();
      var existing = subById[rs.id] || (nameKey ? subByName[nameKey] : null);
      if (existing) {
        remoteSubIdMap[rs.id] = existing.id;
        var exUpdated = Number(existing.updatedAt || existing.createdAt || 0);
        var rsUpdated = Number(rs.updatedAt || rs.createdAt || 0);
        if (rsUpdated > exUpdated) {
          existing.name = rs.name || existing.name;
          existing.description = rs.description != null ? rs.description : existing.description;
          existing.color = rs.color || existing.color;
          existing.icon = rs.icon || existing.icon;
          existing.updatedAt = rsUpdated;
        }
        if (rs.createdAt && (!existing.createdAt || rs.createdAt < existing.createdAt)) {
          existing.createdAt = rs.createdAt;
        }
      } else {
        var copy = clone(rs);
        mergedSubs.push(copy);
        subById[copy.id] = copy;
        if (nameKey) subByName[nameKey] = copy;
        remoteSubIdMap[rs.id] = copy.id;
      }
    });

    var localQs = Array.isArray(loc.questions) ? loc.questions : [];
    var remoteQs = Array.isArray(rem.questions) ? rem.questions : [];
    var mergedQs = [];
    var qById = {};
    var qBySubAndKey = {};

    function indexQuestion(q) {
      qById[q.id] = q;
      if (!qBySubAndKey[q.subjectId]) qBySubAndKey[q.subjectId] = {};
      qBySubAndKey[q.subjectId][questionContentKey(q)] = q;
    }

    localQs.forEach(function (q) {
      var copy = clone(q);
      copy.subjectId = remoteSubIdMap[copy.subjectId] || copy.subjectId;
      mergedQs.push(copy);
      indexQuestion(copy);
    });

    remoteQs.forEach(function (rq) {
      var mappedSubId = remoteSubIdMap[rq.subjectId] || rq.subjectId;
      var contentKey = questionContentKey(rq);
      var existing = qById[rq.id] || (qBySubAndKey[mappedSubId] && qBySubAndKey[mappedSubId][contentKey]);

      if (existing) {
        existing.tags = mergeTags(existing.tags, rq.tags);
        var ms = mergeStats(existing.stats, rq.stats);
        existing.stats = ms.stats;

        var exAtt = (existing.stats && existing.stats.attempts) || 0;
        var rqAtt = (rq.stats && rq.stats.attempts) || 0;
        if (ms.winner === 'b') {
          existing.starred = Boolean(rq.starred);
        } else if (exAtt === 0 && rqAtt === 0) {
          existing.starred = Boolean(existing.starred || rq.starred);
        }

        if (rq.explanation && (!existing.explanation || rq.explanation.length > existing.explanation.length)) {
          existing.explanation = rq.explanation;
        }
      } else {
        var copy = clone(rq);
        copy.subjectId = mappedSubId;
        mergedQs.push(copy);
        indexQuestion(copy);
      }
    });

    // Merge sessions by id, descending by finishedAt, capped at 200
    var localSessions = Array.isArray(loc.sessions) ? loc.sessions : [];
    var remoteSessions = Array.isArray(rem.sessions) ? rem.sessions : [];
    var sesMap = {};
    localSessions.concat(remoteSessions).forEach(function (ses) {
      if (!ses || !ses.id) return;
      var copy = clone(ses);
      if (copy.subjectId && remoteSubIdMap[copy.subjectId]) {
        copy.subjectId = remoteSubIdMap[copy.subjectId];
      }
      if (!sesMap[copy.id] || (copy.finishedAt || 0) > (sesMap[copy.id].finishedAt || 0)) {
        sesMap[copy.id] = copy;
      }
    });
    var mergedSessions = Object.keys(sesMap).map(function (k) { return sesMap[k]; });
    mergedSessions.sort(function (a, b) { return (b.finishedAt || 0) - (a.finishedAt || 0); });
    if (mergedSessions.length > 200) mergedSessions = mergedSessions.slice(0, 200);

    // Merge settings without any credentials
    var locSet = loc.settings || {};
    var remSet = rem.settings || {};
    var mergedPacks = Object.assign({}, remSet.importedPacks || {}, locSet.importedPacks || {});
    var mergedSettings = {
      id: 'app_settings',
      theme: locSet.theme || remSet.theme || 'light',
      seeded: Boolean(locSet.seeded || remSet.seeded),
      importedPacks: mergedPacks,
      defaultCount: locSet.defaultCount || remSet.defaultCount || 10,
      defaultMode: locSet.defaultMode || remSet.defaultMode || 'instant',
      shuffleOptions: typeof locSet.shuffleOptions === 'boolean' ? locSet.shuffleOptions : true
    };

    return {
      app: 'StudyQuiz',
      version: 1,
      exportedAt: new Date().toISOString(),
      subjects: mergedSubs,
      questions: mergedQs,
      sessions: mergedSessions,
      settings: mergedSettings
    };
  }

  function ghFetch(url, token, options) {
    var opts = Object.assign({}, options || {});
    var headers = Object.assign(
      {
        'Accept': 'application/vnd.github+json',
        'Authorization': 'Bearer ' + token
      },
      opts.headers || {}
    );
    opts.headers = headers;

    return root.fetch(url, opts).then(function (res) {
      if (!res.ok) {
        return res.text().then(function (txt) {
          var msg = 'GitHub API 错误 (' + res.status + ')';
          try {
            var j = JSON.parse(txt);
            if (j && j.message) msg += '：' + j.message;
          } catch (e) {
            // ignore
          }
          if (res.status === 401) msg = 'Token 无效或已过期，请检查是否勾选了 gist 权限';
          throw new Error(msg);
        });
      }
      return res.json();
    });
  }

  function findOrInitGist(token, existingGistId) {
    return ghFetch(API_BASE + '/user', token).then(function (user) {
      var username = (user && user.login) || '';
      if (existingGistId) {
        return ghFetch(API_BASE + '/gists/' + encodeURIComponent(existingGistId), token)
          .then(function (gist) {
            return { username: username, gist: gist };
          })
          .catch(function () {
            return searchExistingGist(token, username);
          });
      }
      return searchExistingGist(token, username);
    });
  }

  function searchExistingGist(token, username) {
    return ghFetch(API_BASE + '/gists?per_page=100', token).then(function (list) {
      var found = null;
      if (Array.isArray(list)) {
        for (var i = 0; i < list.length; i++) {
          var g = list[i];
          if (g && g.files && g.files[GIST_FILENAME]) {
            found = g;
            break;
          }
        }
      }
      if (!found) return { username: username, gist: null };
      return ghFetch(API_BASE + '/gists/' + encodeURIComponent(found.id), token).then(function (fullGist) {
        return { username: username, gist: fullGist };
      });
    });
  }

  function readGistData(gist) {
    if (!gist || !gist.files || !gist.files[GIST_FILENAME]) {
      return Promise.resolve(null);
    }
    var fileObj = gist.files[GIST_FILENAME];
    if (fileObj.truncated && fileObj.raw_url) {
      return root.fetch(fileObj.raw_url).then(function (res) {
        if (!res.ok) throw new Error('读取云端同步文件失败');
        return res.json();
      });
    }
    if (!fileObj.content) return Promise.resolve(null);
    try {
      return Promise.resolve(JSON.parse(fileObj.content));
    } catch (e) {
      return Promise.resolve(null);
    }
  }

  function writeGistData(token, gistId, payloadStr) {
    var body = {
      description: '智学题库多端云同步数据 (StudyQuiz)',
      files: {}
    };
    body.files[GIST_FILENAME] = { content: payloadStr };

    if (gistId) {
      return ghFetch(API_BASE + '/gists/' + encodeURIComponent(gistId), token, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
    }

    body.public = false;
    return ghFetch(API_BASE + '/gists', token, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
  }

  function syncNow(storageApi) {
    var cfg = getConfig();
    if (!cfg.token) {
      return Promise.reject(new Error('请先配置 GitHub Token'));
    }
    if (typeof root.fetch !== 'function') {
      return Promise.reject(new Error('当前环境不支持网络请求'));
    }

    return findOrInitGist(cfg.token, cfg.gistId).then(function (info) {
      return Promise.all([
        storageApi.exportBackup(),
        readGistData(info.gist)
      ]).then(function (res) {
        var localData = res[0];
        var remoteData = res[1];
        var merged = mergeDatasets(localData, remoteData);
        var payloadStr = JSON.stringify(merged);

        return storageApi.importBackup(merged, 'replace').then(function () {
          return writeGistData(cfg.token, info.gist ? info.gist.id : '', payloadStr);
        }).then(function (savedGist) {
          var updatedCfg = saveConfig({
            username: info.username,
            gistId: savedGist && savedGist.id ? savedGist.id : (info.gist ? info.gist.id : cfg.gistId),
            lastSyncedAt: Date.now()
          });
          return {
            username: updatedCfg.username,
            gistId: updatedCfg.gistId,
            lastSyncedAt: updatedCfg.lastSyncedAt,
            subjects: merged.subjects.length,
            questions: merged.questions.length,
            sessions: merged.sessions.length
          };
        });
      });
    });
  }

  StudyApp.CloudSync = {
    CONFIG_KEY: CONFIG_KEY,
    GIST_FILENAME: GIST_FILENAME,
    getConfig: getConfig,
    saveConfig: saveConfig,
    clearConfig: clearConfig,
    isAutoSyncEnabled: isAutoSyncEnabled,
    mergeDatasets: mergeDatasets,
    findOrInitGist: findOrInitGist,
    syncNow: syncNow
  };
})(typeof window !== 'undefined' ? window : globalThis);
