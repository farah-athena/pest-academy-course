/* Storyline-style HTML5 player for Pest Academy (FR-M02-L01). No external libraries. */
(function () {
  "use strict";
  var C = window.COURSE, SL = C.slides, N = SL.length;
  var ICON = {
    badge: '<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M8 17h8"/>',
    spray: '<rect x="7" y="9" width="8" height="12" rx="1.5"/><path d="M9 9V6h4v3M13 6h3l2-2M18 7h2M18 10h2"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4.5 4.5-6 8-6s6.5 1.5 8 6"/>',
    tie: '<circle cx="12" cy="6" r="3.5"/><path d="M5 21c1-4 3.5-6.5 7-6.5s6 2.5 7 6.5M12 14.5l-1.5 2.5L12 21l1.5-4z"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/>',
    search: '<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/>',
    sign: '<path d="M6 3h9l4 4v14H6z"/><path d="M9 16c2-3 3 2 5-1M9 10h6"/>',
    scale: '<path d="M12 4v16M6 20h12M5 8h14M5 8l-3 6h6zM19 8l-3 6h6z"/>',
    card: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="8.5" cy="12" r="2"/><path d="M13 10h5M13 14h4"/>',
    ban: '<circle cx="12" cy="12" r="8"/><path d="M6.5 6.5l11 11"/>',
    horn: '<path d="M4 10v4h3l8 4V6l-8 4zM18 9c1 1 1 5 0 6"/>',
    folder: '<path d="M3 7h6l2 2h10v10H3z"/>',
    building: '<rect x="5" y="3" width="14" height="18"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M10 21v-4h4v4"/>',
    invoice: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
    clip: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9zM9 13l2 2 4-4"/>',
    check: '<path d="M5 12l4 4 10-10"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>', prev: '<path d="M15 5l-7 7 7 7"/>', next: '<path d="M9 5l7 7-7 7"/>',
    play: '<path d="M7 5l12 7-12 7z"/>', pause: '<path d="M7 5h4v14H7zM13 5h4v14h-4z"/>', vol: '<path d="M4 9v6h4l5 4V5L8 9zM16 9c1.5 1.5 1.5 4.5 0 6M18.5 7c3 3 3 7 0 10"/>',
    mute: '<path d="M4 9v6h4l5 4V5L8 9zM16 9l5 6M21 9l-5 6"/>', cc: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 10a2 2 0 1 0 0 4M16 10a2 2 0 1 0 0 4"/>',
    house: '<path d="M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6"/>', bug: '<ellipse cx="12" cy="14" rx="4" ry="6"/><circle cx="12" cy="6.5" r="2"/><path d="M8 11H4M8 15H4M8 19l-3 2M16 11h4M16 15h4M16 19l3 2M11 5L9 2M13 5l2-3"/>',
    spider: '<circle cx="12" cy="10" r="2.5"/><ellipse cx="12" cy="16" rx="3.5" ry="4"/><path d="M9 13L3 9M9 15H2M9 17l-6 4M15 13l6-4M15 15h7M15 17l6 4"/>', worm: '<path d="M3 16c2-4 4-4 6 0s4 4 6 0 4-4 6 0"/><circle cx="20" cy="14" r="1"/>',
    shrimp: '<path d="M5 18c0-7 5-12 12-12 2 0 3 1 3 3-4 0-7 3-7 7 0 2-1 3-3 3H8"/><path d="M8 18l-3 3M9 12h3M11 9h3"/>', paw: '<circle cx="7" cy="9" r="2"/><circle cx="12" cy="6" r="2"/><circle cx="17" cy="9" r="2"/><path d="M8 18c0-4 2-6 4-6s4 2 4 6c0 2-2 2-4 1-2 1-4 1-4-1z"/>',
    tree: '<path d="M12 3l6 8h-3l4 6H5l4-6H6zM12 17v4"/>', seedling: '<path d="M12 21v-9M12 12c0-4-3-6-7-6 0 4 3 6 7 6zM12 10c0-3 3-5 7-5 0 3-3 5-7 5z"/>',
    egg: '<path d="M12 3c4 0 7 7 7 11a7 7 0 0 1-14 0c0-4 3-11 7-11z"/>', down: '<path d="M12 3v16M6 13l6 6 6-6"/>', hourglass: '<path d="M6 3h12M6 21h12M7 3c0 6 10 6 10 9s-10 3-10 9M17 3c0 6-10 6-10 9"/>', book: '<path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14"/>', people: '<circle cx="8" cy="8" r="3"/><path d="M3 20c1-4 3-6 5-6s4 2 5 6"/><path d="M15 9h6M18 6l3 3-3 3"/>',
    replay: '<path d="M4 12a8 8 0 1 0 3-6.2M4 4v4h4"/>', leaf: '<path d="M5 19C5 9 11 4 20 4c0 9-5 15-15 15zM5 19l8-8"/>'
  };
  function svg(name, cls) { return '<svg class="ic ' + (cls || "") + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (ICON[name] || "") + "</svg>"; }
  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    if (attrs) for (var k in attrs) { if (attrs[k] === null || attrs[k] === undefined || attrs[k] === false) continue; if (k === "class") e.className = attrs[k]; else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), attrs[k]); else e.setAttribute(k, attrs[k] === true ? "" : attrs[k]); }
    if (html !== undefined) e.innerHTML = html;
    return e;
  }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function chips(list) { return (list || []).map(function (c) { return '<span class="chip">' + esc(c) + "</span>"; }).join(""); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var IMG = { welcome: "assets/img/marcus_welcome.png", explain: "assets/img/marcus_explain.png", think: "assets/img/marcus_think.png", celebrate: "assets/img/marcus_celebrate.png", concerned: "assets/img/marcus_concerned.png" };
  var PHOTO = { truck: ["assets/img/truck.svg", "Illustration: service truck parked at a suburban house, with an applicator holding a clipboard"], records: ["assets/img/records.svg", "Illustration: branch office records room with a filing cabinet, desk, laptop and binders"], calendar: ["assets/img/calendar.svg", "Illustration: office desk with a blank wall calendar, laptop and a stack of forms"] };

  /* ---------- state ---------- */
  var st = { cur: 0, visited: [], done: [], ss: {}, quiz: { attempts: 0, best: -1, last: -1, passed: false, status: "idle", drawn: null, answers: null, idx: 0, order: null } };
  for (var i = 0; i < N; i++) { st.visited.push(false); st.done.push(false); }
  var audio = null, vol = 1, audioOn = true, ccOn = true, userGestured = false;
  var $ = function (id) { return document.getElementById(id); };

  function bits(a) { return a.map(function (b) { return b ? "1" : "0"; }).join(""); }
  function unbits(s, a) { for (var i = 0; i < a.length && i < s.length; i++) a[i] = s[i] === "1"; }
  function save() {
    var q = st.quiz;
    var data = { c: st.cur, v: bits(st.visited), d: bits(st.done), q: { a: q.attempts, b: q.best, l: q.last, p: q.passed ? 1 : 0 } };
    var s = JSON.stringify(data);
    if (s.length > 4000) s = JSON.stringify({ c: st.cur, v: bits(st.visited), d: bits(st.done) });
    SCORM.set("cmi.suspend_data", s);
    SCORM.set("cmi.core.lesson_location", String(st.cur));
    SCORM.commit();
  }
  function restore() {
    var s = SCORM.get("cmi.suspend_data");
    if (!s) return null;
    try {
      var d = JSON.parse(s);
      unbits(d.v || "", st.visited); unbits(d.d || "", st.done);
      if (d.q) { st.quiz.attempts = d.q.a || 0; st.quiz.best = d.q.b == null ? -1 : d.q.b; st.quiz.last = d.q.l == null ? -1 : d.q.l; st.quiz.passed = !!d.q.p; if (st.quiz.attempts > 0) st.quiz.status = "results"; }
      return typeof d.c === "number" ? d.c : null;
    } catch (e) { return null; }
  }

  /* ---------- layout ---------- */
  function fit() {
    var wrap = $("stageWrap"), stage = $("stage");
    var w = wrap.clientWidth - 16, h = wrap.clientHeight - 16;
    var s = Math.min(w / 1280, h / 720); if (s <= 0) s = 0.1;
    stage.style.transform = "scale(" + s + ")";
    stage.style.left = Math.max(8, (wrap.clientWidth - 1280 * s) / 2) + "px";
    stage.style.top = Math.max(8, (wrap.clientHeight - 720 * s) / 2) + "px";
    stage.dataset.scale = s;
  }

  /* ---------- audio ---------- */
  function stopAudio() { if (audio) { audio.pause(); audio.onended = null; audio = null; } updatePlay(); }
  function startAudio(slide) {
    stopAudio();
    var a = new Audio("assets/audio/" + slide.id + ".mp3");
    a.preload = "auto";
    audio = a;
    a.onended = function () { onTimelineEnd(); updatePlay(); };
    a.onerror = function () { setTimeout(onTimelineEnd, 800); };
    a.ontimeupdate = a.onloadedmetadata = a.ondurationchange = function () { if (audio === a) paintSeek(a); };
    a.volume = vol;
    a.onplay = a.onpause = updatePlay;
    a.muted = !audioOn;
    if (userGestured) { var p = a.play(); if (p && p.catch) p.catch(function () { setTimeout(onTimelineEnd, 800); }); }
    else setTimeout(onTimelineEnd, 800);
    if (!audioOn) setTimeout(onTimelineEnd, 1500);
  }
  function paintSeek(a) {
    var sk = $("seek"); if (!sk) return;
    var d = a && a.duration && isFinite(a.duration) ? a.duration : 0, t = a ? a.currentTime : 0;
    var v = d ? Math.round(t / d * 1000) : 0;
    if (document.activeElement !== sk || !sk._drag) sk.value = v;
    sk.style.setProperty("--p", (v / 10) + "%");
    $("time").textContent = tfmt(t) + " / " + tfmt(d);
    sk.setAttribute("aria-valuetext", tfmt(t) + " of " + tfmt(d));
  }
  function tfmt(t) { t = Math.floor(t || 0); return Math.floor(t / 60) + ":" + ("0" + (t % 60)).slice(-2); }
  function updatePlay() { var b = $("btnPlay"); if (!b) return; var playing = audio && !audio.paused; b.innerHTML = svg(playing ? "pause" : "play"); b.setAttribute("aria-label", playing ? "Pause narration" : "Play narration"); }
  var PASSIVE = { title: 1, objectives: 1, quizintro: 1, summary: 1 };
  function onTimelineEnd() { var s = SL[st.cur]; if (PASSIVE[s.type]) complete(st.cur); }

  /* ---------- navigation ---------- */
  function complete(i) { if (!st.done[i]) { st.done[i] = true; save(); } refreshNav(); }
  function refreshNav() {
    var i = st.cur;
    $("btnPrev").disabled = i === 0;
    var nx = $("btnNext"); nx.disabled = !st.done[i] || i === N - 1;
    var locked = !st.done[i] && i < N - 1;
    nx.setAttribute("aria-label", locked ? "Next (locked: complete this slide first)" : (i === N - 1 ? "Next (last slide)" : "Next slide"));
    var w = $("nxw"); w.classList.toggle("locked", locked); w.setAttribute("data-tip", locked ? "Complete this slide to unlock Next" : (i === N - 1 ? "This is the last slide" : "")); w.title = w.getAttribute("data-tip");
    nx.innerHTML = (locked ? svg("lock") + " " : "") + 'Next <span class="ar" aria-hidden="true">▶</span>';
    var dn = st.done.filter(Boolean).length;
    $("progFill").style.width = Math.round(dn / N * 100) + "%";
    $("progBar").setAttribute("aria-valuenow", Math.round(dn / N * 100));
    $("count").textContent = "Slide " + (i + 1) + " of " + N;
    var pe = $("pct"); if (pe) pe.textContent = Math.round(dn / N * 100) + "% complete";
    var items = $("menuList").querySelectorAll("button");
    items.forEach(function (b, k) { b.disabled = !(st.visited[k] || k === i); b.classList.toggle("cur", k === i); b.classList.toggle("ok", st.done[k]); if (k === i) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current"); });
  }
  function go(i) {
    if (i < 0 || i >= N) return;
    closeLayer(true);
    st.cur = i; st.visited[i] = true;
    var s = SL[i];
    if (s.type === "title") st.done[i] = true;
    render(s);
    $("slideTitle").textContent = s.menu;
    $("captions").textContent = s.vo || ""; fit();
    paintSeek(null);
    save(); refreshNav();
    startAudio(s);
    var h = document.querySelector("#slide .focus-target"); if (h) h.focus({ preventScroll: true });
  }
  function next() { if (st.done[st.cur] && st.cur < N - 1) go(st.cur + 1); }
  function prev() { if (st.cur > 0) go(st.cur - 1); }

  /* ---------- layers (feedback) ---------- */
  var layerReturn = null;
  function setPose(p) { var a = document.querySelector("#slide .avatar"); if (a && IMG[p]) a.src = IMG[p]; }
  function showLayer(o) {
    closeLayer(true);
    layerReturn = document.activeElement;
    var L = $("layer");
    L.className = "layer show " + (o.kind || "info");
    L.innerHTML = "";
    var box = el("div", { class: "lbox", role: "dialog", "aria-modal": "true", "aria-labelledby": "lhead" });
    box.appendChild(el("div", { class: "lbar" }));
    var head = el("h2", { id: "lhead", tabindex: "-1" }, (o.kind === "correct" ? svg("check", "big") : o.kind === "wrong" ? svg("x", "big") : "") + esc(o.title || ""));
    box.appendChild(head);
    box.appendChild(el("div", { class: "lbody" }, o.html || ""));
    var row = el("div", { class: "lbtns" });
    (o.buttons || [{ label: "Continue" }]).forEach(function (b) {
      row.appendChild(el("button", { class: "btn " + (b.cls || ""), onclick: function () { closeLayer(); if (b.action) b.action(); } }, esc(b.label)));
    });
    box.appendChild(row);
    L.appendChild(box);
    if (o.kind === "correct") setPose("celebrate"); else if (o.kind === "wrong") setPose("concerned");
    $("live").textContent = (o.title || "") + ". " + (o.html || "").replace(/<[^>]+>/g, " ");
    setTimeout(function () { var f = row.querySelector("button"); if (f) f.focus(); }, 30);
  }
  function closeLayer(silent) {
    var L = $("layer"); if (!L.classList.contains("show")) return;
    L.className = "layer"; L.innerHTML = "";
    var s = SL[st.cur]; setPose(s.pose === "explain" ? "explain" : s.pose);
    if (!silent && layerReturn && document.body.contains(layerReturn)) { try { layerReturn.focus(); } catch (e) {} }
  }

  /* ---------- slide renderers ---------- */
  function base(s, opt) {
    opt = opt || {};
    var d = el("div", { class: "slide t-" + s.type + (opt.cls ? " " + opt.cls : "") });
    if (opt.bg) { d.appendChild(el("img", { class: "bgimg", src: PHOTO[opt.bg][0], alt: PHOTO[opt.bg][1] })); d.appendChild(el("div", { class: "bgshade" })); }
    if (!opt.noHead) {
      if (s.topic) d.appendChild(el("div", { class: "topic" }, esc(s.topic)));
      d.appendChild(el("h1", { class: "stitle focus-target", tabindex: "-1" }, esc(s.title)));
      if (s.instr) d.appendChild(el("p", { class: "instr" }, esc(s.instr)));
    }
    if (s.pose && !opt.noAvatar) d.appendChild(el("img", { class: "avatar" + (opt.avCls ? " " + opt.avCls : ""), src: IMG[s.pose], alt: "Marcus Bell, qualifying manager and mentor" }));
    return d;
  }
  function ss(s) { return st.ss[s.id] || (st.ss[s.id] = {}); }
  function counter(n, of, word) { return '<div class="counter" aria-live="polite">' + n + " of " + of + " " + word + "</div>"; }

  var R = {};
  R.title = function (s) {
    var d = base(s, { bg: s.bg, noHead: true, avCls: "av-title" });
    var box = el("div", { class: "titlebox" });
    box.innerHTML = '<div class="brand">' + svg("leaf") + ' Pest Academy</div><h1 class="focus-target" tabindex="-1">' + esc(s.title) + '</h1><p class="sub">' + esc(s.sub) + '</p><p class="tag">' + esc(s.tag) + '</p><div class="tchips">' + s.chips.map(function (c) { return '<span class="tchip">' + esc(c) + "</span>"; }).join("") + '</div><p class="meta">' + esc(s.meta) + "</p>";
    var b = el("button", { class: "btn start", onclick: function () { userGestured = true; complete(st.cur); next(); } }, "Start");
    box.appendChild(b);
    box.appendChild(el("p", { class: "fict" }, esc(s.note)));
    d.appendChild(box);
    return d;
  };
  R.objectives = function (s) {
    var d = base(s, { avCls: "av-sm" });
    d.appendChild(el("img", { class: "strip-photo", src: PHOTO.records[0], alt: "" }));
    var strip = el("ol", { class: "mstrip", "aria-label": "Module 2 lessons" });
    s.strip.forEach(function (l) { strip.appendChild(el("li", { class: l[2] ? "on" : "" }, "<b>" + esc(l[0]) + "</b> " + esc(l[1]) + (l[2] ? ' <span class="here">You are here</span>' : ""))); });
    d.appendChild(strip);
    var c = el("div", { class: "content objs" });
    c.innerHTML = '<h2 class="objhead">' + esc(s.head) + '</h2><p class="stem">' + esc(s.stem) + "</p>";
    var g = el("ol", { class: "ocards" });
    s.cards.forEach(function (k, i) { g.appendChild(el("li", { class: "ocard", style: "animation-delay:" + (0.3 + i * 0.25) + "s" }, '<span class="num">' + (i + 1) + "</span><div><h3>" + esc(k[0]) + "</h3><p>" + esc(k[1]) + '</p><div class="chips">' + chips([k[2]]) + "</div></div>")); });
    c.appendChild(g);
    c.appendChild(el("p", { class: "footer-line" }, esc(s.footer)));
    d.appendChild(c);
    return d;
  };
  function revealSet(s, kind, items, renderBtn, renderDetail, word, extra) {
    var d = base(s), state = ss(s); state.seen = state.seen || {};
    var c = el("div", { class: "content " + kind });
    var row = el("div", { class: kind + "-row", role: "group", "aria-label": s.title });
    var detail = el("div", { class: "detail", "aria-live": "polite" });
    var cnt = el("div");
    function update() {
      var n = Object.keys(state.seen).length;
      cnt.innerHTML = counter(n, items.length, word);
      if (n === items.length) { complete(st.cur); if (extra) extra.classList.add("show"); }
    }
    items.forEach(function (it, i) {
      var b = el("button", { class: "rbtn" + (state.seen[i] ? " visited" : "") + (it.amber ? " amber" : ""), "aria-pressed": "false", onclick: function () {
        row.querySelectorAll(".rbtn").forEach(function (x) { x.classList.remove("sel"); x.setAttribute("aria-pressed", "false"); });
        b.classList.add("sel", "visited"); b.setAttribute("aria-pressed", "true");
        state.seen[i] = 1; state.last = i;
        detail.innerHTML = renderDetail(it, i); detail.classList.remove("anim"); void detail.offsetWidth; detail.classList.add("anim");
        update();
      } }, renderBtn(it, i));
      row.appendChild(b);
    });
    c.appendChild(row);
    detail.innerHTML = state.last != null ? renderDetail(items[state.last], state.last) : '<p class="placeholder">Select an item above to see the details.</p>';
    c.appendChild(detail);
    if (extra) c.appendChild(extra);
    c.appendChild(cnt);
    d.appendChild(c);
    update();
    return { d: d, c: c };
  }
  R.tabs = function (s) {
    return revealSet(s, "tabs", s.tabs, function (t) { return svg(t.icon) + "<span>" + esc(t.label) + "</span>"; },
      function (t) { return "<h3>" + esc(t.label) + "</h3><p>" + t.body + '</p><div class="chips">' + chips(t.chips) + "</div>"; }, "viewed").d;
  };
  R.hotspots = function (s) {
    var foot = el("p", { class: "footnote" }, esc(s.foot));
    return revealSet(s, "hot", s.tiles, function (t, i) { return '<span class="num">' + (i + 1) + "</span>" + svg(t.icon) + "<span>" + esc(t.h) + "</span>"; },
      function (t, i) { return "<h3>" + (i + 1) + ". " + esc(t.h) + "</h3><p>" + esc(t.body) + '</p><div class="chips">' + chips(t.chips) + "</div>"; }, "explored", foot).d;
  };
  R.process = function (s) {
    var r = revealSet(s, "proc", s.steps, function (t, i) { return '<span class="num">' + (i + 1) + "</span><span>" + esc(t.h) + "</span>"; },
      function (t, i) { return '<img class="pcard" src="' + PHOTO.truck[0] + '" alt="' + esc(PHOTO.truck[1]) + '"><h3>' + (i + 1) + ". " + esc(t.h) + "</h3><p>" + esc(t.body) + '</p><div class="chips">' + chips(t.chips) + "</div>"; }, "viewed");
    return r.d;
  };
  R.timeline = function (s) {
    var note = el("p", { class: "notebar show" }, esc(s.note));
    var r = revealSet(s, "tl", s.points, function (t, i) { return '<span class="dot">' + svg(t.icon) + '</span><span class="num">' + (i + 1) + "</span><span>" + esc(t.h) + "</span>"; },
      function (t, i) { return "<h3>" + (i + 1) + ". " + esc(t.h) + ' <span class="tagpill">' + esc(t.tag) + "</span></h3><p>" + esc(t.body) + '</p><div class="chips">' + chips(t.chips) + "</div>"; }, "viewed", note);
    return r.d;
  };
  R.flip = function (s) {
    var d = base(s), state = ss(s); state.f = state.f || {};
    var c = el("div", { class: "content flip" });
    var g = el("div", { class: "fgrid" });
    var note = el("p", { class: "notebar" }, "<b>Note:</b> " + esc(s.note) + " " + chips(s.noteChips));
    var cnt = el("div");
    function update() { var n = Object.keys(state.f).length; cnt.innerHTML = counter(n, s.cards.length, "turned"); if (n === s.cards.length) { note.classList.add("show"); complete(st.cur); } }
    s.cards.forEach(function (k, i) {
      var b = el("button", { class: "fcard" + (state.f[i] ? " flipped" : ""), "aria-pressed": state.f[i] ? "true" : "false", onclick: function () {
        var on = !b.classList.contains("flipped"); b.classList.toggle("flipped", on); b.setAttribute("aria-pressed", on ? "true" : "false");
        state.f[i] = 1; update();
      } }, '<span class="face front">' + svg(k.icon) + "<b>" + esc(k.front) + '</b><small>Select to turn over</small></span><span class="face back"><b>' + esc(k.front) + "</b><span>" + esc(k.back) + '</span><span class="chips">' + chips(k.chips) + "</span></span>");
      g.appendChild(b);
    });
    c.appendChild(g); c.appendChild(note); c.appendChild(cnt); d.appendChild(c); update();
    return d;
  };
  R.dnd = function (s) {
    var d = base(s, { avCls: "av-sm" }), state = ss(s);
    if (!state.place) { state.place = {}; state.tries = 0; }
    var c = el("div", { class: "content dnd z" + s.zones.length });
    var zrow = el("div", { class: "zones" });
    var pool = el("div", { class: "pool", "aria-label": "Items to place" });
    var selected = null;
    var zoneEls = {};
    s.zones.forEach(function (z) {
      var ze = el("div", { class: "zone", "data-z": z[0] });
      var hb = el("button", { class: "zhead", "aria-label": "Place selected item in: " + z[1], onclick: function () { if (selected != null) place(selected, z[0]); } }, (z[3] ? '<span class="zic">' + svg(z[3]) + "</span>" : "") + "<b>" + esc(z[1]) + '</b><span class="chip">' + esc(z[2]) + "</span>");
      ze.appendChild(hb);
      ze.appendChild(el("div", { class: "zitems" }));
      zoneEls[z[0]] = ze; zrow.appendChild(ze);
    });
    var submit = el("button", { class: "btn submit", disabled: true, onclick: check }, "Submit");
    function place(idx, z) { state.place[idx] = z; selected = null; draw(); }
    function draw() {
      pool.innerHTML = ""; Object.keys(zoneEls).forEach(function (k) { zoneEls[k].querySelector(".zitems").innerHTML = ""; });
      s.items.forEach(function (it, i) {
        var z = state.place[i];
        var b = el("button", { class: "ditem" + (selected === i ? " sel" : "") + (state.mark && z ? (state.mark[i] ? " good" : " bad") : ""), "data-i": i, "aria-pressed": selected === i ? "true" : "false",
          "aria-label": it[0] + (z ? " – placed in " + zoneName(z) : " – not placed") });
        b.innerHTML = '<span class="grip" aria-hidden="true">⋮⋮</span>' + (it[2] && PHOTO[it[2]] ? '<img class="dimg" src="' + PHOTO[it[2]][0] + '" alt="">' : "") + '<span class="dtxt">' + esc(it[0]) + "</span>";
        b.addEventListener("click", function () { if (state.locked) return; if (b._dragged) { b._dragged = false; return; } selected = selected === i ? null : i; draw(); var nb = c.querySelector('.ditem[data-i="' + i + '"]'); if (nb) nb.focus(); });
        b.addEventListener("pointerdown", function (e) { if (state.locked) return; startDrag(e, b, i); });
        (z ? zoneEls[z].querySelector(".zitems") : pool).appendChild(b);
      });
      if (!pool.children.length) pool.appendChild(el("p", { class: "placeholder" }, "All items placed. Select Submit, or move items between levels."));
      submit.disabled = state.locked || Object.keys(state.place).length < s.items.length;
      zrow.classList.toggle("armed", selected != null);
    }
    function zoneName(z) { for (var k = 0; k < s.zones.length; k++) if (s.zones[k][0] === z) return s.zones[k][1]; return z; }
    function startDrag(e, b, i) {
      var sx = e.clientX, sy = e.clientY, ghost = null, moved = false;
      var sc = parseFloat($("stage").dataset.scale || "1"), sr = $("stage").getBoundingClientRect();
      function mv(ev) {
        if (!moved && Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) < 6) return;
        if (!moved) { moved = true; ghost = b.cloneNode(true); ghost.className = "ditem ghost"; $("stage").appendChild(ghost); b.classList.add("dragging"); }
        ghost.style.left = ((ev.clientX - sr.left) / sc - 90) + "px"; ghost.style.top = ((ev.clientY - sr.top) / sc - 20) + "px";
        Object.keys(zoneEls).forEach(function (k) { var r = zoneEls[k].getBoundingClientRect(); zoneEls[k].classList.toggle("over", ev.clientX > r.left && ev.clientX < r.right && ev.clientY > r.top && ev.clientY < r.bottom); });
      }
      function up(ev) {
        document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up);
        if (!moved) return;
        b._dragged = true; if (ghost) ghost.remove();
        var hit = null; Object.keys(zoneEls).forEach(function (k) { var r = zoneEls[k].getBoundingClientRect(); zoneEls[k].classList.remove("over"); if (ev.clientX > r.left && ev.clientX < r.right && ev.clientY > r.top && ev.clientY < r.bottom) hit = k; });
        var pr = pool.getBoundingClientRect();
        if (hit) place(i, hit); else if (ev.clientY > pr.top - 10) { delete state.place[i]; draw(); } else draw();
      }
      document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up);
    }
    function check() {
      state.tries++;
      var ok = true; state.mark = {};
      s.items.forEach(function (it, i) { var g = state.place[i] === it[1]; state.mark[i] = g; if (!g) ok = false; });
      if (ok) { state.locked = true; draw(); complete(st.cur); showLayer({ kind: "correct", title: "Correct", html: "<p>" + esc(s.correct.replace(/^Correct – /, "")) + "</p>" }); return; }
      if (state.tries < 2) {
        draw();
        showLayer({ kind: "wrong", title: "Not quite", html: "<p>" + esc(s.wrong.replace(/^Not quite\. /, "")) + "</p><p>Items in red are in the wrong place. You have one more try.</p>", buttons: [{ label: "Try again", action: function () { s.items.forEach(function (it, i) { if (!state.mark[i]) delete state.place[i]; }); state.mark = null; draw(); } }] });
      } else {
        s.items.forEach(function (it, i) { state.place[i] = it[1]; state.mark[i] = true; });
        state.locked = true; draw(); complete(st.cur);
        showLayer({ kind: "wrong", title: "Not quite", html: "<p>" + esc(s.wrong.replace(/^Not quite\. /, "")) + "</p><p>The correct placements are now shown.</p><p>" + esc(s.correct.replace(/^Correct – /, "")) + "</p>" });
      }
    }
    c.appendChild(zrow); c.appendChild(pool);
    var bar = el("div", { class: "actbar" }); bar.appendChild(submit); c.appendChild(bar);
    d.appendChild(c); draw();
    return d;
  };
  R.mcq = function (s) {
    var d = base(s, { avCls: "av-sm" }), state = ss(s); state.tries = state.tries || 0;
    var c = el("div", { class: "content mcq" });
    c.appendChild(el("p", { class: "qtext", id: s.id + "q" }, esc(s.q)));
    var row = el("div", { class: "mrow" });
    var card = el("div", { class: "casecard" });
    card.innerHTML = (s.photo ? '<img src="' + PHOTO[s.photo][0] + '" alt="' + esc(PHOTO[s.photo][1]) + '">' : "") + "<dl>" + s.card.map(function (r) { return "<dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd>"; }).join("") + "</dl>";
    row.appendChild(card);
    var opts = el("div", { class: "opts", role: "radiogroup", "aria-labelledby": s.id + "q" });
    var sel = state.sel == null ? null : state.sel;
    var submit = el("button", { class: "btn submit", disabled: true, onclick: function () {
      state.tries++;
      if (sel === s.answer) { state.locked = true; draw(); complete(st.cur); showLayer({ kind: "correct", title: "Correct", html: "<p>" + esc(s.correct.replace(/^Correct – /, "")) + "</p>" }); }
      else if (state.tries < 2) showLayer({ kind: "wrong", title: "Not quite", html: "<p>" + esc(s.wrong.replace(/^Not quite\. /, "")) + "</p><p>You have one more try.</p>", buttons: [{ label: "Try again" }] });
      else { state.locked = true; state.reveal = true; draw(); complete(st.cur); showLayer({ kind: "wrong", title: "Not quite", html: "<p>" + esc(s.wrong.replace(/^Not quite\. /, "")) + "</p><p><b>The answer:</b> " + esc(s.options[s.answer]) + "</p><p>" + esc(s.correct.replace(/^Correct – /, "")) + "</p>" }); }
    } }, "Submit");
    function draw() {
      opts.innerHTML = "";
      s.options.forEach(function (o, i) {
        var mark = (state.locked && i === s.answer) ? " good" : "";
        var b = el("button", { class: "opt" + (sel === i ? " sel" : "") + mark, role: "radio", "aria-checked": sel === i ? "true" : "false", disabled: state.locked ? true : null, onclick: function () { sel = i; state.sel = i; draw(); opts.querySelectorAll(".opt")[i].focus(); } }, '<span class="radio" aria-hidden="true"></span><span class="ol">' + "ABCD"[i] + ".</span> " + esc(o));
        opts.appendChild(b);
      });
      submit.disabled = state.locked || sel == null;
    }
    row.appendChild(opts); c.appendChild(row);
    var bar = el("div", { class: "actbar" }); bar.appendChild(submit); c.appendChild(bar);
    d.appendChild(c); draw();
    return d;
  };
  R.audit = function (s) {
    var d = base(s, { avCls: "av-sm" }), state = ss(s); state.sel = state.sel || {}; state.tries = state.tries || 0;
    var c = el("div", { class: "content audit" });
    var sheet = el("div", { class: "sheet" });
    sheet.appendChild(el("div", { class: "shead" }, esc(s.sheet)));
    var list = el("div", { class: "srows", role: "group", "aria-label": s.sheet });
    var cnt = el("div", { class: "counter" });
    var checkB = el("button", { class: "btn submit", onclick: check }, "Check");
    function draw() {
      list.innerHTML = "";
      s.rows.forEach(function (r, i) {
        var on = !!state.sel[i], cls = "srow" + (on ? " sel" : "");
        if (state.reveal) cls += r[2] ? " bad" : "";
        var b = el("button", { class: cls, "aria-pressed": on ? "true" : "false", disabled: state.reveal ? true : null, onclick: function () { state.sel[i] = !state.sel[i]; if (!state.sel[i]) delete state.sel[i]; draw(); list.querySelectorAll(".srow")[i].focus(); } },
          '<span class="flag" aria-hidden="true">⚑</span><span class="day">' + esc(r[0]) + "</span><span>" + esc(r[1]) + "</span>" + (state.reveal && r[2] ? '<span class="chip">' + esc(r[2]) + "</span>" : ""));
        list.appendChild(b);
      });
      var n = Object.keys(state.sel).length;
      cnt.textContent = "Selected: " + n + " of " + s.need;
      checkB.disabled = state.reveal || n === 0;
    }
    function check() {
      state.tries++;
      var found = 0, extra = 0;
      s.rows.forEach(function (r, i) { if (state.sel[i]) { if (r[2]) found++; else extra++; } });
      if (found === s.need && extra === 0) { state.reveal = true; draw(); complete(st.cur); showLayer({ kind: "correct", title: (s.foundTitle || "Four found"), html: "<p>" + esc(s.reveal.replace(/^\w+ found\. /, "")) + "</p>" }); }
      else if (state.tries < 2) showLayer({ kind: "wrong", title: "Not quite", html: "<p>" + esc(s.hint.replace("{found}", found)) + "</p><p>You have one more try.</p>", buttons: [{ label: "Try again" }] });
      else { state.reveal = true; draw(); complete(st.cur); showLayer({ kind: "wrong", title: (s.revealTitle || "Here are the four"), html: "<p>" + esc(s.reveal.replace(/^\w+ found\. /, "")) + "</p><p>The four entries are now marked on the sheet.</p>" }); }
    }
    sheet.appendChild(list); c.appendChild(sheet);
    var bar = el("div", { class: "actbar" }); bar.appendChild(cnt); bar.appendChild(checkB); c.appendChild(bar);
    d.appendChild(c); draw();
    return d;
  };
  function trueList(s) { var a = []; s.statements.forEach(function (r, i) { if (r[1]) a.push(i + 1); }); return a.length > 1 ? a.slice(0, -1).join(", ") + " and " + a[a.length - 1] : String(a[0]); }
  R.checklist = function (s) {
    var d = base(s, { avCls: "av-sm" }), state = ss(s); state.sel = state.sel || {}; state.tries = state.tries || 0;
    var c = el("div", { class: "content checklist" });
    var list = el("div", { class: "clist", role: "group", "aria-label": "Statements" });
    var cnt = el("div", { class: "counter" });
    var checkB = el("button", { class: "btn submit", onclick: check }, "Check");
    function draw() {
      list.innerHTML = "";
      s.statements.forEach(function (r, i) {
        var on = !!state.sel[i];
        var b = el("button", { class: "citem" + (on ? " sel" : "") + (state.reveal ? (r[1] ? " good" : " badf") : ""), role: "checkbox", "aria-checked": on ? "true" : "false", disabled: state.reveal ? true : null, onclick: function () { if (state.sel[i]) delete state.sel[i]; else state.sel[i] = 1; draw(); list.querySelectorAll(".citem")[i].focus(); } },
          '<span class="box" aria-hidden="true">' + (on ? svg("check") : "") + '</span><span class="n">' + (i + 1) + "</span><span>" + esc(r[0]) + "</span>" + (state.reveal ? '<span class="tf">' + (r[1] ? "True" : "False") + " · " + esc(r[2]) + "</span>" : ""));
        list.appendChild(b);
      });
      var n = Object.keys(state.sel).length;
      cnt.textContent = n + " of " + s.need + " selected";
      checkB.disabled = state.reveal || n !== s.need;
    }
    function check() {
      state.tries++;
      var ok = s.statements.every(function (r, i) { return !!state.sel[i] === r[1]; });
      if (ok) { state.reveal = true; draw(); complete(st.cur); showLayer({ kind: "correct", title: "Correct", html: "<p>" + esc(s.correct.replace(/^Correct\. /, "")) + "</p>" }); }
      else if (state.tries < 2) showLayer({ kind: "wrong", title: "Not quite", html: "<p>" + esc(s.wrong.replace(/^Not quite\. /, "")) + "</p><p>You have one more try.</p>", buttons: [{ label: "Try again" }] });
      else { state.reveal = true; draw(); complete(st.cur); showLayer({ kind: "wrong", title: "Not quite", html: "<p>The true statements are " + trueList(s) + "; each statement now shows True or False with its citation.</p><p>" + esc(s.correct.replace(/^Correct\. /, "")) + "</p>" }); }
    }
    c.appendChild(list);
    var bar = el("div", { class: "actbar" }); bar.appendChild(cnt); bar.appendChild(checkB); c.appendChild(bar);
    d.appendChild(c); draw();
    return d;
  };
  R.branch = function (s) {
    var d = base(s, { avCls: "av-sm" }), state = ss(s); state.v = state.v || {};
    var c = el("div", { class: "content branch" });
    var left = el("div", { class: "scene" });
    if (s.photo) left.appendChild(el("img", { class: "scenephoto", src: PHOTO[s.photo][0], alt: PHOTO[s.photo][1] }));
    left.appendChild(el("div", { class: "bubble" + (s.photo ? "" : " msg") }, '<span class="who">' + esc(s.speaker) + "</span>" + (s.photo ? "“" + esc(s.bubble) + "”" : esc(s.bubble))));
    if (s.sticky) left.appendChild(el("div", { class: "sticky" }, '<span class="who">Your note</span>“' + esc(s.sticky) + "”"));
    var right = el("div", { class: "choices", role: "group", "aria-label": "Choices" });
    s.choices.forEach(function (ch, i) {
      var b = el("button", { class: "choice" + (state.v[i] ? " visited" : ""), onclick: function () {
        state.v[i] = 1; b.classList.add("visited");
        if (ch.best) { complete(st.cur); showLayer({ kind: "correct", title: "Path " + "ABC"[i] + " – right call", html: "<p>" + esc(ch.fb.replace(/^Path [ABC] – right call\. /, "")) + "</p>", buttons: [{ label: "Continue", action: function () { next(); } }] }); }
        else showLayer({ kind: "wrong", title: ch.fb.split(". ")[0], html: "<p>" + esc(ch.fb.split(". ").slice(1).join(". ")) + "</p>", buttons: [{ label: "Try another path" }] });
      } }, '<span class="ol">' + "ABC"[i] + "</span><span>" + esc(ch.t) + "</span>");
      right.appendChild(b);
    });
    c.appendChild(left); c.appendChild(right); d.appendChild(c);
    return d;
  };
  R.quizintro = function (s) {
    var d = base(s, { bg: s.bg, noHead: true, avCls: "av-title" });
    var box = el("div", { class: "titlebox qi" });
    box.innerHTML = '<h1 class="focus-target" tabindex="-1">' + esc(s.title) + "</h1><p class=\"sub\">" + esc(s.lead) + '</p><ul class="rules">' + s.rules.map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("") + "</ul>";
    var q = st.quiz;
    if (q.attempts > 0) box.appendChild(el("p", { class: "meta" }, "Attempts used: " + q.attempts + " of " + C.attempts + (q.best >= 0 ? " · Best score: " + q.best + "%" : "")));
    box.appendChild(el("button", { class: "btn start", onclick: function () { complete(st.cur); go(st.cur + 1); } }, q.attempts > 0 ? "Go to lesson check" : "Begin lesson check"));
    d.appendChild(box);
    return d;
  };
  /* ---------- quiz ---------- */
  function newAttempt() {
    var q = st.quiz, ids = C.draw ? C.draw.reduce(function (acc, g) { return acc.concat(shuffle(C.questions.map(function (x, i) { return i; }).filter(function (i) { return C.questions[i].bank === g[0]; })).slice(0, g[1])); }, []) : shuffle(C.questions.map(function (x, i) { return i; })).slice(0, C.drawCount);
    q.drawn = ids; q.order = ids.map(function (qi) { return shuffle(C.questions[qi].options.map(function (o, k) { return k; })); });
    q.answers = ids.map(function () { return null; }); q.idx = 0; q.status = "running";
  }
  function scoreAttempt() {
    var q = st.quiz, right = 0;
    q.drawn.forEach(function (qi, n) { if (isRight(qi, q.answers[n])) right++; });
    return { right: right, pct: Math.round(right / q.drawn.length * 100) };
  }
  function isRight(qi, ans) { var a = C.questions[qi].answer; if (!ans) return false; return ans.length === a.length && a.every(function (x) { return ans.indexOf(x) >= 0; }); }
  function report(pct) {
    var q = st.quiz;
    q.attempts++; q.last = pct; q.best = Math.max(q.best, pct);
    var pass = pct >= C.passMark; if (pass) q.passed = true;
    SCORM.set("cmi.core.score.min", "0"); SCORM.set("cmi.core.score.max", "100");
    SCORM.set("cmi.core.score.raw", String(q.passed ? Math.max(q.best, pct) : pct));
    SCORM.set("cmi.core.lesson_status", q.passed ? "passed" : "failed");
    save();
  }
  R.quiz = function (s) {
    var d = base(s, { avCls: "av-xs" }), q = st.quiz;
    var c = el("div", { class: "content quiz" });
    d.appendChild(c);
    if (q.status === "idle" || (!q.drawn && q.status !== "results")) newAttempt();
    if (q.status === "results" && !q.drawn) { drawResults(c, true); return d; }
    if (q.status === "results") { drawResults(c); return d; }
    if (q.status === "review") { drawReview(c); return d; }
    drawQuestion(c);
    return d;
  };
  function drawQuestion(c) {
    var q = st.quiz, n = q.idx, qi = q.drawn[n], Q = C.questions[qi], order = q.order[n];
    var sel = [];
    c.innerHTML = "";
    var dots = el("div", { class: "qdots", "aria-hidden": "true" }, q.drawn.map(function (x, k) { return '<span class="' + (k < n ? "done" : k === n ? "on" : "") + '"></span>'; }).join(""));
    c.appendChild(el("p", { class: "qnum" }, "Question " + (n + 1) + " of " + q.drawn.length + " · Attempt " + (q.attempts + 1) + " of " + C.attempts));
    c.appendChild(dots);
    c.appendChild(el("p", { class: "qtext big", id: "qstem" }, esc(Q.stem) + (Q.multi ? ' <span class="hint">(Select all that apply.)</span>' : "")));
    var opts = el("div", { class: "opts", role: Q.multi ? "group" : "radiogroup", "aria-labelledby": "qstem" });
    var fb = el("div", { class: "qfb", "aria-live": "assertive" });
    var submit = el("button", { class: "btn submit", disabled: true }, "Submit");
    var answered = false;
    function draw() {
      opts.innerHTML = "";
      order.forEach(function (k, pos) {
        var on = sel.indexOf(k) >= 0;
        var b = el("button", { class: "opt" + (on ? " sel" : "") + (Q.multi ? " multi" : ""), role: Q.multi ? "checkbox" : "radio", "aria-checked": on ? "true" : "false", disabled: answered ? true : null, onclick: function () {
          if (Q.multi) { if (on) sel.splice(sel.indexOf(k), 1); else sel.push(k); } else sel = [k];
          draw(); opts.querySelectorAll(".opt")[pos].focus();
        } }, '<span class="' + (Q.multi ? "box" : "radio") + '" aria-hidden="true">' + (Q.multi && on ? svg("check") : "") + '</span><span class="ol">' + "ABCDEF"[pos] + ".</span> " + esc(Q.options[k]));
        opts.appendChild(b);
      });
      submit.disabled = answered || !sel.length;
    }
    submit.addEventListener("click", function () {
      answered = true; q.answers[n] = sel.slice();
      var ok = isRight(qi, sel);
      fb.className = "qfb " + (ok ? "good" : "bad"); fb.innerHTML = ok ? svg("check") + " Correct" : svg("x") + " Incorrect";
      setPose(ok ? "celebrate" : "concerned");
      draw();
      var last = n === q.drawn.length - 1;
      var nb = el("button", { class: "btn", onclick: function () {
        setPose("think");
        if (last) { var r = scoreAttempt(); report(r.pct); q.status = "results"; complete(st.cur); drawResults(c); }
        else { q.idx++; drawQuestion(c); }
      } }, last ? "See results" : "Next question");
      bar.appendChild(nb); nb.focus();
      save();
    });
    c.appendChild(opts);
    var bar = el("div", { class: "actbar" }); bar.appendChild(fb); bar.appendChild(submit); c.appendChild(bar);
    draw();
    var h = c.querySelector("#qstem"); if (h) { h.setAttribute("tabindex", "-1"); }
  }
  function drawResults(c, restoredOnly) {
    var q = st.quiz, pct = q.last, pass = pct >= C.passMark;
    c.innerHTML = "";
    var right = q.drawn ? scoreAttempt().right : Math.round(pct / 100 * C.drawCount);
    var box = el("div", { class: "results " + (pass ? "pass" : "fail") });
    box.innerHTML = '<h2 class="rhead">' + (pass ? "Passed" : "Not passed yet") + '</h2><div class="gauge" role="img" aria-label="Score ' + pct + ' percent"><div class="gfill" style="width:' + pct + '%"></div><span class="gmark" style="left:' + C.passMark + '%"></span></div>' +
      '<p class="score"><b>' + pct + "%</b> (" + right + " of " + C.drawCount + " correct) · Pass mark " + C.passMark + "% (" + Math.ceil(C.passMark * C.drawCount / 100) + " of " + C.drawCount + ")</p>" +
      '<p class="rstatus">Result: <b>' + (pass ? "Passed" : "Failed") + "</b> · Attempt " + q.attempts + " of " + C.attempts + (q.passed && !pass ? " · You passed an earlier attempt" : "") + "</p>";
    if (C.resultMap && q.drawn) { var rm = el("div", { class: "rmap", style: "margin:.6em 0;display:grid;gap:.3em;font-size:.82em;text-align:left" }); C.resultMap.forEach(function (g) { var tot = 0, okc = 0; q.drawn.forEach(function (qi, n) { if (C.questions[qi].bank === g[0]) { tot++; if (isRight(qi, q.answers[n])) okc++; } }); var good = okc === tot; rm.appendChild(el("div", { class: "rrow " + (good ? "good" : "bad"), style: "display:flex;justify-content:space-between;gap:1em;padding:.35em .7em;border-radius:8px;background:" + (good ? "#e3f4ec" : "#fff3dc") + ";border-left:4px solid " + (good ? "#1f7a5a" : "#d98a00") }, "<b>" + esc(g[1]) + "</b><span>" + okc + " of " + tot + " · " + (good ? "✓ On track" : "Revisit " + esc(g[2])) + "</span>")); }); box.appendChild(rm); }
    var btns = el("div", { class: "lbtns" });
    if (q.drawn) btns.appendChild(el("button", { class: "btn ghost", onclick: function () { q.status = "review"; drawReview(c); } }, "Review answers"));
    if (!q.passed && q.attempts < C.attempts) btns.appendChild(el("button", { class: "btn ghost", onclick: function () { newAttempt(); setPose("think"); drawQuestion(c); } }, "Retry lesson check"));
    btns.appendChild(el("button", { class: "btn", onclick: function () { next(); } }, "Continue"));
    box.appendChild(btns);
    c.appendChild(box);
    setPose(pass ? "celebrate" : "concerned");
    complete(st.cur);
    setTimeout(function () { var b = btns.querySelector("button"); if (b) b.focus(); }, 30);
  }
  function drawReview(c) {
    var q = st.quiz;
    c.innerHTML = "";
    c.appendChild(el("h2", { class: "rvhead" }, "Review your answers"));
    var list = el("ol", { class: "review" });
    q.drawn.forEach(function (qi, n) {
      var Q = C.questions[qi], a = q.answers[n] || [], ok = isRight(qi, a);
      list.appendChild(el("li", { class: ok ? "good" : "bad" }, "<p><b>" + esc(Q.stem) + "</b> " + (ok ? '<span class="tagok">Correct</span>' : '<span class="tagbad">Incorrect</span>') + "</p><p>Your answer: " + (a.length ? a.map(function (k) { return esc(Q.options[k]); }).join("; ") : "–") + "</p><p>Correct answer: " + Q.answer.map(function (k) { return esc(Q.options[k]); }).join("; ") + '</p><p class="why">' + esc(Q.rationale) + "</p>"));
    });
    c.appendChild(list);
    var btns = el("div", { class: "lbtns" });
    btns.appendChild(el("button", { class: "btn", onclick: function () { q.status = "results"; drawResults(c); } }, "Back to results"));
    c.appendChild(btns);
  }
  R.summary = function (s) {
    var d = base(s, { avCls: "av-sm" });
    d.appendChild(el("img", { class: "strip-photo", src: PHOTO.records[0], alt: "" }));
    var c = el("div", { class: "content summary" });
    var ol = el("ol", { class: "take" });
    s.rows.forEach(function (r, i) { ol.appendChild(el("li", { style: "animation-delay:" + (0.4 + i * 0.6) + "s" }, '<span class="num">' + (i + 1) + "</span><div><h3>" + esc(r[0]) + "</h3><p>" + esc(r[1]) + "</p></div>")); });
    c.appendChild(ol);
    var q = st.quiz, chipsRow = el("div", { class: "srow2" });
    if (q.attempts > 0) chipsRow.appendChild(el("span", { class: "scorechip" }, "Your score: " + (q.passed ? q.best : q.last) + "% · " + (q.passed ? "Passed" : "Failed")));
    chipsRow.appendChild(el("span", { class: "nextchip" }, esc(s.next)));
    c.appendChild(chipsRow);
    var btns = el("div", { class: "lbtns left" });
    btns.appendChild(el("a", { class: "btn", href: s.pdf, target: "_blank", rel: "noopener" }, esc(s.pdfLabel)));
    btns.appendChild(el("button", { class: "btn ghost", onclick: function () { SCORM.finish(); stopAudio(); showLayer({ kind: "info", title: "Lesson closed", html: "<p>Your progress has been saved. You can close this window now.</p>", buttons: [{ label: "OK" }] }); } }, "Exit lesson"));
    c.appendChild(btns);
    d.appendChild(c);
    return d;
  };
  function render(s) {
    var host = $("slide"); host.innerHTML = "";
    host.appendChild((R[s.type] || R.title)(s));
  }

  /* ---------- boot ---------- */
  function buildChrome() {
    ICON.lock = '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>';
    document.body.innerHTML = '' +
      '<div id="app">' +
      '<header class="topbar"><button id="btnMenu" class="ib" aria-label="Open menu" aria-expanded="false" aria-controls="menu">' + svg("menu") + '</button>' +
      '<span class="logo"><span class="lmark">' + svg("leaf") + '</span> Pest Academy</span><span class="ctitle">' + esc(C.title) + '</span><span class="sep" aria-hidden="true">›</span><span id="slideTitle" class="stitle2"></span>' +
      '<span id="pct" class="pct"></span><span class="mode" id="mode"></span></header>' +
      '<nav id="menu" class="menu" aria-label="Lesson menu" hidden><h2>Lesson menu</h2><p class="mhelp">You can revisit slides you have viewed.</p><ol id="menuList"></ol></nav>' +
      '<main id="stageWrap"><div id="stage" role="region" aria-label="Slide"><div id="slide"></div><div id="layer" class="layer" aria-live="polite"></div></div></main>' +
      '<div id="captions" class="captions" aria-live="off"></div>' +
      '<footer class="controls" aria-label="Player controls">' +
      '<div class="seekrow"><span class="tl">Narration</span>' +
      '<input id="seek" type="range" min="0" max="1000" step="1" value="0" aria-label="Narration timeline: drag or use arrow keys to seek" aria-valuetext="0:00 of 0:00">' +
      '<span id="time" class="time">0:00 / 0:00</span></div>' +
      '<div class="ctlrow">' +
      '<div class="grp"><button id="btnPlay" class="ib" aria-label="Play narration" title="Play / pause">' + svg("play") + '</button>' +
      '<button id="btnReplay" class="ib" aria-label="Replay narration" title="Replay">' + svg("replay") + '</button>' +
      '<button id="btnMute" class="ib" aria-label="Mute narration" title="Mute / unmute" aria-pressed="false">' + svg("vol") + '</button>' +
      '<input id="vol" type="range" min="0" max="100" value="100" aria-label="Volume" title="Volume">' +
      '<button id="btnCC" class="ib lab on" aria-label="Captions and transcript" title="Captions and transcript" aria-pressed="true">' + svg("cc") + '<span>CC</span></button>' +
      '<button id="btnMenu2" class="ib lab" aria-label="Lesson menu" title="Lesson menu" aria-controls="menu">' + svg("menu") + '<span>Menu</span></button></div>' +
      '<div class="prog"><span id="count" class="count"></span><div id="progBar" class="pbar" role="progressbar" aria-label="Lesson progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div id="progFill"></div></div></div>' +
      '<div class="navs"><button id="btnPrev" class="nav" title="Previous slide"><span class="ar" aria-hidden="true">\u25C0</span> Prev</button>' +
      '<span id="nxw" class="nxw"><button id="btnNext" class="nav primary" title="Next slide">Next <span class="ar" aria-hidden="true">\u25B6</span></button></span></div>' +
      '</div>' +
      '</footer><div id="live" class="sr" aria-live="polite"></div></div>';
    var ml = $("menuList");
    SL.forEach(function (s, i) { var li = el("li"); li.appendChild(el("button", { onclick: function () { toggleMenu(false); go(i); } }, '<span class="mn">' + (i + 1) + "</span>" + esc(s.menu))); ml.appendChild(li); });
    $("btnMenu").onclick = function () { toggleMenu(); };
    $("btnMenu2").onclick = function () { toggleMenu(); };
    $("vol").oninput = function () { vol = this.value / 100; if (audio) audio.volume = vol; if (vol > 0 && !audioOn) $("btnMute").click(); };
    $("btnPrev").onclick = prev; $("btnNext").onclick = next;
    $("btnPlay").onclick = function () { userGestured = true; if (!audio) return startAudio(SL[st.cur]); if (audio.paused) audio.play().catch(function () {}); else audio.pause(); };
    $("btnReplay").onclick = function () { userGestured = true; if (audio) { audio.currentTime = 0; audio.play().catch(function () {}); } };
    $("seek").oninput = function () { if (audio && audio.duration) { audio.currentTime = this.value / 1000 * audio.duration; paintSeek(audio); } };
    $("seek").addEventListener("keydown", function (e) {
      if (!audio || !audio.duration) return;
      var d = { ArrowRight: 5, ArrowUp: 5, ArrowLeft: -5, ArrowDown: -5, PageUp: 15, PageDown: -15 }[e.key];
      if (e.key === "Home") audio.currentTime = 0; else if (e.key === "End") audio.currentTime = Math.max(0, audio.duration - 0.2); else if (d) audio.currentTime = Math.min(audio.duration, Math.max(0, audio.currentTime + d)); else return;
      e.preventDefault(); paintSeek(audio);
    });
    $("btnMute").onclick = function () { audioOn = !audioOn; if (audio) audio.muted = !audioOn; this.innerHTML = svg(audioOn ? "vol" : "mute"); this.setAttribute("aria-pressed", audioOn ? "false" : "true"); this.setAttribute("aria-label", audioOn ? "Mute narration" : "Unmute narration"); if (!audioOn) setTimeout(onTimelineEnd, 300); };
    $("btnCC").onclick = function () { ccOn = !ccOn; this.classList.toggle("on", ccOn); this.setAttribute("aria-pressed", ccOn ? "true" : "false"); $("captions").hidden = !ccOn; fit(); };
    document.addEventListener("pointerdown", function () { userGestured = true; }, { once: true });
    document.addEventListener("keydown", function (e) { userGestured = true; if (e.key === "Escape") { if (!$("menu").hidden) toggleMenu(false); } });
    window.addEventListener("resize", fit);
    if (window.ResizeObserver) new ResizeObserver(function () { fit(); }).observe($("stageWrap"));
  }
  function toggleMenu(force) { var m = $("menu"), open = force === undefined ? m.hidden : force; m.hidden = !open; $("btnMenu").setAttribute("aria-expanded", open ? "true" : "false"); $("btnMenu2").setAttribute("aria-expanded", open ? "true" : "false"); if (open) { var b = m.querySelector("button.cur"); if (b) b.focus(); } }
  function boot() {
    var mode = SCORM.init();
    buildChrome();
    $("mode").textContent = mode === "lms" ? "" : "Preview mode (no LMS)";
    var resumeAt = restore();
    fit();
    if (resumeAt && resumeAt > 0 && resumeAt < N) {
      go(0);
      showLayer({ kind: "info", title: "Welcome back", html: "<p>Would you like to resume where you left off (slide " + (resumeAt + 1) + ": " + esc(SL[resumeAt].menu) + ")?</p>", buttons: [{ label: "Resume", action: function () { userGestured = true; go(resumeAt); } }, { label: "Start over", cls: "ghost", action: function () { userGestured = true; } }] });
    } else go(0);
  }
  window.PLAYER_API = { R: R, el: el, esc: esc, chips: chips, svg: svg, ICON: ICON, base: base, ss: ss, complete: complete, showLayer: showLayer, closeLayer: closeLayer, setPose: setPose, next: next, go: go, st: st, IMG: IMG, PHOTO: PHOTO, counter: counter, revealSet: revealSet, shuffle: shuffle, $: $, C: C };
  window.PLAYER = { go: go, next: next, prev: prev, state: st, slides: SL, complete: complete, getAudio: function () { return audio; } };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
