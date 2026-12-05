(function (root) {
  'use strict';

  var StudyApp = (root.StudyApp = root.StudyApp || {});

  var DB_NAME = 'StudyQuizDB';
  var DB_VERSION = 1;
  var STORES = ['subjects', 'questions', 'sessions', 'settings'];
  var LS_KEY = 'StudyQuizDB_fallback_v1';

  var db = null;
  var usingFallback = false;
  var initialized = false;

  function generateId(prefix) {
    var rand = Math.random().toString(36).slice(2, 8);
    var ts = Date.now().toString(36);
    return (prefix || 'id') + '_' + ts + '_' + rand;
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function defaultSettings() {
    return {
      id: 'app_settings',
      theme: 'light',
      seeded: false,
      sampleCleanedV1: false,
      importedPacks: {},
      defaultCount: 10,
      defaultMode: 'instant',
      shuffleOptions: true
    };
  }

  function createEmptyFallbackState() {
    return {
      subjects: {},
      questions: {},
      sessions: {},
      settings: { app_settings: defaultSettings() }
    };
  }

  function readFallbackState() {
    try {
      var raw = root.localStorage.getItem(LS_KEY);
      if (!raw) return createEmptyFallbackState();
      var parsed = JSON.parse(raw);
      return {
        subjects: parsed.subjects || {},
        questions: parsed.questions || {},
        sessions: parsed.sessions || {},
        settings: parsed.settings || { app_settings: defaultSettings() }
      };
    } catch (e) {
      return createEmptyFallbackState();
    }
  }

  function writeFallbackState(state) {
    try {
      root.localStorage.setItem(LS_KEY, JSON.stringify(state));
    } catch (e) {
      throw new Error('本地存储空间不足或不可用：' + e.message);
    }
  }

  function openIndexedDB() {
    return new Promise(function (resolve, reject) {
      if (!root.indexedDB) {
        reject(new Error('IndexedDB not supported'));
        return;
      }

      var settled = false;
      var timer = setTimeout(function () {
        if (!settled) {
          settled = true;
          reject(new Error('IndexedDB open timeout'));
        }
      }, 2500);

      try {
        var req = root.indexedDB.open(DB_NAME, DB_VERSION);

        req.onupgradeneeded = function (event) {
          var database = event.target.result;
          STORES.forEach(function (name) {
            if (!database.objectStoreNames.contains(name)) {
              database.createObjectStore(name, { keyPath: 'id' });
            }
          });
        };

        req.onsuccess = function (event) {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          resolve(event.target.result);
        };

        req.onerror = function (event) {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          reject(event.target.error || new Error('IndexedDB open error'));
        };

        req.onblocked = function () {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          reject(new Error('IndexedDB blocked'));
        };
      } catch (err) {
        if (!settled) {
          settled = true;
          clearTimeout(timer);
          reject(err);
        }
      }
    });
  }

  function idbGetAll(storeName) {
    return new Promise(function (resolve, reject) {
      var tx = db.transaction(storeName, 'readonly');
      var store = tx.objectStore(storeName);
      var req = store.getAll();
      req.onsuccess = function () {
        resolve(req.result || []);
      };
      req.onerror = function () {
        reject(req.error);
      };
    });
  }

  function idbGet(storeName, key) {
    return new Promise(function (resolve, reject) {
      var tx = db.transaction(storeName, 'readonly');
      var store = tx.objectStore(storeName);
      var req = store.get(key);
      req.onsuccess = function () {
        resolve(req.result || null);
      };
      req.onerror = function () {
        reject(req.error);
      };
    });
  }

  function idbPut(storeName, item) {
    return new Promise(function (resolve, reject) {
      var tx = db.transaction(storeName, 'readwrite');
      var store = tx.objectStore(storeName);
      var req = store.put(item);
      req.onsuccess = function () {
        resolve(item);
      };
      req.onerror = function () {
        reject(req.error);
      };
    });
  }

  function idbBulkPut(storeName, items) {
    return new Promise(function (resolve, reject) {
      if (!items || !items.length) {
        resolve([]);
        return;
      }
      var tx = db.transaction(storeName, 'readwrite');
      var store = tx.objectStore(storeName);
      items.forEach(function (item) {
        store.put(item);
      });
      tx.oncomplete = function () {
        resolve(items);
      };
      tx.onerror = function () {
        reject(tx.error);
      };
    });
  }

  function idbDelete(storeName, key) {
    return new Promise(function (resolve, reject) {
      var tx = db.transaction(storeName, 'readwrite');
      var store = tx.objectStore(storeName);
      var req = store.delete(key);
      req.onsuccess = function () {
        resolve();
      };
      req.onerror = function () {
        reject(req.error);
      };
    });
  }

  function idbBulkDelete(storeName, keys) {
    return new Promise(function (resolve, reject) {
      if (!keys || !keys.length) {
        resolve();
        return;
      }
      var tx = db.transaction(storeName, 'readwrite');
      var store = tx.objectStore(storeName);
      keys.forEach(function (k) {
        store.delete(k);
      });
      tx.oncomplete = function () {
        resolve();
      };
      tx.onerror = function () {
        reject(tx.error);
      };
    });
  }

  function idbClearStore(storeName) {
    return new Promise(function (resolve, reject) {
      var tx = db.transaction(storeName, 'readwrite');
      var store = tx.objectStore(storeName);
      var req = store.clear();
      req.onsuccess = function () {
        resolve();
      };
      req.onerror = function () {
        reject(req.error);
      };
    });
  }

  function normalizeQuestion(q) {
    var now = Date.now();
    var stats = q.stats || {};
    return {
      id: q.id || generateId('q'),
      subjectId: q.subjectId,
      type: q.type || 'single',
      stem: String(q.stem || '').trim(),
      options: Array.isArray(q.options) ? clone(q.options) : [],
      answer: Array.isArray(q.answer) ? q.answer.slice() : String(q.answer || ''),
      explanation: String(q.explanation || '').trim(),
      tags: Array.isArray(q.tags) ? q.tags.filter(Boolean) : [],
      starred: Boolean(q.starred),
      stats: {
        attempts: Number(stats.attempts) || 0,
        correct: Number(stats.correct) || 0,
        wrong: Number(stats.wrong) || 0,
        lastPracticedAt: stats.lastPracticedAt || null,
        mastery: typeof stats.mastery === 'number' ? Math.max(0, Math.min(100, stats.mastery)) : 0
      },
      createdAt: q.createdAt || now
    };
  }

  function normalizeSubject(s) {
    var now = Date.now();
    return {
      id: s.id || generateId('sub'),
      name: String(s.name || '未命名科目').trim(),
      description: String(s.description || '').trim(),
      color: s.color || '#3b6ff5',
      icon: s.icon || '📘',
      createdAt: s.createdAt || now,
      updatedAt: now
    };
  }

  var Storage = {
    generateId: generateId,

    init: function () {
      if (initialized) {
        return Promise.resolve({ mode: usingFallback ? 'localStorage' : 'IndexedDB' });
      }
      return openIndexedDB()
        .then(function (database) {
          db = database;
          usingFallback = false;
          initialized = true;
          return { mode: 'IndexedDB' };
        })
        .catch(function () {
          usingFallback = true;
          initialized = true;
          return { mode: 'localStorage' };
        });
    },

    getMode: function () {
      return usingFallback ? 'localStorage' : 'IndexedDB';
    },

    getSubjects: function () {
      if (usingFallback) {
        var state = readFallbackState();
        var list = Object.keys(state.subjects).map(function (k) {
          return clone(state.subjects[k]);
        });
        list.sort(function (a, b) { return (a.createdAt || 0) - (b.createdAt || 0); });
        return Promise.resolve(list);
      }
      return idbGetAll('subjects').then(function (list) {
        list.sort(function (a, b) { return (a.createdAt || 0) - (b.createdAt || 0); });
        return list;
      });
    },

    saveSubject: function (subject) {
      var item = normalizeSubject(subject);
      if (usingFallback) {
        var state = readFallbackState();
        state.subjects[item.id] = item;
        writeFallbackState(state);
        return Promise.resolve(clone(item));
      }
      return idbPut('subjects', item);
    },

    deleteSubject: function (subjectId) {
      var self = this;
      return self.getQuestions({ subjectId: subjectId }).then(function (qs) {
        var qIds = qs.map(function (q) { return q.id; });
        if (usingFallback) {
          var state = readFallbackState();
          delete state.subjects[subjectId];
          qIds.forEach(function (id) { delete state.questions[id]; });
          writeFallbackState(state);
          return;
        }
        return idbBulkDelete('questions', qIds).then(function () {
          return idbDelete('subjects', subjectId);
        });
      });
    },

    getQuestions: function (filter) {
      var f = filter || {};
      var promise = usingFallback
        ? Promise.resolve(
            Object.keys(readFallbackState().questions).map(function (k) {
              return clone(readFallbackState().questions[k]);
            })
          )
        : idbGetAll('questions');

      return promise.then(function (list) {
        var res = list;
        if (f.subjectId && f.subjectId !== 'all') {
          res = res.filter(function (q) { return q.subjectId === f.subjectId; });
        }
        if (f.type && f.type !== 'all') {
          res = res.filter(function (q) { return q.type === f.type; });
        }
        if (f.starredOnly) {
          res = res.filter(function (q) { return Boolean(q.starred); });
        }
        if (f.wrongOnly) {
          res = res.filter(function (q) { return q.stats && q.stats.wrong > 0; });
        }
        res.sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });
        return res;
      });
    },

    saveQuestion: function (question) {
      var item = normalizeQuestion(question);
      if (usingFallback) {
        var state = readFallbackState();
        state.questions[item.id] = item;
        writeFallbackState(state);
        return Promise.resolve(clone(item));
      }
      return idbPut('questions', item);
    },

    bulkSaveQuestions: function (questions) {
      var items = (questions || []).map(normalizeQuestion);
      if (usingFallback) {
        var state = readFallbackState();
        items.forEach(function (item) {
          state.questions[item.id] = item;
        });
        writeFallbackState(state);
        return Promise.resolve(clone(items));
      }
      return idbBulkPut('questions', items);
    },

    deleteQuestion: function (id) {
      if (usingFallback) {
        var state = readFallbackState();
        delete state.questions[id];
        writeFallbackState(state);
        return Promise.resolve();
      }
      return idbDelete('questions', id);
    },

    bulkDeleteQuestions: function (ids) {
      if (usingFallback) {
        var state = readFallbackState();
        (ids || []).forEach(function (id) { delete state.questions[id]; });
        writeFallbackState(state);
        return Promise.resolve();
      }
      return idbBulkDelete('questions', ids);
    },

    getSessions: function () {
      var promise = usingFallback
        ? Promise.resolve(
            Object.keys(readFallbackState().sessions).map(function (k) {
              return clone(readFallbackState().sessions[k]);
            })
          )
        : idbGetAll('sessions');

      return promise.then(function (list) {
        list.sort(function (a, b) { return (b.finishedAt || 0) - (a.finishedAt || 0); });
        return list;
      });
    },

    addSession: function (session) {
      var item = Object.assign(
        {
          id: generateId('ses'),
          finishedAt: Date.now()
        },
        session
      );
      if (usingFallback) {
        var state = readFallbackState();
        state.sessions[item.id] = item;
        writeFallbackState(state);
        return Promise.resolve(clone(item));
      }
      return idbPut('sessions', item);
    },

    getSettings: function () {
      if (usingFallback) {
        var state = readFallbackState();
        return Promise.resolve(Object.assign(defaultSettings(), state.settings.app_settings || {}));
      }
      return idbGet('settings', 'app_settings').then(function (item) {
        return Object.assign(defaultSettings(), item || {});
      });
    },

    saveSettings: function (settings) {
      var merged = Object.assign(defaultSettings(), settings || {}, { id: 'app_settings' });
      if (usingFallback) {
        var state = readFallbackState();
        state.settings.app_settings = merged;
        writeFallbackState(state);
        return Promise.resolve(clone(merged));
      }
      return idbPut('settings', merged);
    },

    exportBackup: function () {
      var self = this;
      return Promise.all([
        self.getSubjects(),
        self.getQuestions(),
        self.getSessions(),
        self.getSettings()
      ]).then(function (results) {
        return {
          app: 'StudyQuiz',
          version: 1,
          exportedAt: new Date().toISOString(),
          subjects: results[0],
          questions: results[1],
          sessions: results[2],
          settings: results[3]
        };
      });
    },

    importBackup: function (data, mode) {
      var self = this;
      if (!data || typeof data !== 'object') {
        return Promise.reject(new Error('无效的备份文件格式'));
      }
      var subjects = Array.isArray(data.subjects) ? data.subjects.map(normalizeSubject) : [];
      var questions = Array.isArray(data.questions) ? data.questions.map(normalizeQuestion) : [];
      var sessions = Array.isArray(data.sessions) ? data.sessions : [];

      var prep = mode === 'replace' ? self.clearAll() : Promise.resolve();
      return prep.then(function () {
        if (usingFallback) {
          var state = mode === 'replace' ? createEmptyFallbackState() : readFallbackState();
          subjects.forEach(function (s) { state.subjects[s.id] = s; });
          questions.forEach(function (q) { state.questions[q.id] = q; });
          sessions.forEach(function (ses) {
            if (ses && ses.id) state.sessions[ses.id] = ses;
          });
          if (data.settings && mode === 'replace') {
            state.settings.app_settings = Object.assign(defaultSettings(), data.settings, { id: 'app_settings', seeded: true });
          }
          writeFallbackState(state);
          return { subjects: subjects.length, questions: questions.length, sessions: sessions.length };
        }
        return Promise.all([
          idbBulkPut('subjects', subjects),
          idbBulkPut('questions', questions),
          idbBulkPut('sessions', sessions.filter(function (x) { return x && x.id; })),
          data.settings && mode === 'replace'
            ? self.saveSettings(Object.assign({}, data.settings, { seeded: true }))
            : Promise.resolve()
        ]).then(function () {
          return { subjects: subjects.length, questions: questions.length, sessions: sessions.length };
        });
      });
    },

    clearAll: function () {
      if (usingFallback) {
        var state = createEmptyFallbackState();
        writeFallbackState(state);
        return Promise.resolve();
      }
      return Promise.all(STORES.map(idbClearStore)).then(function () {});
    }
  };

  StudyApp.Storage = Storage;
})(typeof window !== 'undefined' ? window : globalThis);
