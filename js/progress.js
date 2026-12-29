/* Progress & safe localStorage persistence */
(function () {
  "use strict";
  window.DockerGuide = window.DockerGuide || {};

  var KEY = "docker-guide-progress-v1";
  var THEME_KEY = "docker-guide-theme";

  var defaultState = {
    completedLessons: {},
    completedTasks: {},
    quizScores: {},
    lastLessonId: 10,
    scrollPositions: {}
  };

  function safeParse(raw) {
    if (!raw) return null;
    try {
      var parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : null;
    } catch (e) {
      return { __corrupted: true };
    }
  }

  function cloneDefaults() {
    return {
      completedLessons: {},
      completedTasks: {},
      quizScores: {},
      lastLessonId: 10,
      scrollPositions: {}
    };
  }

  var state = cloneDefaults();
  var corrupted = false;

  try {
    var stored = safeParse(localStorage.getItem(KEY));
    if (stored && stored.__corrupted) {
      corrupted = true;
    } else if (stored) {
      state.completedLessons = stored.completedLessons || {};
      state.completedTasks = stored.completedTasks || {};
      state.quizScores = stored.quizScores || {};
      state.lastLessonId = stored.lastLessonId || 10;
      state.scrollPositions = stored.scrollPositions || {};
    }
  } catch (e) {
    corrupted = false;
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
      return true;
    } catch (e) {
      return false;
    }
  }

  window.DockerGuide.progress = {
    isCorrupted: function () { return corrupted; },
    getTheme: function () {
      try { return localStorage.getItem(THEME_KEY); } catch (e) { return null; }
    },
    setTheme: function (theme) {
      try { localStorage.setItem(THEME_KEY, theme); } catch (e) { /* ignore */ }
    },
    setLastLesson: function (id) {
      state.lastLessonId = id;
      save();
    },
    getLastLesson: function () { return state.lastLessonId || 1; },
    getCompletedCount: function () { return Object.keys(state.completedLessons).length; },
    getTasksDoneCount: function () { return Object.keys(state.completedTasks).length; },
    getAllQuizScores: function () { return state.quizScores; },
    isLessonDone: function (id) { return !!state.completedLessons[id]; },
    exportData: function () { return JSON.stringify(Object.assign({ version: 2 }, state), null, 2); },
    importData: function (jsonStr) {
      try {
        var parsed = JSON.parse(jsonStr);
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return { ok: false, error: "Yanlış JSON strukturu." };
        var safe = function (o) {
          var res = {};
          if (o && typeof o === "object" && !Array.isArray(o)) {
            Object.keys(o).forEach(function (k) {
              if (k !== "__proto__" && k !== "constructor" && k !== "prototype") res[k] = o[k];
            });
          }
          return res;
        };
        state.completedLessons = safe(parsed.completedLessons);
        state.completedTasks = safe(parsed.completedTasks);
        state.quizScores = safe(parsed.quizScores);
        state.scrollPositions = safe(parsed.scrollPositions);
        state.lastLessonId = typeof parsed.lastLessonId === "number" && parsed.lastLessonId >= 1 ? Math.floor(parsed.lastLessonId) : 1;
        corrupted = false;
        save();
        return { ok: true };
      } catch (e) { return { ok: false, error: "JSON oxuna bilmədi: " + e.message }; }
    },
    setLessonDone: function (id, done) {
      if (done) state.completedLessons[id] = true;
      else delete state.completedLessons[id];
      return save();
    },
    isTaskDone: function (id) { return !!state.completedTasks[id]; },
    setTaskDone: function (id, done) {
      if (done) state.completedTasks[id] = true;
      else delete state.completedTasks[id];
      return save();
    },
    getQuizScore: function (id) { return state.quizScores[id] || null; },
    setQuizScore: function (id, score, total) {
      state.quizScores[id] = { score: score, total: total, updatedAt: Date.now() };
      return save();
    },
    saveScroll: function (key, y) {
      state.scrollPositions[key] = Math.max(0, Math.round(y));
      save();
    },
    getScroll: function (key) {
      return state.scrollPositions[key] || 0;
    },
    resetAll: function () {
      state = cloneDefaults();
      corrupted = false;
      return save();
    }
  };
})();
