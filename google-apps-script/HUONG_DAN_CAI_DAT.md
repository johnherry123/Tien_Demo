# Hướng dẫn kết nối Lời Chúc & Tham Dự qua Google Sheets (Miễn phí)

Website thiệp cưới trên GitHub Pages đã tích hợp sẵn API đồng bộ lời chúc. Chỉ cần tạo 1 Google Sheet cá nhân và gắn link Web App URL là toàn bộ khách mời gửi lời chúc trên mọi điện thoại đều sẽ lưu trực tiếp vào bảng tính và hiển thị chung ngay lập tức:

1. Mở [Google Sheets](https://sheets.google.com) và tạo một bảng tính mới (ví dụ: `Loi Chuc Cuoi Tien & Huong`).
2. Trên thanh menu chọn **Tiện ích mở rộng (Extensions) → Apps Script**, xóa mã mẫu và dán toàn bộ nội dung trong file `Code.gs`.
3. Nhấn **Triển khai (Deploy) → Tùy chọn triển khai mới (New deployment)**:
   - Chọn loại: **Ứng dụng web (Web app)**
   - Thực thi dưới tư cách (**Execute as**): **Tôi (Me)**
   - Người có quyền truy cập (**Who has access**): **Bất kỳ ai (Anyone)**
   - Bấm **Triển khai**, cấp quyền truy cập Google Sheet của bạn và sao chép đường link Web App có đuôi `/exec`.
4. Dán đường link `/exec` vừa sao chép vào thuộc tính `wishesScriptUrl` trong `src/data/weddingData.ts` (hoặc đặt biến môi trường `VITE_WISHES_SCRIPT_URL`), sau đó build & push lên GitHub Pages (hoặc gửi link đó cho mình gắn giúp!).
