(function () {
  if (document.getElementById("vtools-bubble")) return;

  const path = window.location.pathname || "";
  const inSubdir = path.includes("/p/");
  const base = inSubdir ? "../" : "";

  const isMergerPage = path.endsWith("tra-cuu-sap-nhap-bhxh.html");
  const isHoSoPage = path.endsWith("tao-ho-so.html");

  const wrap = document.createElement("div");
  wrap.id = "vtools-bubble";
  wrap.className = "vtools-bubble";

  wrap.innerHTML = `
    <div class="vtools-menu" id="vtools-menu" role="menu" aria-label="Danh sách Tiện ích">
      <div class="vtools-menu-hdr">Tiện ích nhanh</div>
      <a href="${base}tra-cuu-sap-nhap-bhxh.html" class="vtools-item ${isMergerPage ? "is-current" : ""}" role="menuitem">
        <span class="vtools-item-num">1</span>
        <span class="vtools-item-body">
          <span class="vtools-item-title">Tra cứu sáp nhập</span>
          <span class="vtools-item-sub">63 ↔ 34 Tỉnh/Xã &amp; Cơ quan BHXH</span>
        </span>
      </a>
      <a href="${base}tao-ho-so.html" class="vtools-item ${isHoSoPage ? "is-current" : ""}" role="menuitem">
        <span class="vtools-item-num">2</span>
        <span class="vtools-item-body">
          <span class="vtools-item-title">Tạo hồ sơ</span>
          <span class="vtools-item-sub">Auto xuất biểu mẫu CKS &amp; BHXH</span>
        </span>
      </a>
    </div>
    <button type="button" id="vtools-toggle" class="vtools-fab" aria-expanded="false" aria-controls="vtools-menu" title="Mở nhanh Tiện ích">
      <span class="vtools-fab-dot" aria-hidden="true"></span>
      <span>Tiện ích</span>
      <span class="vtools-fab-caret" aria-hidden="true">▴</span>
    </button>
  `;

  function mount() {
    document.body.appendChild(wrap);
    const toggleBtn = document.getElementById("vtools-toggle");
    const caret = toggleBtn.querySelector(".vtools-fab-caret");

    function setOpen(open) {
      wrap.classList.toggle("is-open", open);
      toggleBtn.setAttribute("aria-expanded", String(open));
      if (caret) caret.textContent = open ? "▾" : "▴";
    }

    toggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      setOpen(!wrap.classList.contains("is-open"));
    });

    document.addEventListener("click", (e) => {
      if (!wrap.contains(e.target)) setOpen(false);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setOpen(false);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
