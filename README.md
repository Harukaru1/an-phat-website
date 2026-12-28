<div align="center">

<img src="site/img/logo.png" alt="Logo An Phát" width="180">

# Website An Phát

Trang giới thiệu bộ phần mềm quản lý dành cho trường học, Sở GD&ĐT và UBND xã, phường.

[![Kiểm tra](https://github.com/Harukaru1/an-phat-website/actions/workflows/ci.yml/badge.svg)](https://github.com/Harukaru1/an-phat-website/actions/workflows/ci.yml)
![Trạng thái](https://img.shields.io/badge/tr%E1%BA%A1ng%20th%C3%A1i-b%E1%BA%A3n%20nh%C3%A1p-ffd23f)

[Xem bản nháp](https://claude.ai/artifact/VQQs2TqQtzQL7uLDRhE2i7) · [Kiến trúc](docs/architecture.md) · [Cập nhật nội dung](docs/content-guide.md) · [Việc còn lại](docs/open-items.md)

</div>

![Trang chủ trên máy tính](docs/images/desktop.png)

## Giới thiệu

Trang chủ bắt đầu từ câu hỏi *"Nhà trường đang cần quản lý việc gì?"*. Người xem chọn một việc, trang hiện màn hình phần mềm tương ứng và khoanh vàng chỗ đáng chú ý.

> [!NOTE]
> Đây là bản nháp. Form liên hệ mới chạy ở mức demo, **chưa gửi dữ liệu đi đâu**. Một số nội dung còn chờ xác nhận, xem [việc còn lại](docs/open-items.md).

## Tính năng

- Danh mục 11 phần mềm, chia theo 4 nhóm: Thư viện, Học sinh, Cán bộ, Nhà trường.
- Ảnh chụp phần mềm có ô khoanh và câu giải thích.
- Link thẳng tới từng phần mềm, ví dụ `/#ems`.
- Bố cục riêng cho máy tính và điện thoại. Điện thoại dùng bảng trượt, vuốt để xem phần mềm kế tiếp.
- Form để lại số, có kiểm tra định dạng số điện thoại Việt Nam.
- Bảng văn bản áp dụng để nhà trường đối chiếu, có kiểu trình bày riêng khi in.

<details>
<summary>Giao diện màn hình hẹp</summary>
<br>
<img src="docs/images/mobile.png" alt="Trang chủ trên màn hình hẹp" width="360">
</details>

## Chạy trên máy

Trang là HTML tĩnh, không cần cài thư viện. Cần Python 3.10 trở lên để chạy máy chủ thử:

```bash
git clone https://github.com/Harukaru1/an-phat-website.git
cd an-phat-website
python -m http.server 8000 --directory site
```

Mở <http://localhost:8000>.

## Kiểm tra

```bash
python scripts/check_site.py   # file, link nội bộ và dữ liệu phần mềm
node --test tests/*.test.js    # hàm dùng chung và danh mục (Node.js 22)
```

GitHub Actions chạy cả hai lệnh cho mỗi pull request và mỗi lần đẩy lên `main`.

## Cấu trúc

```text
an-phat-website/
├── site/                  Toàn bộ trang web, đưa nguyên thư mục này lên máy chủ
│   ├── index.html         Nội dung và bố cục
│   ├── css/style.css      CSS Tailwind đã build
│   ├── js/
│   │   ├── products.js    Danh sách phần mềm
│   │   ├── helpers.js     Hàm dùng chung
│   │   ├── main.js        Danh mục, menu và form
│   │   └── phone-sheet.js Bảng trượt điện thoại (React, đã build)
│   ├── img/               Logo và ảnh chụp phần mềm
│   └── fonts/             Phông Archivo
├── docs/                  Tài liệu dự án
├── scripts/               Script kiểm tra
├── tests/                 Kiểm thử JavaScript
└── .github/               CI, mẫu issue và pull request
```

## Công nghệ

HTML, JavaScript thuần, Tailwind CSS 4.3 và React 19.3 (chỉ tải trên màn hình hẹp).

## Đóng góp

Xem [CONTRIBUTING.md](CONTRIBUTING.md).

## Bản quyền

Repo không kèm giấy phép mã nguồn mở. Tên, logo, nội dung và ảnh chụp phần mềm thuộc Công ty TNHH Thiết bị & Công nghệ Phần mềm An Phát. Thành phần của bên thứ ba được liệt kê trong [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
