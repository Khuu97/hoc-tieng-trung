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
      var v = speechSynthesis.getVoices().filter(function (x) { return /^zh/i.test(x.lang); })[0]; if (v) u.voice = v;
      speechSynthesis.speak(u);
    } catch (e) { toast("Không đọc được bằng giọng của thiết bị."); }
  }
  var toastT = null;
  function toast(msg) { var t = $("#toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove("on"); }, 3200); }

  /* ---------- hiển thị khối nội dung ---------- */
  function forvo(han) { return "https://forvo.com/word/" + encodeURIComponent(han) + "/#zh"; }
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
        g += "<div class='acard'><div class='han'>" + esc(it.han) + "</div><div class='py'>" + esc(it.py) + "</div><div class='vi'>" + esc(it.vi) + "</div><div class='boi'>" + esc(it.boi) + "</div>" +
          "<div class='arow'><button class='btn sm' data-play='" + it.mp3 + "'>▶ Nghe</button><button class='btn sm ghost' data-say='" + esc(it.han) + "' title='Giọng đọc của điện thoại/máy tính'>🗣</button><a class='lnk' target='_blank' rel='noopener' href='" + forvo(it.han) + "'>Forvo</a></div></div>";
      });
      el.innerHTML = g + "</div>";
    } else if (b.t === "dialog") {
      var d = "<h3>" + esc(b.title || "Hội thoại") + "</h3><div class='dlg'>";
      b.lines.forEach(function (l) {
        d += "<div class='line'><div class='lt'>" + (l.who ? "<span class='who'>" + esc(l.who) + "</span>" : "") + "<span class='han'>" + esc(l.han) + "</span></div><div class='py'>" + esc(l.py) + "</div><div class='vi'>" + esc(l.vi) + "</div><span class='lb'><button class='btn sm' data-play='" + l.mp3 + "'>▶</button><button class='btn sm ghost' data-say='" + esc(l.han) + "'>🗣</button></span></div>";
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
    box.innerHTML = "<div class='wtop'><span class='han big'>" + esc(ch) + "</span><div><div class='py'>" + esc(info.py) + "</div><div class='vi'>" + esc(info.vi) + "</div><div class='boi'>" + info.n + " nét</div></div></div>" +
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
    box.addEventListener("click", function (e) {
      var a = e.target.getAttribute && e.target.getAttribute("data-a"); if (!a) return;
      var x = ensure(); if (a === "say") { speak(ch); return; } if (!x) return;
      if (a === "anim") { x.cancelQuiz(); msg.textContent = "Đang chạy từng nét..."; x.animateCharacter({ onComplete: function () { msg.textContent = "Xong rồi. Bấm \"Tự viết\" để thử."; } }); }
      if (a === "quiz") {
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
    return "<a class='row' href='#/step/" + s.id + "'><span class='ic'>" + tr.icon + "</span><span class='rt'><b>" + esc(s.title) + "</b><small>" + esc(s.summary) + "</small></span><span class='rr'>" + chip(stepStatus(s.id)) + "<small>" + s.minutes + " phút</small></span></a>";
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
        todaySteps.forEach(function (l) { var s = STEPS[l.id]; if (s) h += "<li>" + C.tracks[s.track].icon + " " + esc(s.title) + " " + (l.r === "ok" ? "<span class='chip ok'>Đã hiểu</span>" : "<span class='chip re'>Cần ôn</span>") + "</li>"; });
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
    view.innerHTML = hh;
  }

  function pageStep(id) {
    var s = STEPS[id]; if (!s) { location.hash = "#/"; return; }
    var tr = C.tracks[s.track];
    view.innerHTML = "<a class='back' href='#/" + s.track + "'>← " + tr.name + "</a><h1>" + esc(s.title) + "</h1><p class='sub'>" + tr.icon + " " + s.minutes + " phút · " + esc(s.summary) + "</p><div id='blocks'></div><div id='done'></div>";
    var root = $("#blocks"); s.blocks.forEach(function (b) { renderBlock(b, root); });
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

  /* ---------- Cài đặt ---------- */
  function pageSettings() {
    var h = "<a class='back' href='#/'>← Trang chủ</a><h1>⚙️ Cài đặt</h1><h2>Nhịp học</h2><p class='sub'>Chọn nhịp hợp với bạn. Có thể đổi bất cứ lúc nào.</p>";
    Object.keys(RHYTHMS).forEach(function (k) { h += "<label class='rad'><input type='radio' name='rh' value='" + k + "'" + (S.rhythm === k ? " checked" : "") + "> <span><b>" + RHYTHMS[k].name + "</b><small>" + RHYTHMS[k].desc + "</small></span></label>"; });
    h += "<h2>Sao lưu tiến độ</h2><p class='sub'>Tiến độ được lưu ngay trên máy này, không gửi đi đâu. Muốn chuyển sang máy khác, hãy sao chép mã bên dưới và dán vào máy mới.</p>" +
      "<button class='btn ghost' id='exp'>Tạo mã sao lưu</button> <button class='btn ghost' id='imp'>Khôi phục từ mã</button><textarea id='code' rows='4' placeholder='Mã sao lưu hiện ở đây. Để khôi phục, dán mã vào rồi bấm \"Khôi phục từ mã\".'></textarea>" +
      "<h2>Xóa tiến độ</h2><button class='btn danger' id='rst'>Xóa toàn bộ tiến độ trên máy này</button>" +
      "<h2>Giới thiệu</h2><p class='sub'>Web học tiếng Trung từng bước, dành cho người mới bắt đầu. Âm thanh do máy tạo (giọng Kokoro) và đã được kiểm tra bằng máy nhận dạng giọng nói, nhưng vẫn chưa bằng người thật. Bấm 🗣 để nghe giọng của điện thoại/máy tính, hãy đối chiếu thêm với thầy cô hoặc <a href='https://forvo.com' target='_blank' rel='noopener'>Forvo</a>.</p>" +
      "<p class='sub'>Dữ liệu thứ tự nét: Hanzi Writer (MIT) và Hanzi Writer Data, theo giấy phép Arphic Public License (<a href='data/hanzi/ARPHICPL.TXT' target='_blank'>xem giấy phép</a>).</p>";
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
    stopAudio();
    var h = location.hash.replace(/^#\/?/, ""), parts = h.split("/"), p = parts[0] || "";
    var nav = { "": "home", pa: "pa", vi: "vi", gt: "gt", on: "on", step: null, cd: null };
    if (p === "step") { var s = STEPS[parts[1]]; nav.step = s ? s.track : "home"; }
    document.querySelectorAll("#tabs a").forEach(function (a) { a.classList.toggle("on", a.getAttribute("data-t") === (p === "step" ? nav.step : nav[p])); });
    if (p === "pa" || p === "vi" || p === "gt") pageTrack(p);
    else if (p === "step") pageStep(parts[1]);
    else if (p === "on") pageReview();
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
