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
    let postCurrentCategory = (initialCatParam && validCats.has(initialCatParam)) ? initialCatParam : "Tất cả";
    let postSearchQuery = (urlParams.get("q") || "").trim();
    let postSortMode = "default";
    let postCurrentPage = 1;

    const pillsContainer = document.getElementById("category-pills");
    const catSelect = document.getElementById("post-category-select");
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

    function postMatchesCategory(post, cat) {
      if (cat === "Tất cả") return true;
      return post.chuDe === cat ||
        (Array.isArray(post.tags) && post.tags.includes(cat)) ||
        (cat === "Dịch vụ công quốc gia dichvucong.gov.vn" && post.seriId === "dvc-tncn") ||
        (cat === "Hải Quan" && post.seriId === "hai-quan");
    }

    function setActiveCategoryPill(cat) {
      if (!pillsContainer) return;
      pillsContainer.querySelectorAll(".cat-pill").forEach(p => {
        p.classList.toggle("active", p.getAttribute("data-cat") === cat);
      });
    }

    function selectCategory(cat) {
      postCurrentCategory = cat;
      postCurrentPage = 1;
      setActiveCategoryPill(cat);
      if (catSelect) catSelect.value = cat;
      document.querySelectorAll("#library-toc-tree .toc-group-btn[data-filter-cat]").forEach(btn => {
        btn.classList.toggle("is-active", btn.getAttribute("data-filter-cat") === cat);
      });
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

    function escapeHtmlText(str) {
      return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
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
        const tagsList = Array.isArray(post.tags) ? post.tags : [post.chuDe];
        const matchSearch = matchesSearchVN([post.tieuDe, post.tomTat, post.chuDe, ...tagsList], postSearchQuery);
        return matchCat && matchSearch;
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
        const items = DANH_SACH_BAI_VIET.filter(p => postMatchesCategory(p, tag));
        if (tag === "Hải Quan" || tag === "Dịch vụ công quốc gia dichvucong.gov.vn" || tag === "Dịch vụ công Thuế dichvucong.gdt.gov.vn" || tag === "Chứng từ TNCN" || tag === "Dịch vụ công Kho bạc nhà nước dvc.vst.mof.gov.vn") {
          items.sort((a, b) => (a.seriOrder || 999) - (b.seriOrder || 999) || a.id - b.id);
        }
        return { label: tag, filterCat: tag, items };
      });

      const swCategories = (typeof DANH_MUC_PHAN_MEM !== "undefined" && typeof DANH_SACH_PHAN_MEM !== "undefined")
        ? DANH_MUC_PHAN_MEM.slice(1).map(cat => ({
            label: cat,
            count: DANH_SACH_PHAN_MEM.filter(sw => sw.danhMuc === cat || (Array.isArray(sw.tags) && sw.tags.includes(cat))).length,
            href: `phan-mem.html?cat=${encodeURIComponent(cat)}`
          }))
        : [];

      const TOC_CHEVRON_SVG = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>`;

      function buildGroupHtml(grp, idx, sectionKey) {
        const itemsHtml = grp.items.map(item => `
          <li data-toc-text="${escapeHtmlText(normalizeSearchVN(item.tieuDe))}">
            <a href="p/${item.id}.html" target="_blank" rel="noopener" class="toc-sublink" title="${escapeHtmlText(item.tieuDe)}">${escapeHtmlText(item.tieuDe)}</a>
          </li>
        `).join("");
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
                <ul class="toc-sublist">${itemsHtml}</ul>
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

      // Tag/Quote group expand/collapse (GitBook smooth slide + filter right panel for article tags)
      tocTreeEl.querySelectorAll(".toc-group-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const grpKey = btn.getAttribute("data-toc-group");
          const sublistWrap = document.getElementById("toc-sub-" + grpKey);
          const expanded = btn.getAttribute("aria-expanded") === "true";
          btn.setAttribute("aria-expanded", String(!expanded));
          sublistWrap?.classList.toggle("is-open", !expanded);

          const filterCat = btn.getAttribute("data-filter-cat");
          if (filterCat) {
            selectCategory(filterCat);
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
        tocToggleAllEl.textContent = allExpanded ? "Thu gọn hết" : "Mở rộng hết";
      });
      if (tocToggleAllEl) tocToggleAllEl.textContent = "Mở rộng hết";

      // Quick filter inside Left TOC
      tocSearchEl?.addEventListener("input", (e) => {
        const q = normalizeSearchVN(e.target.value.trim());
        tocTreeEl.querySelectorAll(".toc-group").forEach(grpEl => {
          const btn = grpEl.querySelector(".toc-group-btn");
          const sublistWrap = grpEl.querySelector(".toc-collapse");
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
            sublistWrap?.classList.add("is-open");
          } else if (!q) {
            btn?.setAttribute("aria-expanded", "false");
            sublistWrap?.classList.remove("is-open");
          }
        });
      });
    }

    // Initial Render
    syncQuickChips();
    renderPosts();
  }

  // 6. Dynamic Software & Driver Library (Compact List View & Sorted A-Z)
  if (typeof DANH_SACH_PHAN_MEM !== "undefined") {
    const swParams = new URLSearchParams(window.location.search);
    const swInitCat = swParams.get("cat");
    const swInitQ = (swParams.get("q") || "").trim();
    let currentSoftwareCategory = (swInitCat && typeof DANH_MUC_PHAN_MEM !== "undefined" && DANH_MUC_PHAN_MEM.includes(swInitCat)) ? swInitCat : "Tất cả";
    let softwareSearchQuery = swInitQ;
    let softwareViewMode = "list"; // Default: Compact List View

    // Numbered Pagination Config (Homepage strictly 5 tools per page)
    let softwareCurrentPage = 1;
    const isPhanMemPage = window.location.pathname.endsWith("phan-mem.html");
    const ITEMS_PER_PAGE = isPhanMemPage ? 10 : 5; // Homepage: 5 items per page!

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

    // Header Dropdown elements
    const hdrDropdown = document.getElementById("software-dropdown");
    const hdrDropdownBtn = document.getElementById("software-dropdown-btn");
    const hdrSoftwareList = document.getElementById("hdr-software-list");
    const hdrSoftwareSearch = document.getElementById("hdr-software-search");

    // Ensure array is sorted A-Z by name
    DANH_SACH_PHAN_MEM.sort((a, b) => a.tenHienThi.localeCompare(b.tenHienThi, "vi"));

    const softwareMatchesCat = (item, cat) =>
      cat === "Tất cả" ||
      item.danhMuc === cat ||
      (Array.isArray(item.tags) && item.tags.includes(cat));

    // Render Category Pills with File Counts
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
          softwarePills.querySelectorAll(".cat-pill").forEach(p => p.classList.remove("active"));
          pill.classList.add("active");
          currentSoftwareCategory = pill.getAttribute("data-cat");
          softwareCurrentPage = 1; // Reset to page 1 on category change
          renderSoftwareList();
        });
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
        const tagsList = Array.isArray(item.tags) ? item.tags : [];
        return matchCat && matchesSearchVN([item.tenHienThi, item.tenFile, item.moTa, item.danhMuc, ...tagsList], softwareSearchQuery);
      });

      // Always sort filtered items alphabetically by Vietnamese title
      filtered.sort((a, b) => a.tenHienThi.localeCompare(b.tenHienThi, "vi"));

      const totalItems = filtered.length;
      const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);

      if (softwareCurrentPage > totalPages) {
        softwareCurrentPage = Math.max(1, totalPages);
      }

      const startIndex = (softwareCurrentPage - 1) * ITEMS_PER_PAGE;
      const pagedItems = filtered.slice(startIndex, startIndex + ITEMS_PER_PAGE);

      if (viewCountIndicator) {
        const startDisplay = totalItems > 0 ? startIndex + 1 : 0;
        const endDisplay = Math.min(startIndex + ITEMS_PER_PAGE, totalItems);
        viewCountIndicator.textContent = `Hiển thị ${startDisplay}-${endDisplay} trong ${totalItems} phần mềm (Trang ${softwareCurrentPage}/${totalPages || 1})`;
      }

      if (totalItems === 0) {
        softwareContainer.className = "software-list";
        softwareContainer.innerHTML = `
          <div style="text-align: center; padding: 3rem 1rem; color: var(--text-muted); background: var(--paper); border-radius: var(--radius); border: 1px dashed var(--border);">
            <p style="font-size: 1.15rem; font-weight: 600; color: var(--text); margin-bottom: 8px;">Không tìm thấy phần mềm phù hợp với "${softwareSearchQuery}".</p>
            <p style="font-size: 0.9rem; margin-bottom: 16px;">Vui lòng thử tìm từ khóa khác (ví dụ: Viettel, FPT, eSigner, Java, .NET, PDF)...</p>
            <a href="https://zalo.me/0888999637" target="_blank" rel="noopener" class="btn btn-mint" style="display: inline-flex; font-size: 0.85rem;">Liên hệ VinhND gửi link trực tiếp ↗</a>
          </div>
        `;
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

          return `
            <article class="software-card">
              <div class="software-card-top">
                <div style="display:flex; gap:6px; flex-wrap:wrap;"><span class="software-cat-tag">${item.danhMuc}</span>${extraTagsHtml}</div>
                <span class="file-badge ${badgeClass}">.${item.loaiFile.toUpperCase()}</span>
              </div>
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
                  <span>Mở Drive ↗</span>
                </a>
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

    // Live Search on Software Input
    softwareSearch?.addEventListener("input", (e) => {
      softwareSearchQuery = e.target.value.trim();
      softwareCurrentPage = 1; // Reset to page 1 on search
      renderSoftwareList();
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
