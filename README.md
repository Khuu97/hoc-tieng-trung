# Học tiếng Trung từng bước

Web tĩnh (HTML/CSS/JS, không cần build) cho người mới học tiếng Trung: phát âm có nghe, cách viết chữ Hán (hoạt hình từng nét + tự viết), giao tiếp đơn giản, tổng kết ngày học và ôn tập nhẹ nhàng. Tiến độ lưu trên máy người học (localStorage).

## Chạy thử
`python3 -m http.server 8000` rồi mở http://localhost:8000

## Đưa lên mạng
Vercel: Import repo, Framework "Other", không cần Build Command. Hoặc GitHub Pages: Settings > Pages > Deploy from branch (main, root).

## Ghi công
- Hanzi Writer (MIT) và Hanzi Writer Data (Arphic Public License, xem data/hanzi/ARPHICPL.TXT).
- Âm thanh do máy tạo sẵn (sherpa-onnx, mô hình vits-melo-tts-zh_en), cần đối chiếu với giáo viên.
