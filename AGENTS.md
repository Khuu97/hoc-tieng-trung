# Hướng dẫn cho AI/người cùng sửa repo

- Web tĩnh, không build. `/` chọn ngôn ngữ, `/zh/` tiếng Trung, `/en/` tiếng Anh. Xem README.md.
- Nội dung bài tiếng Anh nằm hết trong `en/js/data.js`; đừng đổi id bước cũ (tiến độ người học gắn với id).
- Tiếng Anh chỉ dùng IPA, không hiển thị "đọc bồi/ghép âm" bằng chữ Việt.
- Tên mp3 của một câu = slug + mã băm của chính câu đó (`en/js/speak.js`); sửa câu nào thì phải tạo lại mp3 (`tools/make_audio.py`).
- Sau khi sửa JS: `node --check`, chạy `python3 -m http.server`, tăng `?v=` trong index.html tương ứng, rồi push `main`.
