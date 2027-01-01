/**
 * CNTaxTools & VinhND Tax-BHXH Interactive Runtime
 * Handles:
 * 1. Scroll Progress & Floating Dock
 * 2. Slide-over Drawer Menu
 * 3. Interactive App Demo Tabs
 * 4. FAQ Accordion Toggle
 * 5. Dynamic Post Library (Filter by Category, Search, Modal Article Reader)
 */

document.addEventListener("DOMContentLoaded", () => {
  // Shared Vietnamese accent-insensitive search normalizer
  function normalizeSearchVN(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[đĐ]/g, "d")
      .toLowerCase();
  }

  function matchesSearchVN(fields, query) {
    if (!query) return true;
    const q = normalizeSearchVN(query.trim());
    if (!q) return true;
    return fields.some(f => f && normalizeSearchVN(f).includes(q));
  }

  function escapeHtmlText(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // 1. Scroll Progress Bar (#pbar) & Floating Dock (#dock)
  const pbar = document.getElementById("pbar");
  const dock = document.getElementById("dock");

  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    
    if (pbar) {
      pbar.style.width = `${scrollPercent}%`;
    }

    if (dock) {
      if (scrollTop > 380) {
        dock.classList.add("visible");
      } else {
        dock.classList.remove("visible");
      }
    }
  });

  // 2. Slide-over Drawer Menu
  const btnMenuOpen = document.getElementById("btn-menu-open");
  const btnMenuClose = document.getElementById("btn-menu-close");
  const drawer = document.getElementById("drawer");
  const drawerBackdrop = document.getElementById("drawer-backdrop");
  const drawerLinks = document.querySelectorAll(".drawer-link");

  function openDrawer() {
    drawer?.classList.add("active");
    drawerBackdrop?.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    drawer?.classList.remove("active");
    drawerBackdrop?.classList.remove("active");
    document.body.style.overflow = "";
  }

  btnMenuOpen?.addEventListener("click", openDrawer);
  btnMenuClose?.addEventListener("click", closeDrawer);
  drawerBackdrop?.addEventListener("click", closeDrawer);

  drawerLinks.forEach(link => {
    link.addEventListener("click", closeDrawer);
  });

  // 3. Interactive Demo Carousel Tabs
  const demoTabs = document.querySelectorAll(".demo-tab");
  const demoPanels = document.querySelectorAll(".demo-panel");

  demoTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const targetId = tab.getAttribute("data-target");

      // Deactivate other tabs
      demoTabs.forEach(t => t.classList.remove("active"));
      demoPanels.forEach(p => p.classList.remove("active"));

      // Activate selected tab and panel
      tab.classList.add("active");
      const targetPanel = document.getElementById(targetId);
      if (targetPanel) {
        targetPanel.classList.add("active");
      }
    });
  });

  // 4. FAQ Accordion Toggle
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach(item => {
    const btn = item.querySelector(".faq-btn");
    const body = item.querySelector(".faq-body");

    btn?.addEventListener("click", () => {
      const isOpen = item.classList.contains("active");

      // Close all other FAQs
      faqItems.forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove("active");
          const otherBody = otherItem.querySelector(".faq-body");
          if (otherBody) otherBody.style.maxHeight = null;
        }
      });

      // Toggle current FAQ
      if (!isOpen) {
        item.classList.add("active");
        if (body) body.style.maxHeight = `${body.scrollHeight}px`;
      } else {
        item.classList.remove("active");
        if (body) body.style.maxHeight = null;
      }
    });
  });

  // Shared Pagination Renderer Function
  function renderPagination(container, currentPage, totalPages, onPageChange, scrollTargetId) {
    if (!container) return;
    if (totalPages <= 1) {
      container.innerHTML = "";
      container.style.display = "none";
      return;
    }

    container.style.display = "flex";
    let pagHtml = "";

    // Nút Trước
    pagHtml += `
      <button class="software-page-btn" ${currentPage === 1 ? "disabled" : ""} data-page="${currentPage - 1}" title="Trang trước" aria-label="Trang trước">
        ‹
      </button>
    `;

    for (let p = 1; p <= totalPages; p++) {
      if (totalPages <= 10 || p === 1 || p === totalPages || (p >= currentPage - 2 && p <= currentPage + 2)) {
        pagHtml += `
          <button class="software-page-btn ${p === currentPage ? "active" : ""}" data-page="${p}" aria-label="Trang ${p}" ${p === currentPage ? 'aria-current="page"' : ""}>
            ${p}
          </button>
        `;
      } else if (p === currentPage - 3 || p === currentPage + 3) {
        pagHtml += `<span class="software-page-dots">...</span>`;
      }
    }

    // Nút Sau
    pagHtml += `
      <button class="software-page-btn" ${currentPage === totalPages ? "disabled" : ""} data-page="${currentPage + 1}" title="Trang tiếp" aria-label="Trang tiếp">
        ›
      </button>
    `;

    container.innerHTML = pagHtml;

    container.querySelectorAll(".software-page-btn:not(:disabled)").forEach(btn => {
      btn.addEventListener("click", () => {
        const targetPage = parseInt(btn.getAttribute("data-page"), 10);
        if (!isNaN(targetPage) && targetPage !== currentPage) {
          onPageChange(targetPage);
          if (scrollTargetId) {
            const el = document.getElementById(scrollTargetId);
            if (el) {
              const top = el.getBoundingClientRect().top + window.pageYOffset - 110;
              if (window.pageYOffset > top + 150) {
                window.scrollTo({ top: top, behavior: "smooth" });
              }
            }
          }
        }
      });
    });
  }

  // Helper to get any post (Articles or Pricing Quotations)
  function findAnyPost(id) {
    if (typeof getPostById === "function") return getPostById(id);
    const all = [
      ...(typeof DANH_SACH_BAI_VIET !== "undefined" ? DANH_SACH_BAI_VIET : []),
      ...(typeof DANH_SACH_BAO_GIA_CKS !== "undefined" ? DANH_SACH_BAO_GIA_CKS : []),
      ...(typeof DANH_SACH_BAO_GIA_HDDT !== "undefined" ? DANH_SACH_BAO_GIA_HDDT : []),
      ...(typeof DANH_SACH_BAO_GIA_BHXH !== "undefined" ? DANH_SACH_BAO_GIA_BHXH : []),
      ...(typeof DANH_SACH_BAO_GIA_CTKT !== "undefined" ? DANH_SACH_BAO_GIA_CTKT : [])
    ];
    return all.find(p => p.id === parseInt(id, 10));
  }

  // Modal Dialog Elements
  const postModal = document.getElementById("post-modal");
  const modalCloseBtn = document.getElementById("modal-close-btn");

  // Global openPostModal
  window.openPostModal = function(postId) {
    const post = findAnyPost(postId);
    if (!post || !postModal) return;

    document.getElementById("modal-post-badge").textContent = Array.isArray(post.tags) && post.tags.length ? post.tags.join(" · ") : post.chuDe;
    document.getElementById("modal-post-date").textContent = post.ngayDang;
    document.getElementById("modal-post-title").textContent = post.tieuDe;
    document.getElementById("modal-post-author").textContent = post.tacGia;
    const fbConnectHtml = `
      <div class="fb-connect-card">
        <div class="fb-connect-info">
          <p class="fb-connect-desc">Theo dõi <strong>VINHND</strong> trên facebook để cập nhật nhanh mẹo xử lý lỗi Thuế điện tử, BHXH, Hải quan, Hóa đơn điện tử &amp; Chữ ký số mới nhất.</p>
        </div>
        <a href="https://www.facebook.com/vinhndchukyso/" target="_blank" rel="noopener" class="btn-fb-primary">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
          <span>Facebook VinhND ↗</span>
        </a>
      </div>`;
    document.getElementById("modal-post-text").innerHTML = post.noiDungChiTiet + fbConnectHtml;

    const openStandaloneBtn = document.getElementById("modal-open-standalone");
    if (openStandaloneBtn) {
      openStandaloneBtn.href = `p/${post.id}.html`;
    }

    const copyLinkBtn = document.getElementById("modal-copy-link");
    if (copyLinkBtn) {
      copyLinkBtn.onclick = function() {
        const url = new URL(`p/${post.id}.html`, window.location.href).href;
        navigator.clipboard.writeText(url).then(() => {
          const toast = document.getElementById("toast-msg");
          if (toast) {
            toast.classList.add("show");
            setTimeout(() => toast.classList.remove("show"), 2500);
          }
        });
      };
    }

    postModal.showModal();

    // Track modal article view in GA4
    if (typeof gtag === "function") {
      gtag("event", "view_article_modal", {
        article_id: String(post.id),
        article_title: post.tieuDe,
        article_category: post.chuDe
      });
    }
  };

  modalCloseBtn?.addEventListener("click", () => postModal?.close());
  postModal?.addEventListener("click", (e) => {
    if (e.target === postModal) postModal.close();
  });

  // Auto-open modal if URL parameter ?id=... is present on homepage
  const urlParams = new URLSearchParams(window.location.search);
  const initialId = parseInt(urlParams.get("id"), 10);
  if (!isNaN(initialId)) {
    setTimeout(() => window.openPostModal(initialId), 150);
  }

  // ================= 5.1. CÁC BẢNG BÁO GIÁ DỊCH VỤ (CKS, HĐĐT, BHXH, Chứng từ TNCN) =================
  function initPricingSection(cfg) {
    const items = cfg.data;
    const container = document.getElementById(cfg.containerId);
    if (!Array.isArray(items) || !container) return;

    let searchQuery = "";
    let currentPage = 1;
    const pageSize = cfg.pageSize || 5;
    const searchInput = document.getElementById(cfg.searchInputId);
    const countIndicator = document.getElementById(cfg.countId);
    const pagination = document.getElementById(cfg.paginationId);

    function renderList() {
      const filtered = items.filter(item =>
        matchesSearchVN([item.tieuDe, item.nhaCungCap, item.tomTat], searchQuery)
      );

      const totalItems = filtered.length;
      const totalPages = Math.ceil(totalItems / pageSize);
      if (currentPage > totalPages) {
        currentPage = Math.max(1, totalPages);
      }

      const startIndex = (currentPage - 1) * pageSize;
      const pagedItems = filtered.slice(startIndex, startIndex + pageSize);

      if (countIndicator) {
        const start = totalItems > 0 ? startIndex + 1 : 0;
        const end = Math.min(startIndex + pageSize, totalItems);
        countIndicator.textContent = `Hiển thị ${start}-${end} trong ${totalItems} báo giá (Trang ${currentPage}/${totalPages || 1})`;
      }

      if (totalItems === 0) {
        container.innerHTML = `
          <div style="text-align: center; padding: 2.5rem 1rem; color: var(--text-muted); background: var(--paper); border-radius: var(--radius); border: 1px dashed var(--border);">
            <p style="font-size: 1.05rem; font-weight: 600; color: var(--text); margin-bottom: 8px;">Không tìm thấy báo giá phù hợp với "${searchQuery}".</p>
            <p style="font-size: 0.88rem; margin-bottom: 12px;">${cfg.emptyHint}</p>
            <a href="https://zalo.me/0888999637" target="_blank" rel="noopener" class="btn btn-mint" style="display: inline-flex; font-size: 0.85rem;">Liên hệ Zalo tư vấn báo giá ngay ↗</a>
          </div>
        `;
        if (pagination) {
          pagination.innerHTML = "";
          pagination.style.display = "none";
        }
        return;
      }

      container.innerHTML = pagedItems.map(item => {
        const logoImg = item.anh ? `<img src="${item.anh}" alt="${item.nhaCungCap || cfg.defaultAlt}" class="cks-list-logo">` : '';
        const vendorName = item.nhaCungCap || cfg.defaultAlt;
        const badgeTags = cfg.badges.map(b => `<span class="software-filename-tag">${b}</span>`).join("");
        return `
          <article class="cks-list-item">
            <div style="display: flex; align-items: center; gap: 10px;">
              ${logoImg}
            </div>
            <div class="cks-list-main">
              <h3 class="cks-list-title" onclick="openPostModal(${item.id})">${item.tieuDe}</h3>
              <div class="cks-list-meta">
                <span class="software-cat-tag">${vendorName}</span>
                ${badgeTags}
              </div>
            </div>
            <div class="cks-list-actions">
              <button class="btn-download-direct" onclick="openPostModal(${item.id})" title="Xem chi tiết bảng giá">
                <span>📋 Xem báo giá ↗</span>
              </button>
              <a href="https://zalo.me/0888999637" target="_blank" rel="noopener" class="btn-drive-view" title="Nhận báo giá ưu đãi qua Zalo">
                <span>💬 Báo giá Zalo</span>
              </a>
            </div>
          </article>
        `;
      }).join("");

      renderPagination(pagination, currentPage, totalPages, (newPage) => {
        currentPage = newPage;
        renderList();
      }, cfg.containerId);
    }

    searchInput?.addEventListener("input", (e) => {
      searchQuery = e.target.value.trim();
      currentPage = 1;
      renderList();
    });

    renderList();
  }

  if (typeof DANH_SACH_BAO_GIA_CKS !== "undefined") {
    initPricingSection({
      data: DANH_SACH_BAO_GIA_CKS,
      containerId: "cks-container",
      searchInputId: "cks-search-input",
      countId: "cks-count-indicator",
      paginationId: "cks-pagination",
      defaultAlt: "Chữ ký số",
      badges: ["Đã có 10% VAT & Token", "Cấp mới & Gia hạn 1-3 năm"],
      emptyHint: "Vui lòng thử tìm từ khóa khác (ví dụ: Viettel, FPT, VNPT, Fast-CA, CA2, VinCA)..."
    });
  }

  if (typeof DANH_SACH_BAO_GIA_HDDT !== "undefined") {
    initPricingSection({
      data: DANH_SACH_BAO_GIA_HDDT,
      containerId: "hddt-container",
      searchInputId: "hddt-search-input",
      countId: "hddt-count-indicator",
      paginationId: "hddt-pagination",
      defaultAlt: "Hóa đơn điện tử",
      badges: ["Chiết khấu 15% - 25%", "Cấp mới & Gia hạn"],
      emptyHint: "Vui lòng thử tìm từ khóa khác (ví dụ: Viettel, M-Invoice, Cyberbill, EasyInvoice)..."
    });
  }

  if (typeof DANH_SACH_BAO_GIA_BHXH !== "undefined") {
    initPricingSection({
      data: DANH_SACH_BAO_GIA_BHXH,
      containerId: "bhxh-container",
      searchInputId: "bhxh-search-input",
      countId: "bhxh-count-indicator",
      paginationId: "bhxh-pagination",
      defaultAlt: "Phần mềm BHXH",
      badges: ["Chiết khấu 10% - 15%", "Gói 1 - 4 năm"],
      emptyHint: "Vui lòng thử tìm từ khóa khác (ví dụ: Viettel, EFY, VNPT)..."
    });
  }

  if (typeof DANH_SACH_BAO_GIA_CTKT !== "undefined") {
    initPricingSection({
      data: DANH_SACH_BAO_GIA_CTKT,
      containerId: "ctkt-container",
      searchInputId: "ctkt-search-input",
      countId: "ctkt-count-indicator",
      paginationId: "ctkt-pagination",
      defaultAlt: "Chứng từ TNCN",
      badges: ["Chiết khấu 15% - 20%", "Cấp mới & Gia hạn"],
      emptyHint: "Vui lòng thử tìm từ khóa khác (ví dụ: Viettel, EasyPIT, Cyberbill)..."
    });
  }

  // ================= 5.2. THƯ VIỆN BÀI VIẾT HƯỚNG DẪN (Compact List View, TOC Sidebar & Smart Search/Sort) =================
  if (typeof DANH_SACH_BAI_VIET !== "undefined") {
    const urlParams = new URLSearchParams(window.location.search);
    const validCats = new Set(typeof CHUYEN_MUC_BAI_VIET !== "undefined" ? CHUYEN_MUC_BAI_VIET : ["Tất cả"]);
    const initialCatParam = urlParams.get("cat");
    const initialSubParam = (urlParams.get("sub") || "").trim();
    let postCurrentCategory = (initialCatParam && validCats.has(initialCatParam)) ? initialCatParam : "Tất cả";
    let postCurrentSubCategory = initialSubParam || "Tất cả";
    let postSearchQuery = (urlParams.get("q") || "").trim();
    let postSortMode = "default";
    let postCurrentPage = 1;

    const pillsContainer = document.getElementById("category-pills");
    const catSelect = document.getElementById("post-category-select");
    const subtagBar = document.getElementById("post-subtag-bar");
    const postsContainer = document.getElementById("posts-container");
    const searchInput = document.getElementById("post-search-input");
    const postCountIndicator = document.getElementById("post-count-indicator");
    const postsPagination = document.getElementById("posts-pagination");
    const sortSelect = document.getElementById("post-sort-select");
    const pageSizeSelect = document.getElementById("post-page-size-select");
    const quickChipsContainer = document.getElementById("post-quick-chips");
    const softwareHintBox = document.getElementById("post-software-hint");

    let POST_PAGE_SIZE = pageSizeSelect ? (parseInt(pageSizeSelect.value, 10) || 10) : 5;
    if (searchInput && postSearchQuery) {
      searchInput.value = postSearchQuery;
    }

    const SUB_MENU_CONFIG = {
      "Chứng từ TNCN": [
        { label: "Quy định & Biểu mẫu chung", match: p => [61, 62, 66, 76].includes(p.id) },
        { label: "Chứng từ MISA AMIS", match: p => [63, 64, 65].includes(p.id) },
        { label: "Chứng từ Cyberbill", match: p => [67, 68].includes(p.id) },
        { label: "Chứng từ M-Invoice", match: p => [69, 70, 71, 72, 73, 74, 75].includes(p.id) },
        { label: "Chứng từ Viettel S-Invoice", match: p => [78].includes(p.id) }
      ],
      "Hải Quan": [
        { label: "Đăng ký, Reset & Làm sạch (customs / dksd)", match: p => [47, 46, 45, 25, 44, 49].includes(p.id) },
        { label: "Thanh toán ePayment 24/7 & User ID", match: p => [50, 51, 53].includes(p.id) },
        { label: "Phần mềm ECUS5VNACCS Thái Sơn", match: p => [81, 82].includes(p.id) }
      ],
      "Chữ ký số & Kỹ thuật": [
        { label: "Ký số file Excel, Word, PDF", match: p => [83, 84, 85, 86].includes(p.id) },
        { label: "Cấp bù Chứng thư số (HILO, I-CA, VIN-CA)", match: p => [55, 56].includes(p.id) },
        { label: "Sửa lỗi kỹ thuật & Ký số cổng DVC", match: p => [52, 21, 79].includes(p.id) }
      ],
      "Dịch vụ công quốc gia dichvucong.gov.vn": [
        { label: "VNeID, Quyết toán TNCN & Người phụ thuộc", match: p => [22, 23, 21, 24, 7, 28].includes(p.id) },
        { label: "Đăng ký thuế TT 90 & MST cho thuê BĐS", match: p => [30, 27].includes(p.id) }
      ]
    };

    function sortCategoryItems(cat, items) {
      const list = [...items];
      if (cat === "Hải Quan" || cat === "Dịch vụ công quốc gia dichvucong.gov.vn" || cat === "Dịch vụ công Thuế dichvucong.gdt.gov.vn" || cat === "Chứng từ TNCN" || cat === "Dịch vụ công Kho bạc nhà nước dvc.vst.mof.gov.vn") {
        list.sort((a, b) => (a.seriOrder || 999) - (b.seriOrder || 999) || a.id - b.id);
      }
      return list;
    }

    function getPostSubgroups(cat) {
      const defs = SUB_MENU_CONFIG[cat];
      if (!defs || !defs.length) return [];
      const catItems = sortCategoryItems(cat, DANH_SACH_BAI_VIET.filter(p => postMatchesCategory(p, cat)));
      const matchedIds = new Set();
      const subgroups = defs.map(def => {
        const subItems = catItems.filter(p => def.match(p));
        subItems.forEach(p => matchedIds.add(p.id));
        return { label: def.label, items: subItems };
      }).filter(g => g.items.length > 0);
      const rest = catItems.filter(p => !matchedIds.has(p.id));
      if (rest.length > 0) {
        subgroups.push({ label: "Hướng dẫn khác", items: rest });
      }
      return subgroups;
    }

    function postMatchesCategory(post, cat) {
      if (cat === "Tất cả") return true;
      return post.chuDe === cat ||
        (Array.isArray(post.tags) && post.tags.includes(cat)) ||
        (cat === "Dịch vụ công quốc gia dichvucong.gov.vn" && post.seriId === "dvc-tncn") ||
        (cat === "Hải Quan" && post.seriId === "hai-quan");
    }

    function postMatchesSubCategory(post, cat, subCat) {
      if (!subCat || subCat === "Tất cả") return true;
      const subgroups = getPostSubgroups(cat);
      const target = subgroups.find(g => g.label === subCat);
      if (!target) return true;
      return target.items.some(p => p.id === post.id);
    }

    function setActiveCategoryPill(cat) {
      if (!pillsContainer) return;
      pillsContainer.querySelectorAll(".cat-pill").forEach(p => {
        p.classList.toggle("active", p.getAttribute("data-cat") === cat);
      });
    }

    function renderSubtagBar() {
      if (!subtagBar) return;
      const subgroups = getPostSubgroups(postCurrentCategory);
      if (!subgroups.length) {
        subtagBar.classList.remove("is-visible");
        subtagBar.innerHTML = "";
        return;
      }
      const totalCat = subgroups.reduce((acc, g) => acc + g.items.length, 0);
      const validSubs = new Set(subgroups.map(g => g.label));
      if (postCurrentSubCategory !== "Tất cả" && !validSubs.has(postCurrentSubCategory)) {
        postCurrentSubCategory = "Tất cả";
      }
      const allBtn = `<button type="button" class="post-subtag-pill ${postCurrentSubCategory === "Tất cả" ? "is-active" : ""}" data-sub-cat="Tất cả"><span>Tất cả</span><span class="subtag-pill-count">${totalCat}</span></button>`;
      const subBtns = subgroups.map(g =>
        `<button type="button" class="post-subtag-pill ${postCurrentSubCategory === g.label ? "is-active" : ""}" data-sub-cat="${escapeHtmlText(g.label)}"><span>${escapeHtmlText(g.label)}</span><span class="subtag-pill-count">${g.items.length}</span></button>`
      ).join("");
      const resetBtn = postCurrentSubCategory !== "Tất cả"
        ? `<button type="button" class="post-subtag-reset" id="post-subtag-reset-btn">✕ Xem toàn bộ ${escapeHtmlText(postCurrentCategory)}</button>`
        : "";
      subtagBar.innerHTML = `
        <div class="post-subtag-head">
          <span class="post-subtag-label">📂 ${escapeHtmlText(postCurrentCategory)} · Chọn nhanh nhóm con:</span>
          ${resetBtn}
        </div>
        <div class="post-subtag-pills-wrap">${allBtn}${subBtns}</div>
      `;
      subtagBar.classList.add("is-visible");

      subtagBar.querySelectorAll(".post-subtag-pill").forEach(btn => {
        btn.addEventListener("click", () => {
          selectCategory(postCurrentCategory, btn.getAttribute("data-sub-cat") || "Tất cả");
        });
      });
      document.getElementById("post-subtag-reset-btn")?.addEventListener("click", () => {
        selectCategory(postCurrentCategory, "Tất cả");
      });
    }

    function selectCategory(cat, subCat = "Tất cả", opts = {}) {
      const syncTocExpand = opts.syncTocExpand !== false;
      postCurrentCategory = cat;
      postCurrentSubCategory = subCat || "Tất cả";
      postCurrentPage = 1;
      setActiveCategoryPill(cat);
      if (catSelect) catSelect.value = cat;
      document.querySelectorAll("#library-toc-tree .toc-group-btn[data-filter-cat]").forEach(btn => {
        const isCat = btn.getAttribute("data-filter-cat") === cat;
        btn.classList.toggle("is-active", isCat);
        if (syncTocExpand && isCat && postCurrentSubCategory !== "Tất cả") {
          const grpKey = btn.getAttribute("data-toc-group");
          btn.setAttribute("aria-expanded", "true");
          document.getElementById("toc-sub-" + grpKey)?.classList.add("is-open");
        }
      });
      document.querySelectorAll("#library-toc-tree .toc-subgroup-btn").forEach(btn => {
        const isSub = btn.getAttribute("data-parent-cat") === cat && btn.getAttribute("data-sub-cat") === postCurrentSubCategory;
        btn.classList.toggle("is-active", isSub);
        if (syncTocExpand && isSub) {
          const subKey = btn.getAttribute("data-toc-subgroup");
          btn.setAttribute("aria-expanded", "true");
          document.getElementById("toc-sub-lvl2-" + subKey)?.classList.add("is-open");
        }
      });
      renderSubtagBar();
      renderPosts();
    }

    // Render Category Dropdown (compact replacement for pill rows on bai-viet.html)
    if (catSelect && typeof CHUYEN_MUC_BAI_VIET !== "undefined") {
      catSelect.innerHTML = CHUYEN_MUC_BAI_VIET.map(cat => {
        const count = DANH_SACH_BAI_VIET.filter(p => postMatchesCategory(p, cat)).length;
        const label = cat === "Tất cả" ? `Chuyên mục: Tất cả (${count})` : `${cat} (${count})`;
        return `<option value="${escapeHtmlText(cat)}" ${cat === postCurrentCategory ? "selected" : ""}>${escapeHtmlText(label)}</option>`;
      }).join("");

      catSelect.addEventListener("change", () => {
        selectCategory(catSelect.value);
      });
    }

    // Render Category Pills with Counts (if container exists)
    if (pillsContainer && typeof CHUYEN_MUC_BAI_VIET !== "undefined") {
      pillsContainer.innerHTML = CHUYEN_MUC_BAI_VIET.map(cat => {
        const count = DANH_SACH_BAI_VIET.filter(p => postMatchesCategory(p, cat)).length;
        return `
          <button class="cat-pill ${cat === postCurrentCategory ? "active" : ""}" data-cat="${cat}">
            ${cat} <span class="pill-count">${count}</span>
          </button>
        `;
      }).join("");

      pillsContainer.querySelectorAll(".cat-pill").forEach(pill => {
        pill.addEventListener("click", () => {
          selectCategory(pill.getAttribute("data-cat"));
        });
      });
    }

    // Helper for category badge classes
    function getCategoryBadgeClass(category) {
      if (category.includes("Hải Quan") || category.includes("ECUS5")) return "article-cat-hq";
      if (category.toLowerCase().includes("bhxh")) return "article-cat-bhxh";
      if (category.includes("Kho bạc") || category.includes("Thuế") || category.includes("dichvucong") || category.includes("Đăng ký kinh doanh")) return "article-cat-thue";
      if (category.includes("Hóa đơn")) return "article-cat-hddt";
      return "article-cat-cks";
    }

    function getCategoryIcon(category) {
      if (category.includes("Hải Quan") || category.includes("ECUS5")) return "🚢";
      if (category.includes("Kho bạc")) return "🏦";
      if (category.includes("Đăng ký kinh doanh")) return "🏢";
      if (category.toLowerCase().includes("bhxh")) return "🛡️";
      if (category.includes("dichvucong")) return "🌐";
      if (category.includes("Chứng từ")) return "🧾";
      if (category.includes("Thuế")) return "🏛️";
      if (category.includes("Hóa đơn")) return "🧾";
      return "🔑";
    }

    function normalizeAllCapsTitle(title) {
      const letters = title.replace(/[^A-Za-zÀ-ỹ]/g, "");
      if (!letters) return title;
      const upperCount = (letters.match(/[A-ZÀÁẢÃẠÂẦẤẨẪẬĂẰẮẲẴẶĐÈÉẺẼẸÊỀẾỂỄỆÌÍỈĨỊÒÓỎÕỌÔỒỐỔỖỘƠỜỚỞỠỢÙÚỦŨỤƯỪỨỬỮỰỲÝỶỸỴ]/g) || []).length;
      if (upperCount / letters.length <= 0.72) return title;
      const acronyms = new Set(["MST", "BĐS", "DVC", "DVCQG", "TNCN", "BHXH", "VNPT", "USB", "CKS", "VNACCS", "VNeID", "XML", "PDF", "QA", "Zalo", "OA", "HTKK", "I-CA", "VIN-CA", "HILO-CA"]);
      return title.split(/(\s+)/).map((tok, idx) => {
        if (/^\s+$/.test(tok)) return tok;
        if (/^https?:\/\//i.test(tok) || /\.(gov\.vn|vn|com)/i.test(tok)) return tok.toLowerCase();
        if (acronyms.has(tok.toUpperCase())) return tok.toUpperCase();
        const lower = tok.toLocaleLowerCase("vi-VN");
        if (idx === 0) return lower.charAt(0).toLocaleUpperCase("vi-VN") + lower.slice(1);
        return lower;
      }).join("");
    }

    function formatArticleTitle(rawTitle) {
      const clean = normalizeAllCapsTitle(String(rawTitle || "").trim());
      const tokenRe = /\(\s*(?:https?:\/\/[^\s)<>]+|(?:[a-z0-9-]+\.)+(?:gov\.vn|vnpt-bhxh\.vn|vn|com)(?:\/[^\s)<>]*)?)\s*\)|https?:\/\/[^\s)<>]+|\b(?:[a-z0-9-]+\.)+(?:gov\.vn|vnpt-bhxh\.vn)(?:\/[^\s)<>]*)?|'[^']{4,110}'|(?<![A-Za-zÀ-ỹ0-9_])(?:Mẫu\s+(?:cam\s+kết\s+)?(?=[A-Za-zÀ-ỹ0-9/-]*\d)[A-Za-zÀ-ỹ0-9/-]+|Nghị\s+định\s+\d+\/\d+(?:\/NĐ-CP)?|NĐ\s+\d+\/\d+(?:\/NĐ-CP)?|Thông\s+tư\s+\d+\/\d+\/TT-BTC|Thông\s+tư\s+\d+|TT\s+\d+\/\d+(?:\/TT-BTC)?|01\/ĐKTĐ-CTĐT|08\/CK-TNCN|04\/SS-CTĐT|03\/TNCN|\d{2}-\d{2}-\d{4}|\d{2}\/\d{2}\/\d{4}|\d-\d-\d{4}|01\/NVT|05-QTT-TNCN|20-ĐKT-TH|I-CA|VIN-CA|HILO-CA)(?![A-Za-zÀ-ỹ0-9_])/gi;
      let htmlOut = "";
      let lastIdx = 0;
      let m;
      while ((m = tokenRe.exec(clean)) !== null) {
        if (m.index > lastIdx) {
          htmlOut += escapeHtmlText(clean.slice(lastIdx, m.index));
        }
        const fullMatch = m[0];
        if (/^\(/.test(fullMatch)) {
          const inner = fullMatch.replace(/^\(\s*|\s*\)$/g, "");
          const disp = inner.replace(/^https?:\/\//i, "").replace(/\/$/, "");
          htmlOut += `<span class="title-link-chip">🌐 ${escapeHtmlText(disp)}</span>`;
        } else if (/^https?:\/\//i.test(fullMatch) || /\.(?:gov\.vn|vnpt-bhxh\.vn)/i.test(fullMatch)) {
          const disp = fullMatch.replace(/^https?:\/\//i, "").replace(/\/$/, "");
          htmlOut += `<span class="title-link-chip">🌐 ${escapeHtmlText(disp)}</span>`;
        } else if (fullMatch.startsWith("'") && fullMatch.endsWith("'")) {
          htmlOut += `<span class="title-error-chip">${escapeHtmlText(fullMatch)}</span>`;
        } else {
          htmlOut += `<span class="title-key-hl">${escapeHtmlText(fullMatch)}</span>`;
        }
        lastIdx = tokenRe.lastIndex;
      }
      if (lastIdx < clean.length) {
        htmlOut += escapeHtmlText(clean.slice(lastIdx));
      }
      return htmlOut;
    }

    function getArticleTypePill(post) {
      const t = (post.tieuDe || "").toLowerCase();
      if (t.includes("lỗi") || t.includes("reset") || t.includes("smart app control") || t.includes("khắc phục")) {
        return `<span class="article-type-pill">🛠️ Xử lý lỗi</span>`;
      }
      if (t.includes("tổng hợp") || t.includes("chính sách")) {
        return `<span class="article-type-pill">📊 Tổng hợp</span>`;
      }
      if (t.includes("thông báo")) {
        return `<span class="article-type-pill">📢 Thông báo</span>`;
      }
      return "";
    }

    const newestPostIds = new Set(DANH_SACH_BAI_VIET.slice(0, 3).map(p => p.id));

    // Render Posts as Compact List Rows (Tags displayed inline with Date & Author)
    function updateSoftwareCrossHint() {
      if (!softwareHintBox) return;
      if (!postSearchQuery || typeof DANH_SACH_PHAN_MEM === "undefined") {
        softwareHintBox.classList.remove("is-visible");
        softwareHintBox.innerHTML = "";
        return;
      }
      const swMatches = DANH_SACH_PHAN_MEM.filter(item =>
        matchesSearchVN([item.tenHienThi, item.tenFile, item.moTa, item.danhMuc, ...(item.tags || [])], postSearchQuery)
      );
      if (swMatches.length === 0) {
        softwareHintBox.classList.remove("is-visible");
        softwareHintBox.innerHTML = "";
        return;
      }
      const targetUrl = `phan-mem.html?q=${encodeURIComponent(postSearchQuery)}`;
      softwareHintBox.innerHTML = `
        <span>💾 Tìm thấy <strong>${swMatches.length}</strong> phần mềm / driver khớp từ khóa <em>“${escapeHtmlText(postSearchQuery)}”</em></span>
        <a href="${targetUrl}" target="_blank" rel="noopener" style="font-weight:700; color:inherit; text-decoration:underline; white-space:nowrap;">Mở trong Kho Phần Mềm ↗</a>
      `;
      softwareHintBox.classList.add("is-visible");
    }

    function renderPosts() {
      if (!postsContainer) return;
      updateSoftwareCrossHint();

      const filtered = DANH_SACH_BAI_VIET.filter(post => {
        const matchCat = postMatchesCategory(post, postCurrentCategory);
        const matchSub = postMatchesSubCategory(post, postCurrentCategory, postCurrentSubCategory);
        const tagsList = Array.isArray(post.tags) ? post.tags : [post.chuDe];
        const matchSearch = matchesSearchVN([post.tieuDe, post.tomTat, post.chuDe, ...tagsList], postSearchQuery);
        return matchCat && matchSub && matchSearch;
      });

      if (postSortMode === "newest") {
        filtered.sort((a, b) => b.id - a.id);
      } else if (postSortMode === "oldest") {
        filtered.sort((a, b) => a.id - b.id);
      } else if (postSortMode === "title-az") {
        filtered.sort((a, b) => a.tieuDe.localeCompare(b.tieuDe, "vi"));
      } else if (postCurrentCategory === "Hải Quan" || postCurrentCategory === "Dịch vụ công quốc gia dichvucong.gov.vn" || postCurrentCategory === "Dịch vụ công Thuế dichvucong.gdt.gov.vn" || postCurrentCategory === "Chứng từ TNCN" || postCurrentCategory === "Dịch vụ công Kho bạc nhà nước dvc.vst.mof.gov.vn") {
        filtered.sort((a, b) => (a.seriOrder || a.id) - (b.seriOrder || b.id));
      }

      const totalItems = filtered.length;
      const totalPages = Math.ceil(totalItems / POST_PAGE_SIZE);

      if (postCurrentPage > totalPages) {
        postCurrentPage = Math.max(1, totalPages);
      }

      const startIndex = (postCurrentPage - 1) * POST_PAGE_SIZE;
      const pagedItems = filtered.slice(startIndex, startIndex + POST_PAGE_SIZE);

      if (postCountIndicator) {
        const start = totalItems > 0 ? startIndex + 1 : 0;
        const end = Math.min(startIndex + POST_PAGE_SIZE, totalItems);
        postCountIndicator.textContent = `Hiển thị ${start}-${end} trong ${totalItems} bài viết (Trang ${postCurrentPage}/${totalPages || 1})`;
      }

      if (totalItems === 0) {
        postsContainer.innerHTML = `
          <div style="text-align: center; padding: 2.5rem 1rem; color: var(--text-muted); background: var(--paper); border-radius: var(--radius); border: 1px dashed var(--border);">
            <p style="font-size: 1.05rem; font-weight: 600; color: var(--text); margin-bottom: 8px;">Không tìm thấy bài viết phù hợp với từ khóa "${escapeHtmlText(postSearchQuery)}".</p>
            <p style="font-size: 0.88rem;">Vui lòng thử tìm với từ khóa khác (ví dụ: eTax, Java, BHXH, XML, hóa đơn)...</p>
          </div>
        `;
        if (postsPagination) {
          postsPagination.innerHTML = "";
          postsPagination.style.display = "none";
        }
        return;
      }

      postsContainer.innerHTML = pagedItems.map(post => {
        const seriTotal = (post.seriId && typeof getSeriPosts === "function") ? getSeriPosts(post.seriId).length : 5;
        const seriIcon = "📂";
        const seriLabel = post.seriId === "dvc-gdt" ? `Bài ${post.seriOrder}` : `Bài ${post.seriOrder}/${seriTotal}`;
        const seriBadgeHtml = post.seriOrder
          ? `<span class="article-type-pill" style="color:var(--brand); font-weight:700; border-color:rgba(8,127,112,0.28);">${seriIcon} ${seriLabel}</span>`
          : "";
        const postCats = Array.isArray(post.tags)
          ? post.tags.filter(Boolean)
          : (post.chuDe && post.chuDe !== "Chưa phân loại" ? [post.chuDe] : []);
        const catBadgesHtml = postCats.length
          ? postCats.map(cat =>
              `<button type="button" class="article-meta-tag" data-inline-cat="${escapeHtmlText(cat)}" title="Lọc nhanh theo tag ${escapeHtmlText(cat)}">${escapeHtmlText(cat)}</button>`
            ).join("<span>·</span>")
          : `<span class="article-meta-tag" style="background: rgba(245, 158, 11, 0.14); color: #b45309; border-color: rgba(245, 158, 11, 0.35);">Chưa gắn tag</span>`;
        const newBadgeHtml = newestPostIds.has(post.id)
          ? `<span class="article-new-pill">🔥 Mới</span>`
          : "";
        const typePillHtml = getArticleTypePill(post);
        const formattedTitle = formatArticleTitle(post.tieuDe);
        const excerptHtml = post.tomTat
          ? `<p class="article-list-excerpt">${escapeHtmlText(post.tomTat)}</p>`
          : "";
        return `
          <article class="article-list-item">
            <div class="article-list-main">
              <h3 class="article-list-title" onclick="openPostModal(${post.id})">${formattedTitle}</h3>
              ${excerptHtml}
              <div class="article-list-meta">
                <span class="article-meta-dot">📅 ${post.ngayDang}</span>
                <span>·</span>
                <span class="article-meta-dot">✍️ ${post.tacGia}</span>
                <span>·</span>
                ${catBadgesHtml}
                ${seriBadgeHtml}
                ${newBadgeHtml}
                ${typePillHtml}
              </div>
            </div>
            <div class="article-list-actions">
              <button class="btn-download-direct" onclick="openPostModal(${post.id})" title="Đọc bài viết">
                <span>📖 Đọc bài viết →</span>
              </button>
              <a href="p/${post.id}.html" target="_blank" rel="noopener" class="btn-drive-view" title="Mở trang bài viết riêng">
                <span>↗ Trang riêng</span>
              </a>
            </div>
          </article>
        `;
      }).join("");

      postsContainer.querySelectorAll("[data-inline-cat]").forEach(badge => {
        badge.addEventListener("click", (e) => {
          e.stopPropagation();
          selectCategory(badge.getAttribute("data-inline-cat"));
        });
      });

      renderPagination(postsPagination, postCurrentPage, totalPages, (newPage) => {
        postCurrentPage = newPage;
        renderPosts();
      }, "posts-container");
    }

    // Quick search chips listener
    function syncQuickChips() {
      if (!quickChipsContainer) return;
      const qNorm = normalizeSearchVN(postSearchQuery);
      quickChipsContainer.querySelectorAll(".quick-search-chip").forEach(chip => {
        const chipNorm = normalizeSearchVN(chip.getAttribute("data-q") || "");
        chip.classList.toggle("is-active", Boolean(qNorm) && qNorm === chipNorm);
      });
    }

    quickChipsContainer?.querySelectorAll(".quick-search-chip").forEach(chip => {
      chip.addEventListener("click", () => {
        const qVal = chip.getAttribute("data-q") || "";
        const isAlready = normalizeSearchVN(postSearchQuery) === normalizeSearchVN(qVal);
        postSearchQuery = isAlready ? "" : qVal;
        if (searchInput) searchInput.value = postSearchQuery;
        postCurrentPage = 1;
        syncQuickChips();
        renderPosts();
      });
    });

    // Search Input Listener
    searchInput?.addEventListener("input", (e) => {
      postSearchQuery = e.target.value.trim();
      postCurrentPage = 1;
      syncQuickChips();
      renderPosts();
    });

    // Sort & Page Size Listeners
    sortSelect?.addEventListener("change", (e) => {
      postSortMode = e.target.value || "default";
      postCurrentPage = 1;
      renderPosts();
    });

    pageSizeSelect?.addEventListener("change", (e) => {
      POST_PAGE_SIZE = parseInt(e.target.value, 10) || 10;
      postCurrentPage = 1;
      renderPosts();
    });

    // Left Collapsible TOC Sidebar (Quotes + Articles by Tag + Software Links)
    const tocTreeEl = document.getElementById("library-toc-tree");
    const tocSearchEl = document.getElementById("toc-search-input");
    const tocToggleAllEl = document.getElementById("toc-toggle-all");
    const tocMobileToggleEl = document.getElementById("toc-mobile-toggle");
    const tocCardEl = document.getElementById("library-toc-card");

    if (tocMobileToggleEl && tocCardEl) {
      tocMobileToggleEl.addEventListener("click", () => {
        const isOpen = tocCardEl.classList.toggle("is-mobile-open");
        tocMobileToggleEl.setAttribute("aria-expanded", String(isOpen));
        tocMobileToggleEl.lastElementChild.textContent = isOpen ? "▴" : "▾";
      });
    }

    if (tocTreeEl) {
      const quoteGroups = [
        { label: "Báo giá Chữ ký số", items: typeof DANH_SACH_BAO_GIA_CKS !== "undefined" ? DANH_SACH_BAO_GIA_CKS : [] },
        { label: "Báo giá Hóa đơn điện tử", items: typeof DANH_SACH_BAO_GIA_HDDT !== "undefined" ? DANH_SACH_BAO_GIA_HDDT : [] },
        { label: "Báo giá Phần mềm BHXH", items: typeof DANH_SACH_BAO_GIA_BHXH !== "undefined" ? DANH_SACH_BAO_GIA_BHXH : [] },
        { label: "Báo giá Chứng từ TNCN", items: typeof DANH_SACH_BAO_GIA_CTKT !== "undefined" ? DANH_SACH_BAO_GIA_CTKT : [] }
      ];

      const tagGroups = (typeof CHUYEN_MUC_BAI_VIET !== "undefined" ? CHUYEN_MUC_BAI_VIET.slice(1) : []).map(tag => {
        const items = sortCategoryItems(tag, DANH_SACH_BAI_VIET.filter(p => postMatchesCategory(p, tag)));
        const subgroups = getPostSubgroups(tag);
        return { label: tag, filterCat: tag, items, subgroups };
      });

      const swCategories = (typeof DANH_MUC_PHAN_MEM !== "undefined" && typeof DANH_SACH_PHAN_MEM !== "undefined")
        ? DANH_MUC_PHAN_MEM.slice(1).map(cat => ({
            label: cat,
            count: DANH_SACH_PHAN_MEM.filter(sw => sw.danhMuc === cat || (Array.isArray(sw.tags) && sw.tags.includes(cat))).length,
            href: `phan-mem.html?cat=${encodeURIComponent(cat)}`
          }))
        : [];

      const TOC_CHEVRON_SVG = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>`;

      function buildArticleLinksHtml(items) {
        return items.map(item => `
          <li data-toc-text="${escapeHtmlText(normalizeSearchVN(item.tieuDe))}">
            <a href="p/${item.id}.html" target="_blank" rel="noopener" class="toc-sublink" title="${escapeHtmlText(item.tieuDe)}">${escapeHtmlText(item.tieuDe)}</a>
          </li>
        `).join("");
      }

      function buildGroupHtml(grp, idx, sectionKey) {
        const hasSubgroups = Array.isArray(grp.subgroups) && grp.subgroups.length > 0;
        const innerHtml = hasSubgroups
          ? `<div class="toc-subgroups-wrap">
              ${grp.subgroups.map((sg, sIdx) => {
                const subKey = `${sectionKey}-${idx}-${sIdx}`;
                return `
                  <div class="toc-subgroup" data-subgroup-text="${escapeHtmlText(normalizeSearchVN(sg.label))}">
                    <button type="button" class="toc-subgroup-btn" aria-expanded="false" data-toc-subgroup="${subKey}" data-parent-cat="${escapeHtmlText(grp.filterCat || "")}" data-sub-cat="${escapeHtmlText(sg.label)}">
                      <span class="toc-sub-dot" aria-hidden="true"></span>
                      <span class="toc-subgroup-label">${escapeHtmlText(sg.label)}</span>
                      <span class="toc-group-right">
                        <span class="toc-count">${sg.items.length}</span>
                        <span class="toc-chevron">${TOC_CHEVRON_SVG}</span>
                      </span>
                    </button>
                    <div class="toc-collapse" id="toc-sub-lvl2-${subKey}">
                      <div class="toc-collapse-inner">
                        <ul class="toc-sublist">${buildArticleLinksHtml(sg.items)}</ul>
                      </div>
                    </div>
                  </div>
                `;
              }).join("")}
            </div>`
          : `<ul class="toc-sublist">${buildArticleLinksHtml(grp.items)}</ul>`;

        const filterAttr = grp.filterCat ? `data-filter-cat="${escapeHtmlText(grp.filterCat)}"` : "";
        return `
          <div class="toc-group" data-group-text="${escapeHtmlText(normalizeSearchVN(grp.label))}">
            <button type="button" class="toc-group-btn" aria-expanded="false" ${filterAttr} data-toc-group="${sectionKey}-${idx}">
              <span class="toc-group-label">${escapeHtmlText(grp.label)}</span>
              <span class="toc-group-right">
                <span class="toc-count">${grp.items.length}</span>
                <span class="toc-chevron">${TOC_CHEVRON_SVG}</span>
              </span>
            </button>
            <div class="toc-collapse" id="toc-sub-${sectionKey}-${idx}">
              <div class="toc-collapse-inner">
                ${innerHtml}
              </div>
            </div>
          </div>
        `;
      }

      const swItemsHtml = swCategories.map(c => `
        <li data-toc-text="${escapeHtmlText(normalizeSearchVN(c.label))}">
          <a href="${c.href}" target="_blank" rel="noopener" class="toc-sublink">💾 ${escapeHtmlText(c.label)} (${c.count}) ↗</a>
        </li>
      `).join("") + `
        <li data-toc-text="tinh thue tncn 2027"><a href="tinh-thue-tncn.html" target="_blank" rel="noopener" class="toc-sublink">🧮 Công cụ Tính Thuế TNCN 2027 ↗</a></li>
        <li data-toc-text="auto tao ho so"><a href="tao-ho-so.html" target="_blank" rel="noopener" class="toc-sublink">📝 Auto Tạo Hồ Sơ CKS &amp; BHXH ↗</a></li>
      `;

      tocTreeEl.innerHTML = `
        <div class="toc-section">
          <button type="button" class="toc-section-btn" aria-expanded="true" data-toc-section="quotes">
            <span>🏷️ Báo giá</span>
            <span class="toc-chevron">${TOC_CHEVRON_SVG}</span>
          </button>
          <div class="toc-collapse is-open" id="toc-sec-quotes">
            <div class="toc-collapse-inner">
              <div class="toc-section-groups">
                ${quoteGroups.map((g, i) => buildGroupHtml(g, i, "q")).join("")}
              </div>
            </div>
          </div>
        </div>

        <div class="toc-section">
          <button type="button" class="toc-section-btn" aria-expanded="true" data-toc-section="articles">
            <span>📚 Bài viết</span>
            <span class="toc-chevron">${TOC_CHEVRON_SVG}</span>
          </button>
          <div class="toc-collapse is-open" id="toc-sec-articles">
            <div class="toc-collapse-inner">
              <div class="toc-section-groups">
                ${tagGroups.map((g, i) => buildGroupHtml(g, i, "a")).join("")}
              </div>
            </div>
          </div>
        </div>

        <div class="toc-section">
          <button type="button" class="toc-section-btn" aria-expanded="false" data-toc-section="software">
            <span>💾 Phần mềm &amp; Công cụ</span>
            <span class="toc-chevron">${TOC_CHEVRON_SVG}</span>
          </button>
          <div class="toc-collapse" id="toc-sec-software">
            <div class="toc-collapse-inner">
              <div class="toc-section-groups">
                <ul class="toc-sublist" style="margin-left: 2px;">${swItemsHtml}</ul>
              </div>
            </div>
          </div>
        </div>
      `;

      // Section expand/collapse (GitBook smooth slide)
      tocTreeEl.querySelectorAll(".toc-section-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const secKey = btn.getAttribute("data-toc-section");
          const box = document.getElementById("toc-sec-" + secKey);
          const expanded = btn.getAttribute("aria-expanded") === "true";
          btn.setAttribute("aria-expanded", String(!expanded));
          box?.classList.toggle("is-open", !expanded);
        });
      });

      // Tag/Quote group expand/collapse with Auto-Accordion (expanding 1 closes sibling groups)
      tocTreeEl.querySelectorAll(".toc-group-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const grpKey = btn.getAttribute("data-toc-group");
          const sublistWrap = document.getElementById("toc-sub-" + grpKey);
          const nextExpanded = btn.getAttribute("aria-expanded") !== "true";

          // Auto-Accordion: collapse sibling Level-1 groups in the same TOC section when opening
          if (nextExpanded) {
            const parentSection = btn.closest(".toc-section-groups");
            parentSection?.querySelectorAll(":scope > .toc-group > .toc-group-btn").forEach(otherBtn => {
              if (otherBtn === btn) return;
              otherBtn.setAttribute("aria-expanded", "false");
              const otherKey = otherBtn.getAttribute("data-toc-group");
              const otherWrap = document.getElementById("toc-sub-" + otherKey);
              otherWrap?.classList.remove("is-open");
              otherWrap?.querySelectorAll(".toc-subgroup-btn").forEach(sgBtn => {
                sgBtn.setAttribute("aria-expanded", "false");
                const sgKey = sgBtn.getAttribute("data-toc-subgroup");
                document.getElementById("toc-sub-lvl2-" + sgKey)?.classList.remove("is-open");
              });
            });
          }

          btn.setAttribute("aria-expanded", String(nextExpanded));
          sublistWrap?.classList.toggle("is-open", nextExpanded);
          if (!nextExpanded && sublistWrap) {
            sublistWrap.querySelectorAll(".toc-subgroup-btn").forEach(sgBtn => {
              sgBtn.setAttribute("aria-expanded", "false");
              const sgKey = sgBtn.getAttribute("data-toc-subgroup");
              document.getElementById("toc-sub-lvl2-" + sgKey)?.classList.remove("is-open");
            });
          }

          const filterCat = btn.getAttribute("data-filter-cat");
          if (filterCat) {
            selectCategory(filterCat, "Tất cả", { syncTocExpand: false });
          }
        });
      });

      // Level-2 Subgroup expand/collapse with Auto-Accordion (expanding 1 closes sibling Level-2 items)
      tocTreeEl.querySelectorAll(".toc-subgroup-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const subKey = btn.getAttribute("data-toc-subgroup");
          const subWrap = document.getElementById("toc-sub-lvl2-" + subKey);
          const nextExpanded = btn.getAttribute("aria-expanded") !== "true";

          // Auto-Accordion: collapse sibling Level-2 subgroups inside the same parent Level-1 group
          if (nextExpanded) {
            const parentSubWrap = btn.closest(".toc-subgroups-wrap");
            parentSubWrap?.querySelectorAll(":scope > .toc-subgroup > .toc-subgroup-btn").forEach(otherBtn => {
              if (otherBtn === btn) return;
              otherBtn.setAttribute("aria-expanded", "false");
              const otherSubKey = otherBtn.getAttribute("data-toc-subgroup");
              document.getElementById("toc-sub-lvl2-" + otherSubKey)?.classList.remove("is-open");
            });
          }

          btn.setAttribute("aria-expanded", String(nextExpanded));
          subWrap?.classList.toggle("is-open", nextExpanded);

          const parentCat = btn.getAttribute("data-parent-cat");
          const subCat = btn.getAttribute("data-sub-cat");
          if (parentCat) {
            selectCategory(parentCat, subCat || "Tất cả", { syncTocExpand: false });
          }
        });
      });

      // Expand all / Collapse all toggle button
      let allExpanded = false;
      tocToggleAllEl?.addEventListener("click", () => {
        allExpanded = !allExpanded;
        tocTreeEl.querySelectorAll(".toc-group-btn").forEach(btn => {
          const grpKey = btn.getAttribute("data-toc-group");
          const sublistWrap = document.getElementById("toc-sub-" + grpKey);
          btn.setAttribute("aria-expanded", String(allExpanded));
          sublistWrap?.classList.toggle("is-open", allExpanded);
        });
        tocTreeEl.querySelectorAll(".toc-subgroup-btn").forEach(btn => {
          const subKey = btn.getAttribute("data-toc-subgroup");
          const subWrap = document.getElementById("toc-sub-lvl2-" + subKey);
          btn.setAttribute("aria-expanded", String(allExpanded));
          subWrap?.classList.toggle("is-open", allExpanded);
        });
        tocToggleAllEl.textContent = allExpanded ? "Thu gọn hết" : "Mở rộng hết";
      });
      if (tocToggleAllEl) tocToggleAllEl.textContent = "Mở rộng hết";

      // Quick filter inside Left TOC (Level 1 + Level 2 + Level 3 articles)
      tocSearchEl?.addEventListener("input", (e) => {
        const q = normalizeSearchVN(e.target.value.trim());
        tocTreeEl.querySelectorAll(".toc-group").forEach(grpEl => {
          const btn = grpEl.querySelector(".toc-group-btn");
          const sublistWrap = grpEl.querySelector(".toc-collapse");
          const grpMatches = q && (grpEl.getAttribute("data-group-text") || "").includes(q);
          const subGroups = grpEl.querySelectorAll(".toc-subgroup");
          let visibleCount = 0;

          if (subGroups.length > 0) {
            subGroups.forEach(sgEl => {
              const sgBtn = sgEl.querySelector(".toc-subgroup-btn");
              const sgWrap = sgEl.querySelector(".toc-collapse");
              const sgMatches = q && ((sgEl.getAttribute("data-subgroup-text") || "").includes(q) || grpMatches);
              let sgVisible = 0;
              sgEl.querySelectorAll("li").forEach(li => {
                const match = !q || sgMatches || (li.getAttribute("data-toc-text") || "").includes(q);
                li.style.display = match ? "" : "none";
                if (match) sgVisible++;
              });
              sgEl.style.display = sgVisible > 0 ? "" : "none";
              visibleCount += sgVisible;
              if (q && sgVisible > 0) {
                sgBtn?.setAttribute("aria-expanded", "true");
                sgWrap?.classList.add("is-open");
              } else if (!q) {
                sgBtn?.setAttribute("aria-expanded", "false");
                sgWrap?.classList.remove("is-open");
              }
            });
          } else {
            grpEl.querySelectorAll("li").forEach(li => {
              const match = !q || grpMatches || (li.getAttribute("data-toc-text") || "").includes(q);
              li.style.display = match ? "" : "none";
              if (match) visibleCount++;
            });
          }

          grpEl.style.display = visibleCount > 0 ? "" : "none";
          if (q && visibleCount > 0) {
            btn?.setAttribute("aria-expanded", "true");
            sublistWrap?.classList.add("is-open");
          } else if (!q) {
            btn?.setAttribute("aria-expanded", "false");
            sublistWrap?.classList.remove("is-open");
          }
        });
      });
    }

    // Initial Render
    if (document.getElementById("library-toc-tree")) {
      window.__vinhndSelectCategory = selectCategory;
    }
    syncQuickChips();
    if (postCurrentCategory !== "Tất cả") {
      selectCategory(postCurrentCategory, postCurrentSubCategory);
    } else {
      renderSubtagBar();
      renderPosts();
    }
  }

  // 5.3. 2-Column Articles Mega Menu on Top Header ("📚 Bài Viết ▾")
  (function initArticlesMegaMenu() {
    const hdrActions = document.querySelector(".hdr-actions");
    if (!hdrActions || document.getElementById("articles-mega-dropdown")) return;
    const rawLink = Array.from(hdrActions.children).find(
      el => el.tagName === "A" && (el.getAttribute("href") || "").endsWith("bai-viet.html")
    );
    if (!rawLink) return;

    const baseHref = rawLink.getAttribute("href") || "bai-viet.html";
    const prefix = baseHref.startsWith("../") ? "../" : "";
    const esc = str => String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

    const FALLBACK_CATS = [
      { label: "Đăng ký kinh doanh dangkyquamang.dkkd.gov.vn", count: 1, sub: [] },
      { label: "Dịch vụ công quốc gia dichvucong.gov.vn", count: 8, sub: [
        { label: "VNeID, Quyết toán TNCN & Người phụ thuộc", count: 6 },
        { label: "Đăng ký thuế TT 90 & MST cho thuê BĐS", count: 2 }
      ]},
      { label: "Dịch vụ công Thuế dichvucong.gdt.gov.vn", count: 4, sub: [] },
      { label: "Dịch vụ công BHXH dichvucong.baohiemxahoi.gov.vn", count: 4, sub: [] },
      { label: "Dịch vụ công Kho bạc nhà nước dvc.vst.mof.gov.vn", count: 5, sub: [] },
      { label: "Hóa đơn điện tử", count: 1, sub: [] },
      { label: "Chứng từ TNCN", count: 17, sub: [
        { label: "Quy định & Biểu mẫu chung", count: 4 },
        { label: "Chứng từ MISA AMIS", count: 3 },
        { label: "Chứng từ Cyberbill", count: 2 },
        { label: "Chứng từ M-Invoice", count: 7 },
        { label: "Chứng từ Viettel S-Invoice", count: 1 }
      ]},
      { label: "Hải Quan", count: 11, sub: [
        { label: "Đăng ký, Reset & Làm sạch (customs / dksd)", count: 6 },
        { label: "Thanh toán ePayment 24/7 & User ID", count: 3 },
        { label: "Phần mềm ECUS5VNACCS Thái Sơn", count: 2 }
      ]},
      { label: "Etax Mobile", count: 1, sub: [] },
      { label: "Phần mềm vnpt-bhxh", count: 1, sub: [] },
      { label: "Chữ ký số & Kỹ thuật", count: 9, sub: [
        { label: "Ký số file Excel, Word, PDF", count: 4 },
        { label: "Cấp bù Chứng thư số (HILO, I-CA, VIN-CA)", count: 2 },
        { label: "Sửa lỗi kỹ thuật & Ký số cổng DVC", count: 3 }
      ]}
    ];

    const SUB_DEFS = {
      "Chứng từ TNCN": [
        { label: "Quy định & Biểu mẫu chung", ids: [61, 62, 66, 76] },
        { label: "Chứng từ MISA AMIS", ids: [63, 64, 65] },
        { label: "Chứng từ Cyberbill", ids: [67, 68] },
        { label: "Chứng từ M-Invoice", ids: [69, 70, 71, 72, 73, 74, 75] },
        { label: "Chứng từ Viettel S-Invoice", ids: [78] }
      ],
      "Hải Quan": [
        { label: "Đăng ký, Reset & Làm sạch (customs / dksd)", ids: [47, 46, 45, 25, 44, 49] },
        { label: "Thanh toán ePayment 24/7 & User ID", ids: [50, 51, 53] },
        { label: "Phần mềm ECUS5VNACCS Thái Sơn", ids: [81, 82] }
      ],
      "Chữ ký số & Kỹ thuật": [
        { label: "Ký số file Excel, Word, PDF", ids: [83, 84, 85, 86] },
        { label: "Cấp bù Chứng thư số (HILO, I-CA, VIN-CA)", ids: [55, 56] },
        { label: "Sửa lỗi kỹ thuật & Ký số cổng DVC", ids: [52, 21, 79] }
      ],
      "Dịch vụ công quốc gia dichvucong.gov.vn": [
        { label: "VNeID, Quyết toán TNCN & Người phụ thuộc", ids: [22, 23, 21, 24, 7, 28] },
        { label: "Đăng ký thuế TT 90 & MST cho thuê BĐS", ids: [30, 27] }
      ]
    };

    function getCatIcon(cat) {
      if (cat.includes("Hải Quan")) return "🚢";
      if (cat.includes("Kho bạc")) return "🏦";
      if (cat.includes("Đăng ký kinh doanh")) return "🏢";
      if (cat.toLowerCase().includes("bhxh")) return "🛡️";
      if (cat.includes("dichvucong")) return "🌐";
      if (cat.includes("Chứng từ")) return "🧾";
      if (cat.includes("Etax")) return "📱";
      if (cat.includes("Hóa đơn")) return "🧾";
      return "🔑";
    }

    const hasLivePosts = typeof CHUYEN_MUC_BAI_VIET !== "undefined" && typeof DANH_SACH_BAI_VIET !== "undefined";
    const categories = hasLivePosts
      ? CHUYEN_MUC_BAI_VIET.slice(1).map(cat => {
          const items = DANH_SACH_BAI_VIET.filter(p =>
            p.chuDe === cat ||
            (Array.isArray(p.tags) && p.tags.includes(cat)) ||
            (cat === "Dịch vụ công quốc gia dichvucong.gov.vn" && p.seriId === "dvc-tncn") ||
            (cat === "Hải Quan" && p.seriId === "hai-quan")
          );
          if (cat === "Hải Quan" || cat === "Dịch vụ công quốc gia dichvucong.gov.vn" || cat === "Dịch vụ công Thuế dichvucong.gdt.gov.vn" || cat === "Chứng từ TNCN" || cat === "Dịch vụ công Kho bạc nhà nước dvc.vst.mof.gov.vn") {
            items.sort((a, b) => (a.seriOrder || 999) - (b.seriOrder || 999) || a.id - b.id);
          }
          const defs = SUB_DEFS[cat];
          let sub = [];
          if (defs) {
            const matched = new Set();
            sub = defs.map(d => {
              const sItems = items.filter(p => d.ids.includes(p.id));
              sItems.forEach(p => matched.add(p.id));
              return { label: d.label, count: sItems.length, items: sItems };
            }).filter(s => s.count > 0);
            const rest = items.filter(p => !matched.has(p.id));
            if (rest.length) sub.push({ label: "Hướng dẫn khác", count: rest.length, items: rest });
          }
          return { label: cat, count: items.length, sub, items };
        })
      : FALLBACK_CATS.map(c => ({ ...c, items: [] }));

    const totalPostsCount = hasLivePosts ? DANH_SACH_BAI_VIET.length : 60;
    const defaultActiveCat = categories.find(c => c.label === "Chứng từ TNCN")?.label || categories[0]?.label || "";

    const wrapper = document.createElement("div");
    wrapper.className = "hdr-dropdown";
    wrapper.id = "articles-mega-dropdown";

    const btnClone = rawLink.cloneNode(true);
    btnClone.classList.add("hdr-dropdown-btn");
    btnClone.setAttribute("aria-expanded", "false");
    const spanEl = btnClone.querySelector("span");
    if (spanEl) spanEl.textContent = "📚 Bài Viết ▾";

    const menuEl = document.createElement("div");
    menuEl.className = "hdr-dropdown-menu hdr-mega-menu";
    menuEl.id = "articles-mega-menu";

    const leftRowsHtml = categories.map(c => `
      <a href="${baseHref}?cat=${encodeURIComponent(c.label)}" class="hdr-mega-cat ${c.label === defaultActiveCat ? "is-active" : ""}" data-mega-cat="${esc(c.label)}">
        <span class="hdr-mega-cat-main"><span>${getCatIcon(c.label)}</span><span>${esc(c.label)}</span></span>
        <span class="hdr-mega-cat-meta">
          <span class="hdr-mega-cat-count">${c.count}</span>
          <span class="hdr-mega-cat-arrow">${c.sub.length ? "›" : ""}</span>
        </span>
      </a>
    `).join("");

    menuEl.innerHTML = `
      <div class="hdr-dropdown-header">
        <span>📚 Danh Mục Bài Viết 2 Cấp (${totalPostsCount} bài)</span>
        <a href="${baseHref}" class="hdr-dropdown-link-all">Xem tất cả (${totalPostsCount}) →</a>
      </div>
      <div class="hdr-mega-grid">
        <div class="hdr-mega-col-left">${leftRowsHtml}</div>
        <div class="hdr-mega-col-right" id="hdr-mega-right"></div>
      </div>
      <div class="hdr-mega-footer">
        <div class="hdr-mega-seri-links">
          <a href="${prefix}seri-ctkt-tncn.html" class="hdr-mega-seri-pill">🧾 Seri CTKT TNCN</a>
          <a href="${prefix}seri-dvc-gdt.html" class="hdr-mega-seri-pill">🏛️ Seri DVC Thuế</a>
          <a href="${prefix}seri-hai-quan.html" class="hdr-mega-seri-pill">🚢 Seri Hải Quan</a>
          <a href="${prefix}seri-dvc-tncn.html" class="hdr-mega-seri-pill">📂 Seri DVCQG TNCN</a>
        </div>
      </div>
    `;

    wrapper.appendChild(btnClone);
    wrapper.appendChild(menuEl);
    rawLink.replaceWith(wrapper);

    const rightPane = menuEl.querySelector("#hdr-mega-right");
    function renderMegaRight(catLabel) {
      const catObj = categories.find(c => c.label === catLabel) || categories[0];
      if (!catObj || !rightPane) return;
      menuEl.querySelectorAll(".hdr-mega-cat").forEach(el => {
        el.classList.toggle("is-active", el.getAttribute("data-mega-cat") === catObj.label);
      });

      const subHtml = catObj.sub.length
        ? `<div class="hdr-mega-subcards">
            ${catObj.sub.map(sg => `
              <a href="${baseHref}?cat=${encodeURIComponent(catObj.label)}&sub=${encodeURIComponent(sg.label)}" class="hdr-mega-subcard" data-mega-filter-cat="${esc(catObj.label)}" data-mega-filter-sub="${esc(sg.label)}">
                <span class="hdr-mega-subcard-name">${esc(sg.label)}</span>
                <span class="hdr-mega-subcard-count">${sg.count} bài viết →</span>
              </a>
            `).join("")}
          </div>`
        : "";

      const quickPosts = catObj.items.slice(0, catObj.sub.length ? 4 : 8);
      const postsHtml = quickPosts.length
        ? `<div class="hdr-mega-posts-label">${catObj.sub.length ? "Bài viết nổi bật trong chuyên mục" : "Danh sách bài viết"}</div>
           <div class="hdr-mega-posts-list">
             ${quickPosts.map(p => `
               <a href="${prefix}p/${p.id}.html" target="_blank" rel="noopener" class="hdr-mega-postlink">
                 <span>📄</span>
                 <span>${esc(p.tieuDe)}</span>
               </a>
             `).join("")}
           </div>`
        : `<p style="font-size:0.79rem; color:#94a3b8; margin:4px 0 0;">Bấm “Xem chuyên mục (${catObj.count})” để mở danh sách bài viết chi tiết.</p>`;

      rightPane.innerHTML = `
        <div class="hdr-mega-right-head">
          <span class="hdr-mega-right-title">${getCatIcon(catObj.label)} ${esc(catObj.label)}</span>
          <a href="${baseHref}?cat=${encodeURIComponent(catObj.label)}" class="hdr-mega-right-all" data-mega-filter-cat="${esc(catObj.label)}" data-mega-filter-sub="Tất cả">Xem tất cả (${catObj.count}) →</a>
        </div>
        ${subHtml}
        ${postsHtml}
      `;

      // Bind instant SPA filter when already on bai-viet.html
      if (typeof window.__vinhndSelectCategory === "function") {
        rightPane.querySelectorAll("[data-mega-filter-cat]").forEach(link => {
          link.addEventListener("click", (ev) => {
            ev.preventDefault();
            const fCat = link.getAttribute("data-mega-filter-cat");
            const fSub = link.getAttribute("data-mega-filter-sub") || "Tất cả";
            window.__vinhndSelectCategory(fCat, fSub);
            wrapper.classList.remove("open");
          });
        });
      }
    }

    renderMegaRight(defaultActiveCat);

    menuEl.querySelectorAll(".hdr-mega-cat").forEach(el => {
      const cat = el.getAttribute("data-mega-cat");
      el.addEventListener("mouseenter", () => renderMegaRight(cat));
      el.addEventListener("focus", () => renderMegaRight(cat));
      if (typeof window.__vinhndSelectCategory === "function") {
        el.addEventListener("click", (ev) => {
          ev.preventDefault();
          window.__vinhndSelectCategory(cat, "Tất cả");
          wrapper.classList.remove("open");
        });
      }
    });
  })();

  // 6. Dynamic Software & Driver Library (Compact List View & Sorted A-Z)
  if (typeof DANH_SACH_PHAN_MEM !== "undefined") {
    const swParams = new URLSearchParams(window.location.search);
    const swInitCat = swParams.get("cat");
    const swInitQ = (swParams.get("q") || "").trim();
    const swInitExt = (swParams.get("ext") || "all").trim().toLowerCase();
    let currentSoftwareCategory = (swInitCat && typeof DANH_MUC_PHAN_MEM !== "undefined" && DANH_MUC_PHAN_MEM.includes(swInitCat)) ? swInitCat : "Tất cả";
    let softwareSearchQuery = swInitQ;
    let currentSoftwareExt = swInitExt || "all";
    let softwareViewMode = "list"; // Default: Compact List View

    // Numbered Pagination Config (Homepage strictly 5 tools per page; phan-mem.html shows 15 pinned on Page 1)
    let softwareCurrentPage = 1;
    const isPhanMemPage = window.location.pathname.endsWith("phan-mem.html");
    let softwareItemsPerPage = isPhanMemPage ? 15 : 5;

    const softwarePills = document.getElementById("software-category-pills");
    const softwareContainer = document.getElementById("software-container");
    const softwareSearch = document.getElementById("software-search-input");
    if (softwareSearch && softwareSearchQuery) {
      softwareSearch.value = softwareSearchQuery;
    }
    const viewCountIndicator = document.getElementById("software-count-indicator");
    const btnToggleList = document.getElementById("btn-view-list");
    const btnToggleGrid = document.getElementById("btn-view-grid");
    const paginationContainer = document.getElementById("software-pagination");

    // Library-style controls on phan-mem.html
    const softwareCatSelect = document.getElementById("software-category-select");
    const softwareExtSelect = document.getElementById("software-ext-select");
    const softwarePageSizeSelect = document.getElementById("software-page-size-select");
    const softwareQuickChips = document.getElementById("software-quick-chips");
    const swTocTreeEl = document.getElementById("sw-library-toc-tree");
    const swTocSearchEl = document.getElementById("sw-toc-search-input");
    if (swTocSearchEl && softwareSearchQuery) {
      swTocSearchEl.value = softwareSearchQuery;
    }
    const swTocToggleAllEl = document.getElementById("sw-toc-toggle-all");
    const swTocMobileToggleEl = document.getElementById("sw-toc-mobile-toggle");
    const swTocCardEl = document.getElementById("sw-library-toc-card");

    // Header Dropdown elements
    const hdrDropdown = document.getElementById("software-dropdown");
    const hdrDropdownBtn = document.getElementById("software-dropdown-btn");
    const hdrSoftwareList = document.getElementById("hdr-software-list");
    const hdrSoftwareSearch = document.getElementById("hdr-software-search");

    // Ensure array is sorted with pinned items first, then A-Z by name
    const sortSwFn = typeof compareSoftwareItems === "function"
      ? compareSoftwareItems
      : (a, b) => {
          const pa = typeof a.pinnedOrder === "number" ? a.pinnedOrder : Infinity;
          const pb = typeof b.pinnedOrder === "number" ? b.pinnedOrder : Infinity;
          if (pa !== pb) return pa - pb;
          return a.tenHienThi.localeCompare(b.tenHienThi, "vi");
        };
    DANH_SACH_PHAN_MEM.sort(sortSwFn);

    const softwareMatchesCat = (item, cat) =>
      cat === "Tất cả" ||
      item.danhMuc === cat ||
      (Array.isArray(item.tags) && item.tags.includes(cat));

    function syncSwQuickChips() {
      if (!softwareQuickChips) return;
      const curNorm = normalizeSearchVN(softwareSearchQuery);
      softwareQuickChips.querySelectorAll(".quick-search-chip").forEach(btn => {
        const chipQ = normalizeSearchVN(btn.getAttribute("data-q") || "");
        btn.classList.toggle("is-active", Boolean(curNorm) && curNorm === chipQ);
      });
    }

    function selectSoftwareCategory(cat, opts = { syncTocExpand: true }) {
      currentSoftwareCategory = cat || "Tất cả";
      softwareCurrentPage = 1;

      if (softwarePills) {
        softwarePills.querySelectorAll(".cat-pill").forEach(p => {
          p.classList.toggle("active", p.getAttribute("data-cat") === currentSoftwareCategory);
        });
      }
      if (softwareCatSelect) {
        softwareCatSelect.value = currentSoftwareCategory;
      }
      if (swTocTreeEl) {
        swTocTreeEl.querySelectorAll("[data-sw-cat]").forEach(btn => {
          const isMatch = btn.getAttribute("data-sw-cat") === currentSoftwareCategory;
          btn.classList.toggle("is-active", isMatch);
          if (opts.syncTocExpand !== false && btn.classList.contains("toc-group-btn")) {
            const grpKey = btn.getAttribute("data-toc-group");
            const wrap = document.getElementById("sw-toc-sub-" + grpKey);
            btn.setAttribute("aria-expanded", String(isMatch));
            wrap?.classList.toggle("is-open", isMatch);
          }
        });
      }

      renderSoftwareList();
    }

    // Render Category Pills with File Counts (index.html & fallback)
    if (softwarePills && typeof DANH_MUC_PHAN_MEM !== "undefined") {
      softwarePills.innerHTML = DANH_MUC_PHAN_MEM.map(cat => {
        const count = DANH_SACH_PHAN_MEM.filter(item => softwareMatchesCat(item, cat)).length;
        return `
          <button class="cat-pill ${cat === currentSoftwareCategory ? "active" : ""}" data-cat="${cat}">
            ${cat} <span class="pill-count">${count}</span>
          </button>
        `;
      }).join("");

      softwarePills.querySelectorAll(".cat-pill").forEach(pill => {
        pill.addEventListener("click", () => {
          selectSoftwareCategory(pill.getAttribute("data-cat"));
        });
      });
    }

    // Category Dropdown (phan-mem.html)
    if (softwareCatSelect && typeof DANH_MUC_PHAN_MEM !== "undefined") {
      softwareCatSelect.innerHTML = DANH_MUC_PHAN_MEM.map(cat => {
        const count = DANH_SACH_PHAN_MEM.filter(item => softwareMatchesCat(item, cat)).length;
        return `<option value="${escapeHtmlText(cat)}">${escapeHtmlText(cat)} (${count})</option>`;
      }).join("");
      softwareCatSelect.value = currentSoftwareCategory;
      softwareCatSelect.addEventListener("change", () => {
        selectSoftwareCategory(softwareCatSelect.value);
      });
    }

    // File Format Dropdown (phan-mem.html)
    if (softwareExtSelect) {
      const extCounts = new Map();
      DANH_SACH_PHAN_MEM.forEach(item => {
        const ext = (item.loaiFile || "").toLowerCase();
        if (ext) extCounts.set(ext, (extCounts.get(ext) || 0) + 1);
      });
      const extOptionsHtml = [`<option value="all">Mọi định dạng (${DANH_SACH_PHAN_MEM.length})</option>`];
      Array.from(extCounts.entries())
        .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
        .forEach(([ext, cnt]) => {
          extOptionsHtml.push(`<option value="${escapeHtmlText(ext)}">.${escapeHtmlText(ext.toUpperCase())} (${cnt})</option>`);
        });
      softwareExtSelect.innerHTML = extOptionsHtml.join("");
      softwareExtSelect.value = extCounts.has(currentSoftwareExt) ? currentSoftwareExt : "all";
      currentSoftwareExt = softwareExtSelect.value;
      softwareExtSelect.addEventListener("change", () => {
        currentSoftwareExt = softwareExtSelect.value;
        softwareCurrentPage = 1;
        renderSoftwareList();
      });
    }

    // Page Size Selector (phan-mem.html)
    if (softwarePageSizeSelect) {
      softwareItemsPerPage = parseInt(softwarePageSizeSelect.value, 10) || 10;
      softwarePageSizeSelect.addEventListener("change", () => {
        softwareItemsPerPage = parseInt(softwarePageSizeSelect.value, 10) || 10;
        softwareCurrentPage = 1;
        renderSoftwareList();
      });
    }

    // Quick Keyword Chips (phan-mem.html)
    if (softwareQuickChips) {
      syncSwQuickChips();
      softwareQuickChips.querySelectorAll(".quick-search-chip").forEach(chip => {
        chip.addEventListener("click", () => {
          const val = chip.getAttribute("data-q") || "";
          const sameActive = normalizeSearchVN(softwareSearchQuery) === normalizeSearchVN(val);
          softwareSearchQuery = sameActive ? "" : val;
          if (softwareSearch) softwareSearch.value = softwareSearchQuery;
          softwareCurrentPage = 1;
          syncSwQuickChips();
          renderSoftwareList();
        });
      });
    }

    // Mobile TOC toggle (phan-mem.html)
    if (swTocMobileToggleEl && swTocCardEl) {
      swTocMobileToggleEl.addEventListener("click", () => {
        const isOpen = swTocCardEl.classList.toggle("is-mobile-open");
        swTocMobileToggleEl.setAttribute("aria-expanded", String(isOpen));
        const arrow = swTocMobileToggleEl.querySelector("span:last-child");
        if (arrow) arrow.textContent = isOpen ? "▴" : "▾";
      });
    }

    // Build Left Collapsible Software TOC Tree (phan-mem.html)
    if (swTocTreeEl && typeof DANH_MUC_PHAN_MEM !== "undefined") {
      const SW_CHEVRON_SVG = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>`;
      const swCategoriesList = DANH_MUC_PHAN_MEM.slice(1);

      const groupsHtml = swCategoriesList.map((cat, idx) => {
        const items = DANH_SACH_PHAN_MEM.filter(item => softwareMatchesCat(item, cat));
        const isActive = cat === currentSoftwareCategory;
        const listHtml = items.map(item => `
          <li data-toc-text="${escapeHtmlText(normalizeSearchVN(`${item.tenHienThi} ${item.tenFile} ${item.danhMuc}`))}">
            <a href="${getDirectDownloadLink(item.idDrive)}" target="_blank" rel="noopener" class="toc-sublink" title="Tải trực tiếp: ${escapeHtmlText(item.tenFile)}">💾 ${escapeHtmlText(item.tenHienThi)}</a>
          </li>
        `).join("");

        return `
          <div class="toc-group" data-group-text="${escapeHtmlText(normalizeSearchVN(cat))}">
            <button type="button" class="toc-group-btn ${isActive ? "is-active" : ""}" aria-expanded="${isActive ? "true" : "false"}" data-sw-cat="${escapeHtmlText(cat)}" data-toc-group="${idx}">
              <span class="toc-group-label">${escapeHtmlText(cat)}</span>
              <span class="toc-group-right">
                <span class="toc-count">${items.length}</span>
                <span class="toc-chevron">${SW_CHEVRON_SVG}</span>
              </span>
            </button>
            <div class="toc-collapse ${isActive ? "is-open" : ""}" id="sw-toc-sub-${idx}">
              <div class="toc-collapse-inner">
                <ul class="toc-sublist">${listHtml}</ul>
              </div>
            </div>
          </div>
        `;
      }).join("");

      swTocTreeEl.innerHTML = `
        <div class="toc-section">
          <button type="button" class="toc-section-btn ${currentSoftwareCategory === "Tất cả" ? "is-active" : ""}" data-sw-cat="Tất cả">
            <span>📦 Tất cả phần mềm</span>
            <span class="toc-count">${DANH_SACH_PHAN_MEM.length}</span>
          </button>
          <div class="toc-section-groups">
            ${groupsHtml}
          </div>
        </div>
      `;

      // "Tất cả" reset button in TOC
      swTocTreeEl.querySelector('.toc-section-btn[data-sw-cat="Tất cả"]')?.addEventListener("click", () => {
        selectSoftwareCategory("Tất cả");
      });

      // Auto-Accordion Group click in TOC
      swTocTreeEl.querySelectorAll(".toc-group-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const grpKey = btn.getAttribute("data-toc-group");
          const wrap = document.getElementById("sw-toc-sub-" + grpKey);
          const nextExpanded = btn.getAttribute("aria-expanded") !== "true";

          if (nextExpanded) {
            swTocTreeEl.querySelectorAll(".toc-group-btn").forEach(otherBtn => {
              if (otherBtn === btn) return;
              otherBtn.setAttribute("aria-expanded", "false");
              document.getElementById("sw-toc-sub-" + otherBtn.getAttribute("data-toc-group"))?.classList.remove("is-open");
            });
          }

          btn.setAttribute("aria-expanded", String(nextExpanded));
          wrap?.classList.toggle("is-open", nextExpanded);
          selectSoftwareCategory(btn.getAttribute("data-sw-cat") || "Tất cả", { syncTocExpand: false });
        });
      });

      // Expand / Collapse all toggle button
      let swAllExpanded = false;
      swTocToggleAllEl?.addEventListener("click", () => {
        swAllExpanded = !swAllExpanded;
        swTocTreeEl.querySelectorAll(".toc-group-btn").forEach(btn => {
          const grpKey = btn.getAttribute("data-toc-group");
          btn.setAttribute("aria-expanded", String(swAllExpanded));
          document.getElementById("sw-toc-sub-" + grpKey)?.classList.toggle("is-open", swAllExpanded);
        });
        swTocToggleAllEl.textContent = swAllExpanded ? "Thu gọn hết" : "Mở rộng hết";
      });
      if (swTocToggleAllEl) swTocToggleAllEl.textContent = "Mở rộng hết";

      // Live filter inside Left Software TOC + sync main Software List
      function applySwTocFilter(rawQuery) {
        const q = normalizeSearchVN(rawQuery);
        swTocTreeEl.querySelectorAll(".toc-group").forEach(grpEl => {
          const btn = grpEl.querySelector(".toc-group-btn");
          const wrap = grpEl.querySelector(".toc-collapse");
          const grpMatches = q && (grpEl.getAttribute("data-group-text") || "").includes(q);
          let visibleCount = 0;

          grpEl.querySelectorAll("li").forEach(li => {
            const match = !q || grpMatches || (li.getAttribute("data-toc-text") || "").includes(q);
            li.style.display = match ? "" : "none";
            if (match) visibleCount++;
          });

          grpEl.style.display = visibleCount > 0 ? "" : "none";
          if (q && visibleCount > 0) {
            btn?.setAttribute("aria-expanded", "true");
            wrap?.classList.add("is-open");
          } else if (!q) {
            const keepOpen = btn?.getAttribute("data-sw-cat") === currentSoftwareCategory;
            btn?.setAttribute("aria-expanded", String(Boolean(keepOpen)));
            wrap?.classList.toggle("is-open", Boolean(keepOpen));
          }
        });
      }

      if (softwareSearchQuery) {
        applySwTocFilter(softwareSearchQuery);
      }

      swTocSearchEl?.addEventListener("input", (e) => {
        const val = e.target.value.trim();
        applySwTocFilter(val);
        softwareSearchQuery = val;
        if (softwareSearch) softwareSearch.value = val;
        softwareCurrentPage = 1;
        syncSwQuickChips();
        renderSoftwareList();
      });
    }

    // View Mode Toggle Listeners
    btnToggleList?.addEventListener("click", () => {
      softwareViewMode = "list";
      btnToggleList.classList.add("active");
      btnToggleGrid?.classList.remove("active");
      renderSoftwareList();
    });

    btnToggleGrid?.addEventListener("click", () => {
      softwareViewMode = "grid";
      btnToggleGrid.classList.add("active");
      btnToggleList?.classList.remove("active");
      renderSoftwareList();
    });

    // Render Software Items
    function renderSoftwareList() {
      if (!softwareContainer) return;

      const filtered = DANH_SACH_PHAN_MEM.filter(item => {
        const matchCat = softwareMatchesCat(item, currentSoftwareCategory);
        const matchExt = currentSoftwareExt === "all" || (item.loaiFile || "").toLowerCase() === currentSoftwareExt;
        const tagsList = Array.isArray(item.tags) ? item.tags : [];
        return matchCat && matchExt && matchesSearchVN([item.tenHienThi, item.tenFile, item.moTa, item.danhMuc, ...tagsList], softwareSearchQuery);
      });

      // Sort filtered items: pinned items (1..15) first, then alphabetically A-Z
      filtered.sort(sortSwFn);

      const totalItems = filtered.length;
      const totalPages = Math.ceil(totalItems / softwareItemsPerPage);

      if (softwareCurrentPage > totalPages) {
        softwareCurrentPage = Math.max(1, totalPages);
      }

      const startIndex = (softwareCurrentPage - 1) * softwareItemsPerPage;
      const pagedItems = filtered.slice(startIndex, startIndex + softwareItemsPerPage);

      if (viewCountIndicator) {
        const startDisplay = totalItems > 0 ? startIndex + 1 : 0;
        const endDisplay = Math.min(startIndex + softwareItemsPerPage, totalItems);
        viewCountIndicator.textContent = `Hiển thị ${startDisplay}-${endDisplay} trong ${totalItems} phần mềm (Trang ${softwareCurrentPage}/${totalPages || 1})`;
      }

      if (totalItems === 0) {
        softwareContainer.className = "software-list";
        softwareContainer.innerHTML = `
          <div style="text-align: center; padding: 2.5rem 1rem; color: var(--text-muted); background: var(--paper); border-radius: var(--radius); border: 1px dashed var(--border);">
            <p style="font-size: 1.05rem; font-weight: 600; color: var(--text); margin-bottom: 8px;">Không tìm thấy phần mềm phù hợp${softwareSearchQuery ? ` với "${escapeHtmlText(softwareSearchQuery)}"` : ""}.</p>
            <p style="font-size: 0.88rem; margin-bottom: 14px;">Thử tìm từ khóa khác (Viettel, FPT, eSigner, Java, .NET, PDF) hoặc xóa bộ lọc hiện tại.</p>
            <button type="button" id="sw-reset-filters-btn" class="btn btn-mint" style="display: inline-flex; font-size: 0.85rem;">↺ Xem tất cả phần mềm</button>
          </div>
        `;
        document.getElementById("sw-reset-filters-btn")?.addEventListener("click", () => {
          softwareSearchQuery = "";
          currentSoftwareExt = "all";
          if (softwareSearch) softwareSearch.value = "";
          if (swTocSearchEl) {
            swTocSearchEl.value = "";
            swTocSearchEl.dispatchEvent(new Event("input"));
          }
          if (softwareExtSelect) softwareExtSelect.value = "all";
          syncSwQuickChips();
          selectSoftwareCategory("Tất cả");
        });
        if (paginationContainer) {
          paginationContainer.innerHTML = "";
          paginationContainer.style.display = "none";
        }
        return;
      }

      if (softwareViewMode === "list") {
        // DẠNG DANH SÁCH (COMPACT LIST VIEW) - Gọn gàng, tối ưu không gian, dễ tra cứu
        softwareContainer.className = "software-list";
        softwareContainer.innerHTML = pagedItems.map(item => {
          const directLink = getDirectDownloadLink(item.idDrive);
          const driveLink = getDriveViewLink(item.idDrive);
          const ext = item.loaiFile.toLowerCase();
          const badgeClass = `file-badge-${ext}`;
          const extraTagsHtml = Array.isArray(item.tags)
            ? item.tags.map(t => `<span class="software-cat-tag">${t}</span>`).join("")
            : "";

          if (isPhanMemPage) {
            return `
              <article class="software-list-item">
                <div class="software-list-main">
                  <h3 class="software-list-title">${item.tenHienThi}</h3>
                  <div>
                    <span class="software-filename-tag" title="Tên tệp gốc: ${item.tenFile}">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9"/></svg>
                      ${item.tenFile}
                    </span>
                  </div>
                </div>
                <div class="software-list-actions">
                  <a href="${directLink}" target="_blank" rel="noopener" class="btn-download-direct" title="Tải trực tiếp về máy tính">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                    <span>Tải trực tiếp</span>
                  </a>
                  <a href="${driveLink}" target="_blank" rel="noopener" class="btn-drive-view" title="Xem trên Google Drive">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM17 13l-5 5-5-5h3V9h4v4h3z"/></svg>
                    <span>Drive ↗</span>
                  </a>
                  <button type="button" class="btn-copy-sw-link" data-copy-url="${directLink}" title="Sao chép link tải trực tiếp để gửi Zalo">
                    <span>📋 Copy link</span>
                  </button>
                </div>
              </article>
            `;
          }

          return `
            <article class="software-list-item">
              <div class="software-list-left">
                <span class="file-badge ${badgeClass}">.${item.loaiFile.toUpperCase()}</span>
              </div>
              <div class="software-list-main">
                <div class="software-list-title-row">
                  <h3 class="software-list-title">${item.tenHienThi}</h3>
                  <span class="software-cat-tag">${item.danhMuc}</span>${extraTagsHtml}
                  <span class="software-filename-tag" title="Tên tệp gốc: ${item.tenFile}">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9"/></svg>
                    ${item.tenFile}
                  </span>
                </div>
              </div>
              <div class="software-list-actions">
                <a href="${directLink}" target="_blank" rel="noopener" class="btn-download-direct" title="Tải trực tiếp về máy tính">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                  <span>Tải trực tiếp</span>
                </a>
                <a href="${driveLink}" target="_blank" rel="noopener" class="btn-drive-view" title="Xem trên Google Drive">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM17 13l-5 5-5-5h3V9h4v4h3z"/></svg>
                  <span>Drive ↗</span>
                </a>
              </div>
            </article>
          `;
        }).join("");
      } else {
        // DẠNG LƯỚI THẺ (GRID CARD VIEW)
        softwareContainer.className = "software-grid";
        softwareContainer.innerHTML = pagedItems.map(item => {
          const directLink = getDirectDownloadLink(item.idDrive);
          const driveLink = getDriveViewLink(item.idDrive);
          const ext = item.loaiFile.toLowerCase();
          const badgeClass = `file-badge-${ext}`;
          const extraTagsHtml = Array.isArray(item.tags)
            ? item.tags.map(t => `<span class="software-cat-tag">${t}</span>`).join("")
            : "";
          const cardTopHtml = isPhanMemPage
            ? ""
            : `
              <div class="software-card-top">
                <div style="display:flex; gap:6px; flex-wrap:wrap;"><span class="software-cat-tag">${item.danhMuc}</span>${extraTagsHtml}</div>
                <span class="file-badge ${badgeClass}">.${item.loaiFile.toUpperCase()}</span>
              </div>
            `;

          return `
            <article class="software-card">
              ${cardTopHtml}
              <h3 class="software-title">${item.tenHienThi}</h3>
              <div class="software-filename-box" title="Tên file gốc: ${item.tenFile}">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9"/></svg>
                <span>${item.tenFile}</span>
              </div>
              <div class="software-actions">
                <a href="${directLink}" target="_blank" rel="noopener" class="btn-download-direct" title="Tải trực tiếp về máy tính">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                  <span>Tải trực tiếp</span>
                </a>
                <a href="${driveLink}" target="_blank" rel="noopener" class="btn-drive-view" title="Xem trên Google Drive">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM17 13l-5 5-5-5h3V9h4v4h3z"/></svg>
                  <span>${isPhanMemPage ? "Drive ↗" : "Mở Drive ↗"}</span>
                </a>
                ${isPhanMemPage ? `
                <button type="button" class="btn-copy-sw-link" data-copy-url="${directLink}" title="Sao chép link tải trực tiếp để gửi Zalo">
                  <span>📋 Copy link</span>
                </button>` : ""}
              </div>
            </article>
          `;
        }).join("");
      }

      // Render Numbered Pagination (1 - 2 - 3 - 4...)
      renderPagination(paginationContainer, softwareCurrentPage, totalPages, (newPage) => {
        softwareCurrentPage = newPage;
        renderSoftwareList();
      }, "software-container");
    }

    // Live Search on Software Input (synced 2-way with left TOC search if present)
    softwareSearch?.addEventListener("input", (e) => {
      softwareSearchQuery = e.target.value.trim();
      softwareCurrentPage = 1; // Reset to page 1 on search
      if (swTocSearchEl && swTocSearchEl.value !== e.target.value) {
        swTocSearchEl.value = e.target.value;
        if (swTocTreeEl) {
          const q = normalizeSearchVN(softwareSearchQuery);
          swTocTreeEl.querySelectorAll(".toc-group").forEach(grpEl => {
            const btn = grpEl.querySelector(".toc-group-btn");
            const wrap = grpEl.querySelector(".toc-collapse");
            const grpMatches = q && (grpEl.getAttribute("data-group-text") || "").includes(q);
            let visibleCount = 0;
            grpEl.querySelectorAll("li").forEach(li => {
              const match = !q || grpMatches || (li.getAttribute("data-toc-text") || "").includes(q);
              li.style.display = match ? "" : "none";
              if (match) visibleCount++;
            });
            grpEl.style.display = visibleCount > 0 ? "" : "none";
            if (q && visibleCount > 0) {
              btn?.setAttribute("aria-expanded", "true");
              wrap?.classList.add("is-open");
            } else if (!q) {
              const keepOpen = btn?.getAttribute("data-sw-cat") === currentSoftwareCategory;
              btn?.setAttribute("aria-expanded", String(Boolean(keepOpen)));
              wrap?.classList.toggle("is-open", Boolean(keepOpen));
            }
          });
        }
      }
      syncSwQuickChips();
      renderSoftwareList();
    });

    // 1-Click Copy Direct Download Link handler
    softwareContainer?.addEventListener("click", (e) => {
      const copyBtn = e.target.closest(".btn-copy-sw-link");
      if (!copyBtn) return;
      const url = copyBtn.getAttribute("data-copy-url");
      if (!url) return;

      const markCopied = () => {
        const labelEl = copyBtn.querySelector("span");
        copyBtn.classList.add("is-copied");
        if (labelEl) labelEl.textContent = "✅ Đã copy";
        clearTimeout(copyBtn.__copyTimer);
        copyBtn.__copyTimer = setTimeout(() => {
          copyBtn.classList.remove("is-copied");
          if (labelEl) labelEl.textContent = "📋 Copy link";
        }, 1600);
      };

      const fallbackCopy = () => {
        const ta = document.createElement("textarea");
        ta.value = url;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); } catch (_) {}
        document.body.removeChild(ta);
        markCopied();
      };

      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard.writeText(url).then(markCopied).catch(fallbackCopy);
      } else {
        fallbackCopy();
      }
    });

    // Initial render of software list
    renderSoftwareList();

    // ================= 7. Header Dropdown Menu Logic =================
    if (hdrSoftwareList) {
      function renderHdrDropdown(query = "") {
        const sorted = DANH_SACH_PHAN_MEM.filter(item =>
          matchesSearchVN([item.tenHienThi, item.tenFile, item.danhMuc, ...(item.tags || [])], query)
        );

        if (sorted.length === 0) {
          hdrSoftwareList.innerHTML = `
            <div style="padding: 1rem; text-align: center; color: #94a3b8; font-size: 0.8rem;">
              Không tìm thấy phần mềm phù hợp
            </div>
          `;
          return;
        }

        hdrSoftwareList.innerHTML = sorted.map(item => {
          const directLink = getDirectDownloadLink(item.idDrive);
          const ext = item.loaiFile.toLowerCase();
          const badgeClass = `file-badge-${ext}`;
          return `
            <div class="hdr-dropdown-item">
              <div class="hdr-dropdown-item-left" title="${item.tenHienThi} (${item.tenFile})">
                <span class="file-badge ${badgeClass}" style="padding: 1px 5px; font-size: 0.65rem;">.${item.loaiFile.toUpperCase()}</span>
                <span class="hdr-dropdown-item-name">${item.tenHienThi}</span>
              </div>
              <a href="${directLink}" target="_blank" rel="noopener" class="hdr-dropdown-item-dl" title="Tải trực tiếp ${item.tenFile}">
                ↓
              </a>
            </div>
          `;
        }).join("");
      }

      renderHdrDropdown();

      hdrSoftwareSearch?.addEventListener("input", (e) => {
        renderHdrDropdown(e.target.value.trim());
      });
    }
  }

  // Toggle any header dropdown (.hdr-dropdown) smoothly on click/touch
  const allHdrDropdowns = document.querySelectorAll(".hdr-dropdown");
  allHdrDropdowns.forEach(dd => {
    const btn = dd.querySelector(".hdr-dropdown-btn");
    btn?.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const willOpen = !dd.classList.contains("open");
      allHdrDropdowns.forEach(other => other.classList.remove("open"));
      if (willOpen) dd.classList.add("open");
    });
    dd.querySelectorAll(".hdr-dropdown-menu a").forEach(link => {
      link.addEventListener("click", () => dd.classList.remove("open"));
    });
  });

  document.addEventListener("click", (e) => {
    allHdrDropdowns.forEach(dd => {
      if (!dd.contains(e.target)) dd.classList.remove("open");
    });
  });

  // 7. Floating Right-Side Quick Navigation Bar (#quick-nav) with Scroll-Spy
  const quickNav = document.getElementById("quick-nav");
  if (quickNav) {
    const quickNavToggle = document.getElementById("quick-nav-toggle");
    const quickNavItems = Array.from(quickNav.querySelectorAll(".quick-nav-item"));
    const trackedSections = quickNavItems
      .map(item => {
        const secId = item.getAttribute("data-section");
        const el = secId ? document.getElementById(secId) : null;
        return el ? { id: secId, el, item } : null;
      })
      .filter(Boolean);

    function setActiveQuickNav(sectionId) {
      quickNavItems.forEach(item => {
        const isMatch = item.getAttribute("data-section") === sectionId;
        item.classList.toggle("active", isMatch);
        if (isMatch) {
          item.setAttribute("aria-current", "location");
        } else {
          item.removeAttribute("aria-current");
        }
      });
    }

    // Update active state on scroll
    let scrollSpyTicking = false;
    function updateScrollSpy() {
      scrollSpyTicking = false;
      if (trackedSections.length === 0) return;

      const scrollPos = window.scrollY;
      const viewportHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      // If near the very bottom of the page, activate the last section
      if (scrollPos + viewportHeight >= docHeight - 40) {
        setActiveQuickNav(trackedSections[trackedSections.length - 1].id);
        return;
      }

      // Offset accounts for sticky header + breathing room
      const triggerLine = scrollPos + 150;
      let currentId = trackedSections[0].id;

      for (const sec of trackedSections) {
        if (sec.el.offsetTop <= triggerLine) {
          currentId = sec.id;
        }
      }

      setActiveQuickNav(currentId);
    }

    window.addEventListener("scroll", () => {
      if (!scrollSpyTicking) {
        window.requestAnimationFrame(updateScrollSpy);
        scrollSpyTicking = true;
      }
    }, { passive: true });

    // Initial check
    updateScrollSpy();

    // Smooth scroll + close mobile menu on click
    quickNavItems.forEach(item => {
      item.addEventListener("click", (e) => {
        const secId = item.getAttribute("data-section");
        if (!secId) return;

        const targetEl = document.getElementById(secId);
        if (!targetEl) return;

        e.preventDefault();
        setActiveQuickNav(secId);

        if (secId === "top") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }

        // Close mobile popup after selecting
        if (quickNav.classList.contains("mobile-open")) {
          quickNav.classList.remove("mobile-open");
          quickNavToggle?.setAttribute("aria-expanded", "false");
        }
      });
    });

    // Toggle button behavior (Desktop expand/collapse & Mobile popup)
    quickNavToggle?.addEventListener("click", (e) => {
      e.stopPropagation();
      const width = window.innerWidth;
      if (width <= 768) {
        const isOpen = quickNav.classList.toggle("mobile-open");
        quickNavToggle.setAttribute("aria-expanded", String(isOpen));
      } else if (width >= 1440) {
        const isCollapsed = quickNav.classList.toggle("is-collapsed");
        quickNavToggle.setAttribute("aria-expanded", String(!isCollapsed));
      } else {
        const isExpanded = quickNav.classList.toggle("is-expanded");
        quickNavToggle.setAttribute("aria-expanded", String(isExpanded));
      }
    });

    // Close mobile menu when clicking outside
    document.addEventListener("click", (e) => {
      if (window.innerWidth <= 768 && !quickNav.contains(e.target)) {
        quickNav.classList.remove("mobile-open");
        quickNavToggle?.setAttribute("aria-expanded", "false");
      }
    });
  }

  // 8. GA4 Outbound Event Tracking (Zalo & Software Direct Downloads)
  document.addEventListener("click", (e) => {
    const link = e.target.closest("a[href]");
    if (!link || typeof gtag !== "function") return;
    const href = link.getAttribute("href") || "";

    if (href.includes("zalo.me/")) {
      gtag("event", "click_zalo", {
        link_url: href,
        page_path: window.location.pathname
      });
    } else if (href.includes("drive.usercontent.google.com/download")) {
      gtag("event", "download_software", {
        file_label: (link.getAttribute("title") || link.textContent || "").trim(),
        link_url: href
      });
    }
  });
});
