/* Nội dung Bài 1. Mỗi "bước" là một bài nhỏ khoảng 5 phút. */
window.CONTENT = (function () {
  /* Bài trên lớp theo buổi: thêm { title, steps: ["id bước", ...] } khi có slide. */
  var sessions = [{ title: "Buổi 1", steps: [] }];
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
      id: "pa0", track: "pa", title: "Tiếng Hán gồm những gì?", minutes: 4,
      summary: "Ngữ âm (thanh mẫu, vận mẫu, thanh điệu) và chữ viết (giản thể, phồn thể).",
      blocks: [
        { t: "table", head: ["Phần", "Gồm", "Giống gì trong tiếng Việt"], rows: [
          ["<b>Ngữ âm</b> (cách đọc)", "<b>Thanh mẫu</b> (21 phụ âm đầu), <b>vận mẫu</b> (36 vần), <b>thanh điệu</b> (4 thanh + thanh nhẹ)", "phụ âm đầu + vần + dấu"],
          ["<b>Chữ viết</b>", "<b>Giản thể</b> 妈妈 (Trung Quốc đại lục, Singapore), <b>phồn thể</b> 媽媽 (Đài Loan, Hồng Kông, Ma Cao)", "cách đọc không đổi, chỉ khác cách viết"]
        ] },
        { t: "p", html: "Ví dụ ghép âm: <b>nǐ</b> = n (thanh mẫu) + i (vận mẫu) + thanh 3. <b>hǎo</b> = h + ao + thanh 3." },
        { t: "audio", title: "Nghe", items: [
          A("你好", "nǐ hǎo", "xin chào", "ní hảo", "nihao"),
          A("妈妈", "māma", "mẹ", "ma-ma", "mama")
        ] },
        { t: "tip", html: "Trang này học chữ <b>giản thể</b>, loại đang dùng phổ biến nhất." }
      ]
    },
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
          A("哪里", "nǎlǐ", "ở đâu", "ná-lỉ", "i_n"),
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
          A("可以", "kěyǐ", "có thể", "khớ-ỉ", "i_k"),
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
          A("绿色", "lǜsè", "màu xanh lá", "l + ü, sưa", "f_v")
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
          A("来了", "lái le", "đến rồi", "lái lơ", "f_ai"),
          A("内容", "nèiróng", "nội dung", "nây-rúng", "f_ei"),
          A("宝贝", "bǎobèi", "bảo bối", "pảo-pây", "f_ao"),
          A("小狗", "xiǎogǒu", "con chó nhỏ", "xiáo-cẩu", "f_ou")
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
          A("移动", "yídòng", "di chuyển", "thanh 2", "yi2"),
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
      id: "pa9", track: "pa", title: "Thanh mẫu: z c s", minutes: 5,
      summary: "Nhóm đầu lưỡi trước. Phân biệt z (nhẹ) và c (bật hơi).",
      blocks: [
        { t: "table", head: ["Âm", "Cách đọc bồi gần đúng", "Ghi chú"], rows: [
          ["z", "tz (nhẹ)", "đầu lưỡi chạm sau răng trên, không bật hơi"],
          ["c", "ts (bật hơi mạnh)", "như z nhưng phì hơi mạnh"],
          ["s", "s", "đầu lưỡi gần răng, hơi xát ra"]
        ] },
        { t: "audio", title: "Nghe âm đầu của mỗi từ", items: [
          A("自己", "zìjǐ", "bản thân", "tzư-chỉ", "i_z"),
          A("草莓", "cǎoméi", "dâu tây", "tsảo-mấy", "i_c"),
          A("四个", "sì ge", "bốn cái", "sư-cơ", "i_s")
        ] },
        { t: "tip", html: "Sau z c s, chữ <b>i</b> không đọc là \"i\" mà đọc gần như <b>\"ư\"</b>: zì ≈ tzư, sì ≈ sư." }
      ]
    },
    {
      id: "pa10", track: "pa", title: "Thanh mẫu cong lưỡi: zh ch sh r", minutes: 6,
      summary: "Nhóm khó nhất: uốn đầu lưỡi lên vòm miệng.",
      blocks: [
        { t: "p", html: "Uốn đầu lưỡi lên chạm (hoặc gần) vòm miệng phía trên, sau chân răng." },
        { t: "table", head: ["Âm", "Cách đọc bồi gần đúng", "Ghi chú"], rows: [
          ["zh", "chơ (nhẹ)", "lưỡi cong, không bật hơi"],
          ["ch", "chơ (bật hơi)", "lưỡi cong, phì hơi mạnh"],
          ["sh", "sơ", "lưỡi cong, hơi xát ra"],
          ["r", "rơ (nhẹ)", "lưỡi cong, gần \"r\" nhẹ, không rung"]
        ] },
        { t: "audio", title: "Nghe âm đầu của mỗi từ", items: [
          A("知道", "zhīdào", "biết", "chư-tao", "i_zh"),
          A("吃饭", "chīfàn", "ăn cơm", "chư-phan", "i_ch"),
          A("是的", "shì de", "đúng vậy", "sừ-tơ", "i_sh"),
          A("热水", "rèshuǐ", "nước nóng", "rưa-sủây", "i_r")
        ] },
        { t: "tip", html: "Sau zh ch sh r, chữ <b>i</b> cũng đọc gần như <b>\"ư\"</b> với lưỡi cong: shì ≈ sư, chī ≈ chư." }
      ]
    },
    {
      id: "pa11", track: "pa", title: "Thanh mẫu: j q x", minutes: 5,
      summary: "Nhóm mặt lưỡi. Luôn đi với i hoặc ü.",
      blocks: [
        { t: "table", head: ["Âm", "Cách đọc bồi gần đúng", "Ghi chú"], rows: [
          ["j", "chi (nhẹ)", "mặt lưỡi áp vòm miệng, không bật hơi"],
          ["q", "chi (bật hơi mạnh)", "như j nhưng phì hơi mạnh"],
          ["x", "xi (nhẹ)", "môi bẹt, hơi xát ra"]
        ] },
        { t: "audio", title: "Nghe âm đầu của mỗi từ", items: [
          A("家人", "jiārén", "người nhà", "chia-rấn", "i_j"),
          A("七个", "qī ge", "bảy cái", "chi-cơ", "i_q"),
          A("西瓜", "xīguā", "dưa hấu", "xi-qua", "i_x")
        ] },
        { t: "tip", html: "<b>Sáu cặp bật hơi</b> đã học đủ: b/p, d/t, g/k, z/c, zh/ch, j/q. Âm đầu nhẹ, âm sau bật hơi. Thử đặt tờ giấy trước miệng: âm bật hơi làm giấy bay." }
      ]
    },
    {
      id: "pa12", track: "pa", title: "Vận mẫu kép với i, u, ü", minutes: 6,
      summary: "ia ie iao iu, ua uo uai ui, üe.",
      blocks: [
        { t: "table", head: ["Vần", "Đọc", "Ví dụ"], rows: [
          ["ia, ie, iao, iu", "ia, iê, iao, iêu", "家 jiā, 铁 tiě, 小 xiǎo, 球 qiú"],
          ["ua, uo, uai, ui", "oa, ua, oai, uây", "花 huā, 活 huó, 怪 guài, 回 huí"],
          ["üe", "ü + ê (liền một hơi)", "月 yuè"]
        ] },
        { t: "audio", title: "Nghe vần trong từ", items: [
          A("铁路", "tiělù", "đường sắt", "thiể-lu", "f_ie"),
          A("小猫", "xiǎomāo", "mèo con", "xiảo-mao", "f_iao"),
          A("球场", "qiúchǎng", "sân bóng", "chiếu-chảng", "f_iu"),
          A("花园", "huāyuán", "vườn hoa", "hoa-yüén", "f_ua"),
          A("活动", "huódòng", "hoạt động", "húa-tung", "f_uo"),
          A("怪物", "guàiwu", "quái vật", "quai-u", "f_uai"),
          A("回家", "huíjiā", "về nhà", "huấy-chia", "f_ui"),
          A("月亮", "yuèliang", "mặt trăng", "yüê-liang", "f_ve")
        ] },
        { t: "tip", html: "<b>iu</b> thật ra là iou viết gọn, <b>ui</b> là uei viết gọn. Vì vậy iu đọc gần \"iêu\", ui đọc gần \"uây\"." }
      ]
    },
    {
      id: "pa13", track: "pa", title: "Vận mẫu mũi: an en ang eng ong", minutes: 5,
      summary: "Phân biệt đuôi -n và -ng.",
      blocks: [
        { t: "table", head: ["Vần", "Đọc", "Ví dụ"], rows: [
          ["an, ang", "an, ang", "按 àn, 当 dāng"],
          ["en, eng", "ân, âng", "门 mén, 疼 téng"],
          ["ong", "ung", "东 dōng"]
        ] },
        { t: "audio", title: "Nghe vần trong từ", items: [
          A("按时", "ànshí", "đúng giờ", "an-sứ", "f_an"),
          A("当然", "dāngrán", "đương nhiên", "tang-rán", "f_ang"),
          A("门口", "ménkǒu", "cửa ra vào", "mấn-khẩu", "f_en"),
          A("疼痛", "téngtòng", "đau nhức", "thấng-thung", "f_eng"),
          A("东方", "dōngfāng", "phương đông", "tung-phang", "f_ong")
        ] },
        { t: "tip", html: "Tiếng Việt cũng có cặp an/ang nên bạn có lợi thế. Với <b>-n</b> đầu lưỡi chạm răng trên, với <b>-ng</b> miệng để mở, cuống lưỡi nâng lên." }
      ]
    },
    {
      id: "pa14", track: "pa", title: "Vận mẫu mũi với i, u, ü", minutes: 6,
      summary: "ian in iang ing iong, uan un uang, üan ün.",
      blocks: [
        { t: "table", head: ["Vần", "Đọc", "Ví dụ"], rows: [
          ["ian, in, iang, ing, iong", "iên, in, iang, inh, iung", "间 jiān, 今 jīn, 江 jiāng, 听 tīng, 雄 xióng"],
          ["uan, un, uang", "oan, uân, oang", "关 guān, 婚 hūn, 光 guāng"],
          ["üan, ün", "ü + an, ü + n", "权 quán, 俊 jùn"]
        ] },
        { t: "audio", title: "Nghe vần trong từ", items: [
          A("时间", "shíjiān", "thời gian", "sứ-chiên", "f_ian"),
          A("今天", "jīntiān", "hôm nay", "chin-thiên", "f_in"),
          A("江水", "jiāngshuǐ", "nước sông", "chiang-sủây", "f_iang"),
          A("听说", "tīngshuō", "nghe nói", "thinh-sua", "f_ing"),
          A("英雄", "yīngxióng", "anh hùng", "inh-xiúng", "f_iong"),
          A("关门", "guānmén", "đóng cửa", "quan-mấn", "f_uan"),
          A("婚礼", "hūnlǐ", "đám cưới", "huân-lỉ", "f_un"),
          A("光明", "guāngmíng", "ánh sáng", "quang-mính", "f_uang"),
          A("权利", "quánlì", "quyền lợi", "chüén-li", "f_van"),
          A("英俊", "yīngjùn", "đẹp trai", "inh-chün", "f_vn")
        ] },
        { t: "tip", html: "Sau j q x y, chữ u thật ra là <b>ü</b>: quán, jūn, yuán đều đọc với môi tròn của ü. Học xong bài này là bạn đã đi hết <b>36 vận mẫu</b>." }
      ]
    },
    {
      id: "pa15", track: "pa", title: "Ôn: các quy tắc đổi thanh", minutes: 5,
      summary: "Hai thanh 3, chữ 不, nửa thanh 3, chữ lặp.",
      blocks: [
        { t: "table", head: ["Quy tắc", "Ví dụ"], rows: [
          ["<b>Hai thanh 3 liền nhau</b>: chữ đầu đổi thành thanh 2", "你好 viết nǐ hǎo, đọc <b>ní hǎo</b>"],
          ["<b>不</b> gốc là bù (thanh 4). Đứng trước thanh 4 thì đọc <b>bú</b>", "不是 bú shì, 不客气 bú kèqi"],
          ["<b>Thanh 3 đứng trước chữ khác</b>: chỉ đọc nửa đầu (xuống thấp, không nhích lên)", "好吃 hǎochī, 我们 wǒmen"],
          ["<b>Chữ lặp</b>: chữ sau thành thanh nhẹ", "妈妈 māma, 弟弟 dìdi"]
        ] },
        { t: "audio", title: "Nghe và đọc theo", items: [
          A("你好", "ní hǎo", "xin chào", "ní hảo", "nihao"),
          A("不是", "bú shì", "không phải", "pú sư", "c_bushi"),
          A("好吃", "hǎochī", "ngon", "hảo-chư", "c_haochi"),
          A("弟弟", "dìdi", "em trai", "ti-tơ", "didi")
        ] }
      ]
    },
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
      id: "vi6", track: "vi", title: "Cấu tạo chữ 你", minutes: 4,
      summary: "你 = bộ nhân đứng 亻 + 尔. Phân biệt 你, 您, 你们.",
      blocks: [
        { t: "p", html: "<span style='font-size:22px'>你 = 亻 + 尔</span>: bộ <b>nhân đứng</b> (chỉ người) + chữ <b>ěr</b> (Hán Việt: nhĩ) gợi âm." },
        { t: "table", head: ["Chữ", "Pinyin", "Dùng khi"], rows: [
          ["你", "nǐ", "bạn, anh, chị... (ngôi 2 số ít)"],
          ["您", "nín", "người cần kính trọng (thầy cô, người lớn tuổi)"],
          ["你们", "nǐmen", "các bạn (số nhiều)"]
        ] },
        { t: "writer", chars: ["你"] },
        { t: "tip", html: "Nhiều chữ có bộ 亻 đều liên quan đến người, ví dụ 他 tā (anh ấy), 们 men (đuôi số nhiều chỉ người)." }
      ]
    },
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
          A("老师好", "lǎoshī hǎo", "em chào thầy/cô", "lảo sư hảo", "laoshihao")
        ] },
        { t: "tip", html: "你好 dùng được mọi lúc trong ngày. Với thầy cô, người lớn tuổi thì dùng <b>您好</b> hoặc <b>老师好</b>. Nhớ đọc 你好 là <b>ní hǎo</b>." }
      ],
      cards: [
        { id: "k_nimen", front: "你们好", py: "nǐmen hǎo", vi: "chào các bạn", boi: "ní mân hảo", mp3: "nimenhao" },
        { id: "k_nin", front: "您好", py: "nín hǎo", vi: "chào (kính trọng)", boi: "nín hảo", mp3: "ninhao" },
        { id: "k_laoshi", front: "老师好", py: "lǎoshī hǎo", vi: "em chào thầy/cô", boi: "lảo sư hảo", mp3: "laoshihao" }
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
          { who: "", han: "我叫小明。", py: "Wǒ jiào Xiǎo Míng.", vi: "Tôi tên là Tiểu Minh. (Thay bằng tên của bạn)", boi: "ủa chiào xiảo mính", mp3: "wojiao" },
          { who: "", han: "我是越南人。", py: "Wǒ shì Yuènán rén.", vi: "Tôi là người Việt Nam.", mp3: "woshi_vn" },
          { who: "", han: "我是学生。", py: "Wǒ shì xuésheng.", vi: "Tôi là học sinh.", mp3: "woshi_xs" },
          { who: "", han: "我在学习汉语。", py: "Wǒ zài xuéxí Hànyǔ.", vi: "Tôi đang học tiếng Trung.", boi: "ủa chại xuế-xí hạn-ǚ", mp3: "wozai" },
          { who: "", han: "我的汉语不太好。", py: "Wǒ de Hànyǔ bú tài hǎo.", vi: "Tiếng Trung của tôi chưa tốt lắm.", boi: "ủa tợ hạn-ǚ pủ thại hảo", mp3: "hanyu_bu" },
          { who: "", han: "请多关照！", py: "Qǐng duō guānzhào!", vi: "Mong được giúp đỡ nhiều!", boi: "chỉnh tua quan-chạo", mp3: "qing" }
        ] },
        { t: "tip", html: "<b>我叫 (wǒ jiào)</b> đọc bồi \"ủa chiào\": wǒ chỉ đọc nửa thanh 3 vì đứng trước thanh 4, jiào rơi mạnh. Sau 我叫, bạn điền tên mình (có thể đọc bằng pinyin hoặc nhờ thầy cô ghi chữ Hán)." },
        { t: "tip", html: "Trong bài này có một số từ mới (学生, 学习, 汉语...). Bạn chưa cần nhớ hết, chỉ cần nghe và bắt chước cả câu." }
      ],
      cards: [
        { id: "k_dajia", front: "大家好", py: "Dàjiā hǎo", vi: "chào mọi người", boi: "ta-chia hảo", mp3: "dajiahao" },
        { id: "k_wojiao", front: "我叫…", py: "Wǒ jiào…", vi: "tôi tên là…", boi: "ủa chiào…", mp3: "wojiao" },
        { id: "k_wovn", front: "我是越南人", py: "Wǒ shì Yuènán rén", vi: "tôi là người Việt Nam", boi: "ủa sừ yüê-nán rấn", mp3: "woshi_vn" },
        { id: "k_woxs", front: "我是学生", py: "Wǒ shì xuésheng", vi: "tôi là học sinh", boi: "ủa sừ xuế-sâng", mp3: "woshi_xs" }
      ]
    },
    {
      id: "gt4", track: "gt", title: "Nói về nghề và nơi làm việc", minutes: 5,
      summary: "我是老师, 我在胡志明市工作.",
      blocks: [
        { t: "dialog", title: "Câu mẫu", lines: [
          { who: "", han: "我是老师。", py: "Wǒ shì lǎoshī.", vi: "Tôi là giáo viên.", mp3: "laoshi" },
          { who: "", han: "我在胡志明市工作。", py: "Wǒ zài Húzhìmíng Shì gōngzuò.", vi: "Tôi làm việc ở TP. Hồ Chí Minh.", mp3: "gongzuo" },
          { who: "", han: "我是学生。", py: "Wǒ shì xuésheng.", vi: "Tôi là học sinh.", mp3: "woshi_xs" }
        ] },
        { t: "table", head: ["Mẫu câu", "Nghĩa"], rows: [
          ["我是 + nghề", "Tôi là ..."],
          ["我在 + nơi chốn + 工作", "Tôi làm việc ở ..."]
        ] },
        { t: "tip", html: "Ghép với bài Tự giới thiệu: 大家好! 我叫... 我是越南人。我是学生。我在学习汉语。请多关照!" }
      ],
      cards: [
        { id: "k_laoshi2", front: "我是老师", py: "Wǒ shì lǎoshī", vi: "tôi là giáo viên", boi: "ủa sừ lảo-sư", mp3: "laoshi" },
        { id: "k_gongzuo", front: "我在胡志明市工作", py: "Wǒ zài Húzhìmíng Shì gōngzuò", vi: "tôi làm việc ở TP.HCM", boi: "ủa chai hú-chư-mính sư cung-chua", mp3: "gongzuo" }
      ]
    },
    {
      id: "gt5", track: "gt", bai: 9, title: "Gia đình", minutes: 5,
      summary: "Hỏi và kể nhà có những ai.",
      blocks: [
        { t: "audio", title: "Từ cần nhớ", items: [
          A("爸爸", "bàba", "bố", "pạ-pạ", "g_baba"),
          A("妈妈", "māma", "mẹ", "ma-mạ", "g_mama2"),
          A("哥哥", "gēge", "anh trai", "cưa-cựa", "g_gege"),
          A("姐姐", "jiějie", "chị gái", "chiể-chiệ", "g_jiejie"),
          A("弟弟", "dìdi", "em trai", "tị-tị", "g_didi2"),
          A("妹妹", "mèimei", "em gái", "mậy-mạy", "g_meimei")
        ] },
        { t: "dialog", title: "Hội thoại mẫu", lines: [
          { who: "A", han: "你家有几口人？", py: "Nǐ jiā yǒu jǐ kǒu rén?", vi: "Nhà bạn có mấy người?", boi: "nỉ chia dẩu chí khẩu rấn", mp3: "g_jikouren" },
          { who: "B", han: "我家有四口人。", py: "Wǒ jiā yǒu sì kǒu rén.", vi: "Nhà tôi có bốn người.", boi: "ủa chia dẩu sự khẩu rấn", mp3: "g_sikouren" },
          { who: "A", han: "你有妹妹吗？", py: "Nǐ yǒu mèimei ma?", vi: "Bạn có em gái không?", boi: "ní dẩu mậy-mạy ma", mp3: "g_youmeimei" },
          { who: "B", han: "我没有妹妹。", py: "Wǒ méiyǒu mèimei.", vi: "Tôi không có em gái.", boi: "ủa mấy-dẩu mậy-mạy", mp3: "g_meiyou" }
        ] },
        { t: "tip", html: "<b>口 (kǒu)</b> là lượng từ dùng để đếm số người trong nhà: 四口人." }
      ],
      cards: [
        { id: "k_gt5_jikouren", front: "你家有几口人", py: "Nǐ jiā yǒu jǐ kǒu rén", vi: "nhà bạn có mấy người", boi: "nỉ chia dẩu chí khẩu rấn", mp3: "g_jikouren" },
        { id: "k_gt5_sikouren", front: "我家有四口人", py: "Wǒ jiā yǒu sì kǒu rén", vi: "nhà tôi có bốn người", boi: "ủa chia dẩu sự khẩu rấn", mp3: "g_sikouren" },
        { id: "k_gt5_baba", front: "爸爸", py: "bàba", vi: "bố", boi: "pạ-pạ", mp3: "g_baba" },
        { id: "k_gt5_gege", front: "哥哥", py: "gēge", vi: "anh trai", boi: "cưa-cựa", mp3: "g_gege" },
        { id: "k_gt5_jiejie", front: "姐姐", py: "jiějie", vi: "chị gái", boi: "chiể-chiệ", mp3: "g_jiejie" },
        { id: "k_gt5_meimei", front: "妹妹", py: "mèimei", vi: "em gái", boi: "mậy-mạy", mp3: "g_meimei" }
      ]
    },
    {
      id: "gt6", track: "gt", bai: 9, title: "Số đếm và tuổi", minutes: 5,
      summary: "Đếm 1 đến 10, hỏi tuổi.",
      blocks: [
        { t: "audio", title: "Từ cần nhớ", items: [
          A("一二三四五", "yī èr sān sì wǔ", "1, 2, 3, 4, 5", "i ạ san sự ủ", "g_shu15"),
          A("六七八九十", "liù qī bā jiǔ shí", "6, 7, 8, 9, 10", "liệu chi pa chiểu sứ", "g_shu60")
        ] },
        { t: "table", head: ["Số", "Chữ", "Pinyin", "Đọc bồi"], rows: [["1", "一", "yī", "i"], ["2", "二", "èr", "ạ"], ["3", "三", "sān", "san"], ["4", "四", "sì", "sự"], ["5", "五", "wǔ", "ủ"], ["6", "六", "liù", "liệu"], ["7", "七", "qī", "chi"], ["8", "八", "bā", "pa"], ["9", "九", "jiǔ", "chiểu"], ["10", "十", "shí", "sứ"]] },
        { t: "dialog", title: "Hội thoại mẫu", lines: [
          { who: "A", han: "你多大？", py: "Nǐ duō dà?", vi: "Bạn bao nhiêu tuổi?", boi: "nỉ tua tạ", mp3: "g_duoda" },
          { who: "B", han: "我十六岁。", py: "Wǒ shíliù suì.", vi: "Tôi 16 tuổi.", boi: "ủa sứ-liệu suậy", mp3: "g_shiliu" },
          { who: "A", han: "你呢？", py: "Nǐ ne?", vi: "Còn bạn?", boi: "nỉ nưa", mp3: "g_nine" },
          { who: "B", han: "我十五岁。", py: "Wǒ shíwǔ suì.", vi: "Tôi 15 tuổi.", boi: "ủa sứ-ủ suậy", mp3: "g_shiwu" }
        ] },
        { t: "tip", html: "Ghép số rất dễ: 十六 = mười sáu, 二十 = hai mươi, 二十五 = hai mươi lăm. Hỏi trẻ nhỏ thường dùng 你几岁？" }
      ],
      cards: [
        { id: "k_gt6_duoda", front: "你多大", py: "Nǐ duō dà", vi: "bạn bao nhiêu tuổi", boi: "nỉ tua tạ", mp3: "g_duoda" },
        { id: "k_gt6_shiliu", front: "我十六岁", py: "Wǒ shíliù suì", vi: "tôi 16 tuổi", boi: "ủa sứ-liệu suậy", mp3: "g_shiliu" },
        { id: "k_gt6_shu15", front: "一二三四五", py: "yī èr sān sì wǔ", vi: "1, 2, 3, 4, 5", boi: "i ạ san sự ủ", mp3: "g_shu15" },
        { id: "k_gt6_shu60", front: "六七八九十", py: "liù qī bā jiǔ shí", vi: "6, 7, 8, 9, 10", boi: "liệu chi pa chiểu sứ", mp3: "g_shu60" }
      ]
    },
    {
      id: "gt7", track: "gt", bai: 9, title: "Giờ giấc và ngày thứ", minutes: 5,
      summary: "Hỏi giờ, hỏi thứ, hẹn gặp.",
      blocks: [
        { t: "table", head: ["Tiếng Trung", "Pinyin", "Nghĩa", "Đọc bồi"], rows: [["星期一", "xīngqīyī", "thứ Hai", "xinh-chi i"], ["星期二", "xīngqī'èr", "thứ Ba", "xinh-chi ạ"], ["星期三", "xīngqīsān", "thứ Tư", "xinh-chi san"], ["星期四", "xīngqīsì", "thứ Năm", "xinh-chi sự"], ["星期五", "xīngqīwǔ", "thứ Sáu", "xinh-chi ủ"], ["星期六", "xīngqīliù", "thứ Bảy", "xinh-chi liệu"], ["星期天", "xīngqītiān", "Chủ nhật", "xinh-chi thiên"]] },
        { t: "dialog", title: "Hội thoại mẫu", lines: [
          { who: "A", han: "现在几点？", py: "Xiànzài jǐ diǎn?", vi: "Bây giờ mấy giờ?", boi: "xiện-chại chí tiển", mp3: "g_jidian" },
          { who: "B", han: "现在七点。", py: "Xiànzài qī diǎn.", vi: "Bây giờ 7 giờ.", boi: "xiện-chại chi tiển", mp3: "g_qidian" },
          { who: "A", han: "今天星期几？", py: "Jīntiān xīngqī jǐ?", vi: "Hôm nay thứ mấy?", boi: "chin-thiên xinh-chi chỉ", mp3: "g_xingqiji" },
          { who: "B", han: "今天星期二。", py: "Jīntiān xīngqī'èr.", vi: "Hôm nay thứ Ba.", boi: "chin-thiên xinh-chi ạ", mp3: "g_xingqier" },
          { who: "A", han: "明天见！", py: "Míngtiān jiàn!", vi: "Mai gặp nhé!", boi: "mính-thiên chiện", mp3: "g_mingtian" }
        ] },
        { t: "tip", html: "Tiếng Trung đếm thứ lệch tiếng Việt một số: 星期一 (\"tuần một\") là thứ Hai." }
      ],
      cards: [
        { id: "k_gt7_jidian", front: "现在几点", py: "Xiànzài jǐ diǎn", vi: "bây giờ mấy giờ", boi: "xiện-chại chí tiển", mp3: "g_jidian" },
        { id: "k_gt7_qidian", front: "现在七点", py: "Xiànzài qī diǎn", vi: "bây giờ 7 giờ", boi: "xiện-chại chi tiển", mp3: "g_qidian" },
        { id: "k_gt7_xingqiji", front: "今天星期几", py: "Jīntiān xīngqī jǐ", vi: "hôm nay thứ mấy", boi: "chin-thiên xinh-chi chỉ", mp3: "g_xingqiji" },
        { id: "k_gt7_mingtian", front: "明天见", py: "Míngtiān jiàn", vi: "mai gặp nhé", boi: "mính-thiên chiện", mp3: "g_mingtian" }
      ]
    },
    {
      id: "gt8", track: "gt", bai: 9, title: "Mua sắm", minutes: 5,
      summary: "Hỏi giá, trả giá lịch sự.",
      blocks: [
        { t: "dialog", title: "Hội thoại mẫu", lines: [
          { who: "A", han: "这个多少钱？", py: "Zhège duōshao qián?", vi: "Cái này bao nhiêu tiền?", boi: "chưa-cựa tua-sạo chiến", mp3: "g_duoshaoqian" },
          { who: "B", han: "二十块。", py: "Èrshí kuài.", vi: "Hai mươi tệ.", boi: "ạ-sứ khoại", mp3: "g_ershikuai" },
          { who: "A", han: "太贵了！", py: "Tài guì le!", vi: "Đắt quá!", boi: "thại quậy lợ", mp3: "g_taigui" },
          { who: "A", han: "便宜一点儿吧。", py: "Piányi yìdiǎnr ba.", vi: "Rẻ một chút đi.", boi: "phiến-i ị-tiểr pa", mp3: "g_pianyi" },
          { who: "B", han: "好的。", py: "Hǎo de.", vi: "Được thôi.", boi: "hảo tơ", mp3: "g_haode" }
        ] },
        { t: "tip", html: "<b>块 (kuài)</b> là cách nói thường ngày của đồng tệ (元 yuán)." }
      ],
      cards: [
        { id: "k_gt8_duoshaoqian", front: "这个多少钱", py: "Zhège duōshao qián", vi: "cái này bao nhiêu tiền", boi: "chưa-cựa tua-sạo chiến", mp3: "g_duoshaoqian" },
        { id: "k_gt8_ershikuai", front: "二十块", py: "Èrshí kuài", vi: "hai mươi tệ", boi: "ạ-sứ khoại", mp3: "g_ershikuai" },
        { id: "k_gt8_taigui", front: "太贵了", py: "Tài guì le", vi: "đắt quá", boi: "thại quậy lợ", mp3: "g_taigui" },
        { id: "k_gt8_pianyi", front: "便宜一点儿吧", py: "Piányi yìdiǎnr ba", vi: "rẻ một chút đi", boi: "phiến-i ị-tiểr pa", mp3: "g_pianyi" }
      ]
    },
    {
      id: "gt9", track: "gt", bai: 9, title: "Trong lớp học", minutes: 5,
      summary: "Câu dùng khi học với thầy cô.",
      blocks: [
        { t: "dialog", title: "Hội thoại mẫu", lines: [
          { who: "T", han: "上课！", py: "Shàng kè!", vi: "Vào học!", boi: "sạng khựa", mp3: "g_shangke" },
          { who: "H", han: "老师好！", py: "Lǎoshī hǎo!", vi: "Em chào thầy cô!", boi: "lảo-sư hảo", mp3: "g_laoshihao" },
          { who: "H", han: "请再说一遍。", py: "Qǐng zài shuō yí biàn.", vi: "Xin nói lại một lần nữa.", boi: "chỉnh chại sua í piện", mp3: "g_zaishuo" },
          { who: "H", han: "我听不懂。", py: "Wǒ tīng bu dǒng.", vi: "Em nghe không hiểu.", boi: "ủa thinh pu tổng", mp3: "g_tingbudong" },
          { who: "H", han: "老师，我有问题。", py: "Lǎoshī, wǒ yǒu wèntí.", vi: "Thầy/cô ơi, em có câu hỏi.", boi: "lảo-sư, úa dẩu uận-thí", mp3: "g_wenti" },
          { who: "T", han: "下课！", py: "Xià kè!", vi: "Tan học!", boi: "xịa khựa", mp3: "g_xiake" }
        ] }
      ],
      cards: [
        { id: "k_gt9_zaishuo", front: "请再说一遍", py: "Qǐng zài shuō yí biàn", vi: "xin nói lại một lần nữa", boi: "chỉnh chại sua í piện", mp3: "g_zaishuo" },
        { id: "k_gt9_tingbudong", front: "我听不懂", py: "Wǒ tīng bu dǒng", vi: "em nghe không hiểu", boi: "ủa thinh pu tổng", mp3: "g_tingbudong" },
        { id: "k_gt9_wenti", front: "老师，我有问题", py: "Lǎoshī, wǒ yǒu wèntí", vi: "thầy/cô ơi, em có câu hỏi", boi: "lảo-sư, úa dẩu uận-thí", mp3: "g_wenti" },
        { id: "k_gt9_laoshihao", front: "老师好", py: "Lǎoshī hǎo", vi: "em chào thầy cô", boi: "lảo-sư hảo", mp3: "g_laoshihao" }
      ]
    },
    {
      id: "vi7", track: "vi", bai: 2, title: "Chữ 4 đến 5 nét: 天 汉 他", minutes: 5,
      summary: "Nét ngang, phẩy mác; bộ 氵 và 亻.",
      blocks: [
        { t: "writer", chars: ["天", "汉", "他"] },
        { t: "tip", html: "<b>天</b>: ngang, ngang dài, phẩy, mác. <b>汉</b> = 氵 (bộ ba chấm thủy) + 又. <b>他</b> = 亻 (bộ nhân đứng, chỉ người) + 也. Viết bộ bên trái trước." }
      ],
      cards: [
        { id: "k_tian", front: "天", py: "tiān", vi: "trời; ngày", boi: "thiên", say: "天", ctx: { han: "今天", py: "jīntiān", mp3: "jintian" } },
        { id: "k_han", front: "汉", py: "hàn", vi: "Hán (người Hán, Trung Quốc)", boi: "hạn", say: "汉", ctx: { han: "汉语", py: "hànyǔ", mp3: "hanyu" } },
        { id: "k_ta", front: "他", py: "tā", vi: "anh ấy, ông ấy", boi: "tha", say: "他", ctx: { han: "他们", py: "tāmen", mp3: "i_t" } }
      ]
    },
    {
      id: "vi8", track: "vi", bai: 2, title: "Chữ 6 nét: 吗 忙 妈", minutes: 5,
      summary: "Bộ 口, bộ 忄 và chữ 马.",
      blocks: [
        { t: "writer", chars: ["吗", "忙", "妈"] },
        { t: "tip", html: "<b>吗</b> = 口 + 马: đặt cuối câu hỏi, đọc nhẹ. <b>忙</b> = 忄 (bộ tâm đứng, liên quan cảm xúc) + 亡. <b>妈</b> = 女 + 马: bộ 女 chỉ phụ nữ, 马 gợi âm." }
      ],
      cards: [
        { id: "k_maq", front: "吗", py: "ma", vi: "trợ từ cuối câu hỏi (…không?)", boi: "ma", say: "吗", ctx: { han: "好吗", py: "hǎo ma", mp3: "haoma" } },
        { id: "k_mang", front: "忙", py: "máng", vi: "bận", boi: "máng", say: "忙", ctx: { han: "很忙", py: "hěn máng", mp3: "henmang" } },
        { id: "k_ma2", front: "妈", py: "mā", vi: "mẹ", boi: "ma", say: "妈", ctx: { han: "妈妈", py: "māma", mp3: "ma1" } }
      ]
    },
    {
      id: "vi9", track: "vi", bai: 2, title: "Chữ 6 đến 7 nét: 她 男 弟", minutes: 5,
      summary: "她 = 女 + 也; 男 = 田 + 力.",
      blocks: [
        { t: "writer", chars: ["她", "男", "弟"] },
        { t: "tip", html: "<b>她</b> = 女 + 也, <b>他</b> = 亻 + 也: cùng đọc tā, khác ở bộ (nữ hay người). <b>男</b> = 田 (ruộng) trên + 力 (sức) dưới: người có sức làm ruộng." }
      ],
      cards: [
        { id: "k_ta2", front: "她", py: "tā", vi: "cô ấy, bà ấy", boi: "tha", say: "她", ctx: { han: "她们", py: "tāmen", mp3: "tamen_f" } },
        { id: "k_nan", front: "男", py: "nán", vi: "nam, con trai", boi: "nán", say: "男", ctx: { han: "男生", py: "nánshēng", mp3: "nansheng" } },
        { id: "k_di", front: "弟", py: "dì", vi: "em trai", boi: "tị", say: "弟", ctx: { han: "弟弟", py: "dìdi", mp3: "g_didi2" } }
      ]
    },
    {
      id: "vi10", track: "vi", bai: 2, title: "Chữ 8 nét: 妹 爸 学", minutes: 6,
      summary: "Chữ ghép trên dưới và trái phải.",
      blocks: [
        { t: "writer", chars: ["妹", "爸", "学"] },
        { t: "tip", html: "<b>妹</b> = 女 + 未 (trái phải). <b>爸</b> = 父 trên + 巴 dưới. <b>学</b>: phần trên 丷 + 冖, phần dưới là 子. Quy tắc \"trên trước, dưới sau\"." }
      ],
      cards: [
        { id: "k_mei2", front: "妹", py: "mèi", vi: "em gái", boi: "mậy", say: "妹", ctx: { han: "妹妹", py: "mèimei", mp3: "g_meimei" } },
        { id: "k_ba2", front: "爸", py: "bà", vi: "bố, ba", boi: "pạ", say: "爸", ctx: { han: "爸爸", py: "bàba", mp3: "g_baba" } },
        { id: "k_xue", front: "学", py: "xué", vi: "học", boi: "xuế", say: "学", ctx: { han: "学生", py: "xuésheng", mp3: "xuesheng" } }
      ]
    },
    {
      id: "vi11", track: "vi", bai: 2, title: "Chữ 9 đến 10 nét: 很 语 难", minutes: 6,
      summary: "Bộ 彳, bộ 讠 và 又.",
      blocks: [
        { t: "writer", chars: ["很", "语", "难"] },
        { t: "tip", html: "<b>很</b> = 彳 + 艮, đứng trước tính từ: 很好, 很忙, 很难. <b>语</b> = 讠 (bộ ngôn, liên quan lời nói) + 吾. <b>难</b> = 又 + 隹." }
      ],
      cards: [
        { id: "k_hen", front: "很", py: "hěn", vi: "rất", boi: "hẩn", say: "很", ctx: { han: "很好", py: "hěn hǎo", mp3: "henhao" } },
        { id: "k_yu", front: "语", py: "yǔ", vi: "ngôn ngữ, tiếng", boi: "ǚ (ü, giọng hỏi)", say: "语", ctx: { han: "汉语", py: "hànyǔ", mp3: "hanyu" } },
        { id: "k_nan2", front: "难", py: "nán", vi: "khó", boi: "nán", say: "难", ctx: { han: "很难", py: "hěn nán", mp3: "hennan" } }
      ]
    },
    {
      id: "vi12", track: "vi", bai: 2, title: "Xem viết cả 20 chữ của phiếu", minutes: 6,
      summary: "Hoạt họa viết cả 20 chữ của phiếu và bảng dịch.",
      blocks: [
        { t: "writer", chars: ["我", "你", "好", "男", "女", "忙", "吗", "很", "汉", "语", "难", "他", "她", "爸", "妈", "哥", "弟", "妹", "学", "天"] },
        { t: "tip", html: "<b>哥</b> gồm hai chữ <b>可</b> chồng lên nhau. Viết 可 trên trước, 可 dưới sau." },
        { t: "table", head: ["Chữ", "Pinyin", "Nghĩa", "Số nét"], rows: [["我", "wǒ", "tôi", "7"], ["你", "nǐ", "bạn", "7"], ["好", "hǎo", "tốt, khỏe", "6"], ["男", "nán", "nam", "7"], ["女", "nǚ", "nữ", "3"], ["忙", "máng", "bận", "6"], ["吗", "ma", "trợ từ hỏi (…không?)", "6"], ["很", "hěn", "rất", "9"], ["汉", "hàn", "Hán", "5"], ["语", "yǔ", "tiếng, ngôn ngữ", "9"], ["难", "nán", "khó", "10"], ["他", "tā", "anh ấy", "5"], ["她", "tā", "cô ấy", "6"], ["爸", "bà", "bố", "8"], ["妈", "mā", "mẹ", "6"], ["哥", "gē", "anh trai", "10"], ["弟", "dì", "em trai", "7"], ["妹", "mèi", "em gái", "8"], ["学", "xué", "học", "8"], ["天", "tiān", "trời, ngày", "4"]] },
        { t: "tip", html: "Nhóm chữ gia đình: 爸 bố, 妈 mẹ, 哥 anh, 弟 em trai, 妹 em gái. Nhóm đại từ: 我 你 他 她. Mẫu câu: 你好吗？ 我很好。 汉语难吗？" }
      ],
      cards: [
        { id: "k_ge", front: "哥", py: "gē", vi: "anh trai", boi: "cưa", say: "哥", ctx: { han: "哥哥", py: "gēge", mp3: "g_gege" } }
      ]
    }
  ];

  /* Hướng dẫn đọc từng âm/vần, có nút nghe. Thay cho bảng đầu tiên của bước tương ứng. */
  var guides = {"pa1": {"head": ["Thanh", "Hướng dẫn đọc", "Ví dụ (bấm nghe)"], "rows": [["1 ā", "Giọng <b>cao và bằng</b>, giữ đều từ đầu đến cuối như đang ngân \"aaa\" khi hát. Gần thanh ngang tiếng Việt nhưng cao hơn.", [["ma1", "妈妈 māma"]]], ["2 á", "Bắt đầu ở giọng vừa rồi <b>đi lên thẳng</b> một mạch lên cao. Gần dấu sắc tiếng Việt nhưng lên từ từ và dài hơn. Không võng xuống ở giữa.", [["ma2", "麻烦 máfan"]]], ["3 ǎ", "<b>Hạ giọng xuống thật thấp</b>, trầm, rồi mới nhích lên nhẹ. Gần dấu hỏi tiếng Việt nhưng trầm và dài hơn.", [["ma3", "马上 mǎshàng"]]], ["4 à", "Bắt đầu cao rồi <b>rơi mạnh, nhanh</b>, dứt khoát như khi ra lệnh \"Đi!\". Gần dấu huyền nhưng ngắn và gắt hơn.", [["ma4", "骂人 màrén"]]]]}, "pa2": {"head": ["Quy tắc", "Hướng dẫn đọc", "Ví dụ (bấm nghe)"], "rows": [["Hai thanh 3 liền nhau", "Chữ đầu đọc thành <b>thanh 2</b> (đi lên), chữ sau giữ thanh 3. Viết vẫn là nǐ hǎo.", [["nihao", "你好 ní hǎo"]]], ["不 trước thanh 4", "不 gốc là bù. Khi đứng trước chữ thanh 4 thì đọc <b>bú</b> (đi lên).", [["bukeqi", "不客气 bú kèqi"]]], ["Chữ lặp", "Chữ sau đọc <b>thanh nhẹ</b>: ngắn, nhẹ, không nhấn, như nói lướt.", [["ma1", "妈妈 māma"]]], ["Thanh 3 trước chữ khác", "Chỉ đọc <b>nửa đầu</b> của thanh 3: hạ xuống thấp rồi dừng, không nhích lên.", [["c_haochi", "好吃 hǎochī"]]]]}, "pa3": {"head": ["Âm", "Hướng dẫn đọc", "Ví dụ (bấm nghe)"], "rows": [["b", "Hai môi mím lại rồi bật nhẹ ra, <b>không phì hơi</b>, cổ họng không rung. Nghe gần \"p\" nhẹ (như \"pơ\"). Không đọc như \"b\" tiếng Việt.", [["i_b", "爸爸 bàba"]]], ["p", "Mím môi rồi bật ra <b>kèm luồng hơi mạnh</b> (để tờ giấy trước miệng sẽ bay). Nghe như \"phơ\" có hơi.", [["i_p", "爬山 páshān"]]], ["m", "Mím môi, cho hơi đi qua mũi. Như \"m\" tiếng Việt.", [["i_m", "妈妈 māma"]]], ["f", "Răng trên chạm nhẹ môi dưới, thổi hơi ra. Như \"ph\" tiếng Việt.", [["i_f", "发现 fāxiàn"]]]]}, "pa4": {"head": ["Âm", "Hướng dẫn đọc", "Ví dụ (bấm nghe)"], "rows": [["d", "Đầu lưỡi chạm chân răng trên rồi bật ra, <b>không phì hơi</b>. Nghe gần \"t\" nhẹ (\"tơ\"). Không đọc \"đ\" hay \"d\" tiếng Việt.", [["i_d", "大家 dàjiā"]]], ["t", "Giống d nhưng <b>phì hơi mạnh</b>. Nghe như \"thơ\".", [["i_t", "他们 tāmen"]]], ["n", "Đầu lưỡi chạm chân răng trên, hơi đi qua mũi. Như \"n\" tiếng Việt.", [["i_n", "哪里 nǎlǐ"]]], ["l", "Đầu lưỡi chạm chân răng trên, hơi thoát ra hai bên lưỡi. Như \"l\" tiếng Việt.", [["i_l", "垃圾 lājī"]]]]}, "pa5": {"head": ["Âm", "Hướng dẫn đọc", "Ví dụ (bấm nghe)"], "rows": [["g", "Cuống lưỡi nâng chạm vòm mềm phía sau rồi bật ra, <b>không phì hơi</b>. Nghe gần \"cơ\" nhẹ.", [["i_g", "哥哥 gēge"]]], ["k", "Giống g nhưng <b>phì hơi mạnh</b>. Nghe như \"khơ\" có hơi.", [["i_k", "可以 kěyǐ"]]], ["h", "Cuống lưỡi nâng gần vòm mềm, hơi cọ xát ở cuối họng. Nặng hơn \"h\" tiếng Việt, gần \"kh\" nhẹ.", [["i_h", "喝水 hēshuǐ"]]], ["y, w", "Không phải âm riêng. <b>y</b> = âm tiết bắt đầu bằng i, <b>w</b> = bắt đầu bằng u. Đọc như i, u.", [["i_y", "衣服 yīfu"], ["i_w", "袜子 wàzi"]]]]}, "pa6": {"head": ["Vần", "Hướng dẫn đọc", "Ví dụ (bấm nghe)"], "rows": [["a", "Mở miệng rộng, lưỡi nằm thấp. Như \"a\" tiếng Việt.", [["f_a", "阿姨 āyí"]]], ["o", "Môi tròn, lưỡi lùi về sau. Gần \"ô\", hơi có chút \"ua\" ở cuối.", [["f_o", "波浪 bōlàng"]]], ["e", "Môi <b>bẹt</b> (không tròn), lưỡi lùi sau, giọng từ cổ họng. Gần \"ưa\" nhưng là <b>một âm liền</b>, không trượt.", [["f_e", "饿了 è le"]]], ["i", "Môi dẹt sang hai bên, lưỡi cao ra trước. Như \"i\" tiếng Việt.", [["f_i", "衣服 yīfu"]]], ["u", "Môi tròn, chu ra, lưỡi lùi sau. Như \"u\" tiếng Việt.", [["f_u", "乌龟 wūguī"]]], ["ü", "Chu môi tròn nhỏ như ngậm ống hút, rồi đọc \"i\" qua đôi môi đó và <b>giữ yên</b>. Không đọc \"uy\", không trượt.", [["f_v", "绿色 lǜsè"]]]]}, "pa7": {"head": ["Vần", "Hướng dẫn đọc", "Ví dụ (bấm nghe)"], "rows": [["ai", "Mở miệng rộng đọc \"a\" rồi <b>trượt nhẹ sang i</b>. Như \"ai\" tiếng Việt.", [["f_ai", "来了 lái le"]]], ["ei", "Bắt đầu từ \"ê\" rồi trượt sang i. Nghe gần \"ây\".", [["f_ei", "内容 nèiróng"]]], ["ao", "Mở rộng \"a\" rồi tròn môi dần về \"o\". Như \"ao\" tiếng Việt.", [["f_ao", "宝贝 bǎobèi"]]], ["ou", "Bắt đầu \"ơ\" rồi tròn môi về \"u\". Nghe gần \"âu\".", [["f_ou", "小狗 xiǎogǒu"]]]]}, "pa9": {"head": ["Âm", "Hướng dẫn đọc", "Ví dụ (bấm nghe)"], "rows": [["z", "Đầu lưỡi chạm sau răng cửa trên, bật ra kèm tiếng xì nhẹ, <b>không phì hơi</b>. Nghe gần \"tz\" (như \"ts\" nhẹ).", [["i_z", "自己 zìjǐ"]]], ["c", "Giống z nhưng <b>phì hơi mạnh</b>. Nghe như \"ts\" có hơi.", [["i_c", "草莓 cǎoméi"]]], ["s", "Đầu lưỡi gần răng cửa, hơi xì ra. Như \"x\" tiếng Việt (miền Bắc).", [["i_s", "四个 sì ge"]]]]}, "pa10": {"head": ["Âm", "Hướng dẫn đọc", "Ví dụ (bấm nghe)"], "rows": [["zh", "<b>Uốn đầu lưỡi lên</b> chạm vòm miệng sau chân răng, bật ra, không phì hơi. Gần \"tr\" tiếng Việt (giọng Nam phát âm rõ \"tr\").", [["i_zh", "知道 zhīdào"]]], ["ch", "Lưỡi cong như zh nhưng <b>phì hơi mạnh</b>.", [["i_ch", "吃饭 chīfàn"]]], ["sh", "Lưỡi cong, không chạm hẳn, hơi xát ra. Gần \"s\" tiếng Việt khi phát âm rõ s/x.", [["i_sh", "是的 shì de"]]], ["r", "Lưỡi cong như sh nhưng có rung nhẹ ở cổ, không rung đầu lưỡi. Gần \"r\" nhẹ.", [["i_r", "热水 rèshuǐ"]]]]}, "pa11": {"head": ["Âm", "Hướng dẫn đọc", "Ví dụ (bấm nghe)"], "rows": [["j", "Mặt lưỡi áp lên vòm miệng trước, môi bẹt, bật ra <b>không phì hơi</b>. Nghe gần \"chi\" nhẹ.", [["i_j", "家人 jiārén"]]], ["q", "Giống j nhưng <b>phì hơi mạnh</b>. Nghe như \"chi\" có hơi.", [["i_q", "七个 qī ge"]]], ["x", "Mặt lưỡi gần vòm miệng, môi bẹt, hơi xì ra. Nghe gần \"xi\" nhẹ.", [["i_x", "西瓜 xīguā"]]]]}, "pa12": {"head": ["Vần", "Hướng dẫn đọc", "Ví dụ (bấm nghe)"], "rows": [["ia", "Đọc i rồi trượt nhanh sang a, liền một hơi. Như \"ia\".", [["i_j", "家人 jiārén"]]], ["ie", "Đọc i rồi sang ê. Như \"iê\".", [["f_ie", "铁路 tiělù"]]], ["iao", "i trượt sang ao. Như \"iao\".", [["f_iao", "小猫 xiǎomāo"]]], ["iu", "Thật ra là iou viết gọn. Đọc gần \"iêu\".", [["f_iu", "球场 qiúchǎng"]]], ["ua", "u trượt sang a. Như \"oa\".", [["f_ua", "花园 huāyuán"]]], ["uo", "u trượt sang o. Gần \"ua\" với môi tròn.", [["f_uo", "活动 huódòng"]]], ["uai", "u trượt sang ai. Như \"oai\".", [["f_uai", "怪物 guàiwu"]]], ["ui", "Thật ra là uei viết gọn. Đọc gần \"uây\".", [["f_ui", "回家 huíjiā"]]], ["üe", "Môi tròn của ü rồi mở sang ê, liền một hơi. Sau j q x y viết là ue.", [["f_ve", "月亮 yuèliang"]]]]}, "pa13": {"head": ["Vần", "Hướng dẫn đọc", "Ví dụ (bấm nghe)"], "rows": [["an", "Đọc a rồi <b>đầu lưỡi chạm răng trên</b> để kết thúc bằng n. Như \"an\".", [["f_an", "按时 ànshí"]]], ["ang", "Đọc a rồi <b>cuống lưỡi nâng lên</b>, miệng vẫn mở, kết thúc bằng ng. Như \"ang\".", [["f_ang", "当然 dāngrán"]]], ["en", "Đọc gần \"ơ\" rồi kết thúc bằng n. Nghe gần \"ân\".", [["f_en", "门口 ménkǒu"]]], ["eng", "Đọc gần \"ơ\" rồi kết thúc bằng ng. Nghe gần \"âng\".", [["f_eng", "疼痛 téngtòng"]]], ["ong", "Môi tròn, kết thúc bằng ng. Nghe gần \"ung\".", [["f_ong", "东方 dōngfāng"]]]]}, "pa14": {"head": ["Vần", "Hướng dẫn đọc", "Ví dụ (bấm nghe)"], "rows": [["ian", "Đọc gần \"iên\" (không phải \"ian\").", [["f_ian", "时间 shíjiān"]]], ["in", "Như \"in\".", [["f_in", "今天 jīntiān"]]], ["iang", "i trượt sang ang. Như \"iang\".", [["f_iang", "江水 jiāngshuǐ"]]], ["ing", "Gần \"inh\" tiếng Việt.", [["f_ing", "听说 tīngshuō"]]], ["iong", "Gần \"iung\", môi tròn.", [["f_iong", "英雄 yīngxióng"]]], ["uan", "u trượt sang an. Như \"oan\".", [["f_uan", "关门 guānmén"]]], ["un", "Thật ra là uen viết gọn. Gần \"uân\".", [["f_un", "婚礼 hūnlǐ"]]], ["uang", "u trượt sang ang. Như \"oang\".", [["f_uang", "光明 guāngmíng"]]], ["üan", "Môi tròn của ü rồi sang an (gần \"üen\"). Sau j q x y viết là uan.", [["f_van", "权利 quánlì"]]], ["ün", "Môi tròn của ü rồi kết thúc bằng n. Sau j q x y viết là un.", [["f_vn", "英俊 yīngjùn"]]]]}, "pa15": {"head": ["Quy tắc", "Hướng dẫn đọc", "Ví dụ (bấm nghe)"], "rows": [["Hai thanh 3 liền nhau", "Chữ đầu đọc thành <b>thanh 2</b> (đi lên), chữ sau giữ thanh 3.", [["nihao", "你好 ní hǎo"]]], ["不 trước thanh 4", "不 gốc là bù. Trước thanh 4 thì đọc <b>bú</b>.", [["c_bushi", "不是 bú shì"], ["bukeqi", "不客气 bú kèqi"]]], ["Thanh 3 trước chữ khác", "Chỉ đọc nửa đầu: hạ thấp rồi dừng, không nhích lên.", [["c_haochi", "好吃 hǎochī"], ["c_women", "我们 wǒmen"]]], ["Chữ lặp", "Chữ sau đọc thanh nhẹ: ngắn, nhẹ, không nhấn.", [["mama", "妈妈 māma"], ["didi", "弟弟 dìdi"]]]]}};
  steps.forEach(function (s) {
    var g = guides[s.id]; if (!g) return;
    for (var i = 0; i < s.blocks.length; i++) if (s.blocks[i].t === "table") { s.blocks[i] = { t: "guide", head: g.head, rows: g.rows }; break; }
  });

  /* Icon riêng cho từng bài */
  var ICONS = {pa0:"🧩",pa1:"🎵",pa2:"🔀",pa3:"👄",pa4:"👅",pa5:"🗣️",pa6:"🅰️",pa7:"🔗",pa8:"🎶",pa9:"🐍",pa10:"🌀",pa11:"😁",pa12:"🪜",pa13:"👃",pa14:"🔔",pa15:"✅",vi1:"🖌️",vi2:"1️⃣",vi3:"🐴",vi4:"5️⃣",vi5:"🙆",vi6:"🧱",gt1:"👋",gt2:"🙏",gt3:"🙋",gt4:"💼",gt5:"👨‍👩‍👧‍👦",gt6:"🔢",gt7:"⏰",gt8:"🛒",gt9:"🏫",vi7:"🌤️",vi8:"🙋",vi9:"👦",vi10:"👨‍👩‍👧",vi11:"🗣️",vi12:"📋"};
  steps.forEach(function (s) { s.icon = ICONS[s.id]; });

  /* Ngân hàng câu hỏi "Nghe và chọn thanh": thanh của chữ ĐẦU TIÊN */
  var toneBank = [
    { mp3: "ma1", tone: 1, han: "妈妈", py: "māma" }, { mp3: "ma2", tone: 2, han: "麻烦", py: "máfan" },
    { mp3: "ma3", tone: 3, han: "马上", py: "mǎshàng" }, { mp3: "ma4", tone: 4, han: "骂人", py: "màrén" },
    { mp3: "ba1", tone: 1, han: "八个", py: "bā ge" }, { mp3: "ba2", tone: 2, han: "拔河", py: "báhé" },
    { mp3: "ba3", tone: 3, han: "把握", py: "bǎwò" }, { mp3: "ba4", tone: 4, han: "爸爸", py: "bàba" },
    { mp3: "yi1", tone: 1, han: "衣服", py: "yīfu" }, { mp3: "yi2", tone: 2, han: "移动", py: "yídòng" },
    { mp3: "yi3", tone: 3, han: "椅子", py: "yǐzi" }, { mp3: "yi4", tone: 4, han: "意思", py: "yìsi" },
    { mp3: "wu1", tone: 1, han: "乌龟", py: "wūguī" }, { mp3: "wu2", tone: 2, han: "无论", py: "wúlùn" },
    { mp3: "wu3", tone: 3, han: "五个", py: "wǔ ge" }, { mp3: "wu4", tone: 4, han: "物品", py: "wùpǐn" },
    { mp3: "jintian", tone: 1, han: "今天", py: "jīntiān" }, { mp3: "hanyu", tone: 4, han: "汉语", py: "hànyǔ" },
    { mp3: "nansheng", tone: 2, han: "男生", py: "nánshēng" }, { mp3: "xuesheng", tone: 2, han: "学生", py: "xuésheng" }
  ];

  /* Thông tin từng chữ cho phần Viết chữ */
  var chars = {
    "永": { boi: "dủng", py: "yǒng", vi: "vĩnh viễn (chữ mẫu 8 nét)", n: 5, order: "chấm → ngang gập móc → ngang phẩy → phẩy → mác" },
    "一": { boi: "i", py: "yī", vi: "số 1", n: 1, order: "một nét ngang, từ trái sang phải" },
    "八": { boi: "pa", py: "bā", vi: "số 8", n: 2, order: "phẩy → mác" },
    "大": { boi: "tạ", py: "dà", vi: "to, lớn", n: 3, order: "ngang → phẩy → mác" },
    "口": { boi: "khẩu", py: "kǒu", vi: "miệng", n: 3, order: "sổ trái → ngang gập sổ → ngang đáy" },
    "女": { boi: "nǚ (ü, giọng hỏi)", py: "nǚ", vi: "nữ", n: 3, order: "phẩy chấm → phẩy → ngang" },
    "马": { boi: "mả", py: "mǎ", vi: "ngựa", n: 3, order: "ngang gập → sổ gập móc → ngang cuối" },
    "不": { boi: "pụ / pủ", py: "bù / bú", vi: "không", n: 4, order: "ngang → phẩy → sổ → chấm" },
    "五": { boi: "ủ", py: "wǔ", vi: "số 5", n: 4, order: "ngang → sổ → ngang gập → ngang đáy" },
    "白": { boi: "pái", py: "bái", vi: "trắng", n: 5, order: "phẩy → sổ → ngang gập → ngang → ngang đáy" },
    "好": { boi: "hảo", py: "hǎo", vi: "tốt, khỏe", n: 6, order: "viết 女 trước (3 nét), rồi 子 (3 nét)" },
    "你": { boi: "nỉ", py: "nǐ", vi: "bạn", n: 7, order: "bộ 亻 (phẩy, sổ), rồi 尔 (phẩy, ngang phẩy, sổ móc, phẩy, chấm)" },
    "我": { boi: "ủa", py: "wǒ", vi: "tôi", n: 7, order: "phẩy → ngang → sổ móc → hất → mác móc → phẩy → chấm" },
    "天": { boi: "thiên", py: "tiān", vi: "trời; ngày", n: 4, order: "ngang → ngang dài → phẩy → mác" },
    "汉": { boi: "hạn", py: "hàn", vi: "Hán (người Hán, Trung Quốc)", n: 5, order: "氵 bên trái: chấm → chấm → hất; rồi 又: ngang phẩy → mác" },
    "他": { boi: "tha", py: "tā", vi: "anh ấy, ông ấy", n: 5, order: "亻 bên trái: phẩy → sổ; rồi 也: ngang gập móc → sổ → sổ cong móc" },
    "吗": { boi: "ma", py: "ma", vi: "trợ từ cuối câu hỏi (…không?)", n: 6, order: "口 trước: sổ → ngang gập sổ → ngang đáy; rồi 马: ngang gập → sổ gập móc → ngang" },
    "忙": { boi: "máng", py: "máng", vi: "bận", n: 6, order: "忄 bên trái: chấm → chấm → sổ; rồi 亡: chấm → ngang → sổ cong móc" },
    "妈": { boi: "ma", py: "mā", vi: "mẹ", n: 6, order: "女 trước: phẩy chấm → phẩy → ngang; rồi 马: ngang gập → sổ gập móc → ngang" },
    "她": { boi: "tha", py: "tā", vi: "cô ấy, bà ấy", n: 6, order: "女 trước: phẩy chấm → phẩy → ngang; rồi 也: ngang gập móc → sổ → sổ cong móc" },
    "男": { boi: "nán", py: "nán", vi: "nam, con trai", n: 7, order: "田 ở trên (5 nét) trước, rồi 力 ở dưới (ngang gập móc → phẩy)" },
    "弟": { boi: "tị", py: "dì", vi: "em trai", n: 7, order: "trên xuống dưới: 丷 (chấm, phẩy) trước, rồi phần thân gồm các nét ngang gập; xem hoạt họa để theo đúng từng nét" },
    "妹": { boi: "mậy", py: "mèi", vi: "em gái", n: 8, order: "女 trước (3 nét), rồi 未: ngang → ngang → sổ → phẩy → mác" },
    "爸": { boi: "pạ", py: "bà", vi: "bố, ba", n: 8, order: "父 ở trên: phẩy → chấm → phẩy → mác; rồi 巴 ở dưới (4 nét)" },
    "学": { boi: "xuế", py: "xué", vi: "học", n: 8, order: "丷 trên cùng (3 nét) → 冖: chấm → ngang gập móc → 子: ngang gập → sổ móc → ngang" },
    "很": { boi: "hẩn", py: "hěn", vi: "rất", n: 9, order: "彳 bên trái: phẩy → phẩy → sổ; rồi 艮 bên phải" },
    "语": { boi: "ǚ (ü, giọng hỏi)", py: "yǔ", vi: "ngôn ngữ, tiếng", n: 9, order: "讠 bên trái: chấm → ngang gập móc; rồi 吾: 五 trước, 口 sau" },
    "难": { boi: "nán", py: "nán", vi: "khó", n: 10, order: "又 bên trái: ngang phẩy → mác; rồi 隹 bên phải" },
    "哥": { boi: "cưa", py: "gē", vi: "anh trai", n: 10, order: "hai chữ 可 chồng lên nhau, 可 trên viết trước, 可 dưới viết sau" }
  };

  var tracks = {
    pa: { name: "Phát âm", icon: "🔊", desc: "Thanh điệu, thanh mẫu, vận mẫu. Có nghe mẫu." },
    vi: { name: "Viết chữ", icon: "✍️", desc: "Nét cơ bản và thứ tự nét từng chữ. Tự viết thử." },
    gt: { name: "Giao tiếp", icon: "💬", desc: "Chào hỏi và các tình huống hằng ngày." }
  };

  return { sessions: sessions, title: "tiếng Trung cơ bản", lessons: { 1: "Bài 1 – 你好 (Xin chào)", 2: "Bài 2 – 汉语难吗？(Chữ trong phiếu luyện viết)", 9: "Chủ đề thường ngày (học thêm, ngoài bài của cô)" }, steps: steps, toneBank: toneBank, chars: chars, tracks: tracks };
})();
