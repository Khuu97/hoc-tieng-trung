# Học ngoại ngữ từng bước (Trung và Anh)

Web tĩnh (HTML/CSS/JS, không cần build). Trang gốc `/` cho chọn **Tiếng Trung** (`/zh/`) hoặc **Tiếng Anh** (`/en/`). Tiến độ lưu trên máy người học (localStorage: `htt.v1` Trung, `hte.v1` Anh).

```
index.html          màn hình chọn ngôn ngữ (chuyển hướng link cũ #/... sang /zh/)
zh/                 web tiếng Trung (phát âm, viết chữ, giao tiếp, tra từ CVDICT, ôn tập)
en/                 web tiếng Anh (Đọc, Nghe, Nói, Viết, tra từ, ôn tập, các buổi học)
  js/data.js        toàn bộ nội dung bài (steps, glossary, sessions)
  js/speak.js       tên file mp3 = slug + mã băm của câu (dùng chung với công cụ)
  audio/            mp3 giọng Mỹ do máy tạo
tools/              list_speak.js, make_audio.py, verify_audio.py, asrnorm.py
```

## Thêm buổi học tiếng Anh mới
1. Thêm các bước mới vào cuối `en/js/data.js` (id nối tiếp: `do12`, `ng6`...), từ mới vào `glossary`, một mục vào `sessions`.
2. `node tools/list_speak.js > /tmp/speak.json`
3. `python3 tools/make_audio.py /tmp/speak.json` (cần sherpa-onnx, Kokoro multi-lang v1.1 và whisper tiny.en trong `/tmp/tts`, ffmpeg), rồi `python3 tools/verify_audio.py` để kiểm tra lại.
4. Tăng số `?v=` trong `en/index.html`, commit và push `main` (Vercel tự triển khai).

## Chạy thử
`python3 -m http.server 8000` rồi mở http://localhost:8000

## Ghi công
- Hanzi Writer (MIT), Hanzi Writer Data (Arphic Public License, `zh/data/hanzi/ARPHICPL.TXT`). Từ điển CVDICT (CC BY-SA 4.0).
- Âm thanh do máy tạo (sherpa-onnx, Kokoro) và kiểm tra bằng nhận dạng giọng nói, cần đối chiếu với giáo viên.
- Tra từ tiếng Anh trực tuyến: Free Dictionary API, MyMemory (dịch máy, tham khảo).
