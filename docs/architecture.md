# Kiến trúc

Trang tĩnh, không có máy chủ ứng dụng hay cơ sở dữ liệu.

```mermaid
flowchart LR
  P[products.js<br>AP_PRODUCTS] --> M[main.js]
  P --> S[phone-sheet.js]
  H[helpers.js<br>AP] --> M
  H --> S
  M --> D[Danh mục và bảng ảnh]
  M -- màn hình hẹp --> S
  S --> B[Bảng trượt điện thoại]
```

`index.html` nạp ba script theo thứ tự `helpers.js`, `products.js`, `main.js`.

| File | Nhiệm vụ | Biến toàn cục |
|---|---|---|
| `helpers.js` | Kiểm tra số điện thoại, tính vị trí ô khoanh và độ phóng ảnh | `window.AP` |
| `products.js` | Danh sách phần mềm, dùng chung cho mọi giao diện | `window.AP_PRODUCTS` |
| `main.js` | Dựng danh mục, bảng ảnh, menu và form | Không có |
| `phone-sheet.js` | Bảng trượt trên điện thoại | `window.AP_SHEET` |

## Máy tính và điện thoại

Mốc chuyển là `64rem`. Từ mốc này trở lên, ảnh phần mềm nằm bên phải danh mục. Dưới mốc, `main.js` mới tải `phone-sheet.js`. Nếu file chưa tải xong, bảng ảnh mở ngay dưới dòng vừa bấm.

## Form liên hệ

Form chỉ kiểm tra số điện thoại rồi hiện lời cảm ơn, không gửi dữ liệu. Khi nối API cần sửa **cả hai** nơi: `main.js` và mã nguồn của `phone-sheet.js`.

## File đã build

Repo chưa có mã nguồn và cấu hình build của hai file sau:

- `site/css/style.css`: Tailwind đã nén. Class Tailwind mới sẽ không có tác dụng nếu chưa có sẵn trong file.
- `site/js/phone-sheet.js`: React và bảng trượt đã đóng gói.

Danh sách phần mềm nằm ngoài hai file này, nên đổi nội dung không cần build lại.
