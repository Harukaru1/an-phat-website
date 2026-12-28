(() => {
  "use strict";
  const products = window.AP_PRODUCTS;
  const $ = (s) => document.querySelector(s);
  const list = $("#job-list");
  const panel = $("#job-panel");
  const desktopSlot = $("#job-panel-slot");
  const select = $("#need");
  const isDesktop = window.matchMedia("(min-width: 64rem)");
  let current = products[0].id;

  // Bảng mục lục: mỗi nhóm một khối, mỗi việc một dòng
  function renderList() {
    const groups = [...new Set(products.map((p) => p.group))];
    list.innerHTML = groups.map((g) => `
      <div class="border-t border-ink lg:grid lg:grid-cols-[7.5rem_1fr]">
        <h3 class="pt-3 pb-1 text-[0.9375rem] font-semibold text-muted lg:py-2.5">${g}</h3>
        <ul>${products.filter((p) => p.group === g).map((p) => `
          <li class="break-inside-avoid border-t border-rule first:border-t-0">
            <button type="button" data-id="${p.id}" class="group flex min-h-12 w-full cursor-pointer items-center justify-between gap-4 text-left text-lg font-medium hover:text-brand lg:min-h-[2.8125rem] lg:pl-4 lg:text-[1.0625rem] aria-expanded:font-semibold aria-expanded:text-brand lg:aria-expanded:bg-brand lg:aria-expanded:text-white" aria-expanded="false" aria-controls="job-panel">
              <span>${p.job}</span>
              <span class="text-[0.9375rem] font-normal text-muted lg:pr-4 lg:group-aria-expanded:text-white">${p.code}</span>
            </button>
            <p class="hidden pb-2 text-muted print:block">${p.text}</p>
          </li>`).join("")}</ul>
      </div>`).join("");
  }

  function renderPanel(p) {
    $("#panel-title").textContent = p.job;
    $("#panel-text").textContent = p.text;
    $("#panel-cta").textContent = `Nhận tư vấn về ${p.code}`;
    const img = $("#panel-img");
    $("#panel-figure").hidden = !p.image;
    $("#panel-noimg").hidden = Boolean(p.image);
    if (!p.image) return;
    [img.width, img.height] = p.size; // giữ chỗ trước, trang không giật khi ảnh tải
    img.src = p.image;
    img.alt = p.alt;
    Object.assign($("#panel-mark").style, AP.markStyle(p.mark));
    $("#panel-note").textContent = p.note;
  }

  // Máy tính: ảnh nằm bên phải. Điện thoại: dùng bảng trượt React;
  // nếu bảng trượt chưa tải xong thì mở ngay dưới dòng vừa bấm.
  function placePanel(inRow = false) {
    const row = list.querySelector(`[data-id="${current}"]`).parentElement;
    (inRow ? row : desktopSlot).append(panel);
    list.querySelectorAll("button").forEach((b) => b.setAttribute("aria-expanded", String((inRow || isDesktop.matches) && b.dataset.id === current)));
  }

  function loadSheet() {
    if (isDesktop.matches || document.querySelector("#sheet-js")) return;
    document.head.append(Object.assign(document.createElement("script"), { id: "sheet-js", src: "js/phone-sheet.js" }));
  }

  function choose(id, inRow = false) {
    current = id;
    const p = products.find((x) => x.id === id);
    renderPanel(p);
    placePanel(inRow);
    select.value = id;
  }

  renderList();
  select.innerHTML = products.map((p) => `<option value="${p.id}">${p.job} (${p.code})</option>`).join("");
  // Gửi link kèm #ems cho đồng nghiệp là mở đúng phần mềm đó
  const linked = products.find((p) => p.id === location.hash.slice(1));
  choose(linked ? linked.id : current);

  // Rê chuột là tải ảnh trước, bấm vào thấy ngay
  list.addEventListener("pointerover", (e) => {
    const p = products.find((x) => x.id === e.target.closest("button")?.dataset.id);
    if (p?.image) new Image().src = p.image;
  });

  list.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-id]");
    if (!b) return;
    history.replaceState(null, "", `#${b.dataset.id}`);
    if (isDesktop.matches) return choose(b.dataset.id);
    if (window.AP_SHEET) { choose(b.dataset.id); return window.AP_SHEET.product(b.dataset.id); }
    choose(b.dataset.id, true);
    b.scrollIntoView({ block: "start", behavior: "instant" });
  });
  select.addEventListener("change", () => choose(select.value));
  isDesktop.addEventListener("change", () => { placePanel(); loadSheet(); });
  loadSheet();
  $("#bar-lead").addEventListener("click", (e) => {
    if (!window.AP_SHEET) return; // chưa tải xong thì cuộn xuống form như bình thường
    e.preventDefault();
    window.AP_SHEET.contact();
  });

  // Menu điện thoại
  const menuBtn = $("#menu-btn");
  const menu = $("#menu");
  const setMenu = (open) => { menu.classList.toggle("hidden", !open); menuBtn.setAttribute("aria-expanded", String(open)); };
  menuBtn.addEventListener("click", () => setMenu(menu.classList.contains("hidden")));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });

  // Form demo: chưa gửi dữ liệu đi đâu. Khi làm thật, thay phần này bằng lời gọi API.
  const form = $("#contact-form");
  const done = $("#contact-done");
  const phone = $("#f-phone");
  const phoneError = $("#f-phone-error");
  phone.addEventListener("input", () => { phoneError.textContent = ""; });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!AP.phoneOk(phone.value)) { phoneError.textContent = AP.phoneError; phone.focus(); return; }
    $("#done-job").textContent = products.find((p) => p.id === select.value).job.toLowerCase();
    form.hidden = true;
    done.hidden = false;
    done.focus();
  });
  $("#again").addEventListener("click", () => { form.reset(); choose(current); done.hidden = true; form.hidden = false; form.querySelector("input").focus(); });
})();
