# AGENTS.md — Quy ước dự án đặt phòng họp

Đọc file này trước khi viết hoặc sửa code. Mỗi quyết định dưới đây kiểm được trực tiếp trên web.

---

## 1. Màu chủ đạo: đỏ #b3121b

Nút chính (submit, đặt phòng) và mục đang được chọn (phòng đang chọn trong danh sách) dùng màu nền `#b3121b`, chữ trắng `#ffffff`.

Kiểm: bấm vào một phòng trong danh sách → thẻ đó nền đỏ. Nút "Đặt phòng" nền đỏ.

## 2. Hiển thị ngày dạng dd/mm/yyyy

Mọi ngày hiển thị cho người dùng viết theo định dạng `dd/mm/yyyy`, ví dụ `14/12/2026`.  
Dữ liệu gửi lên API và lưu trong DB vẫn giữ định dạng `yyyy-mm-dd` (`2026-12-14`).

Kiểm: màn "Lịch của tôi" hiển thị ngày dạng `14/12/2026`, không phải `2026-12-14`.

## 3. Danh sách dùng thẻ (card), không dùng bảng (table)

Danh sách phòng và danh sách lịch đặt đều trình bày bằng thẻ (`<div>` dạng card), không dùng `<table>`. Lý do: hiển thị đúng trên điện thoại.

Kiểm: màn "Phòng họp" không có `<table>`; màn "Lịch của tôi" không có `<table>`.

## 4. Hủy lịch: đổi trạng thái, không xóa dòng

Khi người dùng hủy một lịch, gọi API để đổi `status` thành `'cancelled'`. Không gọi DELETE. Lịch đã hủy vẫn hiển thị trong danh sách với nhãn **"Đã hủy"**, không có nút hủy thêm.

Kiểm: hủy một lịch → lịch vẫn còn trong danh sách, hiển thị "Đã hủy", nút hủy biến mất. Tải lại trang → lịch vẫn còn.

## 5. Xác nhận trước khi hủy

Trước khi gọi API hủy, hiện hộp thoại xác nhận bằng `window.confirm` (tiếng Việt). Nếu người dùng chọn Hủy bỏ → không làm gì.

Kiểm: bấm nút "Hủy" → trình duyệt hỏi xác nhận. Chọn Cancel → lịch không thay đổi.

## 6. Mọi thông báo bằng tiếng Việt

Thông báo lỗi, thành công, nhãn trạng thái đều viết tiếng Việt. Không dùng tiếng Anh trong UI.

Kiểm: đặt phòng thành công → thông báo tiếng Việt. Trùng giờ → thông báo tiếng Việt.

## 7. Không có chức năng thêm, sửa, xóa phòng

App chỉ hiển thị danh sách phòng (đọc từ API). Không có form tạo phòng, nút sửa phòng, hay nút xóa phòng.

Kiểm: màn "Phòng họp" không có nút/form nào để tạo hay chỉnh sửa phòng.

## 8. Không dùng dữ liệu giả từ mockup

Không hardcode tên người, tên phòng, hay dữ liệu mẫu trong code frontend. Mọi dữ liệu lấy từ API.

Kiểm: xem source code — không có chuỗi tên phòng hay tên người hardcode trong JSX (trừ owner mặc định `'Nam'` vì chưa có đăng nhập).

---

*Nguồn: tin nhắn nhóm 02/12–10/12/2026. Cập nhật lần cuối: 14/12/2026.*
