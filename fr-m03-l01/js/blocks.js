/* Pest Academy custom blocks + custom interactions (shared across FR-M02 lessons). Loaded after player.js, before boot. */
(function () {
  "use strict";
  var A = window.PLAYER_API; if (!A) return;
  var R = A.R, el = A.el, esc = A.esc, chips = A.chips, svg = A.svg, base = A.base, ss = A.ss, complete = A.complete, showLayer = A.showLayer, st = A.st, C = A.C;
  var P = A.PHOTO, ILL = "assets/img/ill/";
  /* ---------- illustrations (flat vector, no text, no brands) ---------- */
  P.truck = [ILL + "hero_l01.jpg", "Illustration: a suburban house with a service truck in the driveway and a technician carrying a clipboard"];
  P.records = [ILL + "records.jpg", "Illustration: branch office records area with shelves of binders, a filing cabinet and a desk with a laptop"];
  P.calendar = [ILL + "calendar.jpg", "Illustration: office desk with a blank wall calendar, laptop, mug and a notebook"];
  P.office = [ILL + "hero_l02.jpg", "Illustration: a field representative's workbench with a hand lens, specimen vials, a notebook and a laptop"];
  P.kitchen = [ILL + "kitchen.jpg", "Illustration: a residential kitchen with the under-sink cabinet open for inspection"];
  P.phone = [ILL + "phone.jpg", "Illustration: a homeowner on the phone pointing at tiny dark bugs near the bathtub"];
  P.wood = [ILL + "wood.jpg", "Illustration: a wooden beam with galleries made by wood-destroying insects"];
  P.lens = [ILL + "lens.jpg", "Illustration: a gloved hand holding a hand lens over a tiny eight-legged mite"];
  ["cockroach", "spider", "tick", "pillbug", "termite", "mouse", "centipede", "ladybug"].forEach(function (k) { P[k] = [ILL + "org_" + k + ".jpg", "Illustration of a " + (k === "centipede" ? "centipede and a millipede" : k)]; });
  var I = A.ICON;
  I.clock = '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>';
  I.flag = '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>';
  I.target = '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/>';
  I.law = '<path d="M12 3v18M7 21h10M5 7h14M5 7l-2.5 5a2.5 2.5 0 0 0 5 0zM19 7l-2.5 5a2.5 2.5 0 0 0 5 0z"/>';
  I.file = '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M12 11v6M9 14l3 3 3-3"/>';
  I.exit = '<path d="M10 4H5v16h5M14 8l4 4-4 4M18 12H9"/>';
  I.zap = '<path d="M13 3L5 13h6l-1 8 8-10h-6z"/>';
  I.phone = '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>';
  I.msg = '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>';
  I.star = '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>';
  I.alert = '<path d="M12 3l9.5 17h-19z"/><path d="M12 10v4M12 17v.5"/>';
  I.layers = '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>';
  var MARCUS_FACE = "assets/img/marcus_explain.png";
  function tip(html, cls) { return '<div class="tipblock ' + (cls || "") + '"><span class="tipface" aria-hidden="true"><img src="' + MARCUS_FACE + '" alt=""></span><div class="tiptext"><span class="tiplabel">Marcus\u2019s tip</span>' + html + "</div></div>"; }
  function legal(html, label) { return '<div class="legalnote"><span class="seal" aria-hidden="true">' + svg("law") + '</span><div><span class="leglabel">' + esc(label || "Legal note") + "</span>" + html + "</div></div>"; }
  A.blocks = { tip: tip, legal: legal };

  /* ---------- hero / title ---------- */
  R.title = function (s) {
    var d = base(s, { noHead: true, noAvatar: true, cls: "hero" });
    var ph = P[s.bg] || P.records;
    d.innerHTML = '<img class="hero-bg" src="' + ph[0] + '" alt="' + esc(ph[1]) + '"><div class="hero-grad"></div><div class="blob b1"></div><div class="blob b2"></div><svg class="dots" viewBox="0 0 200 120" aria-hidden="true">' + (function () { var o = ""; for (var y = 0; y < 6; y++) for (var x = 0; x < 10; x++) o += '<circle cx="' + (10 + x * 20) + '" cy="' + (10 + y * 20) + '" r="2"/>'; return o; })() + "</svg>";
    var card = el("div", { class: "hero-card" });
    card.innerHTML = '<span class="brandpill"><span class="lmark">' + svg("leaf") + "</span>Pest Academy</span>" +
      '<h1 class="focus-target" tabindex="-1">' + esc(s.title) + "</h1>" +
      '<p class="sub">' + esc(s.sub) + '</p><p class="tag">' + esc(s.tag) + "</p>" +
      '<div class="tchips">' + (s.chips || []).map(function (c, i) { return '<span class="tchip" style="animation-delay:' + (0.5 + i * 0.12) + 's">' + svg((s.chipIcons || [])[i] || "check") + esc(c) + "</span>"; }).join("") + "</div>" +
      '<p class="meta">' + svg("clock") + esc(s.meta) + "</p>";
    var b = el("button", { class: "btn start", onclick: function () { complete(st.cur); A.next(); } }, "Start " + svg("next"));
    card.appendChild(b);
    card.appendChild(el("p", { class: "fict" }, esc(s.note)));
    d.appendChild(card);
    d.appendChild(el("img", { class: "avatar av-title hero-av", src: A.IMG[s.pose], alt: "Marcus Bell, qualifying manager and your guide" }));
    d.appendChild(el("div", { class: "namebadge", "aria-hidden": "true" }, "<b>Marcus Bell</b><span>Your guide</span>"));
    return d;
  };
  R.quizintro = function (s) {
    var d = base(s, { noHead: true, noAvatar: true, cls: "hero qi" });
    var ph = P[s.bg] || P.calendar;
    d.innerHTML = '<img class="hero-bg" src="' + ph[0] + '" alt="' + esc(ph[1]) + '"><div class="hero-grad"></div><div class="blob b1"></div>';
    var card = el("div", { class: "hero-card" });
    var ics = ["layers", "target", "clock", "replay"];
    card.innerHTML = '<span class="brandpill">' + svg("clip") + "Lesson check</span>" + '<h1 class="focus-target" tabindex="-1">' + esc(s.title) + "</h1><p class=\"sub\">" + esc(s.lead) + '</p><ul class="rules">' + s.rules.map(function (r, i) { return '<li style="animation-delay:' + (0.3 + i * 0.12) + 's">' + svg(ics[i] || "check") + "<span>" + esc(r) + "</span></li>"; }).join("") + "</ul>";
    var q = st.quiz;
    if (q.attempts > 0) card.appendChild(el("p", { class: "meta" }, "Attempts used: " + q.attempts + " of " + C.attempts + (q.best >= 0 ? " · Best score: " + q.best + "%" : "")));
    card.appendChild(el("button", { class: "btn start", onclick: function () { complete(st.cur); A.go(st.cur + 1); } }, (q.attempts > 0 ? "Go to lesson check" : "Begin lesson check") + " " + svg("next")));
    d.appendChild(card);
    d.appendChild(el("img", { class: "avatar av-title hero-av", src: A.IMG[s.pose], alt: "Marcus Bell, qualifying manager and your guide" }));
    return d;
  };

  /* ---------- objectives: stepper + objective cards + stat cards ---------- */
  R.objectives = function (s) {
    var d = base(s, { avCls: "av-sm" });
    var strip = el("ol", { class: "stepper", "aria-label": (s.stripLabel || (function () { var m = String(C.id || "").match(/-M0*(\d+)-/) || String(C.subtitle || "").match(/Module (\d+)/); return m ? "Module " + m[1] + " lessons" : "Lessons in this module"; })()) });
    s.strip.forEach(function (l, i) { strip.appendChild(el("li", { class: l[2] ? "on" : (s.strip.findIndex(function (x) { return x[2]; }) > i ? "past" : "") }, '<span class="sdot">' + (i + 1) + "</span><span class=\"slab\"><b>" + esc(l[0]) + "</b> " + esc(l[1]) + (l[2] ? ' <span class="here">You are here</span>' : "") + "</span>")); });
    d.appendChild(strip);
    var c = el("div", { class: "content objs" });
    c.innerHTML = '<h2 class="objhead">' + esc(s.head) + '</h2><p class="stem">' + esc(s.stem) + "</p>";
    var g = el("ol", { class: "ocards" });
    var ics = s.cardIcons || ["target", "layers", "flag", "people"];
    s.cards.forEach(function (k, i) { g.appendChild(el("li", { class: "ocard", style: "animation-delay:" + (0.25 + i * 0.18) + "s" }, '<span class="oic">' + svg(ics[i]) + '<span class="num">' + (i + 1) + "</span></span><div><h3>" + esc(k[0]) + "</h3><p>" + esc(k[1]) + '</p><div class="chips">' + chips([k[2]]) + "</div></div>")); });
    c.appendChild(g);
    var stats = el("div", { class: "stats", role: "list", "aria-label": s.footer });
    var sic = ["check", "clip", "target"];
    s.footer.split(" · ").forEach(function (seg, i) { stats.appendChild(el("div", { class: "stat", role: "listitem", style: "animation-delay:" + (1 + i * 0.15) + "s" }, '<span class="stic">' + svg(sic[i] || "star") + "</span><span>" + esc(seg).replace(/(\d+%?)/, '<b class="big">$1</b>') + "</span>")); });
    c.appendChild(stats);
    d.appendChild(c);
    return d;
  };

  /* ---------- regulation explorer (tabs) with optional compare slider ---------- */
  function compareHTML(cmp, id) {
    return '<div class="compare" data-cmp="' + id + '"><div class="cmp-pane left"><span class="cmp-l">' + esc(cmp[0][0]) + "</span><p>" + esc(cmp[0][1]) + '</p></div><div class="cmp-pane right"><span class="cmp-l">' + esc(cmp[1][0]) + "</span><p>" + esc(cmp[1][1]) + '</p></div><div class="cmp-handle" aria-hidden="true"><span>' + svg("prev") + svg("next") + '</span></div><input class="cmp-range" type="range" min="10" max="90" value="50" aria-label="Slide to compare ' + esc(cmp[0][0]) + " and " + esc(cmp[1][0]) + '"></div>';
  }
  function wireCompare(root) {
    root.addEventListener("input", function (e) { var t = e.target; if (!t.classList || !t.classList.contains("cmp-range")) return; var box = t.parentNode; box.style.setProperty("--split", t.value + "%"); });
  }
  R.tabs = function (s) {
    var r = A.revealSet(s, "tabs", s.tabs, function (t) { return '<span class="tic">' + svg(t.icon) + "</span><span>" + esc(t.label) + "</span>"; },
      function (t, i) { return '<div class="notice"><div class="nhead">' + svg("law") + "<span>" + esc((t.chips || []).join(" · ")) + "</span></div><h3>" + esc(t.label) + "</h3><p>" + t.body + "</p>" + (t.compare ? compareHTML(t.compare, i) : "") + "</div>"; }, "viewed");
    r.d.classList.add("explorer"); wireCompare(r.c);
    return r.d;
  };

  /* ---------- explore map (hotspots) with illustrations + zoom ---------- */
  R.hotspots = function (s) {
    var foot = el("div", { class: "footnote" }, legal(esc(s.foot), "Good to know"));
    var r = A.revealSet(s, "hot", s.tiles, function (t, i) {
      return (t.img && P[t.img] ? '<span class="himg"><img src="' + P[t.img][0] + '" alt=""></span>' : '<span class="hic">' + svg(t.icon) + "</span>") + '<span class="num">' + (i + 1) + "</span><span class=\"hl\">" + esc(t.h) + "</span>";
    }, function (t, i) {
      return (t.img && P[t.img] ? '<img class="zoomimg" src="' + P[t.img][0] + '" alt="' + esc(P[t.img][1]) + '">' : '<span class="zoomic">' + svg(t.icon) + "</span>") + "<h3>" + (i + 1) + ". " + esc(t.h) + "</h3><p>" + esc(t.body) + '</p><div class="chips">' + chips(t.chips) + "</div>";
    }, "explored", foot);
    if (s.tiles.some(function (t) { return t.img; })) r.d.classList.add("hasimg");
    return r.d;
  };

  /* ---------- process with connectors ---------- */
  R.process = function (s) {
    var ph = P[s.photo] || P.truck;
    var r = A.revealSet(s, "proc", s.steps, function (t, i) { return '<span class="num">' + (i + 1) + "</span><span>" + esc(t.h) + "</span>"; },
      function (t, i) { return '<img class="pcard" src="' + ph[0] + '" alt="' + esc(ph[1]) + '"><span class="stepk">Step ' + (i + 1) + " of " + s.steps.length + "</span><h3>" + esc(t.h) + "</h3><p>" + esc(t.body) + '</p><div class="chips">' + chips(t.chips) + "</div>"; }, "viewed");
    return r.d;
  };

  /* ---------- animated timeline ---------- */
  R.timeline = function (s) {
    var note = el("div", { class: "notebar show" }, tip("<p>" + esc(s.note) + "</p>"));
    var r = A.revealSet(s, "tl", s.points, function (t, i) { return '<span class="dot">' + svg(t.icon) + '</span><span class="num">' + (i + 1) + "</span><span>" + esc(t.h) + "</span>"; },
      function (t, i) { return "<h3>" + (i + 1) + ". " + esc(t.h) + ' <span class="tagpill">' + esc(t.tag) + "</span></h3><p>" + esc(t.body) + '</p><div class="chips">' + chips(t.chips) + "</div>"; }, "viewed", note);
    var row = r.c.querySelector(".tl-row");
    function prog() { var n = row.querySelectorAll(".rbtn.visited").length; row.style.setProperty("--tlp", (s.points.length > 1 ? Math.max(0, (n - 1)) / (s.points.length - 1) * 100 : 100) + "%"); }
    r.c.addEventListener("click", function () { setTimeout(prog, 0); }); prog();
    return r.d;
  };

  /* ---------- 3D card stack (flip) ---------- */
  R.flip = function (s) {
    var d = base(s), state = ss(s); state.f = state.f || {};
    var c = el("div", { class: "content flip" });
    var g = el("div", { class: "fgrid" });
    var note = el("div", { class: "notebar" }, tip("<p>" + esc(s.note) + " " + chips(s.noteChips) + "</p>"));
    var cnt = el("div");
    function update() { var n = Math.min(state.fin || 0, s.cards.length); cnt.innerHTML = A.counter(n, s.cards.length, "turned"); if (n === s.cards.length || st.done[st.cur]) note.classList.add("show"); }
    s.cards.forEach(function (k, i) {
      var b = el("button", { class: "fcard" + (state.f[i] ? " flipped" : ""), "data-gi": i, style: "animation-delay:" + (0.15 + i * 0.12) + "s", "aria-pressed": state.f[i] ? "true" : "false", onclick: function () {
        if (!A.canOpen(s, i)) return; A.playItem(s, i, update);
        var on = !b.classList.contains("flipped"); b.classList.toggle("flipped", on); b.setAttribute("aria-pressed", on ? "true" : "false");
        state.f[i] = 1; update();
      } }, '<span class="face front"><span class="fic">' + svg(k.icon) + '</span><b>' + esc(k.front) + '</b><small>' + svg("replay") + ' Select to turn over</small></span><span class="face back"><b>' + esc(k.front) + "</b><span>" + esc(k.back) + '</span><span class="chips">' + chips(k.chips) + "</span></span>");
      g.appendChild(b);
    });
    c.appendChild(g); c.appendChild(note); c.appendChild(cnt); d.appendChild(c); update();
    return d;
  };

  /* ---------- scenario chat (branch with chat:true) ---------- */
  var origBranch = R.branch;
  R.branch = function (s) {
    if (!s.chat) { var d0 = origBranch(s); if (s.ticket) d0.classList.add("ticketmode"); return d0; }
    var d = base(s, { avCls: "av-xs", cls: "chatmode" }), state = ss(s); state.v = state.v || {}; state.log = state.log || [];
    var c = el("div", { class: "content chat" });
    var phone = el("div", { class: "phone-frame" });
    var ph = s.photo && P[s.photo];
    phone.innerHTML = '<div class="ph-head">' + (ph ? '<img class="ph-av" src="' + ph[0] + '" alt="">' : '<span class="ph-av ini">' + esc(s.initials || s.speaker.replace(/[^A-Za-z ]/g, "").split(" ").filter(Boolean).map(function (w) { return w[0]; }).slice(0, 2).join("")) + "</span>") + '<div><b>' + esc(s.speaker) + "</b><small>" + svg(s.channel === "text" ? "msg" : "phone") + (s.channel === "text" ? " Text message" : " On the line") + "</small></div></div>";
    var msgs = el("div", { class: "ph-msgs", "aria-live": "polite" });
    phone.appendChild(msgs);
    function drawMsgs() {
      msgs.innerHTML = '<div class="msg in">' + esc(s.bubble) + "</div>" + (s.sticky ? '<div class="sticky"><span class="who">Your note</span>\u201c' + esc(s.sticky) + "\u201d</div>" : "");
      state.log.forEach(function (i) { var ch = s.choices[i]; msgs.innerHTML += '<div class="msg out">' + esc(ch.t.replace(/^[\u201c"]|[\u201d"]$/g, "")) + '</div><div class="msg coach ' + (ch.best ? "good" : "bad") + '"><img src="' + MARCUS_FACE + '" alt=""><span><b>Marcus:</b> ' + esc(ch.fb.split(". ")[0]) + "</span></div>"; });
      msgs.scrollTop = msgs.scrollHeight;
    }
    var right = el("div", { class: "choices", role: "group", "aria-label": "Choose your reply" });
    right.appendChild(el("p", { class: "chooseh" }, svg("msg") + " Choose your reply"));
    s.choices.forEach(function (ch, i) {
      var b = el("button", { class: "choice" + (state.v[i] ? " visited" : ""), onclick: function () {
        state.v[i] = 1; b.classList.add("visited"); state.log.push(i); drawMsgs();
        if (ch.best) { complete(st.cur); showLayer({ kind: "correct", title: "Path " + "ABC"[i] + " \u2013 right call", html: "<p>" + esc(ch.fb.replace(/^Path [ABC] \u2013 right call\. /, "")) + "</p>", buttons: [{ label: "Continue" }] }); }
        else showLayer({ kind: "wrong", title: ch.fb.split(". ")[0], html: "<p>" + esc(ch.fb.split(". ").slice(1).join(". ")) + "</p>", buttons: [{ label: "Try another path" }] });
      } }, '<span class="ol">' + "ABC"[i] + "</span><span>" + esc(ch.t) + "</span>");
      right.appendChild(b);
    });
    drawMsgs();
    c.appendChild(phone); c.appendChild(right); d.appendChild(c);
    return d;
  };

  /* ---------- timed sort mini-game (dnd with game:true) ---------- */
  var origDnd = R.dnd;
  function mmss(ms) { var t = Math.floor(ms / 1000); return Math.floor(t / 60) + ":" + ("0" + (t % 60)).slice(-2); }
  R.dnd = function (s) {
    if (!s.game) { var d0 = origDnd(s); if (s.items.some(function (it) { return it[2]; })) d0.classList.add("board"); return d0; }
    var d = base(s, { avCls: "av-xs", cls: "gamemode" }), state = ss(s);
    if (!state.order) { state.order = A.shuffle(s.items.map(function (x, i) { return i; })); state.pos = 0; state.placed = {}; state.miss = 0; state.firstTry = 0; state.missedThis = false; state.t0 = 0; state.elapsed = 0; state.streak = 0; state.best = 0; }
    var c = el("div", { class: "content game" });
    var hud = el("div", { class: "hud" });
    var stage = el("div", { class: "gstage" });
    var zones = el("div", { class: "gzones", role: "group", "aria-label": "Responses" });
    var fb = el("div", { class: "gfb", "aria-live": "assertive" });
    var lists = {};
    s.zones.forEach(function (z) {
      var col = el("div", { class: "gcol" });
      var b = el("button", { class: "gzone", "data-z": z[0], onclick: function () { pick(z[0], b); } }, (z[3] ? '<span class="zic">' + svg(z[3]) + "</span>" : "") + "<b>" + esc(z[1]) + '</b><span class="chip">' + esc(z[2]) + "</span>");
      col.appendChild(b);
      var ul = el("ul", { class: "glist", "aria-label": "Sorted into " + z[1] }); lists[z[0]] = ul; col.appendChild(ul);
      zones.appendChild(col);
    });
    var timer = null;
    function now() { return state.elapsed + (state.t0 ? Date.now() - state.t0 : 0); }
    function drawHud() { var done = Object.keys(state.placed).length; hud.innerHTML = '<span class="hclock">' + svg("clock") + mmss(now()) + '</span><span class="hprog">' + s.items.map(function (x, i) { return '<i class="' + (state.placed[i] ? "ok" : (state.order[state.pos] === i ? "cur" : "")) + '"></i>'; }).join("") + '</span><span class="hcount">' + done + " of " + s.items.length + ' sorted</span><span class="hstreak">' + svg("zap") + "Streak " + state.streak + "</span>"; }
    function drawLists() { Object.keys(lists).forEach(function (k) { lists[k].innerHTML = ""; }); Object.keys(state.placed).forEach(function (i) { lists[state.placed[i]].appendChild(el("li", {}, esc(s.items[i][0]))); }); }
    function drawCard(anim) {
      stage.innerHTML = "";
      if (state.pos >= state.order.length) { stage.appendChild(el("div", { class: "gcard done" }, svg("check", "big") + "<b>All sorted</b><span>Time " + mmss(now()) + " · First-try " + state.firstTry + " of " + s.items.length + "</span>")); zones.querySelectorAll(".gzone").forEach(function (b) { b.disabled = true; }); return; }
      var i = state.order[state.pos], it = s.items[i];
      stage.appendChild(el("div", { class: "gcard" + (anim ? " enter" : ""), "data-i": i, role: "status" }, '<span class="gk">Card ' + (state.pos + 1) + " of " + s.items.length + "</span>" + (it[2] && P[it[2]] ? '<img src="' + P[it[2]][0] + '" alt="">' : "") + "<b>" + esc(it[0]) + "</b><small>Choose where it goes</small>"));
    }
    function tick() { if (!document.body.contains(c)) { clearInterval(timer); timer = null; if (state.t0) { state.elapsed += Date.now() - state.t0; state.t0 = 0; } return; } drawHud(); }
    function pick(z, btn) {
      if (state.pos >= state.order.length) return;
      if (!state.t0) state.t0 = Date.now();
      if (!timer) timer = setInterval(tick, 500);
      var i = state.order[state.pos], card = stage.querySelector(".gcard");
      if (s.items[i][1] === z) {
        state.placed[i] = z; if (!state.missedThis) { state.firstTry++; state.streak++; } else state.streak = 0; state.missedThis = false; state.pos++;
        fb.className = "gfb good"; fb.innerHTML = svg("check") + " " + esc(s.items[i][0]) + " \u2192 " + esc(btn.querySelector("b").textContent);
        btn.classList.remove("pulse"); void btn.offsetWidth; btn.classList.add("pulse");
        drawLists(); drawCard(true); drawHud();
        if (state.pos >= state.order.length) { state.elapsed = now(); state.t0 = 0; clearInterval(timer); timer = null; drawCard(); drawHud(); complete(st.cur); showLayer({ kind: "correct", title: "Correct", html: "<p>" + esc(s.correct.replace(/^Correct \u2013 /, "")) + "</p><p class=\"gsum\">" + svg("clock") + " Time " + mmss(state.elapsed) + " · First-try accuracy " + state.firstTry + " of " + s.items.length + "</p>" }); }
      } else {
        state.miss++; state.missedThis = true; state.streak = 0;
        fb.className = "gfb bad"; fb.innerHTML = svg("x") + " Not quite. " + esc(s.wrong.replace(/^Not quite\. /, ""));
        if (card) { card.classList.remove("shake"); void card.offsetWidth; card.classList.add("shake"); }
        drawHud();
      }
    }
    c.appendChild(hud); c.appendChild(stage); c.appendChild(fb); c.appendChild(zones);
    d.appendChild(c); drawLists(); drawCard(false); drawHud();
    if (state.pos >= state.order.length) complete(st.cur);
    return d;
  };

  /* ---------- summary checklist ---------- */
  R.summary = function (s) {
    var d = base(s, { avCls: "av-sm" });
    var c = el("div", { class: "content summary" });
    var ol = el("ol", { class: "take" });
    s.rows.forEach(function (r, i) { ol.appendChild(el("li", { style: "animation-delay:" + (0.3 + i * 0.35) + "s" }, '<span class="tick" style="animation-delay:' + (0.6 + i * 0.35) + 's">' + svg("check") + "</span><div><h3>" + esc(r[0]) + "</h3><p>" + esc(r[1]) + "</p></div>")); });
    c.appendChild(ol);
    var q = st.quiz, row = el("div", { class: "srow2" });
    if (q.attempts > 0) { var sc = q.passed ? q.best : q.last; row.appendChild(el("span", { class: "scorechip " + (q.passed ? "pass" : "fail") }, '<span class="ring" style="--p:' + sc + '"><b>' + sc + "%</b></span>Your score: " + sc + "% · " + (q.passed ? "Passed" : "Failed"))); }
    row.appendChild(el("span", { class: "nextchip" }, svg("next") + esc(s.next)));
    c.appendChild(row);
    var btns = el("div", { class: "lbtns left" });
    btns.appendChild(el("a", { class: "btn", href: s.pdf, target: "_blank", rel: "noopener" }, svg("file") + esc(s.pdfLabel)));
    btns.appendChild(el("button", { class: "btn ghost", onclick: function () { SCORM.finish(); showLayer({ kind: "info", title: "Lesson closed", html: "<p>Your progress has been saved. You can close this window now.</p>", buttons: [{ label: "OK" }] }); } }, svg("exit") + "Exit lesson"));
    c.appendChild(btns);
    d.appendChild(c);
    return d;
  };
})();

/* ---------- opt-in short case response (casewrite) ---------- */
(function () {
  var A = window.PLAYER_API; if (!A) return;
  var R = A.R, el = A.el, esc = A.esc, chips = A.chips, svg = A.svg, base = A.base, ss = A.ss, complete = A.complete, st = A.st;
  R.casewrite = function (s) {
    var d = base(s, { avCls: "av-xs" }), state = ss(s);
    state.text = state.text || "";
    state.compared = !!state.compared;
    state.chk = state.chk || {};
    var c = el("div", { class: "content casewrite" });
    var card = el("div", { class: "casecard" });
    var rowsHtml = (s.cardRows || []).map(function (r) {
      return '<div class="cc-row"><b>' + esc(r[0]) + ':</b> ' + esc(r[1]) + '</div>';
    }).join("");
    card.innerHTML = '<div class="cc-head">' + svg("clip") + ' <span>' + esc(s.cardTitle || "Case") + '</span></div><div class="cc-body">' + rowsHtml + '</div>';
    c.appendChild(card);

    var box = el("div", { class: "cw-box" });
    var lbl = el("label", { class: "cw-lbl", for: "cw-ta-" + s.id }, esc(s.prompt || "Type your response below:"));
    var ta = el("textarea", { id: "cw-ta-" + s.id, class: "cw-ta", rows: "5", placeholder: s.prompt || "Type your plan here (3–5 lines)..." });
    ta.value = state.text;
    var act = el("div", { class: "actbar cw-act" });
    var cmpBtn = el("button", { type: "button", class: "btn submit cw-cmp" }, "Compare");
    cmpBtn.disabled = !state.text.trim();
    act.appendChild(cmpBtn);
    box.appendChild(lbl); box.appendChild(ta); box.appendChild(act);
    c.appendChild(box);

    var cmpWrap = el("div", { class: "cw-compare" + (state.compared ? " show" : "") });
    var yours = el("div", { class: "cw-yours" });
    var model = el("div", { class: "cw-model" });
    model.innerHTML = '<h4>' + svg("check") + ' Model plan</h4>' + (s.model || []).map(function (m) {
      return '<p><b>' + esc(m[0]) + ' –</b> ' + esc(m[1]) + '</p>';
    }).join("");
    var chkBox = el("div", { class: "cw-checks" });
    var chkHead = el("div", { class: "cw-chk-head" }, "Self-check (tick what your plan covered):");
    chkBox.appendChild(chkHead);
    var chkList = el("div", { class: "cw-chk-list" });
    function checkDone() {
      var n = Object.keys(state.chk).filter(function (k) { return state.chk[k]; }).length;
      if (state.compared && n >= 1) complete(st.cur);
    }
    (s.checks || []).forEach(function (txt, idx) {
      var b = el("button", { type: "button", class: "cw-chk" + (state.chk[idx] ? " on" : ""), "aria-pressed": state.chk[idx] ? "true" : "false", onclick: function () {
        state.chk[idx] = !state.chk[idx];
        b.classList.toggle("on", !!state.chk[idx]);
        b.setAttribute("aria-pressed", state.chk[idx] ? "true" : "false");
        checkDone();
      } }, '<span class="cw-box-ic">' + svg("check") + '</span><span>' + esc(txt) + '</span>');
      chkList.appendChild(b);
    });
    chkBox.appendChild(chkList);
    var foot = el("div", { class: "cw-foot" }, chips(s.chips || []));
    cmpWrap.appendChild(yours);
    cmpWrap.appendChild(model);
    cmpWrap.appendChild(chkBox);
    cmpWrap.appendChild(foot);
    c.appendChild(cmpWrap);

    function drawYours() {
      yours.innerHTML = '<h4>Your plan</h4><p>' + esc(state.text || "(none)").replace(/\n/g, "<br>") + '</p>';
    }
    ta.addEventListener("input", function () {
      state.text = ta.value;
      cmpBtn.disabled = !state.text.trim();
      if (state.compared) drawYours();
    });
    cmpBtn.addEventListener("click", function () {
      if (!ta.value.trim()) return;
      state.text = ta.value;
      state.compared = true;
      drawYours();
      cmpWrap.classList.add("show");
      checkDone();
    });
    if (state.compared) { drawYours(); checkDone(); }
    d.appendChild(c);
    return d;
  };
})();
