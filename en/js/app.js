(function () {
  "use strict";
  var C = window.CONTENT, SP = window.SPEAK;
  var KEY = "hte.v1";
  try { localStorage.setItem("hoc.lastLang", "en"); } catch (e) { }
  var RHYTHMS = {
    nhe: { name: "Nhẹ nhàng", newSteps: 1, cards: 5, desc: "1 bài nhỏ mới và ôn tối đa 5 thẻ mỗi ngày" },
    vua: { name: "Vừa sức", newSteps: 2, cards: 10, desc: "2 bài nhỏ mới và ôn tối đa 10 thẻ mỗi ngày" },
    nhanh: { name: "Nhanh hơn", newSteps: 3, cards: 15, desc: "3 bài nhỏ mới và ôn tối đa 15 thẻ mỗi ngày" }
  };
  var INTERVALS = [0, 0, 1, 2, 4, 8, 16];
  var TRACKS = ["do", "ng", "no", "vi"];

  function $(s, el) { return (el || document).querySelector(s); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function pad(n) { return n < 10 ? "0" + n : "" + n; }
  function dstr(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function today() { return dstr(new Date()); }
  function addDays(ds, n) { var p = ds.split("-"); var d = new Date(+p[0], +p[1] - 1, +p[2]); d.setDate(d.getDate() + n); return dstr(d); }
  function daysBetween(a, b) { var pa = a.split("-"), pb = b.split("-"); return Math.round((new Date(+pb[0], +pb[1] - 1, +pb[2]) - new Date(+pa[0], +pa[1] - 1, +pa[2])) / 86400000); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var VN_DAYS = ["Chủ nhật", "Thứ hai", "Thứ ba", "Thứ tư", "Thứ năm", "Thứ sáu", "Thứ bảy"];
  function dateLabel(ds) { var p = ds.split("-"); var d = new Date(+p[0], +p[1] - 1, +p[2]); return VN_DAYS[d.getDay()] + ", " + d.getDate() + "/" + (d.getMonth() + 1); }
  function vnDate(ds) { var p = ds.split("-"); return +p[2] + "/" + +p[1] + "/" + p[0]; }

  /* ---------- lưu tiến độ ---------- */
  function defaults() { return { v: 1, rhythm: "nhe", steps: {}, log: [], cards: {}, mood: {}, words: [] }; }
  function load() {
    try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && typeof s === "object") { var d = defaults(); for (var k in d) if (!(k in s)) s[k] = d[k]; return s; } } catch (e) { }
    return defaults();
  }
  var S = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }
  function addLog(k, id, r) { S.log.push({ d: today(), k: k, id: id, r: r }); if (S.log.length > 800) S.log = S.log.slice(-800); save(); }

  var STEPS = {}; C.steps.forEach(function (s) { STEPS[s.id] = s; });
  var CARDS = {};
  C.steps.forEach(function (s) { (s.cards || []).forEach(function (c) { CARDS[c.id] = c; c._step = s.id; }); });
  var GL = {}; (C.glossary || []).forEach(function (g) { GL[g.w.toLowerCase()] = g; });
  C.steps.forEach(function (s) { s.blocks.forEach(function (b) { if (b.t === "vocab") b.items.forEach(function (v) { var k = v.w.toLowerCase(); if (!GL[k] && k.indexOf(" ") < 0) GL[k] = { w: v.w, pos: v.pos, ipa: v.ipa, vi: v.vi }; }); }); });
  function sequence() {
    var by = {}; TRACKS.forEach(function (t) { by[t] = []; }); C.steps.forEach(function (s) { (by[s.track] = by[s.track] || []).push(s); });
    var out = [], i = 0;
    while (out.length < C.steps.length) { TRACKS.forEach(function (t) { if (by[t] && by[t][i]) out.push(by[t][i]); }); i++; if (i > 500) break; }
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
  var audioEl = null, queue = [], toastT = null;
  function toast(msg) { var t = $("#toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove("on"); }, 3200); }
  function stopAudio() { queue = []; if (audioEl) { try { audioEl.pause(); } catch (e) { } audioEl = null; } if (window.speechSynthesis) try { speechSynthesis.cancel(); } catch (e) { } }
  function speakTTS(text, rate, onend) {
    if (!("speechSynthesis" in window)) { toast("Thiết bị này chưa hỗ trợ đọc giọng nói."); if (onend) onend(); return; }
    try {
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text); u.lang = "en-US"; u.rate = rate || 0.8;
      var vs = speechSynthesis.getVoices().filter(function (x) { return /^en[-_]US/i.test(x.lang); });
      if (vs.length) u.voice = vs[0];
      if (onend) u.onend = onend;
      speechSynthesis.speak(u);
    } catch (e) { toast("Không đọc được bằng giọng của thiết bị."); if (onend) onend(); }
  }
  /* phát mp3 của câu; nếu chưa có file thì dùng giọng của máy */
  function say(text, slow, onend) {
    stopAudio();
    var a = new Audio("audio/" + SP.file(text)); audioEl = a;
    if (slow) { a.playbackRate = 0.7; try { a.preservesPitch = true; } catch (e) { } }
    var failed = false;
    function fb() { if (failed) return; failed = true; speakTTS(text, slow ? 0.6 : 0.85, onend); }
    a.addEventListener("error", fb);
    if (onend) a.addEventListener("ended", onend);
    var p = a.play(); if (p && p.catch) p.catch(function () { if (a.error) fb(); else toast("Không phát được âm thanh. Kiểm tra âm lượng và nút tắt chuông của máy."); });
  }
  function sayList(list) { stopAudio(); queue = list.slice(); (function next() { if (!queue.length) return; var k = queue.shift(); say(k, false, function () { setTimeout(next, 450); }); })(); }

  /* ---------- tra từ ---------- */
  function baseForms(w) {
    w = w.toLowerCase().replace(/[’]/g, "'"); var out = [w];
    if (/'s$/.test(w)) out.push(w.slice(0, -2));
    if (/ies$/.test(w)) out.push(w.slice(0, -3) + "y");
    if (/es$/.test(w)) out.push(w.slice(0, -2));
    if (/s$/.test(w)) out.push(w.slice(0, -1));
    if (/ied$/.test(w)) out.push(w.slice(0, -3) + "y");
    if (/ed$/.test(w)) { out.push(w.slice(0, -2)); out.push(w.slice(0, -1)); }
    if (/ing$/.test(w)) { out.push(w.slice(0, -3)); out.push(w.slice(0, -3) + "e"); }
    if (/ly$/.test(w)) out.push(w.slice(0, -2));
    return out;
  }
  function localFind(w) { var f = baseForms(w); for (var i = 0; i < f.length; i++) if (GL[f[i]]) return GL[f[i]]; return null; }
  function localSearch(q) {
    q = q.toLowerCase().trim(); if (!q) return [];
    var plainQ = plain(q), out = [];
    (C.glossary || []).forEach(function (g) { var s = 0; if (g.w.toLowerCase() === q) s = 3; else if (g.w.toLowerCase().indexOf(q) === 0) s = 2; else if (g.w.toLowerCase().indexOf(q) >= 0) s = 1; else if (plain(g.vi).indexOf(plainQ) >= 0) s = 1; if (s) out.push({ g: g, s: s }); });
    out.sort(function (a, b) { return b.s - a.s; });
    return out.map(function (x) { return x.g; });
  }
  function plain(s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d"); }
  function fetchJSON(url, ms) {
    return new Promise(function (res, rej) {
      var done = false, t = setTimeout(function () { if (!done) { done = true; rej(new Error("timeout")); } }, ms || 8000);
      fetch(url).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (j) { if (!done) { done = true; clearTimeout(t); res(j); } }).catch(function (e) { if (!done) { done = true; clearTimeout(t); rej(e); } });
    });
  }
  function onlineLookup(word, box) {
    box.innerHTML = "<p class='small'>Đang tra trên mạng...</p>";
    var w = encodeURIComponent(word);
    Promise.all([
      fetchJSON("https://api.dictionaryapi.dev/api/v2/entries/en/" + w).catch(function () { return null; }),
      fetchJSON("https://api.mymemory.translated.net/get?q=" + w + "&langpair=en|vi").catch(function () { return null; })
    ]).then(function (r) {
      var d = r[0], t = r[1], h = "";
      if (t && t.responseData && t.responseData.translatedText && t.responseData.translatedText.toLowerCase() !== word.toLowerCase()) h += "<div class='dd'>🇻🇳 <b>" + esc(t.responseData.translatedText) + "</b> <small>(dịch máy, chỉ để tham khảo)</small></div>";
      if (d && d[0]) {
        var e = d[0], ph = e.phonetic || ((e.phonetics || []).filter(function (p) { return p.text; })[0] || {}).text;
        if (ph) h += "<div class='ipa'>" + esc(ph) + "</div>";
        (e.meanings || []).slice(0, 3).forEach(function (m) {
          var df = (m.definitions || [])[0]; if (df) h += "<div class='dd'><i>" + esc(m.partOfSpeech) + "</i>: " + esc(df.definition) + (df.example ? "<br><small>Ví dụ: " + esc(df.example) + "</small>" : "") + "</div>";
        });
      }
      if (!h) h = "<p class='small'>Chưa tra được. Có thể mất mạng hoặc từ chưa có. Thử <a target='_blank' rel='noopener' href='https://dictionary.cambridge.org/dictionary/english-vietnamese/" + w + "'>Cambridge</a> hoặc <a target='_blank' rel='noopener' href='https://www.google.com/search?q=" + w + "+nghĩa+tiếng+việt'>Google</a>.</p>";
      else h += "<p class='small'>Nguồn: Free Dictionary API, MyMemory. <a target='_blank' rel='noopener' href='https://dictionary.cambridge.org/dictionary/english-vietnamese/" + w + "'>Xem Cambridge</a></p>";
      box.innerHTML = h;
    });
  }
  function wordCard(g, withSave) {
    var h = "<div class='dit'><div class='dh'><span class='w' style='font-size:20px;font-weight:700;color:var(--red)'>" + esc(g.w) + "</span><small>" + esc(g.pos || "") + "</small><span class='ipa'>" + esc(g.ipa || "") + "</span><button class='ib' data-say=\"" + esc(g.w) + "\">▶</button><button class='ib' data-slow=\"" + esc(g.w) + "\">🐢</button></div><div class='dd'>🇻🇳 " + esc(g.vi) + "</div>";
    if (withSave) h += "<div class='arow' style='justify-content:flex-start'><button class='ib' data-savew=\"" + esc(g.w) + "\">⭐ Lưu</button></div>";
    return h + "</div>";
  }
  function showPop(word) {
    var pop = $("#pop"), g = localFind(word);
    var h = "<button class='x' data-closepop>✕</button>";
    if (g) h += wordCard(g, true); else h += "<div class='dit'><b style='font-size:20px;color:var(--red)'>" + esc(word) + "</b> <button class='ib' data-say=\"" + esc(word) + "\">▶</button><p class='small'>Từ này chưa có trong từ điển của bài.</p></div>";
    h += "<div id='popon'></div>";
    if (!g) h += "";
    pop.innerHTML = h; pop.hidden = false;
    if (!g) onlineLookup(word, $("#popon")); else h = "", $("#popon").innerHTML = "<button class='ib' data-online=\"" + esc(word) + "\">🌐 Tra thêm trên mạng</button>";
  }

  /* ---------- hiển thị khối ---------- */
  function pbtn(text) { return "<span class='pb'><button class='ib' data-say=\"" + esc(text) + "\" aria-label='Nghe'>▶</button><button class='ib' data-slow=\"" + esc(text) + "\" aria-label='Nghe chậm'>🐢</button></span>"; }
  function wordify(text) { return esc(text).replace(/[A-Za-z][A-Za-z'’-]*/g, function (m) { return "<span class='wd' data-w=\"" + m + "\">" + m + "</span>"; }); }
  function ipaLine(it) { var h = ""; if (it.ipa) h += "<div class='ip'>🔊 <span class='ipa'>" + esc(it.ipa) + "</span></div>"; return h; }
  function normWords(t) { return String(t).toLowerCase().replace(/[’]/g, "'").replace(/[^a-z0-9' ]+/g, " ").split(/\s+/).filter(Boolean); }
  function normAns(t) { return String(t).toLowerCase().replace(/[’]/g, "'").replace(/\s+/g, " ").trim().replace(/[.!?]+$/, ""); }
  function sameAns(inp, ans) { var a = normAns(inp), b = normAns(ans); return a === b || a.replace(/,/g, "") === b.replace(/,/g, ""); }

  function renderBlock(b, root) {
    var el = document.createElement("div"); el.className = "blk"; root.appendChild(el);
    var t = b.t;
    if (t === "p") el.innerHTML = "<p>" + b.html + "</p>";
    else if (t === "tip") el.innerHTML = "<div class='tip'>" + b.html + "</div>";
    else if (t === "table") {
      el.innerHTML = "<div class='tw'><table><thead><tr>" + b.head.map(function (x) { return "<th>" + x + "</th>"; }).join("") + "</tr></thead><tbody>" +
        b.rows.map(function (r) { return "<tr>" + r.map(function (x) { return "<td>" + x + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
    }
    else if (t === "lines") {
      var h = b.title ? "<h3>" + esc(b.title) + "</h3>" : "";
      h += b.items.map(function (it) {
        return "<div class='ln'><div class='e'><div class='en'>🇬🇧 " + wordify(it.en) + "</div>" + pbtn(it.say || it.en) + "</div>" + ipaLine(it) + "<div class='v'>🇻🇳 " + esc(it.vi) + "</div>" + (it.note ? "<div class='nt'>🔍 " + esc(it.note) + "</div>" : "") + "</div>";
      }).join("");
      var ls = b.items.map(function (it) { return it.say || it.en; });
      if (ls.length > 2) h += "<button class='btn sm ghost' data-sayall='" + esc(JSON.stringify(ls)) + "'>▶ Nghe tất cả</button>";
      el.innerHTML = h;
    }
    else if (t === "vocab") {
      el.innerHTML = (b.title ? "<h3>" + esc(b.title) + "</h3>" : "") + b.items.map(function (v) {
        var s = "<div class='vw'><div class='h'><div><span class='w'>" + esc(v.w) + "</span><span class='pos'>" + esc(v.pos || "") + "</span></div>" + pbtn(v.say || v.w) + "</div>";
        s += ipaLine(v) + "<div class='v'>🇻🇳 " + esc(v.vi) + "</div>";
        if (v.ex) s += "<div class='ex'><div style='display:flex;justify-content:space-between;gap:8px'><span>🇬🇧 " + wordify(v.ex) + "</span>" + pbtn(v.ex) + "</div></div>";
        return s + "</div>";
      }).join("");
    }
    else if (t === "qa") {
      var q = "";
      q += b.title ? "<h3>" + esc(b.title) + "</h3>" : "";
      q += b.items.map(function (it, i) {
        var s = "<div class='qb' id='qa" + i + "'><div class='e' style='display:flex;justify-content:space-between;gap:8px'><div class='en'>🇬🇧 " + wordify(it.q) + "</div>" + pbtn(it.qsay || it.q) + "</div>" + ipaLine({ ipa: it.qipa, boi: it.qboi }) + "<div class='v'>🇻🇳 " + esc(it.qvi || "") + "</div>";
        s += "<button class='btn sm ghost' data-reveal style='margin-top:8px'>Xem đáp án</button><div class='ans'><div style='display:flex;justify-content:space-between;gap:8px'><div class='en' style='color:var(--green)'>✅ " + wordify(it.a) + "</div>" + pbtn(it.asay || it.a) + "</div>" + ipaLine({ ipa: it.aipa, boi: it.aboi }) + "<div class='v'>🇻🇳 " + esc(it.avi || "") + "</div>" + (it.why ? "<div class='nt'>🔍 " + esc(it.why) + "</div>" : "") + "</div></div>";
        return s;
      }).join("");
      el.innerHTML = q;
    }
    else if (t === "quiz") renderQuiz(b, el);
    else if (t === "dict") renderDict(b, el);
    else if (t === "shadow") renderShadow(b, el);
    else if (t === "typein") renderTypein(b, el);
    else if (t === "write") renderWrite(b, el);
    else if (t === "reading") {
      var h2 = "<h3>" + esc(b.title || "Bài đọc") + "</h3><div class='arow' style='justify-content:flex-start;margin:0 0 8px'><button class='btn sm' data-readall>▶ Nghe cả đoạn</button><button class='btn sm ghost' data-toggle-vi>Hiện/ẩn tiếng Việt</button></div><div class='card rd' id='rd'><p>";
      h2 += b.sents.map(function (s, i) { return "<span class='s' data-s='" + i + "' data-say=\"" + esc(s.say || s.en) + "\">" + wordify(s.en) + " </span>"; }).join("") + "</p>";
      h2 += b.sents.map(function (s) { return "<div class='vi'>" + esc(s.vi) + "</div>"; }).join("") + "</div><p class='small'>Bấm một câu để nghe. Bấm một từ để tra nghĩa.</p>";
      el.innerHTML = h2; el._sents = b.sents;
    }
  }

  function renderQuiz(b, el) {
    el.innerHTML = (b.title ? "<h3>" + esc(b.title) + "</h3>" : "") + b.items.map(function (it, i) {
      var s = "<div class='qz" + (it.listen ? " hide" : "") + "' data-qi='" + i + "'><div class='qt'><span class='qtxt'>" + esc(it.q) + "</span> " + (it.listen ? pbtn(it.say || it.q) : "") + "</div><div class='ol'>";
      s += it.opts.map(function (o, k) { return "<button class='o' data-k='" + k + "'>" + esc(o) + "</button>"; }).join("");
      return s + "</div><div class='fb'></div></div>";
    }).join("");
    el.querySelectorAll(".qz").forEach(function (box) {
      var it = b.items[+box.getAttribute("data-qi")];
      box.querySelectorAll(".o").forEach(function (btn) {
        btn.onclick = function () {
          if (box.getAttribute("data-done")) return;
          var k = +btn.getAttribute("data-k"), ok = k === it.ans; box.setAttribute("data-done", "1");
          box.classList.remove("hide");
          box.querySelectorAll(".o").forEach(function (o, j) { if (j === it.ans) o.classList.add("good"); else if (j === k) o.classList.add("bad"); });
          var fb = box.querySelector(".fb"); fb.className = "fb " + (ok ? "ok" : "no");
          fb.innerHTML = (ok ? "✓ Đúng. " : "✗ Chưa đúng. ") + esc(it.why || "");
          if (it.listen) say(it.opts[it.ans]);
        };
      });
    });
  }

  function renderDict(b, el) {
    el.innerHTML = (b.title ? "<h3>" + esc(b.title) + "</h3>" : "") + b.items.map(function (it, i) {
      return "<div class='qz' data-di='" + i + "'><div class='qt'>Câu " + (i + 1) + " " + pbtn(it.say) + "</div><input class='tx' type='text' autocomplete='off' autocapitalize='off' spellcheck='false' placeholder='Gõ những gì bạn nghe được'><div class='arow' style='justify-content:flex-start'><button class='btn sm' data-chk>Kiểm tra</button></div><div class='fb'></div></div>";
    }).join("");
    el.querySelectorAll(".qz").forEach(function (box) {
      var it = b.items[+box.getAttribute("data-di")], inp = box.querySelector("input"), fb = box.querySelector(".fb");
      function check() {
        var v = inp.value, ok = it.ans.some(function (a) { return sameAns(v, a); });
        if (!ok && it.ans[0].indexOf(" ") > 0 && !it.digits) {
          var a = normWords(it.ans[0]), u = normWords(v), good = 0;
          var html = a.map(function (w, j) { var m = u.indexOf(w) >= 0; if (m) good++; return "<span class='" + (m ? "ok" : "no") + "'>" + esc(w) + "</span>"; }).join(" ");
          ok = good === a.length;
          fb.className = "fb " + (ok ? "ok" : "no"); fb.innerHTML = "<div class='wr'>" + html + "</div>" + (ok ? "✓ Đúng hết" : "Từ gạch đỏ là từ bạn chưa nghe/gõ đúng. Nghe lại bằng 🐢.");
          return;
        }
        fb.className = "fb " + (ok ? "ok" : "no");
        fb.innerHTML = ok ? "✓ Đúng: <b>" + esc(it.ans[0]) + "</b>" : "✗ Đáp án: <b>" + esc(it.ans[0]) + "</b>" + (it.ans.length > 1 ? " (hoặc " + esc(it.ans.slice(1).join(", ")) + ")" : "") + ". Nghe lại rồi so sánh.";
        if (!it.digits && !ok) { }
      }
      box.querySelector("[data-chk]").onclick = check;
      inp.addEventListener("keydown", function (e) { if (e.key === "Enter") check(); });
    });
  }

  function renderTypein(b, el) {
    el.innerHTML = (b.title ? "<h3>" + esc(b.title) + "</h3>" : "") + b.items.map(function (it, i) {
      return "<div class='qz' data-ti='" + i + "'><div class='qt'>" + esc(it.q) + (it.say ? " " + pbtn(it.say) : "") + "</div><input class='tx' type='text' autocomplete='off' autocapitalize='off' spellcheck='false' placeholder='" + (b.kw ? "Gõ câu trả lời của bạn" : "Gõ đáp án") + "'><div class='arow' style='justify-content:flex-start'><button class='btn sm' data-chk>Kiểm tra</button></div><div class='fb'></div></div>";
    }).join("");
    el.querySelectorAll(".qz").forEach(function (box) {
      var it = b.items[+box.getAttribute("data-ti")], inp = box.querySelector("input"), fb = box.querySelector(".fb");
      function check() {
        var v = inp.value.trim(); if (!v) { toast("Hãy gõ câu trả lời trước."); return; }
        if (b.kw) {
          var low = v.toLowerCase(), miss = it.kw.filter(function (g) { return !g.some(function (k) { return low.indexOf(k) >= 0; }); });
          var ok = !miss.length && v.split(/\s+/).length >= 3;
          fb.className = "fb " + (ok ? "ok" : "no");
          fb.innerHTML = (ok ? "✓ Có đủ ý chính." : (miss.length ? "Thiếu ý: " + miss.map(function (g) { return esc(g[0]); }).join(", ") + "." : "Hãy viết thành câu đầy đủ.")) + "<div class='nt' style='margin-top:6px'>Mẫu: " + esc(it.model) + " " + pbtn(it.model) + "</div>";
        } else {
          var ok2 = it.ans.some(function (a) { return sameAns(v, a); });
          fb.className = "fb " + (ok2 ? "ok" : "no");
          fb.innerHTML = (ok2 ? "✓ Đúng. " : "✗ Đáp án: <b>" + esc(it.ans[0]) + "</b>. ") + esc(it.why || "");
        }
      }
      box.querySelector("[data-chk]").onclick = check;
      inp.addEventListener("keydown", function (e) { if (e.key === "Enter") check(); });
    });
  }

  function renderWrite(b, el) {
    var h = "<h3>" + esc(b.title) + "</h3><p>" + esc(b.prompt) + "</p><div class='tip'><b>Mở câu gợi ý:</b><br>" + b.starters.map(esc).join("<br>") + "</div><textarea id='wt' rows='7' placeholder='Viết ở đây...'></textarea><p class='small' id='wc'>0 từ</p><div class='arow' style='justify-content:flex-start'><button class='btn sm' data-showmodel>Xem đoạn mẫu</button></div><div id='wm'></div>";
    el.innerHTML = h;
    var ta = el.querySelector("#wt"), k = KEY + ".draft." + (location.hash || "");
    try { ta.value = localStorage.getItem(k) || ""; } catch (e) { }
    function cnt() { var n = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0; el.querySelector("#wc").textContent = n + " từ"; try { localStorage.setItem(k, ta.value); } catch (e) { } }
    ta.addEventListener("input", cnt); cnt();
    el.querySelector("[data-showmodel]").onclick = function () { el.querySelector("#wm").innerHTML = "<div class='card'><b>Đoạn mẫu</b> " + pbtn(b.model) + "<p>" + wordify(b.model) + "</p></div>"; };
  }

  /* ---------- luyện nói ---------- */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  function renderShadow(b, el) {
    el.innerHTML = (b.title ? "<h3>" + esc(b.title) + "</h3>" : "") + (SR ? "" : "<div class='tip'>Trình duyệt này chưa chấm được giọng nói. Bạn sẽ thu âm, nghe lại và tự so sánh. Chrome trên Android hoặc máy tính chấm được tự động.</div>") + b.items.map(function (it, i) {
      var s = "<div class='ln' data-si='" + i + "'>";
      if (it.q) s += "<div class='e'><div class='en'>❓ " + esc(it.q) + "</div>" + pbtn(it.qsay || it.q) + "</div><div class='v'>" + esc(it.qvi || "") + "</div><hr style='border:0;border-top:1px dashed var(--line)'>";
      s += "<div class='e'><div class='en'>🇬🇧 " + wordify(it.en) + "</div>" + pbtn(it.say || it.en) + "</div>" + ipaLine(it) + "<div class='v'>🇻🇳 " + esc(it.vi) + "</div>";
      s += "<div class='arow' style='justify-content:flex-start;margin-top:8px'><button class='ib mic' data-mic>🎤 Đọc thử</button><button class='ib' data-replay hidden>▶ Nghe lại giọng mình</button></div><div class='fb'></div></div>";
      return s;
    }).join("");
    el.querySelectorAll(".ln").forEach(function (box) {
      var it = b.items[+box.getAttribute("data-si")], mic = box.querySelector("[data-mic]"), rp = box.querySelector("[data-replay]"), fb = box.querySelector(".fb");
      var mr = null, chunks = [], url = null, rec = null, active = false;
      function done() { active = false; mic.classList.remove("rec"); mic.textContent = "🎤 Đọc thử"; }
      mic.onclick = function () {
        if (active) { try { if (rec) rec.stop(); if (mr && mr.state !== "inactive") mr.stop(); } catch (e) { } done(); return; }
        stopAudio();
        var canMR = window.MediaRecorder && navigator.mediaDevices && navigator.mediaDevices.getUserMedia;
        if (!SR && !canMR) { toast("Thiết bị chưa hỗ trợ thu âm."); return; }
        active = true; mic.classList.add("rec"); mic.textContent = "⏹ Dừng"; fb.innerHTML = "";
        if (canMR) {
          navigator.mediaDevices.getUserMedia({ audio: true }).then(function (st) {
            chunks = []; mr = new MediaRecorder(st);
            mr.ondataavailable = function (e) { if (e.data.size) chunks.push(e.data); };
            mr.onstop = function () { st.getTracks().forEach(function (t) { t.stop(); }); if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(new Blob(chunks, { type: mr.mimeType || "audio/webm" })); rp.hidden = false; };
            mr.start();
          }).catch(function () { toast("Chưa cho phép dùng micro."); done(); });
        }
        if (SR) {
          try {
            rec = new SR(); rec.lang = "en-US"; rec.interimResults = false; rec.maxAlternatives = 1;
            rec.onresult = function (e) {
              var said = e.results[0][0].transcript, want = normWords(it.en.replace(/[’]/g, "'")), got = normWords(said), good = 0;
              var html = want.map(function (w) { var m = got.indexOf(w) >= 0; if (m) good++; return "<span class='" + (m ? "ok" : "no") + "'>" + esc(w) + "</span>"; }).join(" ");
              fb.innerHTML = "<div class='wr'>" + html + "</div><small>Máy nghe được: " + esc(said) + "</small><br>" + (good === want.length ? "✓ Rất tốt!" : "Từ gạch đỏ chưa khớp. Nghe mẫu rồi thử lại.");
            };
            rec.onerror = function (e) { fb.innerHTML = "<small>Không nghe được (" + esc(e.error || "lỗi") + "). Thử lại, nói gần micro hơn.</small>"; };
            rec.onend = function () { try { if (mr && mr.state !== "inactive") mr.stop(); } catch (e) { } done(); };
            rec.start();
          } catch (e) { done(); }
        } else { setTimeout(function () { if (active) mic.click(); }, 8000); }
      };
      rp.onclick = function () { if (url) { stopAudio(); var a = new Audio(url); audioEl = a; a.play(); } };
    });
  }

  /* ---------- trang ---------- */
  var view = $("#view");
  function chip(st) { if (st === "done") return "<span class='chip ok'>Đã hiểu</span>"; if (st === "review") return "<span class='chip re'>Cần ôn</span>"; return "<span class='chip'>Chưa học</span>"; }
  function stepRow(s) { var tr = C.tracks[s.track]; return "<a class='row' href='#/step/" + s.id + "'><span class='ic'>" + tr.icon + "</span><span class='rt'><b>" + esc(s.title) + "</b><small>" + esc(s.summary) + "</small></span><span class='rr'>" + chip(stepStatus(s.id)) + "<small>" + s.minutes + " phút</small></span></a>"; }

  function pageHome() {
    var t = today(), R = RHYTHMS[S.rhythm] || RHYTHMS.nhe;
    var again = SEQ.filter(function (s) { return stepStatus(s.id) === "review"; }).slice(0, 2);
    var fresh = SEQ.filter(function (s) { return !stepStatus(s.id); }).slice(0, R.newSteps);
    var plan = again.concat(fresh);
    var todaySteps = S.log.filter(function (l) { return l.d === t && l.k === "step"; });
    var todayCards = S.log.filter(function (l) { return l.d === t && l.k === "card"; });
    var due = dueCards().length;
    var h = "<h1>Hello! 👋</h1><p class='sub'>" + dateLabel(t) + " · Nhịp học: <b>" + R.name + "</b> · <a href='#/cd'>đổi</a></p>";
    var total = C.steps.length, dn = doneCount();
    h += "<div class='prog'><div class='bar'><i style='width:" + Math.round(dn * 100 / total) + "%'></i></div><small>" + dn + "/" + total + " bài nhỏ đã học</small></div>";
    h += "<h2>Hôm nay học gì?</h2>";
    if (!plan.length) h += "<div class='card'>Bạn đã đi hết các bài nhỏ hiện có. Rất giỏi! Vào mục Ôn tập để nhớ lâu hơn.</div>";
    else { if (again.length) h += "<p class='sub'>Ôn lại bài bạn đánh dấu \"cần ôn\" trước, rồi học bài mới.</p>"; h += "<div class='list'>" + plan.map(stepRow).join("") + "</div>"; }
    h += "<h2>Ôn tập</h2><a class='row' href='#/on'><span class='ic'>🔁</span><span class='rt'><b>" + (due ? due + " thẻ đến hạn ôn" : "Chưa có thẻ đến hạn") + "</b><small>Thẻ từ và nghe chọn nghĩa, mỗi lần vài phút</small></span><span class='rr'><small>Mở</small></span></a>";
    var last = (C.sessions || []).slice(-1)[0];
    if (last) h += "<h2>Buổi học gần nhất</h2><a class='row' href='#/bh'><span class='ic'>🗓️</span><span class='rt'><b>" + esc(last.title) + "</b><small>" + vnDate(last.date) + " · " + esc(last.summary) + "</small></span><span class='rr'><small>Xem</small></span></a>";
    h += "<a class='row' href='#/bai'><span class='ic'>📚</span><span class='rt'><b>Theo bài học</b><small>Các bài nhỏ xếp theo từng bài trong sách</small></span><span class='rr'><small>Xem</small></span></a>";
    h += "<a class='row' href='#/bh'><span class='ic'>🗓️</span><span class='rt'><b>Tất cả các buổi học</b><small>Mỗi buổi học trên lớp gồm những bài nhỏ nào</small></span><span class='rr'><small>Xem</small></span></a>";
    h += "<h2>Tổng kết hôm nay</h2><div class='card'>";
    if (!todaySteps.length && !todayCards.length) h += "<p>Hôm nay bạn chưa học gì. Chỉ cần một bài nhỏ cũng là tiến bộ.</p>";
    else {
      h += "<p>Hôm nay bạn đã học <b>" + todaySteps.length + "</b> bài nhỏ và ôn <b>" + todayCards.length + "</b> thẻ.</p>";
      if (todaySteps.length) { h += "<ul class='sum'>"; todaySteps.forEach(function (l) { var s = STEPS[l.id]; if (s) h += "<li>" + C.tracks[s.track].icon + " " + esc(s.title) + " " + (l.r === "ok" ? "<span class='chip ok'>Đã hiểu</span>" : "<span class='chip re'>Cần ôn</span>") + "</li>"; }); h += "</ul>"; }
    }
    var m = S.mood[t] || {};
    h += "<p class='q'>Hôm nay bạn thấy việc học thế nào?</p><div class='mood'>" + [[1, "😊", "Dễ"], [2, "🙂", "Vừa"], [3, "😓", "Khó"]].map(function (x) { return "<button class='mbtn" + (m.m === x[0] ? " on" : "") + "' data-mood='" + x[0] + "'><span>" + x[1] + "</span>" + x[2] + "</button>"; }).join("") + "</div>" +
      "<textarea id='note' rows='2' placeholder='Ghi chú cho mình (không bắt buộc)'></textarea></div>";
    h += "<h2>7 ngày gần đây</h2><div class='week'>";
    for (var i = 6; i >= 0; i--) {
      var ds = addDays(t, -i), n = S.log.filter(function (l) { return l.d === ds; }).length, hgt = Math.min(48, 6 + n * 6);
      h += "<div class='wd'><div class='col'><i style='height:" + (n ? hgt : 4) + "px' class='" + (n ? "on" : "") + "'></i></div><small>" + ["CN", "T2", "T3", "T4", "T5", "T6", "T7"][new Date(+ds.split("-")[0], +ds.split("-")[1] - 1, +ds.split("-")[2]).getDay()] + "</small></div>";
    }
    h += "</div>";
    view.innerHTML = h;
    var note = $("#note"); if (note) { note.value = m.note || ""; note.addEventListener("blur", function () { S.mood[t] = S.mood[t] || {}; S.mood[t].note = note.value.slice(0, 500); save(); }); }
  }

  function pageTrack(tk) {
    var tr = C.tracks[tk], list = C.steps.filter(function (s) { return s.track === tk; });
    var dn = list.filter(function (s) { return stepStatus(s.id); }).length;
    var hh = "<h1>" + tr.icon + " " + tr.name + "</h1><p class='sub'>" + esc(tr.desc) + " · Đã học " + dn + "/" + list.length + "</p><div class='list'>" + list.map(stepRow).join("") + "</div>";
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
    if (st) h += "<p>Bạn đã đánh dấu: " + chip(st) + ". Có thể đổi lại nếu muốn.</p>"; else h += "<p><b>Học xong rồi?</b> Hãy tự đánh giá, không có đúng sai.</p>";
    h += "<div class='dbtn'><button class='btn' data-done='ok'>✓ Đã hiểu</button><button class='btn ghost' data-done='again'>↻ Cần ôn thêm</button></div>";
    if (st && next) h += "<p class='nx'>Bước tiếp theo gợi ý: <a href='#/step/" + next.id + "'>" + esc(next.title) + "</a></p>";
    if (st) h += "<p class='nx'><a href='#/'>← Về trang chủ</a></p>";
    box.innerHTML = h + "</div>";
  }
  function markStep(id, r) {
    var s = STEPS[id], t = today();
    S.steps[id] = { status: r === "ok" ? "done" : "review", last: t };
    addLog("step", id, r);
    (s.cards || []).forEach(function (c) { if (!S.cards[c.id]) S.cards[c.id] = { box: 1, due: t }; });
    save(); toast(r === "ok" ? "Đã ghi nhận. Giỏi lắm!" : "Đã đánh dấu cần ôn. Bài này sẽ nhắc lại."); renderDone(s);
  }

  /* ---------- buổi học ---------- */
  function pageSessions() {
    var h = "<a class='back' href='#/'>← Trang chủ</a><h1>🗓️ Các buổi học</h1><p class='sub'>Mỗi buổi học trên lớp được tổng hợp thành các bài nhỏ. Bấm để mở lại. <a href='#/bai'>Xem theo bài học</a></p>";
    (C.sessions || []).slice().reverse().forEach(function (se) {
      h += "<h2>" + vnDate(se.date) + " · " + esc(se.title) + "</h2><p class='sub'>" + esc(se.summary) + "</p><div class='list'>" + se.steps.map(function (id) { return STEPS[id] ? stepRow(STEPS[id]) : ""; }).join("") + "</div>";
    });
    view.innerHTML = h;
  }


  /* ---------- theo bài học ---------- */
  function pageLessons() {
    var h = "<a class='back' href='#/'>← Trang chủ</a><h1>📚 Theo bài học</h1><p class='sub'>Các bài nhỏ xếp theo bài học trong sách. <a href='#/bh'>Xem theo buổi học</a></p>";
    var units = Object.keys(C.lessons || {}).reverse(), names = C.baiNames || {};
    units.forEach(function (u) {
      var list = C.steps.filter(function (s) { return String(s.unit) === String(u); });
      if (!list.length) return;
      var dn = list.filter(function (s) { return stepStatus(s.id); }).length;
      h += "<h2>" + esc(C.lessons[u]) + "</h2><p class='sub'>Đã học " + dn + "/" + list.length + " bài nhỏ</p>";
      var bais = {}; list.forEach(function (s) { (bais[s.bai] = bais[s.bai] || []).push(s); });
      Object.keys(bais).sort(function (a, b) { return a - b; }).forEach(function (b) {
        var nm = (names[u] && names[u][b]) || ("Bài " + b);
        h += "<h3>Bài " + b + ": " + esc(nm) + "</h3><div class='list'>" + bais[b].map(stepRow).join("") + "</div>";
      });
    });
    view.innerHTML = h;
  }

  /* ---------- ôn tập ---------- */
  var rv = { mode: "cards" };
  function pageReview() {
    view.innerHTML = "<h1>🔁 Ôn tập</h1><div class='seg'><button class='" + (rv.mode === "cards" ? "on" : "") + "' data-mode='cards'>Thẻ từ</button><button class='" + (rv.mode === "listen" ? "on" : "") + "' data-mode='listen'>Nghe chọn nghĩa</button></div><div id='rvbody'></div>";
    if (rv.mode === "cards") startCards(false); else listenQuiz();
  }
  function cardQueue(more) {
    var R = RHYTHMS[S.rhythm] || RHYTHMS.nhe, ids = dueCards(more ? 5 : R.cards);
    if (more && !ids.length) ids = Object.keys(S.cards).filter(function (id) { return CARDS[id]; }).sort(function (a, b) { return S.cards[a].due < S.cards[b].due ? -1 : 1; }).slice(0, 5);
    return shuffle(ids);
  }
  function startCards(more) {
    var body = $("#rvbody"), q = cardQueue(more);
    if (!Object.keys(S.cards).length) { body.innerHTML = "<div class='card'>Chưa có thẻ nào. Hãy học vài bài nhỏ ở mục <a href='#/do'>Đọc</a>, thẻ sẽ tự xuất hiện ở đây.</div>"; return; }
    if (!q.length) { body.innerHTML = "<div class='card'><p>Hôm nay không còn thẻ cần ôn. Giỏi lắm! 🎉</p><button class='btn ghost' id='more'>Ôn thêm 5 thẻ</button></div>"; $("#more").onclick = function () { startCards(true); }; return; }
    var total = q.length;
    (function show() {
      if (!q.length) { body.innerHTML = "<div class='card'><p>Xong " + total + " thẻ. Hẹn gặp lại nhé! 👏</p><a class='btn' href='#/'>Về trang chủ</a></div>"; return; }
      var id = q[0], c = CARDS[id], revealed = false;
      function draw() {
        var h = "<div class='fc'><small>Còn " + q.length + " thẻ</small><div class='en' style='font-size:34px;color:var(--red);margin:10px 0'>" + esc(c.front) + "</div><button class='btn sm ghost' id='sd'>🔊 Nghe</button> <button class='btn sm ghost' id='sl'>🐢</button>";
        if (!revealed) h += "<p class='sub'>Nhớ cách đọc và nghĩa rồi bấm xem đáp án.</p><button class='btn' id='rev'>Xem đáp án</button>";
        else { h += "<div class='ipa' style='font-size:17px'>" + esc(c.ipa || "") + "</div><div class='vi' style='font-size:16px'>" + esc(c.vi) + "</div>" + "<div class='dbtn' style='justify-content:center'><button class='btn' id='yes'>Đã nhớ</button><button class='btn ghost' id='no'>Chưa nhớ</button></div>"; }
        body.innerHTML = h + "</div>";
        $("#sd").onclick = function () { say(c.say || c.front); }; $("#sl").onclick = function () { say(c.say || c.front, true); };
        if (!revealed) $("#rev").onclick = function () { revealed = true; draw(); }; else { $("#yes").onclick = function () { grade(true); }; $("#no").onclick = function () { grade(false); }; }
      }
      function grade(ok) {
        var st = S.cards[id] || { box: 1, due: today() };
        st.box = ok ? Math.min(6, st.box + 1) : 1; st.due = addDays(today(), ok ? INTERVALS[st.box] || 1 : 0);
        if (ok && st.due === today()) st.due = addDays(today(), 1);
        S.cards[id] = st; addLog("card", id, ok ? "ok" : "again"); save();
        q.shift(); if (!ok && q.indexOf(id) < 0) q.push(id); show();
      }
      draw();
    })();
  }
  function listenQuiz() {
    var body = $("#rvbody"), pool = C.glossary.filter(function (g) { return g.w.indexOf(" ") < 0; });
    var n = 0, right = 0, total = 8, order = shuffle(pool).slice(0, total);
    (function next() {
      if (n >= total) { body.innerHTML = "<div class='card'><p>Bạn nghe đúng <b>" + right + "/" + total + "</b>.</p><button class='btn' id='again'>Chơi lại</button></div>"; $("#again").onclick = listenQuiz; return; }
      var g = order[n], opts = shuffle([g].concat(shuffle(pool.filter(function (x) { return x !== g; })).slice(0, 3)));
      var h = "<div class='qz'><small>Câu " + (n + 1) + "/" + total + "</small><div class='qt'>Nghe từ và chọn nghĩa đúng " + pbtn(g.w) + "</div><div class='ol'>" + opts.map(function (o, i) { return "<button class='o' data-k='" + i + "'>" + esc(o.vi) + "</button>"; }).join("") + "</div><div class='fb'></div></div>";
      body.innerHTML = h; say(g.w);
      var done = false;
      body.querySelectorAll(".o").forEach(function (btn, i) {
        btn.onclick = function () {
          if (done) return; done = true; var ok = opts[i] === g; if (ok) right++;
          body.querySelectorAll(".o").forEach(function (o, j) { if (opts[j] === g) o.classList.add("good"); else if (j === i) o.classList.add("bad"); });
          body.querySelector(".fb").innerHTML = "<b>" + esc(g.w) + "</b> " + esc(g.ipa) + " = " + esc(g.vi) + " <button class='btn sm' id='nx'>Tiếp</button>";
          $("#nx").onclick = function () { n++; next(); };
        };
      });
    })();
  }

  /* ---------- tra từ ---------- */
  function pageDict() {
    var h = "<h1>🔎 Tra từ</h1><p class='sub'>Gõ tiếng Anh hoặc tiếng Việt. Từ trong các bài học hiện ngay; từ khác tra trên mạng.</p><input id='dq' type='search' placeholder='Gõ từ cần tra...' autocomplete='off' autocapitalize='off'><div id='dres'></div>";
    if ((S.words || []).length) h += "<h2>⭐ Từ đã lưu</h2>" + S.words.map(function (w) { var g = GL[w.toLowerCase()] || { w: w, vi: "" }; return wordCard(g, false); }).join("");
    h += "<h2>Tất cả từ trong bài (" + C.glossary.length + ")</h2><div id='all'>" + C.glossary.slice().sort(function (a, b) { return a.w.localeCompare(b.w); }).map(function (g) { return wordCard(g, true); }).join("") + "</div>";
    view.innerHTML = h;
    var q = $("#dq"), res = $("#dres"), tm = null;
    function go() {
      var v = q.value.trim(); if (!v) { res.innerHTML = ""; $("#all").style.display = ""; return; }
      $("#all").style.display = "none";
      var loc = localSearch(v), hh = loc.slice(0, 15).map(function (g) { return wordCard(g, true); }).join("");
      if (/^[A-Za-z][A-Za-z' -]*$/.test(v)) hh += "<div class='card'><button class='ib' data-online=\"" + esc(v) + "\">🌐 Tra \"" + esc(v) + "\" trên mạng</button><div id='onl'></div></div>";
      else if (!loc.length) hh += "<p class='small'>Không thấy. Thử gõ từ tiếng Anh để tra trên mạng.</p>";
      res.innerHTML = hh;
    }
    q.addEventListener("input", function () { clearTimeout(tm); tm = setTimeout(go, 200); });
  }

  /* ---------- cài đặt ---------- */
  function pageSettings() {
    var h = "<a class='back' href='#/'>← Trang chủ</a><h1>⚙️ Cài đặt</h1><h2>Nhịp học</h2><p class='sub'>Chọn nhịp hợp với bạn. Có thể đổi bất cứ lúc nào.</p>";
    Object.keys(RHYTHMS).forEach(function (k) { h += "<label class='rad'><input type='radio' name='rh' value='" + k + "'" + (S.rhythm === k ? " checked" : "") + "> <span><b>" + RHYTHMS[k].name + "</b><small>" + RHYTHMS[k].desc + "</small></span></label>"; });
    h += "<h2>Sao lưu tiến độ</h2><p class='sub'>Tiến độ lưu ngay trên máy này. Muốn chuyển máy, sao chép mã bên dưới và dán vào máy mới.</p><button class='btn ghost' id='exp'>Tạo mã sao lưu</button> <button class='btn ghost' id='imp'>Khôi phục từ mã</button><textarea id='code' rows='4' placeholder='Mã sao lưu hiện ở đây.'></textarea>" +
      "<h2>Xóa tiến độ</h2><button class='btn danger' id='rst'>Xóa toàn bộ tiến độ tiếng Anh trên máy này</button>" +
      "<h2>Giới thiệu</h2><p class='sub'>Âm thanh do máy tạo (giọng Kokoro, giọng Mỹ) và đã kiểm tra bằng máy nhận dạng giọng nói, nhưng vẫn chưa bằng người thật. Tra từ trực tuyến dùng Free Dictionary API và MyMemory (dịch máy, chỉ tham khảo). Chấm nói dùng nhận dạng giọng của trình duyệt (Chrome).</p>";
    view.innerHTML = h;
    view.querySelectorAll("input[name=rh]").forEach(function (r) { r.onchange = function () { S.rhythm = r.value; save(); toast("Đã đổi nhịp học: " + RHYTHMS[r.value].name); }; });
    $("#exp").onclick = function () { $("#code").value = btoa(unescape(encodeURIComponent(JSON.stringify(S)))); $("#code").select(); toast("Đã tạo mã. Hãy sao chép lại."); };
    $("#imp").onclick = function () { try { var o = JSON.parse(decodeURIComponent(escape(atob($("#code").value.trim())))); if (!o || typeof o !== "object" || !o.steps) throw 0; S = Object.assign(defaults(), o); save(); toast("Đã khôi phục tiến độ."); location.hash = "#/"; } catch (e) { toast("Mã không đúng. Hãy kiểm tra lại."); } };
    $("#rst").onclick = function () { if (confirm("Xóa toàn bộ tiến độ tiếng Anh trên máy này? Không thể hoàn tác.")) { S = defaults(); save(); toast("Đã xóa tiến độ."); location.hash = "#/"; } };
  }

  /* ---------- điều hướng ---------- */
  function route() {
    stopAudio(); $("#pop").hidden = true;
    var h = location.hash.replace(/^#\/?/, ""), parts = h.split("/"), p = parts[0] || "";
    var nav = { "": "home", "do": "do", ng: "ng", no: "no", vi: "vi", tu: "tu" };
    var cur = p === "step" ? (STEPS[parts[1]] ? STEPS[parts[1]].track : "home") : (p === "on" || p === "bh" || p === "bai" || p === "cd" ? "home" : nav[p]);
    document.querySelectorAll("#tabs a").forEach(function (a) { a.classList.toggle("on", a.getAttribute("data-t") === cur); });
    if (TRACKS.indexOf(p) >= 0) pageTrack(p);
    else if (p === "step") pageStep(parts[1]);
    else if (p === "on") pageReview();
    else if (p === "tu") pageDict();
    else if (p === "bh") pageSessions();
    else if (p === "bai") pageLessons();
    else if (p === "cd") pageSettings();
    else pageHome();
    window.scrollTo(0, 0);
  }

  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target.closest("[data-say],[data-slow],[data-sayall],[data-done],[data-mood],[data-mode],[data-reveal],[data-readall],[data-toggle-vi],[data-w],[data-s],[data-closepop],[data-online],[data-savew]") : null; if (!t) return;
    if (t.hasAttribute("data-slow")) say(t.getAttribute("data-slow"), true);
    else if (t.hasAttribute("data-sayall")) { try { sayList(JSON.parse(t.getAttribute("data-sayall"))); } catch (x) { } }
    else if (t.hasAttribute("data-reveal")) { t.closest(".qb").classList.toggle("open"); t.textContent = t.closest(".qb").classList.contains("open") ? "Ẩn đáp án" : "Xem đáp án"; }
    else if (t.hasAttribute("data-toggle-vi")) { $("#rd").classList.toggle("showvi"); }
    else if (t.hasAttribute("data-readall")) {
      var rd = $("#rd"), sents = rd.querySelectorAll(".s"), i = 0; stopAudio();
      (function nx() { if (i >= sents.length) { sents.forEach(function (s) { s.classList.remove("on"); }); return; } sents.forEach(function (s) { s.classList.remove("on"); }); var s = sents[i++]; s.classList.add("on"); say(s.getAttribute("data-say"), false, function () { setTimeout(nx, 350); }); })();
    }
    else if (t.hasAttribute("data-w")) { e.stopPropagation(); showPop(t.getAttribute("data-w")); }
    else if (t.hasAttribute("data-s")) { var all = document.querySelectorAll(".rd .s"); all.forEach(function (s) { s.classList.remove("on"); }); t.classList.add("on"); say(t.getAttribute("data-say")); }
    else if (t.hasAttribute("data-say")) say(t.getAttribute("data-say"));
    else if (t.hasAttribute("data-closepop")) $("#pop").hidden = true;
    else if (t.hasAttribute("data-online")) { var tgt = $("#popon") && !$("#pop").hidden ? $("#popon") : ($("#onl") || t.parentNode); onlineLookup(t.getAttribute("data-online"), tgt); }
    else if (t.hasAttribute("data-savew")) { var w = t.getAttribute("data-savew"); if ((S.words || []).indexOf(w) < 0) { S.words.push(w); save(); } toast("Đã lưu từ \"" + w + "\"."); }
    else if (t.hasAttribute("data-done")) { var m = location.hash.match(/step\/(\w+)/); if (m) markStep(m[1], t.getAttribute("data-done")); }
    else if (t.hasAttribute("data-mood")) { var d = today(); S.mood[d] = S.mood[d] || {}; S.mood[d].m = +t.getAttribute("data-mood"); save(); document.querySelectorAll(".mbtn").forEach(function (b) { b.classList.toggle("on", b === t); }); toast("Đã ghi lại cảm nhận hôm nay."); }
    else if (t.hasAttribute("data-mode")) { rv.mode = t.getAttribute("data-mode"); pageReview(); }
  });
  window.addEventListener("hashchange", route);
  if (window.speechSynthesis) { try { speechSynthesis.getVoices(); } catch (e) { } }
  route();
})();
