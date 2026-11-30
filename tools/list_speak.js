/* In ra danh sách câu cần tạo âm thanh: node tools/list_speak.js > /tmp/speak.json */
var fs = require("fs"), vm = require("vm"), path = require("path");
var root = path.join(__dirname, "..", "en", "js");
var ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, "speak.js"), "utf8"), ctx);
vm.runInContext(fs.readFileSync(path.join(root, "data.js"), "utf8"), ctx);
var S = ctx.window.SPEAK, C = ctx.window.CONTENT;
var list = S.collect(C).map(function (t) { return { text: t, file: S.file(t) }; });
console.log(JSON.stringify(list));
