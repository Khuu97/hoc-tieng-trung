(function () {
  "use strict";
  var C = window.CONTENT;
  var KEY = "htt.v1";
  var RHYTHMS = {
    nhe: { name: "Nhẹ nhàng", newSteps: 1, cards: 5, desc: "1 bài nhỏ mới và ôn tối đa 5 thẻ mỗi ngày" },
    vua: { name: "Vừa sức", newSteps: 2, cards: 10, desc: "2 bài nhỏ mới và ôn tối đa 10 thẻ mỗi ngày" },
    nhanh: { name: "Nhanh hơn", newSteps: 3, cards: 15, desc: "3 bài nhỏ mới và ôn tối đa 15 thẻ mỗi ngày" }
  };
  var INTERVALS = [0, 0, 1, 2, 4, 8, 16];

  /* ---------- tiện ích ---------- */
  function $(s, el) { return (el || document).querySelector(s); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function pad(n) { return n < 10 ? "0" + n : "" + n; }
  function dstr(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function today() { return dstr(new Date()); }
  function addDays(ds, n) { var p = ds.split("-"); var d = new Date(+p[0], +p[1] - 1, +p[2]); d.setDate(d.getDate() + n); return dstr(d); }
  function daysBetween(a, b) { var pa = a.split("-"), pb = b.split("-"); return Math.round((new Date(+pb[0], +pb[1] - 1, +pb[2]) - new Date(+pa[0], +pa[1] - 1, +pa[2])) / 86400000); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var VN_DAYS = ["Chủ nhật", "Thứ hai", "Thứ ba", "Thứ tư", "Thứ năm", "Thứ sáu", "Thứ bảy"];
  function dateLabel(ds) { var p = ds.split("-"); var d = new Date(+p[0], +p[1] - 1, +p[2]); return VN_DAYS[d.getDay()] + ", " + d.getDate() + "/" + (d.getMonth() + 1); }

  /* ---------- lưu tiến độ (trên máy của người học) ---------- */
  function defaults() { return { v: 1, rhythm: "nhe", steps: {}, log: [], cards: {}, mood: {} }; }
  function load() {
    try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && typeof s === "object") { var d = defaults(); for (var k in d) if (!(k in s)) s[k] = d[k]; return s; } } catch (e) { }
    return defaults();
  }
  var S = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }
  function addLog(k, id, r) { S.log.push({ d: today(), k: k, id: id, r: r }); if (S.log.length > 800) S.log = S.log.slice(-800); save(); }

  /* ---------- dữ liệu dẫn xuất ---------- */
  var STEPS = {}; C.steps.forEach(function (s) { STEPS[s.id] = s; });
  var CARDS = {};
  C.steps.forEach(function (s) { (s.cards || []).forEach(function (c) { CARDS[c.id] = c; c._step = s.id; }); });
  function sequence() {
    var by = { pa: [], vi: [], gt: [] }; C.steps.forEach(function (s) { by[s.track].push(s); });
    var out = [], i = 0;
    while (out.length < C.steps.length) { ["pa", "vi", "gt"].forEach(function (t) { if (by[t][i]) out.push(by[t][i]); }); i++; }
    return out;
  }
  var SEQ = sequence();
  function stepStatus(id) { return S.steps[id] ? S.steps[id].status : null; }
  function doneCount() { return C.steps.filter(function (s) { return stepStatus(s.id); }).length; }
  function dueCards(limit) {
    var t = today(), out = [];
    Object.keys(S.cards).forEach(function (id) { if (CARDS[id] && S.cards[id].due <= t) out.push(id); });
    out.sort(function (a, b) { return S.cards[a].due < S.cards[b].due ? -1 : 1; });
    return limit ? out.slice(0, limit) : out;
  }

  /* ---------- âm thanh ---------- */
  var audioEl = null, queue = [];
  function stopAudio() { queue = []; if (audioEl) { try { audioEl.pause(); } catch (e) { } audioEl = null; } if (window.speechSynthesis) try { speechSynthesis.cancel(); } catch (e) { } }
  function play(mp3, onend) {
    if (audioEl) { try { audioEl.pause(); } catch (e) { } }
    var a = new Audio("audio/" + mp3 + ".mp3"); audioEl = a;
    if (onend) a.addEventListener("ended", onend);
    var p = a.play(); if (p && p.catch) p.catch(function () { toast("Không phát được âm thanh. Kiểm tra âm lượng và nút tắt chuông của máy."); });
  }
  function playList(list) {
    stopAudio(); queue = list.slice();
    (function next() { if (!queue.length) return; var k = queue.shift(); play(k, function () { setTimeout(next, 500); }); })();
  }
  function speak(text) {
    if (!("speechSynthesis" in window)) { toast("Thiết bị này chưa hỗ trợ đọc giọng nói."); return; }
    try {
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text); u.lang = "zh-CN"; u.rate = 0.75;
      var all = speechSynthesis.getVoices();
      var zh = all.filter(function (x) { return /^zh/i.test(x.lang); });
      var v = zh.filter(function (x) { return /^zh[-_](CN|Hans)/i.test(x.lang); })[0] || zh.filter(function (x) { return !/HK|yue/i.test(x.lang); })[0];
      if (v) u.voice = v; else if (all.length) toast("Máy chưa cài giọng tiếng Trung phổ thông nên có thể đọc sai. Hãy nghe thêm trên Forvo.");
      speechSynthesis.speak(u);
    } catch (e) { toast("Không đọc được bằng giọng của thiết bị."); }
  }
  var toastT = null;
  function toast(msg) { var t = $("#toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove("on"); }, 3200); }

  /* ---------- hiển thị khối nội dung ---------- */
  function forvo(han) { return "https://forvo.com/word/" + encodeURIComponent(han) + "/#zh"; }
  function boiOf(l) { var x = LESSON[l.han.replace(/[！。，？…!?.,]/g, "")]; return l.boi || (x && x.boi) || ""; }
  function renderBlock(b, root) {
    var el = document.createElement("div"); el.className = "blk";
    if (b.t === "p") { el.innerHTML = "<p>" + b.html + "</p>"; }
    else if (b.t === "tip") { el.innerHTML = '<div class="tip">' + b.html + "</div>"; }
    else if (b.t === "table") {
      var h = "<div class='tw'><table><thead><tr>" + b.head.map(function (x) { return "<th>" + x + "</th>"; }).join("") + "</tr></thead><tbody>";
      b.rows.forEach(function (r) { h += "<tr>" + r.map(function (x) { return "<td>" + x + "</td>"; }).join("") + "</tr>"; });
      el.innerHTML = h + "</tbody></table></div>";
    } else if (b.t === "guide") {
      var gh = "<div class='guide'>";
      b.rows.forEach(function (r) {
        gh += "<div class='gr'><div class='gl'>" + r[0] + "</div><div class='gt'>" + r[1] + "<div class='gb'>" +
          r[2].map(function (x) { return "<button class='btn sm' data-play='" + x[0] + "'>▶ " + esc(x[1]) + "</button><button class='btn sm ghost' data-say='" + esc(x[1].split(" ")[0]) + "' title='Giọng của thiết bị'>🗣</button>"; }).join("") +
          "</div></div></div>";
      });
      el.innerHTML = gh + "</div>";
    } else if (b.t === "audio") {
      var g = "<h3>" + esc(b.title || "Nghe") + "</h3><div class='agrid'>";
      b.items.forEach(function (it, i) {
        g += "<div class='acard'><div class='han" + (it.han.length > 4 ? " long" : "") + "'>" + esc(it.han) + "</div><div class='py'>" + esc(it.py) + "</div><div class='vi'>" + esc(it.vi) + "</div><div class='boi'>" + esc(it.boi) + "</div>" +
          "<div class='arow'><button class='btn sm' data-play='" + it.mp3 + "'>▶ Nghe</button><button class='btn sm ghost' data-say='" + esc(it.han) + "' title='Giọng đọc của điện thoại/máy tính'>🗣</button><a class='lnk' target='_blank' rel='noopener' href='" + forvo(it.han) + "'>Forvo</a></div></div>";
      });
      el.innerHTML = g + "</div>";
    } else if (b.t === "dialog") {
      var d = "<h3>" + esc(b.title || "Hội thoại") + "</h3><div class='dlg'>";
      b.lines.forEach(function (l) {
        d += "<div class='line'><div class='lt'>" + (l.who ? "<span class='who'>" + esc(l.who) + "</span>" : "") + "<span class='han'>" + esc(l.han) + "</span></div><div class='py'>" + esc(l.py) + "</div><div class='vi'>" + esc(l.vi) + "</div>" + (boiOf(l) ? "<div class='boi'>Đọc bồi: " + esc(boiOf(l)) + "</div>" : "") + "<span class='lb'><button class='btn sm' data-play='" + l.mp3 + "'>▶</button><button class='btn sm ghost' data-say='" + esc(l.han) + "'>🗣</button></span></div>";
      });
      d += "</div><button class='btn ghost' data-playall='" + b.lines.map(function (l) { return l.mp3; }).join(",") + "'>▶ Nghe cả bài</button>";
      el.innerHTML = d;
    } else if (b.t === "writer") {
      el.innerHTML = "<div class='wgrid'></div>";
      var grid = $(".wgrid", el);
      b.chars.forEach(function (ch) { grid.appendChild(writerCard(ch)); });
    }
    root.appendChild(el);
  }

  function writerCard(ch) {
    var info = C.chars[ch] || { py: "", vi: "", n: "", order: "" };
    var box = document.createElement("div"); box.className = "wcard";
    box.innerHTML = "<div class='wtop'><span class='han big'>" + esc(ch) + "</span><div><div class='py'>" + esc(info.py) + "</div><div class='vi'>" + esc(info.vi) + "</div><div class='boi'>" + info.n + " nét" + (info.boi ? " · bồi: " + esc(info.boi) : "") + "</div></div></div>" +
      "<div class='wbox'></div><div class='wmsg'>Bấm \"Xem cách viết\" để xem, rồi \"Tự viết\" để tập.</div>" +
      "<div class='wbtn'><button class='btn sm' data-a='anim'>▶ Xem cách viết</button><button class='btn sm ghost' data-a='quiz'>✍️ Tự viết</button><button class='btn sm ghost' data-a='say'>🔊</button></div>" +
      "<div class='order'>Thứ tự nét: " + esc(info.order) + "</div>";
    var w = null, msg = $(".wmsg", box);
    function ensure() {
      if (w) return w;
      if (typeof HanziWriter === "undefined") { msg.textContent = "Không tải được công cụ viết chữ. Hãy tải lại trang."; return null; }
      w = HanziWriter.create($(".wbox", box), ch, {
        width: 170, height: 170, padding: 8, showOutline: true, strokeColor: "#2b2b2b", radicalColor: "#c8281e", outlineColor: "#e6dccb",
        strokeAnimationSpeed: 1, delayBetweenStrokes: 280,
        charDataLoader: function (c, ok, err) {
          fetch("data/hanzi/u" + c.codePointAt(0).toString(16) + ".json").then(function (r) { if (!r.ok) throw new Error("x"); return r.json(); }).then(ok).catch(function () { msg.textContent = "Không tải được dữ liệu nét chữ."; if (err) err(); });
        }
      });
      return w;
    }
    // hiện chữ mờ ngay khi vào trang
    setTimeout(function () { var x = ensure(); if (x) x.showCharacter(); }, 0);
    /* Xem cách viết: lặp liên tục cho đến khi bấm chỗ khác */
    var looping = false, loopTimer = null, animBtn = $("[data-a='anim']", box);
    function stopLoop() {
      if (!looping) return; looping = false; clearTimeout(loopTimer);
      if (w) w.showCharacter();
      msg.textContent = "Đã dừng. Bấm \"Xem cách viết\" để xem lại, hoặc \"Tự viết\" để tập.";
      animBtn.textContent = "▶ Xem cách viết";
    }
    function startLoop(x) {
      looping = true; animBtn.textContent = "⏸ Đang lặp (bấm chỗ khác để dừng)";
      msg.textContent = "Đang chạy từng nét, lặp lại liên tục...";
      (function run() {
        if (!looping) return;
        if (!box.isConnected) { looping = false; return; }
        x.animateCharacter({ onComplete: function () { if (looping) loopTimer = setTimeout(run, 900); } });
      })();
    }
    document.addEventListener("click", function (e) {
      if (!looping) return;
      if (e.target === animBtn) return;
      if (!box.isConnected) { looping = false; clearTimeout(loopTimer); return; }
      stopLoop();
    });
    box.addEventListener("click", function (e) {
      var a = e.target.getAttribute && e.target.getAttribute("data-a"); if (!a) return;
      var x = ensure(); if (a === "say") { speak(ch); return; } if (!x) return;
      if (a === "anim") { if (!looping) { x.cancelQuiz(); startLoop(x); } }
      if (a === "quiz") {
        if (looping) { looping = false; clearTimeout(loopTimer); animBtn.textContent = "▶ Xem cách viết"; x.showCharacter(); }
        msg.textContent = "Dùng ngón tay hoặc chuột viết từng nét theo thứ tự.";
        x.quiz({ leniency: 1.3, showHintAfterMisses: 2, onComplete: function (d) { msg.textContent = d.totalMistakes === 0 ? "Giỏi lắm! Không sai nét nào." : "Xong! Bạn sai " + d.totalMistakes + " lần. Thử lại để tốt hơn nhé."; } });
      }
    });
    return box;
  }

  /* ---------- trang ---------- */
  var view = $("#view");
  function chip(status) {
    if (status === "done") return "<span class='chip ok'>Đã hiểu</span>";
    if (status === "review") return "<span class='chip re'>Cần ôn</span>";
    return "<span class='chip'>Chưa học</span>";
  }
  function stepRow(s, extra) {
    var tr = C.tracks[s.track];
    return "<a class='row' href='#/step/" + s.id + "'><span class='ic'>" + (s.icon || tr.icon) + "</span><span class='rt'><b>" + esc(s.title) + "</b><small>" + esc(s.summary) + "</small></span><span class='rr'>" + chip(stepStatus(s.id)) + "<small>" + s.minutes + " phút</small></span></a>";
  }

  function pageHome() {
    var t = today(), R = RHYTHMS[S.rhythm] || RHYTHMS.nhe;
    var again = SEQ.filter(function (s) { return stepStatus(s.id) === "review"; }).slice(0, 2);
    var fresh = SEQ.filter(function (s) { return !stepStatus(s.id); }).slice(0, R.newSteps);
    var plan = again.concat(fresh);
    var todaySteps = S.log.filter(function (l) { return l.d === t && l.k === "step"; });
    var todayCards = S.log.filter(function (l) { return l.d === t && l.k === "card"; });
    var due = dueCards().length;
    var h = "<h1>Chào bạn! 👋</h1><p class='sub'>" + dateLabel(t) + " · Nhịp học: <b>" + R.name + "</b> · <a href='#/cd'>đổi</a></p>";
    var total = C.steps.length, dn = doneCount();
    h += "<div class='prog'><div class='bar'><i style='width:" + Math.round(dn * 100 / total) + "%'></i></div><small>" + dn + "/" + total + " bài nhỏ đã học (" + esc(C.title) + ")</small></div>";

    h += "<h2>Hôm nay học gì?</h2>";
    if (!plan.length) h += "<div class='card'>Bạn đã đi hết các bài nhỏ của " + esc(C.title) + ". Rất giỏi! Hãy vào mục Ôn tập để nhớ lâu hơn.</div>";
    else {
      if (again.length) h += "<p class='sub'>Ôn lại bài bạn đánh dấu \"cần ôn\" trước, rồi học bài mới.</p>";
      h += "<div class='list'>" + plan.map(stepRow).join("") + "</div>";
    }
    h += "<h2>Ôn tập</h2><a class='row' href='#/on'><span class='ic'>🔁</span><span class='rt'><b>" + (due ? due + " thẻ đến hạn ôn" : "Chưa có thẻ đến hạn") + "</b><small>Thẻ từ và nghe chọn thanh, mỗi lần vài phút</small></span><span class='rr'><small>Mở</small></span></a>";

    // tổng kết hôm nay
    h += "<h2>Tổng kết hôm nay</h2><div class='card'>";
    if (!todaySteps.length && !todayCards.length) h += "<p>Hôm nay bạn chưa học gì. Chỉ cần một bài nhỏ cũng là tiến bộ.</p>";
    else {
      h += "<p>Hôm nay bạn đã học <b>" + todaySteps.length + "</b> bài nhỏ và ôn <b>" + todayCards.length + "</b> thẻ.</p>";
      if (todaySteps.length) {
        h += "<ul class='sum'>";
        todaySteps.forEach(function (l) { var s = STEPS[l.id]; if (s) h += "<li>" + (s.icon || C.tracks[s.track].icon) + " " + esc(s.title) + " " + (l.r === "ok" ? "<span class='chip ok'>Đã hiểu</span>" : "<span class='chip re'>Cần ôn</span>") + "</li>"; });
        h += "</ul>";
      }
    }
    var m = S.mood[t] || {};
    h += "<p class='q'>Hôm nay bạn thấy việc học thế nào?</p><div class='mood'>" +
      [[1, "😊", "Dễ"], [2, "🙂", "Vừa"], [3, "😓", "Khó"]].map(function (x) { return "<button class='mbtn" + (m.m === x[0] ? " on" : "") + "' data-mood='" + x[0] + "'><span>" + x[1] + "</span>" + x[2] + "</button>"; }).join("") + "</div>" +
      "<textarea id='note' rows='2' placeholder='Ghi chú cho mình (không bắt buộc): hôm nay mình nhớ được gì, còn khó gì...'></textarea>";
    var sg = suggestion(); if (sg) h += "<div class='tip'>" + esc(sg.txt) + " <button class='btn sm' data-rhythm='" + sg.to + "'>Đổi sang " + RHYTHMS[sg.to].name + "</button></div>";
    h += "</div>";

    // 7 ngày
    h += "<h2>7 ngày gần đây</h2><div class='week'>";
    for (var i = 6; i >= 0; i--) {
      var ds = addDays(t, -i), n = S.log.filter(function (l) { return l.d === ds; }).length, hgt = Math.min(48, 6 + n * 6);
      h += "<div class='wd'><div class='col'><i style='height:" + (n ? hgt : 4) + "px' class='" + (n ? "on" : "") + "'></i></div><small>" + ["CN", "T2", "T3", "T4", "T5", "T6", "T7"][new Date(+ds.split("-")[0], +ds.split("-")[1] - 1, +ds.split("-")[2]).getDay()] + "</small></div>";
    }
    h += "</div><p class='sub'>Không cần học mỗi ngày thật nhiều. Đều đặn từng chút mới nhớ lâu.</p>";
    view.innerHTML = h;
    var note = $("#note"); if (note) { note.value = m.note || ""; note.addEventListener("blur", function () { S.mood[t] = S.mood[t] || {}; S.mood[t].note = note.value.slice(0, 500); save(); }); }
  }

  function suggestion() {
    var t = today(), recent = S.log.filter(function (l) { return daysBetween(l.d, t) <= 3 && l.k === "step"; });
    var again = recent.filter(function (l) { return l.r === "again"; }).length;
    if (again >= 3 && S.rhythm !== "nhe") return { txt: "Mấy hôm nay bạn đánh dấu \"cần ôn\" khá nhiều. Thử học chậm lại một chút cho thoải mái nhé.", to: "nhe" };
    var last5 = S.log.filter(function (l) { return l.k === "step"; }).slice(-5);
    if (S.rhythm === "nhe" && last5.length >= 5 && last5.every(function (l) { return l.r === "ok"; })) return { txt: "Bạn đang học rất ổn. Có thể thử học nhiều hơn một chút.", to: "vua" };
    if (S.rhythm === "vua" && last5.length >= 5 && last5.every(function (l) { return l.r === "ok"; })) return { txt: "Bạn học tốt lắm. Muốn thử nhịp nhanh hơn không?", to: "nhanh" };
    return null;
  }

  function pageTrack(tk) {
    var tr = C.tracks[tk], list = C.steps.filter(function (s) { return s.track === tk; });
    var dn = list.filter(function (s) { return stepStatus(s.id); }).length;
    var groups = {}, order = [];
    list.forEach(function (st) { var b = st.bai || 1; if (!groups[b]) { groups[b] = []; order.push(b); } groups[b].push(st); });
    var hh = "<h1>" + tr.icon + " " + tr.name + "</h1><p class='sub'>" + esc(tr.desc) + " · Đã học " + dn + "/" + list.length + "</p>";
    order.forEach(function (b) { hh += "<h2>" + esc((C.lessons && C.lessons[b]) || ("Bài " + b)) + "</h2><div class='list'>" + groups[b].map(stepRow).join("") + "</div>"; });
    view.innerHTML = "<a class='back' href='#/th'>← Tự học</a>" + hh;
  }

  function pageClass() {
    var h = "<h1>👩‍🏫 Lớp cô</h1><p class='sub'>Bài học trên lớp, xếp theo từng buổi.</p>";
    (C.sessions || []).forEach(function (b) {
      var list = b.steps.map(function (id) { return STEPS[id]; }).filter(Boolean);
      h += "<h2>" + esc(b.title) + "</h2>" + (list.length ? "<div class='list'>" + list.map(stepRow).join("") + "</div>" : "<div class='card'>Nội dung đang được cập nhật.</div>");
    });
    view.innerHTML = h;
  }
  function pageSelf() {
    var h = "<h1>🌱 Tự học</h1><p class='sub'>Luyện từng chút, dành cho người mới bắt đầu.</p><div class='list'>";
    ["pa", "vi", "gt"].forEach(function (t) {
      var tr = C.tracks[t], list = C.steps.filter(function (s) { return s.track === t; });
      var dn = list.filter(function (s) { return stepStatus(s.id); }).length;
      h += "<a class='row' href='#/" + t + "'><span class='ic'>" + tr.icon + "</span><span class='rt'><b>" + esc(tr.name) + "</b><small>" + esc(tr.desc) + "</small></span><span class='rr'><small>" + dn + "/" + list.length + "</small></span></a>";
    });
    view.innerHTML = h + "</div>";
  }

  function pageStep(id) {
    var s = STEPS[id]; if (!s) { location.hash = "#/"; return; }
    var tr = C.tracks[s.track];
    view.innerHTML = "<a class='back' href='#/" + s.track + "'>← " + tr.name + "</a><h1>" + (s.icon ? s.icon + " " : "") + esc(s.title) + "</h1><p class='sub'>" + tr.icon + " " + s.minutes + " phút · " + esc(s.summary) + "</p><div id='blocks'></div><div id='done'></div>";
    var root = $("#blocks"); s.blocks.forEach(function (b) { renderBlock(b, root); });
    markHan(root);
    if (root.querySelector(".hz")) root.insertAdjacentHTML("afterbegin", "<p class='sub'>👆 Rê chuột hoặc chạm vào chữ Hán để xem cách đọc và nghĩa.</p>");
    renderDone(s);
  }
  function renderDone(s) {
    var st = stepStatus(s.id), box = $("#done");
    var idx = SEQ.indexOf(s), next = SEQ.slice(idx + 1).filter(function (x) { return !stepStatus(x.id); })[0] || SEQ.filter(function (x) { return !stepStatus(x.id) && x !== s; })[0];
    var h = "<div class='card done'>";
    if (st) h += "<p>Bạn đã đánh dấu: " + chip(st) + ". Có thể đổi lại nếu muốn.</p>";
    else h += "<p><b>Học xong rồi?</b> Hãy tự đánh giá, không có đúng sai.</p>";
    h += "<div class='dbtn'><button class='btn' data-done='ok'>✓ Đã hiểu</button><button class='btn ghost' data-done='again'>↻ Cần ôn thêm</button></div>";
    if (st && next) h += "<p class='nx'>Bước tiếp theo gợi ý: <a href='#/step/" + next.id + "'>" + esc(next.title) + "</a></p>";
    if (st) h += "<p class='nx'><a href='#/'>← Về trang chủ</a></p>";
    box.innerHTML = h + "</div>";
  }
  function markStep(id, r) {
    var s = STEPS[id], t = today(), first = !S.steps[id];
    S.steps[id] = { status: r === "ok" ? "done" : "review", last: t };
    addLog("step", id, r);
    (s.cards || []).forEach(function (c) { if (!S.cards[c.id]) S.cards[c.id] = { box: 1, due: t }; });
    save();
    toast(r === "ok" ? "Đã ghi nhận. Giỏi lắm!" : "Đã đánh dấu cần ôn. Bài này sẽ nhắc lại.");
    renderDone(s);
  }

  /* ---------- Ôn tập ---------- */
  var rv = { mode: "cards" };
  function pageReview() {
    view.innerHTML = "<h1>🔁 Ôn tập</h1><div class='seg'><button class='" + (rv.mode === "cards" ? "on" : "") + "' data-mode='cards'>Thẻ từ</button><button class='" + (rv.mode === "tone" ? "on" : "") + "' data-mode='tone'>Nghe và chọn thanh</button></div><div id='rvbody'></div>";
    if (rv.mode === "cards") startCards(false); else toneIntro();
  }
  function cardQueue(more) {
    var R = RHYTHMS[S.rhythm] || RHYTHMS.nhe, ids = dueCards(more ? 5 : R.cards);
    if (more && !ids.length) {
      ids = Object.keys(S.cards).filter(function (id) { return CARDS[id]; }).sort(function (a, b) { return S.cards[a].due < S.cards[b].due ? -1 : 1; }).slice(0, 5);
    }
    return shuffle(ids);
  }
  function startCards(more) {
    var body = $("#rvbody"), q = cardQueue(more);
    if (!Object.keys(S.cards).length) { body.innerHTML = "<div class='card'>Chưa có thẻ nào. Hãy học vài bài nhỏ ở mục <a href='#/vi'>Viết chữ</a> hoặc <a href='#/gt'>Giao tiếp</a>, thẻ sẽ tự xuất hiện ở đây.</div>"; return; }
    if (!q.length) { body.innerHTML = "<div class='card'><p>Hôm nay không còn thẻ cần ôn. Giỏi lắm! 🎉</p><button class='btn ghost' id='more'>Ôn thêm 5 thẻ</button></div>"; $("#more").onclick = function () { startCards(true); }; return; }
    var total = q.length, idx = 0, seen = 0;
    (function show() {
      if (!q.length) { body.innerHTML = "<div class='card'><p>Xong " + total + " thẻ. Hẹn gặp lại nhé! 👏</p><a class='btn' href='#/'>Về trang chủ</a></div>"; return; }
      var id = q[0], c = CARDS[id], revealed = false;
      function draw() {
        var h = "<div class='fc'><small>Còn " + q.length + " thẻ</small><div class='han huge'>" + esc(c.front) + "</div>";
        h += "<button class='btn sm ghost' id='sd'>🔊 Nghe</button>";
        if (!revealed) h += "<p class='sub'>Nhớ cách đọc và nghĩa rồi bấm xem đáp án.</p><button class='btn' id='rev'>Xem đáp án</button>";
        else {
          h += "<div class='py'>" + esc(c.py) + "</div><div class='vi'>" + esc(c.vi) + "</div><div class='boi'>Đọc bồi: " + esc(c.boi) + "</div>";
          if (c.ctx) h += "<div class='ctx'>Ví dụ: <b>" + esc(c.ctx.han) + "</b> " + esc(c.ctx.py) + " <button class='btn sm' id='cx'>▶</button></div>";
          h += "<div class='dbtn'><button class='btn' id='yes'>Đã nhớ</button><button class='btn ghost' id='no'>Chưa nhớ</button></div>";
        }
        $("#rvbody").innerHTML = h + "</div>";
        $("#sd").onclick = function () { if (c.mp3) play(c.mp3); else speak(c.say || c.front); };
        if (!revealed) $("#rev").onclick = function () { revealed = true; draw(); };
        else {
          if (c.ctx) $("#cx").onclick = function () { play(c.ctx.mp3); };
          $("#yes").onclick = function () { grade(true); }; $("#no").onclick = function () { grade(false); };
        }
      }
      function grade(ok) {
        var st = S.cards[id] || { box: 1, due: today() };
        st.box = ok ? Math.min(6, st.box + 1) : 1; st.due = addDays(today(), ok ? INTERVALS[st.box] || 1 : 0);
        if (ok && st.due === today()) st.due = addDays(today(), 1);
        S.cards[id] = st; addLog("card", id, ok ? "ok" : "again"); save();
        q.shift(); if (!ok && q.indexOf(id) < 0) q.push(id);
        show();
      }
      draw();
    })();
  }
  function toneIntro() {
    $("#rvbody").innerHTML = "<div class='card'><p>Bạn sẽ nghe một từ, rồi chọn <b>thanh của chữ đầu tiên</b>. Gồm 8 câu. Giọng máy có thể chưa hoàn hảo, nếu nghe chưa rõ cứ bấm nghe lại.</p><button class='btn' id='go'>Bắt đầu</button></div>";
    $("#go").onclick = toneQuiz;
  }
  function toneQuiz() {
    var qs = shuffle(C.toneBank).slice(0, 8), i = 0, score = 0, body = $("#rvbody");
    var names = ["", "Thanh 1 (ā)", "Thanh 2 (á)", "Thanh 3 (ǎ)", "Thanh 4 (à)"];
    (function ask() {
      if (i >= qs.length) {
        addLog("quiz", "tone", score >= 6 ? "ok" : "again");
        body.innerHTML = "<div class='card'><p>Bạn đúng <b>" + score + "/" + qs.length + "</b> câu. " + (score >= 6 ? "Tai bạn nghe thanh khá tốt! 🎉" : "Chưa sao cả, nghe nhiều lần là quen. Thử lại sau nhé.") + "</p><button class='btn' id='again'>Làm lại</button> <a class='btn ghost' href='#/'>Về trang chủ</a></div>";
        $("#again").onclick = toneQuiz; return;
      }
      var q = qs[i];
      body.innerHTML = "<div class='fc'><small>Câu " + (i + 1) + "/" + qs.length + "</small><p>Chữ <b>đầu tiên</b> của từ này là thanh mấy?</p><button class='btn' id='pl'>▶ Nghe</button><div class='opts'>" + [1, 2, 3, 4].map(function (n) { return "<button class='opt' data-n='" + n + "'>" + names[n] + "</button>"; }).join("") + "</div><div id='fb'></div></div>";
      play(q.mp3);
      $("#pl").onclick = function () { play(q.mp3); };
      var answered = false;
      body.querySelectorAll(".opt").forEach(function (b) {
        b.onclick = function () {
          if (answered) return; answered = true;
          var n = +b.getAttribute("data-n"), ok = n === q.tone; if (ok) score++;
          b.classList.add(ok ? "good" : "bad");
          if (!ok) body.querySelectorAll(".opt").forEach(function (x) { if (+x.getAttribute("data-n") === q.tone) x.classList.add("good"); });
          $("#fb").innerHTML = "<p>" + (ok ? "Đúng rồi! " : "Chưa đúng. ") + "Từ này là <b>" + esc(q.han) + "</b> (" + esc(q.py) + ").</p><button class='btn' id='nx'>" + (i + 1 < qs.length ? "Câu tiếp" : "Xem kết quả") + "</button>";
          $("#nx").onclick = function () { i++; ask(); };
        };
      });
    })();
  }

  /* ---------- Tra từ điển ---------- */
  var DICT_V = "1";
  var dict = { q: "", rows: [], core: null, full: null, limit: 30 };
  var HANRE = /[\u3400-\u9fff]/;
  function plain(s) { return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d"); }
  var MARKS = { a: "āáǎà", e: "ēéěè", i: "īíǐì", o: "ōóǒò", u: "ūúǔù", "ü": "ǖǘǚǜ" };
  function pyMark(num) {
    return num.split(" ").map(function (s) {
      s = s.replace(/u:/g, "ü").replace(/U:/g, "Ü");
      var m = s.match(/^([A-Za-zÜü]+)([1-5])$/); if (!m) return s;
      var b = m[1], t = +m[2]; if (t === 5) return b;
      var low = b.toLowerCase(), i = low.indexOf("a");
      if (i < 0) i = low.indexOf("e");
      if (i < 0) i = low.indexOf("ou");
      if (i < 0) for (var j = low.length - 1; j >= 0; j--) if (MARKS[low[j]]) { i = j; break; }
      if (i < 0) return b;
      var c = MARKS[low[i]][t - 1]; if (b[i] !== low[i]) c = c.toUpperCase();
      return b.slice(0, i) + c + b.slice(i + 1);
    }).join(" ");
  }
  /* "ni3 hao3", "nǐ hǎo", "nihao", "lv", "lü" -> { k: "nihao", t: "33" hoặc "" } */
  function pyKey(s) {
    var tones = "", d = s.toLowerCase().replace(/u:/g, "v").normalize("NFD").replace(/u\u0308/g, "v");
    d = d.replace(/[\u0304\u0301\u030c\u0300]|[1-5]/g, function (c) { var n = { "\u0304": "1", "\u0301": "2", "\u030c": "3", "\u0300": "4" }[c] || c; if (n !== "5") tones += n; return ""; });
    return { k: d.replace(/[^a-z]/g, ""), t: tones };
  }
  var LESSON = {};
  (function () {
    function add(han, py, vi, mp3, boi) { var h = han.replace(/[！。，？…!?.,]/g, ""); if (!h) return; if (!LESSON[h]) LESSON[h] = { py: py.replace(/[!?.…]/g, ""), vi: vi, mp3: mp3 }; if (boi && !LESSON[h].boi) LESSON[h].boi = boi; }
    C.steps.forEach(function (s) {
      (s.blocks || []).forEach(function (b) { if (b.t === "audio") b.items.forEach(function (x) { add(x.han, x.py, x.vi, x.mp3, x.boi); }); if (b.t === "dialog") b.lines.forEach(function (x) { add(x.han, x.py, x.vi, x.mp3); }); });
      (s.cards || []).forEach(function (c) { if (c.mp3) add(c.front, c.py, c.vi, c.mp3, c.boi); });
    });
  })();
  function parseDict(txt) {
    return txt.split("\n").map(function (l) { var p = l.split("\t"); return { s: p[0], t: p[1], p: p[2], d: p[3] || "", h: +p[4] || 0 }; });
  }
  function lessonRows(have) {
    return Object.keys(LESSON).filter(function (h) { return !have[h]; }).map(function (h) { return { s: h, t: "", p: LESSON[h].py, d: LESSON[h].vi, h: 0, marked: true }; });
  }
  function loadDict(name) {
    if (dict[name]) return dict[name];
    dict[name] = fetch("data/dict/" + name + ".txt?v=" + DICT_V).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); }).then(function (txt) {
      var rows = parseDict(txt);
      if (name === "core") { var have = {}; rows.forEach(function (r) { have[r.s] = 1; }); rows = lessonRows(have).concat(rows); }
      dict.rows = dict.rows.concat(rows);
      if (name === "full") dict.hasFull = true; else dict.hasCore = true;
    }).catch(function (e) { dict[name] = null; throw e; });
    return dict[name];
  }
  function prep(r) {
    if (r.k !== undefined) return r;
    var pk = pyKey(r.p); r.k = pk.k; r.kt = pk.t;
    r.segs = r.d.toLowerCase().normalize("NFC").split(/\s*[;,]\s*/).map(function (x) { return x.replace(/^\([^)]*\)\s*/, ""); });
    r.flat = " " + r.segs.join(" ; ") + " "; r.bare = plain(r.flat);
    return r;
  }
  function searchDict(q) {
    q = q.trim().normalize("NFC"); if (!q) return [];
    var out = [], han = HANRE.test(q), low = q.toLowerCase().replace(/\s+/g, " "), pk = pyKey(q), bareQ = plain(low), accented = bareQ !== low;
    var hq = q.replace(/[^\u3400-\u9fffA-Za-z0-9]/g, "");
    /* có dấu tiếng Việt không dùng trong pinyin thì không tìm theo pinyin */
    var asPy = !han && pk.k && !/[ăâêôơưđạảãắằẳẵặấầẩẫậẹẻẽếềểễệỉĩịọỏốồổỗộớờởỡợụủũứừửữựỳỵỷỹ]/.test(low);
    dict.rows.forEach(function (r) {
      var sc = 0;
      if (han) {
        if (r.s === hq || r.t === hq) sc = 200; else if (r.s.indexOf(hq) === 0 || (r.t && r.t.indexOf(hq) === 0)) sc = 100; else if (r.s.indexOf(hq) > 0 || (r.t && r.t.indexOf(hq) > 0)) sc = 60;
      } else {
        prep(r);
        if (asPy && r.k.indexOf(pk.k) === 0 && (!pk.t || r.kt.indexOf(pk.t) === 0)) sc = r.k === pk.k ? 130 : (pk.k.length > 1 ? 55 : 0);
        var v = 0, pos = r.segs.indexOf(low);
        if (pos >= 0) v = 150 - Math.min(pos, 8) * 5;
        else if (r.flat.indexOf(" " + low + " ") >= 0) v = r.segs.some(function (x) { return x.indexOf(low + " ") === 0; }) ? 80 : 50;
        else if (!accented && low.length > 1 && r.bare.indexOf(" " + bareQ + " ") >= 0) v = 35;
        sc = Math.max(sc, v);
      }
      if (!sc) return;
      if (r.h) sc += 40 - r.h * 4;
      if (LESSON[r.s]) sc += 30;
      if (/^[A-Z]/.test(r.p) && !LESSON[r.s]) sc -= 20;
      if (/^(biến thể|dạng cổ|xem |dùng trong )/.test(r.d)) sc -= 30;
      out.push([sc - r.s.length, r]);
    });
    out.sort(function (a, b) { return b[0] - a[0]; });
    return out.map(function (x) { return x[1]; });
  }
  /* tách câu chữ Hán thành các từ có trong từ điển (khớp dài nhất) */
  function splitHan(q) {
    var s = q.replace(/[^\u3400-\u9fff]/g, ""); if (s.length < 2) return [];
    var map = {}; dict.rows.forEach(function (r) { var old = map[r.s]; if (!old || (/^[A-Z]/.test(old.p) && !/^[A-Z]/.test(r.p))) map[r.s] = r; });
    var out = [], i = 0;
    while (i < s.length) { var n = Math.min(8, s.length - i); while (n > 0 && !map[s.substr(i, n)]) n--; if (n) { out.push(map[s.substr(i, n)]); i += n; } else i++; }
    return out;
  }
  function dictItem(r) {
    var L = LESSON[r.s], py = r.marked ? r.p : pyMark(r.p);
    /* chỉ dùng file âm thanh của bài khi đúng cách đọc */
    var same = L && pyKey(L.py).k === pyKey(r.p).k;
    var h = "<div class='dit'><div class='dh'><span class='han'>" + esc(r.s) + "</span>" + (r.t ? "<small>phồn thể: " + esc(r.t) + "</small>" : "") +
      (same ? "<span class='chip ok'>Trong bài học</span>" : "") + (r.h ? "<span class='chip'>HSK " + (r.h === 7 ? "7–9" : r.h) + "</span>" : "") + "</div>" +
      "<div class='py'>" + esc(py) + "</div>";
    if (same && !r.marked) h += "<div class='dl'>Trong bài: " + esc(L.vi) + "</div>";
    h += "<div class='dd'>" + esc(r.d.replace(/\[([A-Za-z:1-5 ]+)\]/g, function (m, p) { return " [" + pyMark(p) + "]"; }).replace(/LT:\s*/g, "Lượng từ: ")) + "</div><div class='arow'>";
    if (same) h += "<button class='btn sm' data-play='" + L.mp3 + "'>▶ Nghe</button>";
    h += "<button class='btn sm ghost' data-say='" + esc(r.s) + "'>🗣 Giọng máy</button><a class='lnk' target='_blank' rel='noopener' href='" + forvo(r.s) + "'>Người thật (Forvo)</a></div></div>";
    return h;
  }
  function showResults() {
    var box = $("#dres"); if (!box) return;
    var q = dict.q.trim();
    if (!dict.hasCore) return;
    if (!q) { box.innerHTML = "<p class='sub'>Gõ một từ để tra. Ví dụ:</p><div class='eg'>" + ["谢谢", "xuexi", "lǎoshī", "quả táo", "trường học"].map(function (x) { return "<button class='btn sm ghost' data-eg='" + x + "'>" + x + "</button>"; }).join("") + "</div>"; return; }
    var res = searchDict(q), h = "", short = q.replace(/^(con|cái|quả|trái|chiếc|cây|quyển|cuốn|bức|ngôi) /i, "");
    if (!res.length && short !== q) { res = searchDict(short); if (res.length) h += "<p class='sub'>Kết quả cho \"" + esc(short) + "\"</p>"; }
    var exact = HANRE.test(q) && res.some(function (r) { var c = q.replace(/[^\u3400-\u9fff]/g, ""); return r.s === c || r.t === c; });
    if (HANRE.test(q) && !exact) { var parts = splitHan(q); if (parts.length > 1) h += "<h2>Tách từng từ</h2>" + parts.map(dictItem).join("") + (res.length ? "<h2>Kết quả khác</h2>" : ""); }
    h += res.slice(0, dict.limit).map(dictItem).join("");
    if (!h) h = "<div class='card'>Chưa tìm thấy \"" + esc(q) + "\"" + (dict.hasFull ? ". Thử gõ ngắn hơn, bỏ dấu thanh pinyin, hoặc gõ chữ Hán." : " trong danh sách từ thông dụng.") + "</div>";
    if (res.length > dict.limit) h += "<p><button class='btn ghost' id='dmore'>Xem thêm (" + (res.length - dict.limit) + ")</button></p>";
    if (!dict.hasFull) h += "<p><button class='btn ghost' id='dfull'>Tìm trong từ điển lớn (tải khoảng 3,5 MB)</button></p>";
    box.innerHTML = h;
    var m = $("#dmore"); if (m) m.onclick = function () { dict.limit += 30; showResults(); };
    var f = $("#dfull"); if (f) f.onclick = function () {
      f.disabled = true; f.textContent = "Đang tải từ điển lớn...";
      loadDict("full").then(showResults).catch(function () { f.disabled = false; f.textContent = "Tải lỗi, bấm để thử lại"; });
    };
  }
  function pageDict() {
    view.innerHTML = "<h1>🔎 Tra từ</h1><p class='sub'>Gõ chữ Hán, pinyin (có hoặc không dấu) hoặc tiếng Việt.</p>" +
      "<form id='dform' role='search'><input id='dq' type='search' autocomplete='off' autocapitalize='off' spellcheck='false' aria-label='Từ cần tra' placeholder='Ví dụ: 你好, nihao, xin chào'></form>" +
      "<div id='dres' aria-live='polite'><p>Đang tải từ điển...</p></div>" +
      "<p class='sub dnote'>Nghĩa tiếng Việt lấy từ <a target='_blank' rel='noopener' href='https://github.com/ph0ngp/CVDICT'>CVDICT</a> (dịch máy từ CC-CEDICT, giấy phép <a target='_blank' rel='noopener' href='https://creativecommons.org/licenses/by-sa/4.0/'>CC BY-SA 4.0</a>) nên có thể còn lỗi, đã lược bớt một số mục không phù hợp với học sinh. Pinyin trong từ điển ghi thanh gốc, chưa đổi thanh. Khi chưa chắc, hãy hỏi thầy cô.</p>";
    var input = $("#dq"), timer = null; input.value = dict.q;
    input.addEventListener("input", function () { clearTimeout(timer); timer = setTimeout(function () { dict.q = input.value.slice(0, 60); dict.limit = 30; showResults(); }, 250); });
    $("#dform").onsubmit = function (e) { e.preventDefault(); clearTimeout(timer); dict.q = input.value.slice(0, 60); dict.limit = 30; showResults(); input.blur(); };
    $("#dres").onclick = function (e) { var x = e.target.getAttribute("data-eg"); if (x) { input.value = dict.q = x; dict.limit = 30; showResults(); } };
    (function go() {
      loadDict("core").then(showResults).catch(function () { var b = $("#dres"); if (b) { b.innerHTML = "<div class='card'>Không tải được từ điển. Kiểm tra mạng. <button class='btn sm' id='dretry'>Thử lại</button></div>"; $("#dretry").onclick = go; } });
    })();
  }

  /* ---------- rê chuột / chạm vào chữ Hán trong bài để xem cách đọc, nghĩa ---------- */
  var HANRUN = /[㐀-鿿]+(?:[，。、！？,][㐀-鿿]+)*/g;
  var pop = null, popFor = null, popT = null;
  function markHan(root) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), nodes = [], n;
    while ((n = walker.nextNode())) if (HANRE.test(n.nodeValue) && !n.parentNode.closest("button,a,svg,textarea")) nodes.push(n);
    nodes.forEach(function (node) {
      var text = node.nodeValue, frag = document.createDocumentFragment(), last = 0, m;
      HANRUN.lastIndex = 0;
      while ((m = HANRUN.exec(text))) {
        frag.appendChild(document.createTextNode(text.slice(last, m.index)));
        var sp = document.createElement("span"); sp.className = "hz"; sp.tabIndex = 0; sp.textContent = m[0]; frag.appendChild(sp);
        last = m.index + m[0].length;
      }
      frag.appendChild(document.createTextNode(text.slice(last)));
      node.parentNode.replaceChild(frag, node);
    });
  }
  function dictMap() {
    var map = {};
    dict.rows.forEach(function (r) { var old = map[r.s]; if (!old || (/^[A-Z]/.test(old.p) && !/^[A-Z]/.test(r.p))) map[r.s] = r; });
    return map;
  }
  /* một từ: ưu tiên nội dung bài học, rồi bảng chữ viết, cuối cùng là từ điển */
  var WORDS = { "越南": { py: "Yuènán", vi: "Việt Nam" }, "是": { py: "shì", vi: "là" } };
  function wordInfo(w, map) {
    if (LESSON[w]) return LESSON[w];
    if (WORDS[w]) return WORDS[w];
    var c = C.chars[w]; if (c) return { py: c.py, vi: c.vi };
    var r = map[w]; if (!r) return null;
    var vi = r.d.replace(/\[([A-Za-z:1-5 ]+)\]/g, "").replace(/LT:\s*/g, "lượng từ ").split(/\s*;\s*/).slice(0, 2).join("; ");
    return { py: r.marked ? r.p : pyMark(r.p), vi: vi, fromDict: true };
  }
  function segment(run, map) {
    var out = [];
    run.split(/[，。、！？,]/).forEach(function (s) {
      var i = 0;
      while (i < s.length) {
        var n = Math.min(8, s.length - i);
        /* không lấy cả câu làm một từ, để còn tách nghĩa từng từ */
        if (i === 0 && n === s.length && n > 2) n--;
        while (n > 1 && !wordInfo(s.substr(i, n), map)) n--;
        var w = s.substr(i, n); out.push([w, wordInfo(w, map)]); i += n;
      }
    });
    return out;
  }
  function popHtml(run, loading) {
    var key = run.replace(/[！。、，？!?,]/g, ""), map = dictMap(), L = wordInfo(key, map);
    var h = "<div class='ph'><span class='han'>" + esc(run) + "</span><button class='px' aria-label='Đóng'>✕</button></div>";
    if (L) h += "<div class='py'>" + esc(L.py) + "</div><div class='pv'>" + esc(L.vi) + "</div>" + (L.boi ? "<div class='boi'>Đọc bồi: " + esc(L.boi) + "</div>" : "");
    var parts = key.length > 1 ? segment(run, map) : [], usedDict = L && L.fromDict;
    if (parts.length > 1) {
      h += "<div class='pw'>" + parts.map(function (p) {
        var x = p[1]; if (x && x.fromDict) usedDict = true;
        return "<div><b class='han'>" + esc(p[0]) + "</b> " + (x ? "<b>" + esc(x.py) + "</b> · " + esc(x.vi) : (loading ? "…" : "chưa có nghĩa")) + "</div>";
      }).join("") + "</div>";
    } else if (!L) h += "<div class='pv'>" + (loading ? "Đang tra..." : "Chưa có nghĩa cho chữ này.") + "</div>";
    h += "<div class='arow'>" + (L && L.mp3 ? "<button class='btn sm' data-play='" + L.mp3 + "'>▶ Nghe</button>" : "") + "<button class='btn sm ghost' data-say='" + esc(run) + "'>🗣 Giọng máy</button></div>";
    if (usedDict) h += "<small>Có nghĩa lấy từ từ điển (dịch máy), pinyin ghi thanh gốc.</small>";
    return h;
  }
  function placePop() {
    if (!pop || !popFor) return;
    var r = popFor.getBoundingClientRect(), vw = document.documentElement.clientWidth;
    var w = pop.offsetWidth, hh = pop.offsetHeight;
    var left = Math.max(8, Math.min(r.left + r.width / 2 - w / 2, vw - w - 8));
    /* hiện phía dưới chữ; nếu vướng thanh mục dưới cùng thì hiện phía trên */
    var top = r.bottom + 6;
    if (top + hh > window.innerHeight - 70 && r.top - hh - 6 > 56) top = r.top - hh - 6;
    pop.style.left = (left + window.scrollX) + "px"; pop.style.top = (top + window.scrollY) + "px";
  }
  function showPop(el) {
    clearTimeout(popT);
    if (popFor === el) return;
    hidePop(); popFor = el;
    pop = document.createElement("div"); pop.className = "pop"; pop.setAttribute("role", "tooltip");
    var run = el.textContent, key = run.replace(/[！。、，？!?,]/g, ""), need = !dict.hasCore && !(LESSON[key] && key.length < 2);
    pop.innerHTML = popHtml(run, need);
    document.body.appendChild(pop); placePop();
    if (need) {
      var mine = pop, done = function () { if (pop === mine) { pop.innerHTML = popHtml(run, false); placePop(); } };
      loadDict("core").then(done).catch(function () { dict.core = null; done(); });
    }
  }
  function hidePop() { clearTimeout(popT); if (pop) pop.remove(); pop = null; popFor = null; }
  function hideSoon() { clearTimeout(popT); popT = setTimeout(hidePop, 300); }
  function hzOf(e) { return e.target.closest ? e.target.closest(".hz,.pop") : null; }
  document.addEventListener("pointerover", function (e) {
    if (e.pointerType !== "mouse") return;
    var t = hzOf(e); if (!t) return;
    if (t === pop) clearTimeout(popT); else { clearTimeout(popT); popT = setTimeout(function () { showPop(t); }, 120); }
  });
  document.addEventListener("pointerout", function (e) {
    if (e.pointerType !== "mouse") return;
    var t = hzOf(e); if (!t || t.contains(e.relatedTarget)) return;
    hideSoon();
  });
  document.addEventListener("click", function (e) {
    if (e.target.closest(".px")) { hidePop(); return; }
    var t = hzOf(e); if (!t) { hidePop(); return; }
    if (t !== pop) showPop(t);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") hidePop();
    if (e.key === "Enter" && e.target.classList && e.target.classList.contains("hz")) showPop(e.target);
  });
  window.addEventListener("resize", placePop);

  /* ---------- Cài đặt ---------- */
  function pageSettings() {
    var h = "<a class='back' href='#/'>← Trang chủ</a><h1>⚙️ Cài đặt</h1><h2>Nhịp học</h2><p class='sub'>Chọn nhịp hợp với bạn. Có thể đổi bất cứ lúc nào.</p>";
    Object.keys(RHYTHMS).forEach(function (k) { h += "<label class='rad'><input type='radio' name='rh' value='" + k + "'" + (S.rhythm === k ? " checked" : "") + "> <span><b>" + RHYTHMS[k].name + "</b><small>" + RHYTHMS[k].desc + "</small></span></label>"; });
    h += "<h2>Sao lưu tiến độ</h2><p class='sub'>Tiến độ được lưu ngay trên máy này, không gửi đi đâu. Muốn chuyển sang máy khác, hãy sao chép mã bên dưới và dán vào máy mới.</p>" +
      "<button class='btn ghost' id='exp'>Tạo mã sao lưu</button> <button class='btn ghost' id='imp'>Khôi phục từ mã</button><textarea id='code' rows='4' placeholder='Mã sao lưu hiện ở đây. Để khôi phục, dán mã vào rồi bấm \"Khôi phục từ mã\".'></textarea>" +
      "<h2>Xóa tiến độ</h2><button class='btn danger' id='rst'>Xóa toàn bộ tiến độ trên máy này</button>" +
      "<h2>Giới thiệu</h2><p class='sub'>Web học tiếng Trung từng bước, dành cho người mới bắt đầu. Âm thanh do máy tạo (giọng Kokoro) và đã được kiểm tra bằng máy nhận dạng giọng nói, nhưng vẫn chưa bằng người thật. Bấm 🗣 để nghe giọng của điện thoại/máy tính, hãy đối chiếu thêm với thầy cô hoặc <a href='https://forvo.com' target='_blank' rel='noopener'>Forvo</a>.</p>" +
      "<p class='sub'>Dữ liệu thứ tự nét: Hanzi Writer (MIT) và Hanzi Writer Data, theo giấy phép Arphic Public License (<a href='data/hanzi/ARPHICPL.TXT' target='_blank'>xem giấy phép</a>).</p>" +
      "<p class='sub'>Từ điển: CVDICT của Phong Phan, dựa trên CC-CEDICT (CC BY-SA 4.0). Cấp HSK: complete-hsk-vocabulary (MIT).</p>";
    view.innerHTML = h;
    view.querySelectorAll("input[name=rh]").forEach(function (r) { r.onchange = function () { S.rhythm = r.value; save(); toast("Đã đổi nhịp học: " + RHYTHMS[r.value].name); }; });
    $("#exp").onclick = function () { $("#code").value = btoa(unescape(encodeURIComponent(JSON.stringify(S)))); $("#code").select(); toast("Đã tạo mã. Hãy sao chép lại."); };
    $("#imp").onclick = function () {
      try { var o = JSON.parse(decodeURIComponent(escape(atob($("#code").value.trim())))); if (!o || typeof o !== "object" || !o.steps) throw 0; S = Object.assign(defaults(), o); save(); toast("Đã khôi phục tiến độ."); location.hash = "#/"; }
      catch (e) { toast("Mã không đúng. Hãy kiểm tra lại."); }
    };
    $("#rst").onclick = function () { if (confirm("Xóa toàn bộ tiến độ trên máy này? Không thể hoàn tác.")) { S = defaults(); save(); toast("Đã xóa tiến độ."); location.hash = "#/"; } };
  }

  /* ---------- điều hướng ---------- */
  function route() {
    stopAudio(); hidePop();
    var h = location.hash.replace(/^#\/?/, ""), parts = h.split("/"), p = parts[0] || "";
    var nav = { "": "home", lc: "lc", th: "th", pa: "th", vi: "th", gt: "th", on: "on", tu: "tu", step: null, cd: null };
    if (p === "step") { var s = STEPS[parts[1]]; nav.step = s ? "th" : "home"; }
    document.querySelectorAll("#tabs a").forEach(function (a) { a.classList.toggle("on", a.getAttribute("data-t") === (nav[p])); });
    if (p === "pa" || p === "vi" || p === "gt") pageTrack(p);
    else if (p === "step") pageStep(parts[1]);
    else if (p === "lc") pageClass();
    else if (p === "th") pageSelf();
    else if (p === "on") pageReview();
    else if (p === "tu") pageDict();
    else if (p === "cd") pageSettings();
    else pageHome();
    window.scrollTo(0, 0);
  }

  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target.closest("[data-play],[data-say],[data-playall],[data-done],[data-mood],[data-rhythm],[data-mode]") : null; if (!t) return;
    if (t.hasAttribute("data-play")) { play(t.getAttribute("data-play")); }
    else if (t.hasAttribute("data-say")) { speak(t.getAttribute("data-say")); }
    else if (t.hasAttribute("data-playall")) { playList(t.getAttribute("data-playall").split(",")); }
    else if (t.hasAttribute("data-done")) { var m = location.hash.match(/step\/(\w+)/); if (m) markStep(m[1], t.getAttribute("data-done")); }
    else if (t.hasAttribute("data-mood")) { var d = today(); S.mood[d] = S.mood[d] || {}; S.mood[d].m = +t.getAttribute("data-mood"); save(); document.querySelectorAll(".mbtn").forEach(function (b) { b.classList.toggle("on", b === t); }); toast("Đã ghi lại cảm nhận hôm nay."); }
    else if (t.hasAttribute("data-rhythm")) { S.rhythm = t.getAttribute("data-rhythm"); save(); toast("Đã đổi nhịp học: " + RHYTHMS[S.rhythm].name); pageHome(); }
    else if (t.hasAttribute("data-mode")) { rv.mode = t.getAttribute("data-mode"); pageReview(); }
  });
  window.addEventListener("hashchange", route);
  if (window.speechSynthesis) { try { speechSynthesis.getVoices(); } catch (e) { } }
  route();
})();
