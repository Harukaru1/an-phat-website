// Danh sách phần mềm. Thêm, bớt hoặc đổi thứ tự ở đây, trang tự cập nhật.
// image: để null nếu chưa có ảnh chụp phần mềm.
// size: rộng, cao của ảnh. mark: ô khoanh vàng [trái, trên, rộng, cao] tính theo %. note: câu giải thích ô khoanh.
window.AP_PRODUCTS = [
  { id: "lib", group: "Thư viện", job: "Quản lý thư viện", code: "LIB", image: "img/lib.webp", alt: "Màn hình tổng quan LIB: số ấn phẩm, bạn đọc và danh sách mượn quá hạn",
    size: [1054, 488], mark: [80.5, 60, 15, 32], note: "Cột Hạn trả ghi rõ mỗi bạn đọc đã trễ bao nhiêu ngày.",
    text: "Mượn trả bằng mã vạch, kho tài liệu điện tử, báo cáo thống kê sách. Mở máy là thấy ai đang mượn quá hạn." },
  { id: "lib2", group: "Thư viện", job: "Thư viện đạt chuẩn", code: "LIB 2", image: "img/lib2.webp", alt: "Danh sách báo cáo tự đánh giá thư viện của các trường",
    size: [1230, 446], mark: [68.5, 46, 9.5, 43], note: "Cột Trạng thái cho biết báo cáo nào đã được duyệt.",
    text: "Nhà trường tự đánh giá thư viện theo mức, gửi lên cấp trên duyệt và theo dõi trạng thái từng báo cáo." },
  { id: "ams", group: "Học sinh", job: "Tuyển sinh đầu cấp", code: "AMS", image: "img/ams.webp", alt: "Trang chủ cổng tuyển sinh đầu cấp dành cho phụ huynh",
    size: [960, 560], mark: [55.5, 1.5, 20.5, 8], note: "Phụ huynh nộp hồ sơ và tra cứu ngay trên thanh menu.",
    text: "Phụ huynh nộp hồ sơ và tra cứu kết quả trên mạng. Nhà trường duyệt hồ sơ, xét tuyển và thống kê." },
  { id: "dms", group: "Học sinh", job: "Văn bằng, chứng chỉ", code: "DMS", image: null,
    text: "Quản lý sổ gốc, cấp phát văn bằng và cho phép tra cứu trực tuyến." },
  { id: "ems", group: "Học sinh", job: "Dạy học trực tuyến", code: "EMS", image: "img/ems.webp", alt: "Ngân hàng câu hỏi trong EMS với bộ lọc khối, môn và trạng thái duyệt",
    size: [1104, 478], mark: [90, 42, 7.5, 49], note: "Nhãn Đã duyệt nằm cạnh từng câu hỏi.",
    text: "Bài học, khóa học, bài tập và kỳ thi nằm chung một nơi. Câu hỏi được duyệt trước khi đưa vào sử dụng." },
  { id: "etest", group: "Học sinh", job: "Ngân hàng đề thi", code: "ETEST", image: null,
    text: "Xây dựng ngân hàng câu hỏi dùng chung và ra đề theo ma trận." },
  { id: "cems", group: "Cán bộ", job: "Đánh giá chuẩn giáo viên", code: "CEMS", image: "img/cems.webp", alt: "Danh sách biểu mẫu, báo cáo tổng hợp kết quả đánh giá giáo viên",
    size: [1058, 396], mark: [89.5, 50, 6, 41], note: "Bấm hình máy in để in từng biểu mẫu.",
    text: "Đánh giá chuẩn hiệu trưởng và giáo viên, sau đó in sẵn biểu mẫu tổng hợp của trường." },
  { id: "kpi", group: "Cán bộ", job: "Đánh giá cán bộ, viên chức", code: "KPI", image: "img/kpi.webp", alt: "Danh sách phiếu đánh giá dành cho giáo viên và hiệu trưởng",
    size: [1056, 484], mark: [21, 42, 33.5, 45], note: "Có phiếu riêng cho giáo viên, hiệu trưởng và lấy ý kiến.",
    text: "Tự đánh giá, đánh giá đồng nghiệp và lấy ý kiến trên cùng một bộ phiếu." },
  { id: "hrs", group: "Cán bộ", job: "Nhân sự, tiền lương", code: "HRS", image: null,
    text: "Lưu hồ sơ cán bộ, nhắc hạn nâng bậc lương và lập dự toán lương." },
  { id: "qa", group: "Nhà trường", job: "Kiểm định chất lượng", code: "QA", image: null,
    text: "Tập hợp minh chứng và thực hiện tự đánh giá kiểm định của nhà trường." },
  { id: "sms", group: "Nhà trường", job: "Hồ sơ lưu trữ", code: "SMS", image: "img/sms.webp", alt: "Màn hình tổng hợp hồ sơ theo từng phòng lưu trữ",
    size: [1280, 598], mark: [67.5, 37, 31.5, 53], note: "Số hộp, hồ sơ và văn bản của từng phòng nằm chung một bảng.",
    text: "Quản lý hồ sơ theo phòng, kho lưu trữ và theo dõi việc cho mượn tài liệu." }
];
