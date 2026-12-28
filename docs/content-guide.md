# Cập nhật nội dung

## Thêm hoặc sửa phần mềm

Sửa `site/js/products.js`. Danh mục, bảng trượt và ô chọn trong form tự cập nhật theo.

| Trường | Ý nghĩa |
|---|---|
| `id` | Mã trong đường dẫn, không trùng nhau. `ems` thành `/#ems` |
| `group` | Nhóm hiển thị. Các mục cùng nhóm nên đứng liền nhau |
| `job` | Tên công việc theo cách nhà trường gọi |
| `code` | Tên viết tắt của phần mềm |
| `text` | Mô tả ngắn |
| `image` | Đường dẫn ảnh, hoặc `null` nếu chưa có |
| `alt` | Mô tả ảnh cho người dùng trình đọc màn hình |
| `size` | `[rộng, cao]` của ảnh, tính bằng pixel |
| `mark` | Ô khoanh vàng `[trái, trên, rộng, cao]`, tính theo % của ảnh |
| `note` | Câu giải thích ô khoanh |

Bốn trường `alt`, `size`, `mark`, `note` bắt buộc khi có ảnh.

## Thêm ảnh

1. Chụp từ tài khoản demo và che mọi thông tin cá nhân.
2. Lưu dạng WebP vào `site/img/`, đặt tên theo `id`.
3. Điền `image`, `alt`, `size`, `mark`, `note`.
4. Chạy `python scripts/check_site.py`.

## Sửa phần còn lại

Số liệu, văn bản áp dụng, thông tin liên hệ và chân trang nằm trong `site/index.html`. Số điện thoại xuất hiện cả trong `site/js/phone-sheet.js`, nên khi đổi số phải build lại file đó.
