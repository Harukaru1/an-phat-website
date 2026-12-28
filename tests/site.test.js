const { test } = require("node:test");
const assert = require("node:assert/strict");

globalThis.window = globalThis;
require("../site/js/helpers.js");
require("../site/js/products.js");
const { AP, AP_PRODUCTS: products } = globalThis;

test("nhận số điện thoại Việt Nam hợp lệ", () => {
  for (const phone of ["0901234567", "0901 234 567", "+84 901.234.567", "028 66 501 715"]) {
    assert.equal(AP.phoneOk(phone), true, phone);
  }
});

test("từ chối số điện thoại sai", () => {
  for (const phone of ["", "12345", "090123456", "1901234567", "0901abc567"]) {
    assert.equal(AP.phoneOk(phone), false, phone);
  }
});

test("đổi ô khoanh sang phần trăm", () => {
  assert.deepEqual(AP.markStyle([10, 20, 30, 40]), { left: "10%", top: "20%", width: "30%", height: "40%" });
});

test("mã phần mềm không trùng nhau", () => {
  assert.equal(new Set(products.map((p) => p.id)).size, products.length);
});

test("mỗi phần mềm có đủ thông tin và ô khoanh nằm trong ảnh", () => {
  for (const p of products) {
    for (const key of ["id", "group", "job", "code", "text"]) assert.ok(p[key], `${p.id}: thiếu ${key}`);
    if (p.image === null) continue;
    for (const key of ["image", "alt", "note"]) assert.ok(p[key], `${p.id}: thiếu ${key}`);
    assert.equal(p.size.length, 2, p.id);
    const [x, y, w, h] = p.mark;
    assert.ok(x >= 0 && y >= 0 && x + w <= 100 && y + h <= 100, `${p.id}: ô khoanh ra ngoài ảnh`);
  }
});
