(function (root) {
  'use strict';

  var StudyApp = (root.StudyApp = root.StudyApp || {});

  var SESSION_KEY = 'StudyQuiz_AuthSession_v1';
  var GUEST_DISMISS_KEY = 'StudyQuiz_GuestMode_v1';

  var memGuestDismissed = false;
  var statusState = {
    state: 'idle', // idle | syncing | synced | offline | error
    lastSyncedAt: null,
    error: ''
  };
  var statusListeners = [];
  var inFlightSync = null;
  var queuedTrailingSync = false;
  var syncTimer = null;

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function getConfig() {
    var cfg = StudyApp.SupabaseConfig || {};
    return {
      url: String(cfg.url || '').trim().replace(/\/+$/, ''),
      anonKey: String(cfg.anonKey || '').trim()
    };
  }

  function isConfigured() {
    var cfg = getConfig();
    return Boolean(cfg.url && cfg.anonKey);
  }

  function getStatus() {
    return Object.assign({}, statusState);
  }

  function setStatus(partial) {
    statusState = Object.assign({}, statusState, partial || {});
    statusListeners.forEach(function (fn) {
      try {
        fn(getStatus());
      } catch (e) {
        // ignore listener failure
      }
    });
  }

  function onStatusChange(fn) {
    if (typeof fn === 'function' && statusListeners.indexOf(fn) === -1) {
      statusListeners.push(fn);
    }
  }

  function isGuestDismissed() {
    if (memGuestDismissed) return true;
    try {
      return Boolean(root.sessionStorage && root.sessionStorage.getItem(GUEST_DISMISS_KEY) === '1');
    } catch (e) {
      return memGuestDismissed;
    }
  }

  function setGuestDismissed(flag) {
    memGuestDismissed = Boolean(flag);
    try {
      if (root.sessionStorage) {
        if (flag) root.sessionStorage.setItem(GUEST_DISMISS_KEY, '1');
        else root.sessionStorage.removeItem(GUEST_DISMISS_KEY);
      }
    } catch (e) {
      // ignore
    }
  }

  function normalizeIdentifier(raw) {
    var trimmed = String(raw || '').trim();
    if (!trimmed) {
      throw new Error('请输入账号或邮箱');
    }
    if (trimmed.indexOf('@') !== -1) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        throw new Error('邮箱格式不正确，请检查后重试');
      }
      return {
        email: trimmed.toLowerCase(),
        displayName: trimmed.split('@')[0],
        rawIdentifier: trimmed,
        isSyntheticEmail: false
      };
    }
    if (!/^[a-zA-Z0-9._-]{3,24}$/.test(trimmed)) {
      throw new Error('请输入 3-24 位字母/数字/下划线账号，或直接输入邮箱');
    }
    return {
      email: trimmed.toLowerCase() + '@users.studyquiz.app',
      displayName: trimmed,
      rawIdentifier: trimmed,
      isSyntheticEmail: true
    };
  }

  function extractDisplayName(userObj, fallback) {
    if (!userObj) return fallback || '学习者';
    var meta = userObj.user_metadata || {};
    if (meta.display_name) return String(meta.display_name);
    if (meta.login_id) return String(meta.login_id);
    if (userObj.email) {
      var em = String(userObj.email);
      if (em.endsWith('@users.studyquiz.app')) {
        return em.slice(0, -'@users.studyquiz.app'.length);
      }
      return em.split('@')[0];
    }
    return fallback || '学习者';
  }

  function readSession() {
    try {
      var raw = root.localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || !parsed.access_token || !parsed.user || !parsed.user.id) {
        return null;
      }
      return parsed;
    } catch (e) {
      return null;
    }
  }

  function saveSession(authPayload, rawIdHint, nicknameHint) {
    if (!authPayload || !authPayload.access_token || !authPayload.user || !authPayload.user.id) {
      return null;
    }
    var nowSec = Math.floor(Date.now() / 1000);
    var expiresAt = Number(authPayload.expires_at) || (nowSec + (Number(authPayload.expires_in) || 3600));
    var existing = readSession();
    var displayName = nicknameHint || extractDisplayName(
      authPayload.user,
      (existing && existing.user && existing.user.displayName) || rawIdHint
    );
    var session = {
      access_token: authPayload.access_token,
      refresh_token: authPayload.refresh_token || (existing && existing.refresh_token) || '',
      expires_at: expiresAt,
      user: {
        id: authPayload.user.id,
        email: authPayload.user.email || '',
        displayName: displayName,
        rawIdentifier: rawIdHint || (authPayload.user.user_metadata && authPayload.user.user_metadata.login_id) || displayName
      }
    };
    try {
      root.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    } catch (e) {
      throw new Error('保存登录会话失败：' + e.message);
    }
    return session;
  }

  function clearSession() {
    if (syncTimer) {
      clearTimeout(syncTimer);
      syncTimer = null;
    }
    try {
      root.localStorage.removeItem(SESSION_KEY);
    } catch (e) {
      // ignore
    }
    setStatus({ state: 'idle', lastSyncedAt: null, error: '' });
  }

  function translateAuthError(msg, status) {
    var lower = String(msg || '').toLowerCase();
    if (lower.indexOf('already registered') !== -1 || lower.indexOf('already exists') !== -1) {
      return '该账号已被注册，请直接登录';
    }
    if (lower.indexOf('password should be at least') !== -1) {
      return '密码至少需要 6 位字符';
    }
    if (lower.indexOf('invalid login credentials') !== -1) {
      return '账号或密码错误';
    }
    if (lower.indexOf('email not confirmed') !== -1) {
      return '该账号尚未完成邮箱验证，请先检查邮箱或关闭 Supabase 邮箱验证开关';
    }
    if (lower.indexOf('email address') !== -1 && lower.indexOf('invalid') !== -1) {
      return '邮箱或账号格式被拒绝，请尝试使用真实邮箱注册';
    }
    if (status === 429 || lower.indexOf('rate limit') !== -1) {
      return '操作过于频繁，请稍后再试';
    }
    if (lower.indexOf('failed to fetch') !== -1 || lower.indexOf('network') !== -1) {
      return '网络连接失败，请检查网络或 Supabase 配置';
    }
    return msg || ('请求失败 (' + (status || 'network') + ')');
  }

  function supabaseFetch(path, options) {
    var cfg = getConfig();
    if (!cfg.url || !cfg.anonKey) {
      return Promise.reject(new Error('尚未配置 Supabase 项目地址与 Key'));
    }
    if (typeof root.fetch !== 'function') {
      return Promise.reject(new Error('当前环境不支持网络请求'));
    }
    var opts = Object.assign({}, options || {});
    var headers = Object.assign(
      {
        apikey: cfg.anonKey
      },
      opts.headers || {}
    );
    if (!headers['Content-Type'] && opts.body) {
      headers['Content-Type'] = 'application/json';
    }
    opts.headers = headers;

    return root.fetch(cfg.url + path, opts).then(function (res) {
      return res.text().then(function (txt) {
        var json = null;
        if (txt) {
          try {
            json = JSON.parse(txt);
          } catch (e) {
            json = null;
          }
        }
        if (!res.ok) {
          var rawMsg = (json && (json.error_description || json.msg || json.message || json.error)) || res.statusText || 'Error';
          var err = new Error(translateAuthError(rawMsg, res.status));
          err.status = res.status;
          err.rawMessage = rawMsg;
          throw err;
        }
        return json;
      });
    });
  }

  function signUp(identifier, password, nickname) {
    var idInfo;
    try {
      idInfo = normalizeIdentifier(identifier);
    } catch (e) {
      return Promise.reject(e);
    }
    var pwd = String(password || '');
    if (pwd.length < 6) {
      return Promise.reject(new Error('密码至少需要 6 位字符'));
    }
    var display = String(nickname || '').trim() || idInfo.displayName;

    return supabaseFetch('/auth/v1/signup', {
      method: 'POST',
      body: JSON.stringify({
        email: idInfo.email,
        password: pwd,
        data: {
          display_name: display,
          login_id: idInfo.rawIdentifier
        }
      })
    }).then(function (res) {
      if (res && res.access_token && res.user) {
        var ses = saveSession(res, idInfo.rawIdentifier, display);
        setGuestDismissed(false);
        return { session: ses, needsEmailConfirm: false };
      }
      if (res && res.user) {
        return { session: null, needsEmailConfirm: true };
      }
      throw new Error('注册未返回有效的账号信息');
    });
  }

  function signIn(identifier, password) {
    var idInfo;
    try {
      idInfo = normalizeIdentifier(identifier);
    } catch (e) {
      return Promise.reject(e);
    }
    var pwd = String(password || '');
    if (!pwd) {
      return Promise.reject(new Error('请输入密码'));
    }

    return supabaseFetch('/auth/v1/token?grant_type=password', {
      method: 'POST',
      body: JSON.stringify({
        email: idInfo.email,
        password: pwd
      })
    }).then(function (res) {
      var ses = saveSession(res, idInfo.rawIdentifier);
      if (!ses) throw new Error('登录未返回有效令牌');
      setGuestDismissed(false);
      return { session: ses };
    });
  }

  function ensureValidSession() {
    var ses = readSession();
    if (!ses) return Promise.resolve(null);
    if (!isConfigured()) return Promise.resolve(ses);

    var nowSec = Math.floor(Date.now() / 1000);
    if (ses.expires_at && ses.expires_at > nowSec + 90) {
      return Promise.resolve(ses);
    }
    if (!ses.refresh_token) {
      clearSession();
      return Promise.resolve(null);
    }

    return supabaseFetch('/auth/v1/token?grant_type=refresh_token', {
      method: 'POST',
      body: JSON.stringify({ refresh_token: ses.refresh_token })
    })
      .then(function (res) {
        var refreshed = saveSession(res);
        return refreshed || null;
      })
      .catch(function (err) {
        if (err && (err.status === 400 || err.status === 401 || err.status === 403)) {
          clearSession();
          return null;
        }
        // 网络离线时保留本地会话，允许离线刷题
        setStatus({ state: 'offline', error: err ? err.message : '离线模式' });
        return ses;
      });
  }

  function signOut() {
    var ses = readSession();
    var logoutReq = Promise.resolve();
    if (ses && ses.access_token && isConfigured()) {
      logoutReq = supabaseFetch('/auth/v1/logout', {
        method: 'POST',
        headers: {
          Authorization: 'Bearer ' + ses.access_token
        }
      }).catch(function () {
        // 即使网络失败也清理本地会话
      });
    }
    return logoutReq.then(function () {
      clearSession();
    });
  }

  function buildBuiltinIndex(builtinPacks) {
    var subById = {};
    var qById = {};
    (builtinPacks || []).forEach(function (pack) {
      (pack.subjects || []).forEach(function (s) {
        subById[s.id] = s;
      });
      (pack.questions || []).forEach(function (q) {
        qById[q.id] = q;
      });
    });
    return { subById: subById, qById: qById };
  }

  function isBuiltinQuestionModified(q, baseQ) {
    if (!baseQ) return true;
    if (q.subjectId !== baseQ.subjectId || q.type !== baseQ.type || q.stem !== baseQ.stem) return true;
    if (String(q.explanation || '') !== String(baseQ.explanation || '')) return true;
    if (JSON.stringify(q.options || []) !== JSON.stringify(baseQ.options || [])) return true;
    if (JSON.stringify(q.answer) !== JSON.stringify(baseQ.answer)) return true;
    if (JSON.stringify(q.tags || []) !== JSON.stringify(baseQ.tags || [])) return true;
    return false;
  }

  function buildCompactPayload(fullBackup, builtinPacks) {
    var packs = builtinPacks || StudyApp.BuiltinPacks || [];
    var idx = buildBuiltinIndex(packs);
    var localSubs = (fullBackup && fullBackup.subjects) || [];
    var localQs = (fullBackup && fullBackup.questions) || [];

    var localSubIds = {};
    var customSubjects = [];
    localSubs.forEach(function (s) {
      localSubIds[s.id] = true;
      var baseSub = idx.subById[s.id];
      if (
        !baseSub ||
        s.name !== baseSub.name ||
        String(s.description || '') !== String(baseSub.description || '') ||
        s.color !== baseSub.color ||
        s.icon !== baseSub.icon
      ) {
        customSubjects.push(clone(s));
      }
    });

    var deletedSubjectIds = Object.keys(idx.subById).filter(function (id) {
      return !localSubIds[id];
    });
    var deletedSubSet = {};
    deletedSubjectIds.forEach(function (id) { deletedSubSet[id] = true; });

    var builtinState = {};
    var customQuestions = [];
    var localQIds = {};

    localQs.forEach(function (q) {
      localQIds[q.id] = true;
      var baseQ = idx.qById[q.id];
      if (!baseQ || isBuiltinQuestionModified(q, baseQ)) {
        customQuestions.push(clone(q));
      } else {
        var st = q.stats || {};
        if ((st.attempts || 0) > 0 || (st.wrong || 0) > 0 || q.starred) {
          builtinState[q.id] = {
            s: {
              attempts: Number(st.attempts) || 0,
              correct: Number(st.correct) || 0,
              wrong: Number(st.wrong) || 0,
              lastPracticedAt: st.lastPracticedAt || null,
              mastery: typeof st.mastery === 'number' ? st.mastery : 0
            },
            f: Boolean(q.starred)
          };
        }
      }
    });

    var deletedQuestionIds = Object.keys(idx.qById).filter(function (id) {
      var baseQ = idx.qById[id];
      return !deletedSubSet[baseQ.subjectId] && !localQIds[id];
    });

    var sessions = Array.isArray(fullBackup && fullBackup.sessions) ? clone(fullBackup.sessions).slice(0, 200) : [];
    var settings = fullBackup && fullBackup.settings ? clone(fullBackup.settings) : {};

    return {
      v: 2,
      updatedAt: Date.now(),
      builtinState: builtinState,
      customSubjects: customSubjects,
      deletedSubjectIds: deletedSubjectIds,
      customQuestions: customQuestions,
      deletedQuestionIds: deletedQuestionIds,
      sessions: sessions,
      settings: settings
    };
  }

  function hydrateCompactPayload(compact, builtinPacks) {
    if (!compact || typeof compact !== 'object') return null;
    var packs = builtinPacks || StudyApp.BuiltinPacks || [];
    var obsoletePatterns = [];
    packs.forEach(function (pack) {
      if (pack && pack.obsoleteQuestionIdPattern) {
        obsoletePatterns.push(new RegExp(pack.obsoleteQuestionIdPattern));
      }
    });
    function isObsoleteQuestionId(qid) {
      return obsoletePatterns.some(function (re) { return re.test(qid); });
    }
    if (Array.isArray(compact.questions)) {
      var legacy = clone(compact);
      if (obsoletePatterns.length) {
        legacy.questions = legacy.questions.filter(function (q) {
          return q && !isObsoleteQuestionId(q.id);
        });
      }
      return legacy;
    }
    if (compact.v !== 2) return null;

    var deletedSubSet = {};
    (compact.deletedSubjectIds || []).forEach(function (id) { deletedSubSet[id] = true; });
    var deletedQSet = {};
    (compact.deletedQuestionIds || []).forEach(function (id) { deletedQSet[id] = true; });

    var customSubMap = {};
    var subjects = [];
    (compact.customSubjects || []).forEach(function (s) {
      customSubMap[s.id] = clone(s);
    });

    var seenSub = {};
    packs.forEach(function (pack) {
      (pack.subjects || []).forEach(function (s) {
        if (deletedSubSet[s.id] || seenSub[s.id]) return;
        seenSub[s.id] = true;
        subjects.push(customSubMap[s.id] ? customSubMap[s.id] : clone(s));
      });
    });
    (compact.customSubjects || []).forEach(function (s) {
      if (!seenSub[s.id] && !deletedSubSet[s.id]) {
        seenSub[s.id] = true;
        subjects.push(clone(s));
      }
    });

    var customQMap = {};
    (compact.customQuestions || []).forEach(function (q) {
      customQMap[q.id] = clone(q);
    });
    var builtinState = compact.builtinState || {};

    var questions = [];
    var seenQ = {};
    packs.forEach(function (pack) {
      (pack.questions || []).forEach(function (q) {
        if (deletedSubSet[q.subjectId] || deletedQSet[q.id] || seenQ[q.id]) return;
        seenQ[q.id] = true;
        if (customQMap[q.id]) {
          questions.push(customQMap[q.id]);
        } else {
          var copy = clone(q);
          var st = builtinState[q.id];
          if (st) {
            if (st.s) copy.stats = clone(st.s);
            copy.starred = Boolean(st.f);
          }
          questions.push(copy);
        }
      });
    });
    (compact.customQuestions || []).forEach(function (q) {
      if (!seenQ[q.id] && !deletedSubSet[q.subjectId] && !deletedQSet[q.id] && !isObsoleteQuestionId(q.id)) {
        seenQ[q.id] = true;
        questions.push(clone(q));
      }
    });

    return {
      app: 'StudyQuiz',
      version: 1,
      exportedAt: new Date(compact.updatedAt || Date.now()).toISOString(),
      subjects: subjects,
      questions: questions,
      sessions: Array.isArray(compact.sessions) ? clone(compact.sessions) : [],
      settings: compact.settings ? clone(compact.settings) : {}
    };
  }

  function applyDeletionsRespectingRemote(merged, remoteCompact, localData) {
    if (!remoteCompact || remoteCompact.v !== 2) return merged;
    var localHasActivity =
      (localData.sessions && localData.sessions.length > 0) ||
      (localData.questions || []).some(function (q) {
        return q.starred || (q.stats && q.stats.attempts > 0);
      });
    if (localHasActivity) return merged;

    var delSub = {};
    (remoteCompact.deletedSubjectIds || []).forEach(function (id) { delSub[id] = true; });
    var delQ = {};
    (remoteCompact.deletedQuestionIds || []).forEach(function (id) { delQ[id] = true; });

    if (Object.keys(delSub).length || Object.keys(delQ).length) {
      merged.subjects = (merged.subjects || []).filter(function (s) { return !delSub[s.id]; });
      merged.questions = (merged.questions || []).filter(function (q) {
        return !delSub[q.subjectId] && !delQ[q.id];
      });
    }
    return merged;
  }

  function syncNow(storageApi) {
    if (!isConfigured()) {
      return Promise.resolve({ skipped: true, reason: 'not_configured' });
    }
    if (inFlightSync) {
      queuedTrailingSync = true;
      return inFlightSync;
    }

    setStatus({ state: 'syncing', error: '' });

    inFlightSync = ensureValidSession()
      .then(function (ses) {
        if (!ses || !ses.access_token || !ses.user) {
          setStatus({ state: 'idle', error: '' });
          return { skipped: true, reason: 'not_signed_in' };
        }
        var expectedNs = 'u_' + ses.user.id;
        if (storageApi.getNamespace && storageApi.getNamespace() !== expectedNs) {
          return { skipped: true, reason: 'namespace_mismatch' };
        }

        var headers = {
          Authorization: 'Bearer ' + ses.access_token
        };

        return supabaseFetch(
          '/rest/v1/user_study_data?user_id=eq.' + encodeURIComponent(ses.user.id) + '&select=user_id,display_name,payload,updated_at',
          { method: 'GET', headers: headers }
        ).then(function (rows) {
          var remoteRow = Array.isArray(rows) && rows.length ? rows[0] : null;
          var remoteCompact = remoteRow && remoteRow.payload ? remoteRow.payload : null;
          var remoteFull = hydrateCompactPayload(remoteCompact, StudyApp.BuiltinPacks);

          return storageApi.exportBackup().then(function (localData) {
            var merged;
            if (remoteFull && StudyApp.CloudSync && typeof StudyApp.CloudSync.mergeDatasets === 'function') {
              merged = StudyApp.CloudSync.mergeDatasets(localData, remoteFull);
              merged = applyDeletionsRespectingRemote(merged, remoteCompact, localData);
            } else {
              merged = localData;
            }

            if (storageApi.setSyncMute) storageApi.setSyncMute(true);
            return storageApi
              .importBackup(merged, 'replace')
              .then(function () {
                if (storageApi.setSyncMute) storageApi.setSyncMute(false);
                var compactToSave = buildCompactPayload(merged, StudyApp.BuiltinPacks);
                return supabaseFetch('/rest/v1/user_study_data?on_conflict=user_id', {
                  method: 'POST',
                  headers: Object.assign({}, headers, {
                    Prefer: 'resolution=merge-duplicates,return=minimal'
                  }),
                  body: JSON.stringify({
                    user_id: ses.user.id,
                    display_name: ses.user.displayName || '',
                    payload: compactToSave,
                    updated_at: new Date().toISOString()
                  })
                }).then(function () {
                  var syncedAt = Date.now();
                  setStatus({ state: 'synced', lastSyncedAt: syncedAt, error: '' });
                  return {
                    synced: true,
                    lastSyncedAt: syncedAt,
                    subjects: merged.subjects.length,
                    questions: merged.questions.length,
                    sessions: merged.sessions.length
                  };
                });
              })
              .catch(function (err) {
                if (storageApi.setSyncMute) storageApi.setSyncMute(false);
                throw err;
              });
          });
        });
      })
      .catch(function (err) {
        var msg = (err && err.message) || '云同步失败';
        var nextState = msg.indexOf('网络') !== -1 || msg.indexOf('fetch') !== -1 ? 'offline' : 'error';
        setStatus({ state: nextState, error: msg });
        throw err;
      })
      .finally(function () {
        inFlightSync = null;
        if (queuedTrailingSync) {
          queuedTrailingSync = false;
          scheduleSync(storageApi);
        }
      });

    return inFlightSync;
  }

  function scheduleSync(storageApi) {
    if (!isConfigured()) return;
    if (!readSession()) return;
    if (syncTimer) clearTimeout(syncTimer);
    syncTimer = setTimeout(function () {
      syncTimer = null;
      syncNow(storageApi).catch(function () {
        // 后台自动同步失败时不打断用户当前练习，状态已更新至顶部账号胶囊
      });
    }, 1800);
  }

  StudyApp.Auth = {
    SESSION_KEY: SESSION_KEY,
    isConfigured: isConfigured,
    getConfig: getConfig,
    getSession: readSession,
    getStatus: getStatus,
    onStatusChange: onStatusChange,
    isGuestDismissed: isGuestDismissed,
    setGuestDismissed: setGuestDismissed,
    normalizeIdentifier: normalizeIdentifier,
    signUp: signUp,
    signIn: signIn,
    signOut: signOut,
    ensureValidSession: ensureValidSession,
    buildCompactPayload: buildCompactPayload,
    hydrateCompactPayload: hydrateCompactPayload,
    syncNow: syncNow,
    scheduleSync: scheduleSync
  };
})(typeof window !== 'undefined' ? window : globalThis);
