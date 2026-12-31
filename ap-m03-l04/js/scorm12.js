/* Minimal SCORM 1.2 wrapper with standalone (localStorage) fallback. */
(function () {
  var api = null, started = 0, finished = false, mode = "standalone", LS = "lesson_scorm12";
  function findAPI(win) {
    var tries = 0;
    while (win && tries < 12) {
      try { if (win.API) return win.API; } catch (e) {}
      if (win === win.parent) break;
      win = win.parent; tries++;
    }
    return null;
  }
  function discover() {
    var a = findAPI(window);
    if (!a) { try { if (window.opener) a = findAPI(window.opener); } catch (e) {} }
    return a;
  }
  var local = {};
  function loadLocal() { try { local = JSON.parse(localStorage.getItem(LS) || "{}"); } catch (e) { local = {}; } }
  function saveLocal() { try { localStorage.setItem(LS, JSON.stringify(local)); } catch (e) {} }
  function fmtTime(ms) {
    var t = Math.max(0, Math.round(ms / 10)) / 100, h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), s = t - h * 3600 - m * 60;
    function p(n, w) { n = String(n); while (n.length < w) n = "0" + n; return n; }
    return p(h, 4) + ":" + p(m, 2) + ":" + p(s.toFixed(2), 5);
  }
  var S = {
    init: function () {
      LS = ((window.COURSE && window.COURSE.id) || "lesson") + "_scorm12";
      api = discover();
      started = Date.now();
      if (api) {
        var ok = String(api.LMSInitialize("")) === "true";
        mode = ok ? "lms" : "standalone";
        if (!ok) api = null;
      }
      if (!api) loadLocal();
      var st = S.get("cmi.core.lesson_status");
      if (!st || st === "not attempted") S.set("cmi.core.lesson_status", "incomplete");
      S.commit();
      return mode;
    },
    mode: function () { return mode; },
    get: function (k) {
      if (api) { var v = api.LMSGetValue(k); return v == null ? "" : String(v); }
      return local[k] == null ? "" : String(local[k]);
    },
    set: function (k, v) {
      v = String(v);
      if (api) return String(api.LMSSetValue(k, v)) === "true";
      local[k] = v; saveLocal(); return true;
    },
    commit: function () { if (api) return api.LMSCommit(""); saveLocal(); return true; },
    error: function () { if (!api) return "0"; return String(api.LMSGetLastError()); },
    finish: function () {
      if (finished) return;
      finished = true;
      S.set("cmi.core.session_time", fmtTime(Date.now() - started));
      var st = S.get("cmi.core.lesson_status");
      S.set("cmi.core.exit", (st === "passed" || st === "failed") ? "" : "suspend");
      S.commit();
      if (api) api.LMSFinish("");
    },
    fmtTime: fmtTime
  };
  window.SCORM = S;
  window.addEventListener("pagehide", function () { S.finish(); });
  window.addEventListener("beforeunload", function () { S.finish(); });
})();
