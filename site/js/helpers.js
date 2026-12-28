// Hàm dùng chung cho main.js và bảng trượt React.
window.AP = {
  // Số Việt Nam: 0xxxxxxxxx hoặc +84xxxxxxxxx, cho phép dấu cách, chấm, gạch
  phoneOk: (value) => /^(0|\+?84)\d{9,10}$/.test(value.replace(/[\s.\-()]/g, "")),
  phoneError: "Số điện thoại chưa đúng. Ví dụ: 0901 234 567.",

  // Ô khoanh vàng, tính theo % của ảnh: mark = [trái, trên, rộng, cao]
  markStyle: ([x, y, w, h]) => ({ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` }),

  // Phóng ảnh trên khung nhỏ sao cho ô khoanh nằm giữa. frame = cao / rộng của khung.
  zoomStyle: ({ size: [iw, ih], mark: [x, y, w, h] }, zoom, frame) => {
    const tall = (zoom * ih) / iw / frame; // chiều cao ảnh so với khung
    const fit = (center, scale) => Math.min(0, Math.max(100 - scale * 100, 50 - center * scale));
    return { width: `${zoom * 100}%`, left: `${fit(x + w / 2, zoom)}%`, top: `${fit(y + h / 2, tall)}%` };
  }
};
