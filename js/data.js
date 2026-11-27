/* Nội dung Bài 1. Mỗi "bước" là một bài nhỏ khoảng 5 phút. */
window.CONTENT = (function () {
  var A = function (han, py, vi, boi, mp3) { return { han: han, py: py, vi: vi, boi: boi, mp3: mp3 }; };

  var tone4 = [
    A("妈妈", "māma", "mẹ", "Thanh 1: cao, bằng", "ma1"),
    A("麻烦", "máfan", "phiền phức", "Thanh 2: lên thẳng", "ma2"),
    A("马上", "mǎshàng", "ngay lập tức", "Thanh 3: xuống thấp rồi lên", "ma3"),
    A("骂人", "màrén", "chửi người", "Thanh 4: rơi mạnh", "ma4")
  ];

  var steps = [
    /* ================= PHÁT ÂM ================= */
    {
      id: "pa1", track: "pa", title: "Bốn thanh điệu", minutes: 5,
      summary: "Giọng cao bằng, lên, xuống rồi lên, rơi mạnh.",
      blocks: [
        { t: "p", html: "Tiếng Trung có <b>4 thanh điệu</b> và một thanh nhẹ. Cùng một âm, đổi thanh là đổi nghĩa. Hình dung xe chạy trên núi: đường bằng, leo dốc, xuống thung lũng rồi lên, lao dốc xuống." },
        { t: "table", head: ["Thanh", "Hình dung", "Giọng", "Gần dấu", "Ví dụ"], rows: [
          ["1 ā", "đường bằng", "cao, bằng, giữ đều", "không dấu", "mā 妈"],
          ["2 á", "leo dốc", "từ giữa lên thẳng lên cao", "sắc", "má 麻"],
          ["3 ǎ", "xuống rồi lên", "hạ xuống thấp, trầm, rồi nhích lên nhẹ", "hỏi (trầm hơn)", "mǎ 马"],
          ["4 à", "lao dốc", "từ cao rơi nhanh, dứt khoát", "huyền/nặng (gắt hơn)", "mà 骂"]
        ] },
        { t: "audio", title: "Nghe từ đầu mỗi từ: mā – má – mǎ – mà", items: tone4 },
        { t: "tip", html: "<b>Phân biệt thanh 2 và 3:</b> thanh 2 đi lên một mạch. Thanh 3 có chỗ trũng xuống thấp trước khi nhích lên. Tập vẽ đường giọng bằng ngón tay khi đọc." }
      ]
    },
    {
      id: "pa2", track: "pa", title: "Đổi thanh và thanh nhẹ", minutes: 5,
      summary: "你好 đọc là ní hǎo. 不 đọc bù hoặc bú.",
      blocks: [
        { t: "table", head: ["Quy tắc", "Ví dụ"], rows: [
          ["Hai thanh 3 liền nhau: chữ đầu đổi thành thanh 2", "你好 viết nǐ hǎo, đọc <b>ní hǎo</b>"],
          ["不 gốc là bù (thanh 4). Trước thanh 4 thì đọc bú", "不客气 bú kèqi"],
          ["Chữ lặp: chữ sau thành thanh nhẹ (ngắn, nhẹ)", "妈妈 māma"],
          ["Thanh 3 đứng trước chữ khác: chỉ đọc nửa đầu (xuống thấp)", "好吃 hǎochī"]
        ] },
        { t: "audio", title: "Nghe", items: [
          A("你好", "ní hǎo", "xin chào", "ní hảo", "nihao"),
          A("不客气", "bú kèqi", "đừng khách sáo", "bú khưa chi", "bukeqi"),
          A("妈妈", "māma", "mẹ", "ma-ma", "ma1")
        ] },
        { t: "tip", html: "Chỉ cần nhớ ngay <b>你好 đọc ní hǎo</b>. Các quy tắc còn lại sẽ quen dần khi nghe nhiều." }
      ],
      cards: [
        { id: "k_nihao", front: "你好", py: "ní hǎo", vi: "xin chào", boi: "ní hảo", mp3: "nihao" }
      ]
    },
    {
      id: "pa3", track: "pa", title: "Thanh mẫu: b p m f", minutes: 5,
      summary: "Nhóm âm môi. Phân biệt b (nhẹ) và p (bật hơi).",
      blocks: [
        { t: "table", head: ["Âm", "Cách đọc bồi gần đúng", "Ghi chú"], rows: [
          ["b", "pơ (nhẹ)", "như \"p\" trong \"pin\". <b>Không</b> đọc như \"b\" tiếng Việt. Không bật hơi, cổ họng không rung."],
          ["p", "phơ (bật hơi mạnh)", "môi bật ra, phì hơi mạnh"],
          ["m", "mơ", "như \"m\" tiếng Việt"],
          ["f", "phơ", "răng trên chạm môi dưới, giống \"ph\" tiếng Việt"]
        ] },
        { t: "audio", title: "Nghe âm đầu của mỗi từ", items: [
          A("爸爸", "bàba", "bố", "pà-pa", "i_b"),
          A("爬山", "páshān", "leo núi", "pha-san", "i_p"),
          A("妈妈", "māma", "mẹ", "ma-ma", "i_m"),
          A("发现", "fāxiàn", "phát hiện", "pha-xiên", "i_f")
        ] },
        { t: "tip", html: "<b>Thử tờ giấy:</b> đặt tờ giấy mỏng trước miệng. Đọc <b>b</b> thì giấy gần như đứng yên, đọc <b>p</b> thì giấy bay." }
      ]
    },
    {
      id: "pa4", track: "pa", title: "Thanh mẫu: d t n l", minutes: 5,
      summary: "Nhóm đầu lưỡi. d ≈ \"t\" nhẹ, t ≈ \"th\" bật hơi.",
      blocks: [
        { t: "table", head: ["Âm", "Cách đọc bồi gần đúng", "Ghi chú"], rows: [
          ["d", "tơ (nhẹ)", "đầu lưỡi chạm chân răng trên. <b>Không</b> đọc \"đ\" hay \"d\" tiếng Việt. Không bật hơi."],
          ["t", "thơ (bật hơi)", "như d nhưng phì hơi mạnh"],
          ["n", "nơ", "như \"n\" tiếng Việt, hơi đi qua mũi"],
          ["l", "lơ", "như \"l\" tiếng Việt, hơi thoát hai bên lưỡi"]
        ] },
        { t: "audio", title: "Nghe âm đầu của mỗi từ", items: [
          A("大家", "dàjiā", "mọi người", "ta-chia", "i_d"),
          A("他们", "tāmen", "họ", "tha-mân", "i_t"),
          A("哪里", "nǎlǐ", "ở đâu", "nả-lỉ", "i_n"),
          A("垃圾", "lājī", "rác", "la-chi", "i_l")
        ] },
        { t: "tip", html: "Cặp <b>d / t</b> giống cặp b / p: âm đầu nhẹ, âm sau bật hơi mạnh. n và l thì giống tiếng Việt nên không cần luyện nhiều." }
      ]
    },
    {
      id: "pa5", track: "pa", title: "Thanh mẫu: g k h, y, w", minutes: 5,
      summary: "Nhóm cuống lưỡi, và cách viết y, w.",
      blocks: [
        { t: "table", head: ["Âm", "Cách đọc bồi gần đúng", "Ghi chú"], rows: [
          ["g", "cơ (nhẹ)", "cuống lưỡi chạm vòm sau, không bật hơi"],
          ["k", "khơ (bật hơi)", "như g nhưng phì hơi mạnh"],
          ["h", "hơ", "xát ở cổ họng, hơi nặng hơn \"h\" tiếng Việt"],
          ["y, w", "i, u", "không phải thanh mẫu thật, chỉ là cách viết khi âm tiết bắt đầu bằng i hoặc u"]
        ] },
        { t: "audio", title: "Nghe âm đầu của mỗi từ", items: [
          A("哥哥", "gēge", "anh trai", "cơ-cơ", "i_g"),
          A("可以", "kěyǐ", "có thể", "khở-ỉ", "i_k"),
          A("喝水", "hēshuǐ", "uống nước", "hơ-sủy", "i_h"),
          A("衣服", "yīfu", "quần áo", "i-phu", "i_y"),
          A("袜子", "wàzi", "tất", "oa-chư", "i_w")
        ] },
        { t: "tip", html: "Các nhóm còn lại (z c s, zh ch sh r, j q x) sẽ học ở bài sau. Nhóm cong lưỡi zh ch sh r là nhóm khó nhất." }
      ]
    },
    {
      id: "pa6", track: "pa", title: "Vận mẫu đơn: a o e i u ü", minutes: 6,
      summary: "Sáu vần đơn, giữ nguyên khẩu hình, không trượt.",
      blocks: [
        { t: "table", head: ["Vần", "Môi và lưỡi", "Đọc"], rows: [
          ["a", "miệng mở rộng, lưỡi thấp", "a"],
          ["o", "môi tròn, lưỡi hơi cao lùi sau", "ô"],
          ["e", "môi bẹt, lưỡi hơi cao lùi sau", "gần \"ưa\", nhưng là <b>một âm</b>, không trượt"],
          ["i", "môi dẹt, lưỡi cao tiến trước", "i"],
          ["u", "môi tròn, lưỡi cao lùi sau", "u"],
          ["ü", "môi tròn, lưỡi như đang đọc i", "<b>một âm</b>, không đọc \"uy\""]
        ] },
        { t: "audio", title: "Nghe vần trong từ", items: [
          A("阿姨", "āyí", "cô, dì", "a-í", "f_a"),
          A("波浪", "bōlàng", "sóng", "pô-lang", "f_o"),
          A("饿了", "è le", "đói rồi", "ưa lơ", "f_e"),
          A("衣服", "yīfu", "quần áo", "i-phu", "f_i"),
          A("乌龟", "wūguī", "con rùa", "u-quây", "f_u"),
          A("金鱼", "jīnyú", "cá vàng", "chin-ü", "f_v")
        ] },
        { t: "tip", html: "<b>Cách đọc ü:</b> chu môi tròn nhỏ như ngậm ống hút, rồi đọc \"i\" qua đôi môi đó và giữ yên. Âm này cần luyện nhiều lần, nên nhờ thầy cô nghe và sửa." },
        { t: "tip", html: "<b>Phân biệt u và ü:</b> môi cả hai đều tròn. u thì lưỡi lùi sau, ü thì lưỡi ở phía trước như i." }
      ]
    },
    {
      id: "pa7", track: "pa", title: "Vận mẫu kép: ai ei ao ou", minutes: 5,
      summary: "Bốn vần kép, khẩu hình có trượt từ âm này sang âm kia.",
      blocks: [
        { t: "table", head: ["Vần", "Đọc", "Ví dụ"], rows: [
          ["ai", "ai (mở rộng rồi trượt sang i)", "来 lái"],
          ["ei", "ây", "内 nèi"],
          ["ao", "ao", "宝贝 bǎobèi"],
          ["ou", "âu", "狗 gǒu"]
        ] },
        { t: "audio", title: "Nghe vần trong từ", items: [
          A("爱你", "àinǐ", "yêu bạn", "ai-nỉ", "f_ai"),
          A("杯子", "bēizi", "cái cốc", "pây-chư", "f_ei"),
          A("包子", "bāozi", "bánh bao", "pao-chư", "f_ao"),
          A("欧洲", "ōuzhōu", "châu Âu", "âu-châu", "f_ou")
        ] },
        { t: "tip", html: "Vần kép có chuyển khẩu hình (ví dụ a rồi trượt sang i). Khác với vần đơn như e hoặc ü, phải giữ yên." }
      ]
    },
    {
      id: "pa8", track: "pa", title: "Luyện 4 thanh với a, i, u", minutes: 6,
      summary: "Đổi giọng, giữ nguyên vần.",
      blocks: [
        { t: "p", html: "Mỗi hàng giữ nguyên vần, chỉ đổi đường đi của giọng theo thứ tự thanh 1, 2, 3, 4. Nghe âm <b>đầu</b> của mỗi từ, rồi đọc theo." },
        { t: "audio", title: "Hàng a (bā – bá – bǎ – bà)", items: [
          A("八个", "bā ge", "tám cái", "thanh 1", "ba1"),
          A("拔河", "báhé", "kéo co", "thanh 2", "ba2"),
          A("把握", "bǎwò", "nắm chắc", "thanh 3", "ba3"),
          A("爸爸", "bàba", "bố", "thanh 4", "ba4")
        ] },
        { t: "audio", title: "Hàng i (yī – yí – yǐ – yì)", items: [
          A("衣服", "yīfu", "quần áo", "thanh 1", "yi1"),
          A("姨妈", "yímā", "dì", "thanh 2", "yi2"),
          A("椅子", "yǐzi", "cái ghế", "thanh 3", "yi3"),
          A("意思", "yìsi", "ý nghĩa", "thanh 4", "yi4")
        ] },
        { t: "audio", title: "Hàng u (wū – wú – wǔ – wù)", items: [
          A("乌龟", "wūguī", "con rùa", "thanh 1", "wu1"),
          A("无论", "wúlùn", "dù cho", "thanh 2", "wu2"),
          A("五个", "wǔ ge", "năm cái", "thanh 3", "wu3"),
          A("物品", "wùpǐn", "vật phẩm", "thanh 4", "wu4")
        ] },
        { t: "tip", html: "Sau khi học xong bước này, vào mục <b>Ôn tập</b> chọn \"Nghe và chọn thanh\" để thử tai của bạn." }
      ]
    },

    /* ================= VIẾT CHỮ ================= */
    {
      id: "vi1", track: "vi", title: "Tám nét cơ bản và quy tắc viết", minutes: 6,
      summary: "Các nét ngang, sổ, chấm, hất, phẩy, mác, gập, móc.",
      blocks: [
        { t: "table", head: ["Nét", "Tiếng Trung", "Hình", "Cách viết"], rows: [
          ["Ngang", "横 héng", "一", "trái sang phải"],
          ["Sổ", "竖 shù", "丨", "trên xuống dưới"],
          ["Chấm", "点 diǎn", "丶", "chấm ngắn, chếch xuống"],
          ["Hất", "提 tí", "↗", "chếch lên từ dưới trái"],
          ["Phẩy", "撇 piě", "丿", "chếch xuống bên trái"],
          ["Mác", "捺 nà", "乀", "chếch xuống bên phải, cuối bẹt"],
          ["Gập", "折 zhé", "㇇", "nét đổi hướng"],
          ["Móc", "钩 gōu", "亅", "nét có móc ở cuối"]
        ] },
        { t: "p", html: "Chữ <b>永</b> (yǒng) chứa đủ 8 nét cơ bản nên thường dùng làm chữ mẫu. Bấm để xem cách viết:" },
        { t: "writer", chars: ["永"] },
        { t: "table", head: ["Quy tắc thứ tự nét", "Ví dụ"], rows: [
          ["Trên trước, dưới sau", "二, 五"],
          ["Trái trước, phải sau", "你, 好"],
          ["Ngang trước, sổ sau", "十"],
          ["Phẩy trước, mác sau", "八, 大"],
          ["Giữa trước, hai bên sau", "小, 水"],
          ["Ngoài trước, trong sau", "月"],
          ["Vào nhà xong mới đóng cửa", "口, 回, 国"],
          ["Sổ xuyên giữa viết sau cùng", "中"]
        ] }
      ]
    },
    {
      id: "vi2", track: "vi", title: "Chữ 1 đến 3 nét: 一 八 大", minutes: 5,
      summary: "Ngang, phẩy và mác.",
      blocks: [
        { t: "writer", chars: ["一", "八", "大"] },
        { t: "tip", html: "<b>大</b>: ngang → phẩy → mác. Nhớ \"phẩy trước, mác sau\"." }
      ],
      cards: [
        { id: "k_yi", front: "一", py: "yī", vi: "số 1", boi: "i", say: "一", ctx: { han: "一起", py: "yìqǐ", mp3: "c_yiqi" } },
        { id: "k_ba", front: "八", py: "bā", vi: "số 8", boi: "pa", say: "八", ctx: { han: "八个", py: "bā ge", mp3: "ba1" } },
        { id: "k_da", front: "大", py: "dà", vi: "to, lớn", boi: "ta", say: "大", ctx: { han: "大家", py: "dàjiā", mp3: "c_dajia" } }
      ]
    },
    {
      id: "vi3", track: "vi", title: "Chữ 3 nét: 口 女 马", minutes: 5,
      summary: "Đóng cửa cuối cùng, nét gập.",
      blocks: [
        { t: "writer", chars: ["口", "女", "马"] },
        { t: "tip", html: "<b>口</b>: sổ trái → ngang gập sổ phải → ngang đáy (\"đóng cửa\" viết sau cùng)." }
      ],
      cards: [
        { id: "k_kou", front: "口", py: "kǒu", vi: "miệng", boi: "khỏu", say: "口", ctx: { han: "一口", py: "yì kǒu", mp3: "c_yikou" } },
        { id: "k_nv", front: "女", py: "nǚ", vi: "nữ", boi: "n + ü", say: "女", ctx: { han: "女生", py: "nǚshēng", mp3: "c_nvsheng" } },
        { id: "k_ma", front: "马", py: "mǎ", vi: "ngựa", boi: "mả", say: "马", ctx: { han: "马上", py: "mǎshàng", mp3: "ma3" } }
      ]
    },
    {
      id: "vi4", track: "vi", title: "Chữ 4 đến 5 nét: 不 五 白", minutes: 5,
      summary: "Ngang, phẩy, sổ và các nét gập.",
      blocks: [
        { t: "writer", chars: ["不", "五", "白"] },
        { t: "tip", html: "<b>不</b> gốc là bù (thanh 4). Trước thanh 4 thì đọc bú." }
      ],
      cards: [
        { id: "k_bu", front: "不", py: "bù / bú", vi: "không", boi: "pu", say: "不", ctx: { han: "不是", py: "bú shì", mp3: "c_bushi" } },
        { id: "k_wu", front: "五", py: "wǔ", vi: "số 5", boi: "ủ", say: "五", ctx: { han: "五个", py: "wǔ ge", mp3: "wu3" } },
        { id: "k_bai", front: "白", py: "bái", vi: "trắng", boi: "pái", say: "白", ctx: { han: "白马", py: "bái mǎ", mp3: "c_baima" } }
      ]
    },
    {
      id: "vi5", track: "vi", title: "Chữ nhiều nét: 好 你 我", minutes: 6,
      summary: "Chữ ghép: 女+子, 亻+尔.",
      blocks: [
        { t: "writer", chars: ["好", "你", "我"] },
        { t: "tip", html: "<b>好</b> = 女 + 子 (viết 女 trước). <b>你</b> = 亻 (bộ nhân đứng) + 尔: viết bộ bên trái trước, rồi phần bên phải." }
      ],
      cards: [
        { id: "k_hao", front: "好", py: "hǎo", vi: "tốt, khỏe", boi: "hảo", say: "好", ctx: { han: "好吃", py: "hǎochī", mp3: "c_haochi" } },
        { id: "k_ni", front: "你", py: "nǐ", vi: "bạn", boi: "nỉ", say: "你", ctx: { han: "你们", py: "nǐmen", mp3: "c_nimen" } },
        { id: "k_wo", front: "我", py: "wǒ", vi: "tôi", boi: "ủa", say: "我", ctx: { han: "我们", py: "wǒmen", mp3: "c_women" } }
      ]
    },

    /* ================= GIAO TIẾP ================= */
    {
      id: "gt1", track: "gt", title: "Chào hỏi: 你好, 您好, 老师好", minutes: 5,
      summary: "Câu chào đầu tiên.",
      blocks: [
        { t: "dialog", title: "Bài đọc", lines: [
          { who: "A", han: "你好！", py: "Nǐ hǎo!", vi: "Xin chào!", mp3: "nihao" },
          { who: "B", han: "你好！", py: "Nǐ hǎo!", vi: "Xin chào!", mp3: "nihao" }
        ] },
        { t: "audio", title: "Các cách chào", items: [
          A("你好", "ní hǎo", "xin chào", "ní hảo", "nihao"),
          A("你们好", "nǐmen hǎo", "chào các bạn", "ní mân hảo", "nimenhao"),
          A("您好", "nín hǎo", "chào ông/bà/thầy/cô (kính trọng)", "nín hảo", "ninhao"),
          A("老师好", "lǎoshī hǎo", "em chào thầy/cô", "láo sư hảo", "laoshihao")
        ] },
        { t: "tip", html: "你好 dùng được mọi lúc trong ngày. Với thầy cô, người lớn tuổi thì dùng <b>您好</b> hoặc <b>老师好</b>. Nhớ đọc 你好 là <b>ní hǎo</b>." }
      ],
      cards: [
        { id: "k_nimen", front: "你们好", py: "nǐmen hǎo", vi: "chào các bạn", boi: "ní mân hảo", mp3: "nimenhao" },
        { id: "k_nin", front: "您好", py: "nín hǎo", vi: "chào (kính trọng)", boi: "nín hảo", mp3: "ninhao" },
        { id: "k_laoshi", front: "老师好", py: "lǎoshī hǎo", vi: "em chào thầy/cô", boi: "láo sư hảo", mp3: "laoshihao" }
      ]
    },
    {
      id: "gt2", track: "gt", title: "Cảm ơn, xin lỗi, tạm biệt", minutes: 5,
      summary: "Năm câu lịch sự dùng hằng ngày.",
      blocks: [
        { t: "audio", title: "Nghe và đọc theo", items: [
          A("谢谢", "xièxie", "cảm ơn", "xiê xiê", "xiexie"),
          A("不客气", "bú kèqi", "đừng khách sáo", "bú khưa chi", "bukeqi"),
          A("对不起", "duìbuqǐ", "xin lỗi", "tuây bu chỉ", "duibuqi"),
          A("没关系", "méi guānxi", "không sao", "mấy quan xi", "meiguanxi"),
          A("再见", "zàijiàn", "tạm biệt", "chai chiên", "zaijian")
        ] },
        { t: "dialog", title: "Hội thoại mẫu", lines: [
          { who: "A", han: "谢谢！", py: "Xièxie!", vi: "Cảm ơn!", mp3: "xiexie" },
          { who: "B", han: "不客气。", py: "Bú kèqi.", vi: "Đừng khách sáo.", mp3: "bukeqi" },
          { who: "A", han: "对不起！", py: "Duìbuqǐ!", vi: "Xin lỗi!", mp3: "duibuqi" },
          { who: "B", han: "没关系。", py: "Méi guānxi.", vi: "Không sao.", mp3: "meiguanxi" }
        ] }
      ],
      cards: [
        { id: "k_xie", front: "谢谢", py: "xièxie", vi: "cảm ơn", boi: "xiê xiê", mp3: "xiexie" },
        { id: "k_buke", front: "不客气", py: "bú kèqi", vi: "đừng khách sáo", boi: "bú khưa chi", mp3: "bukeqi" },
        { id: "k_dui", front: "对不起", py: "duìbuqǐ", vi: "xin lỗi", boi: "tuây bu chỉ", mp3: "duibuqi" },
        { id: "k_mei", front: "没关系", py: "méi guānxi", vi: "không sao", boi: "mấy quan xi", mp3: "meiguanxi" },
        { id: "k_zai", front: "再见", py: "zàijiàn", vi: "tạm biệt", boi: "chai chiên", mp3: "zaijian" }
      ]
    },
    {
      id: "gt3", track: "gt", title: "Tự giới thiệu bản thân", minutes: 7,
      summary: "Giới thiệu tên, quốc tịch, nghề và việc học tiếng Trung.",
      blocks: [
        { t: "dialog", title: "Bài giới thiệu mẫu", lines: [
          { who: "", han: "大家好！", py: "Dàjiā hǎo!", vi: "Chào mọi người!", mp3: "dajiahao" },
          { who: "", han: "我叫小明。", py: "Wǒ jiào Xiǎo Míng.", vi: "Tôi tên là Tiểu Minh. (Thay bằng tên của bạn)", mp3: "wojiao" },
          { who: "", han: "我是越南人。", py: "Wǒ shì Yuènán rén.", vi: "Tôi là người Việt Nam.", mp3: "woshi_vn" },
          { who: "", han: "我是学生。", py: "Wǒ shì xuésheng.", vi: "Tôi là học sinh.", mp3: "woshi_xs" },
          { who: "", han: "我在学习汉语。", py: "Wǒ zài xuéxí Hànyǔ.", vi: "Tôi đang học tiếng Trung.", mp3: "wozai" },
          { who: "", han: "我的汉语不太好。", py: "Wǒ de Hànyǔ bú tài hǎo.", vi: "Tiếng Trung của tôi chưa tốt lắm.", mp3: "hanyu_bu" },
          { who: "", han: "请多关照！", py: "Qǐng duō guānzhào!", vi: "Mong được giúp đỡ nhiều!", mp3: "qing" }
        ] },
        { t: "tip", html: "<b>我叫 (wǒ jiào)</b> đọc bồi \"ủa chiào\": wǒ chỉ đọc nửa thanh 3 vì đứng trước thanh 4, jiào rơi mạnh. Sau 我叫, bạn điền tên mình (có thể đọc bằng pinyin hoặc nhờ thầy cô ghi chữ Hán)." },
        { t: "tip", html: "Trong bài này có một số từ mới (学生, 学习, 汉语...). Bạn chưa cần nhớ hết, chỉ cần nghe và bắt chước cả câu." }
      ],
      cards: [
        { id: "k_dajia", front: "大家好", py: "Dàjiā hǎo", vi: "chào mọi người", boi: "ta-chia hảo", mp3: "dajiahao" },
        { id: "k_wojiao", front: "我叫…", py: "Wǒ jiào…", vi: "tôi tên là…", boi: "ủa chiào…", mp3: "wojiao" },
        { id: "k_wovn", front: "我是越南人", py: "Wǒ shì Yuènán rén", vi: "tôi là người Việt Nam", boi: "ủa sừ duê-nán rấn", mp3: "woshi_vn" },
        { id: "k_woxs", front: "我是学生", py: "Wǒ shì xuésheng", vi: "tôi là học sinh", boi: "ủa sừ xuế-sâng", mp3: "woshi_xs" }
      ]
    }
  ];

  /* Ngân hàng câu hỏi "Nghe và chọn thanh": thanh của chữ ĐẦU TIÊN */
  var toneBank = [
    { mp3: "ma1", tone: 1, han: "妈妈", py: "māma" }, { mp3: "ma2", tone: 2, han: "麻烦", py: "máfan" },
    { mp3: "ma3", tone: 3, han: "马上", py: "mǎshàng" }, { mp3: "ma4", tone: 4, han: "骂人", py: "màrén" },
    { mp3: "ba1", tone: 1, han: "八个", py: "bā ge" }, { mp3: "ba2", tone: 2, han: "拔河", py: "báhé" },
    { mp3: "ba3", tone: 3, han: "把握", py: "bǎwò" }, { mp3: "ba4", tone: 4, han: "爸爸", py: "bàba" },
    { mp3: "yi1", tone: 1, han: "衣服", py: "yīfu" }, { mp3: "yi2", tone: 2, han: "姨妈", py: "yímā" },
    { mp3: "yi3", tone: 3, han: "椅子", py: "yǐzi" }, { mp3: "yi4", tone: 4, han: "意思", py: "yìsi" },
    { mp3: "wu1", tone: 1, han: "乌龟", py: "wūguī" }, { mp3: "wu2", tone: 2, han: "无论", py: "wúlùn" },
    { mp3: "wu3", tone: 3, han: "五个", py: "wǔ ge" }, { mp3: "wu4", tone: 4, han: "物品", py: "wùpǐn" }
  ];

  /* Thông tin từng chữ cho phần Viết chữ */
  var chars = {
    "永": { py: "yǒng", vi: "vĩnh viễn (chữ mẫu 8 nét)", n: 5, order: "chấm → ngang gập móc → hất → phẩy → mác" },
    "一": { py: "yī", vi: "số 1", n: 1, order: "một nét ngang, từ trái sang phải" },
    "八": { py: "bā", vi: "số 8", n: 2, order: "phẩy → mác" },
    "大": { py: "dà", vi: "to, lớn", n: 3, order: "ngang → phẩy → mác" },
    "口": { py: "kǒu", vi: "miệng", n: 3, order: "sổ trái → ngang gập sổ → ngang đáy" },
    "女": { py: "nǚ", vi: "nữ", n: 3, order: "phẩy chấm → phẩy → ngang" },
    "马": { py: "mǎ", vi: "ngựa", n: 3, order: "ngang gập → sổ gập móc → ngang cuối" },
    "不": { py: "bù / bú", vi: "không", n: 4, order: "ngang → phẩy → sổ → chấm" },
    "五": { py: "wǔ", vi: "số 5", n: 4, order: "ngang → sổ → ngang gập → ngang đáy" },
    "白": { py: "bái", vi: "trắng", n: 5, order: "phẩy → sổ → ngang gập → ngang → ngang đáy" },
    "好": { py: "hǎo", vi: "tốt, khỏe", n: 6, order: "viết 女 trước (3 nét), rồi 子 (3 nét)" },
    "你": { py: "nǐ", vi: "bạn", n: 7, order: "bộ 亻 (phẩy, sổ), rồi 尔 (phẩy, ngang phẩy, sổ móc, phẩy, chấm)" },
    "我": { py: "wǒ", vi: "tôi", n: 7, order: "phẩy → ngang → sổ móc → hất → mác móc → phẩy → chấm" }
  };

  var tracks = {
    pa: { name: "Phát âm", icon: "🔊", desc: "Thanh điệu, thanh mẫu, vận mẫu. Có nghe mẫu." },
    vi: { name: "Viết chữ", icon: "✍️", desc: "Nét cơ bản và thứ tự nét từng chữ. Tự viết thử." },
    gt: { name: "Giao tiếp", icon: "💬", desc: "Câu chào và tự giới thiệu đơn giản." }
  };

  return { title: "Bài 1 – 你好 (Xin chào)", steps: steps, toneBank: toneBank, chars: chars, tracks: tracks };
})();
