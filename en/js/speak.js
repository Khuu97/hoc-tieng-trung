/* Dùng chung cho web và công cụ tạo âm thanh: tên file mp3 của một câu = slug + mã băm của chính câu đó. */
(function () {
  "use strict";
  function norm(t) { return String(t).replace(/\s+/g, " ").trim(); }
  function hash(s) { var h = 5381; for (var i = 0; i < s.length; i++) { h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; } return h.toString(36); }
  function slug(t) { return norm(t).toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 40); }
  function file(t) { t = norm(t); return slug(t) + "_" + hash(t) + ".mp3"; }
  /* gom mọi câu cần đọc trong nội dung */
  function collect(C) {
    var out = {};
    function add(t) { if (t) out[norm(t)] = 1; }
    (C.steps || []).forEach(function (s) {
      (s.blocks || []).forEach(function (b) {
        (b.items || []).forEach(function (it) {
          if (b.t === "vocab") { add(it.say || it.w); add(it.ex); }
          else if (b.t === "lines") add(it.say || it.en);
          else if (b.t === "qa") { add(it.qsay || it.q); add(it.asay || it.a); }
          else if (b.t === "quiz") { if (it.listen) add(it.say || it.q); }
          else if (b.t === "dict") add(it.say);
          else if (b.t === "shadow") { add(it.say || it.en); if (it.q) add(it.qsay || it.q); }
          else if (b.t === "typein") { if (it.say) add(it.say); }
        });
        if (b.t === "reading") (b.sents || []).forEach(function (x) { add(x.say || x.en); });
        if (b.t === "write" && b.model) add(b.model);
      });
      (s.cards || []).forEach(function (c) { add(c.say || c.front); });
    });
    (C.glossary || []).forEach(function (g) { add(g.w); });
    return Object.keys(out);
  }
  var api = { norm: norm, hash: hash, slug: slug, file: file, collect: collect };
  if (typeof window !== "undefined") window.SPEAK = api;
  if (typeof module !== "undefined") module.exports = api;
})();
