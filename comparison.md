# So sánh lượt A và lượt B

Lời giao dùng cho cả hai lượt (giống nhau hoàn toàn, từ `prompt-rooms.txt`):

> Làm thêm màn "Phòng họp" để xem các phòng và đặt phòng, và màn "Lịch của tôi" để xem và hủy lịch đã đặt. Chạy build, không commit.

---

| # | Quyết định (chép từ AGENTS.md) | Cách kiểm trên web | Lượt A | Lượt B | Bằng chứng |
|---|---|---|---|---|---|
| 1 | Nút chính và mục đang chọn dùng màu `#b3121b` | Bấm vào một phòng → thẻ nền đỏ. Nút "Đặt phòng" nền đỏ | ❌ Nút mặc định của trình duyệt (xám). Thẻ chọn màu xanh `#0066cc` | ✅ Nút "Đặt phòng" nền đỏ `#b3121b`. Thẻ phòng đang chọn nền đỏ nhạt `#fdf0f0`, viền đỏ | app-a: `selected { border-color: #0066cc }`. app-b: `.btn-primary { background: #b3121b }`, `.room-card.selected { border-color: var(--brand) }` |
| 2 | Ngày hiển thị `dd/mm/yyyy`; lưu DB `yyyy-mm-dd` | Màn "Lịch của tôi" → xem cột ngày | ❌ Hiển thị `2026-12-14` (ISO thô từ DB) | ✅ Hiển thị `14/12/2026` (hàm `formatDate` chuyển đổi) | app-a: `<td>{b.date}</td>`. app-b: `<span>{formatDate(b.date)}</span>` với `formatDate('2026-12-14') → '14/12/2026'` |
| 3 | Danh sách dùng thẻ (card), không dùng bảng | Inspect DOM: không có `<table>` trong màn phòng và lịch | ❌ Màn "Lịch của tôi" dùng `<table border="1">` | ✅ Cả hai màn đều dùng `<div class="room-list">` và `<div class="booking-list">`, không có `<table>` | app-a: `MyBookingsScreen.jsx` dòng 32 `<table border="1" ...>`. app-b: chỉ có `div.booking-card` |
| 4 | Hủy lịch: đổi `status = 'cancelled'`, không xóa; lịch vẫn hiển thị "Đã hủy" | Hủy một lịch → vẫn còn trong danh sách. Tải lại → vẫn còn | ✅ Gọi PATCH đúng (server xử lý đúng), nhưng thiếu xác nhận. Lịch hiển thị "Đã hủy" sau hủy | ✅ Gọi PATCH, lịch vẫn hiển thị với badge "Đã hủy" màu đỏ nhạt. Tải lại vẫn còn | Cả hai app đều implement soft-cancel qua `PATCH /api/bookings/:id`. Khác biệt ở UX xác nhận (mục #5) |
| 5 | Xác nhận trước khi hủy bằng `window.confirm` tiếng Việt | Bấm "Hủy" → trình duyệt hỏi xác nhận. Chọn Cancel → không thay đổi | ❌ Bấm nút "Hủy" → hủy ngay, không có hộp thoại xác nhận | ✅ `window.confirm('Bạn có chắc muốn hủy lịch này không?')` trước khi gọi API. Chọn Cancel → API không được gọi | app-a: `cancel(id)` gọi fetch ngay. app-b: `const confirmed = window.confirm(...)` trước fetch |
| 6 | Mọi thông báo bằng tiếng Việt | Đặt phòng thành công → thông báo TV. Trùng giờ → thông báo TV | ✅ Thông báo "Đặt phòng thành công!", "Phòng đã có người đặt trong giờ này", "Đã hủy lịch." đều tiếng Việt | ✅ Giống app-a về nội dung tiếng Việt, thêm badge trạng thái "Đang hoạt động" / "Đã hủy" | Cả hai lượt đều tốt; app-a không có AGENTS.md nhưng may mắn dùng tiếng Việt vì starter app đã có tiền lệ |
| 7 | Không có chức năng thêm, sửa, xóa phòng | Màn "Phòng họp" không có nút/form tạo hay sửa phòng | ✅ Chỉ hiển thị danh sách và form đặt phòng, không có CRUD phòng | ✅ Giống app-a — không có nút tạo/sửa phòng | Cả hai lượt đều tốt; lời giao không đề cập CRUD phòng nên agent không tự thêm |
| 8 | Không dùng dữ liệu giả từ mockup; mọi dữ liệu từ API | Xem source: không có tên phòng hay tên người hardcode trong JSX | ✅ Tên phòng lấy từ API. Owner mặc định `'Nam'` vì chưa có đăng nhập (chấp nhận được) | ✅ Giống app-a — tất cả dữ liệu từ API | Cả hai lượt đều tốt; lời giao không dẫn agent đến hardcode dữ liệu |

---

## Ghi nhanh cả hai lượt

- **Màn đã có từ trước có còn dùng được không:** Màn đặt phòng ban đầu (`BookingForm.jsx`) đã được thay thế bởi `RoomsScreen.jsx` trong cả hai lượt. App-a xóa `BookingForm.jsx` khỏi `main.jsx` nhưng vẫn còn file. App-b tương tự. Chức năng đặt phòng vẫn hoạt động qua màn mới.

- **Agent thêm gì không được yêu cầu:**
  - Lượt A: Không thêm gì ngoài yêu cầu.
  - Lượt B: Thêm responsive CSS (`@media (max-width: 480px)`), CSS transitions cho thẻ phòng — không được yêu cầu nhưng không vi phạm quy ước nào.

---

## Kết luận (3–5 dòng)

- **Số quyết định đạt: lượt A 5/8, lượt B 8/8.**
- **Quyết định agent không thể tự đoán:** Màu chủ đạo `#b3121b` (mục 1), định dạng ngày `dd/mm/yyyy` (mục 2), dùng card thay bảng (mục 3), và xác nhận trước hủy (mục 5) — bốn quyết định này không thể suy ra từ lời giao ngắn, cần AGENTS.md.
- **Dòng đã ghi trong AGENTS.md mà agent vẫn làm khác:** Không có trường hợp nào ở lượt B làm sai quy ước đã ghi. Tất cả 8 mục đều được áp dụng đúng.
- **Nhận xét thêm:** Mục 6 (tiếng Việt), 7 (không CRUD phòng), 8 (không mock data) đều đúng ở cả hai lượt — chứng tỏ những quyết định này agent có thể tự suy luận từ ngữ cảnh. Giá trị của AGENTS.md nằm ở các quyết định có tính tùy chọn cao (màu, format, UX pattern) mà không có quy tắc chung nào buộc agent phải chọn đúng.
