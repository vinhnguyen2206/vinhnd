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

    document.getElementById("modal-post-badge").textContent = post.chuDe;
    document.getElementById("modal-post-date").textContent = post.ngayDang;
    document.getElementById("modal-post-title").textContent = post.tieuDe;
    document.getElementById("modal-post-author").textContent = post.tacGia;
    const isGuidePost = !(post.chuDe || "").includes("Báo giá");
    const donateHtml = isGuidePost
      ? `<div style="margin: 1.5rem 0 0.5rem; padding: 16px 18px; border-radius: 12px; background: rgba(8, 127, 112, 0.05); border: 1px dashed rgba(8, 127, 112, 0.3); display: flex; align-items: center; gap: 18px; flex-wrap: wrap;">
           <img src="assets/img/donate-vinhnd.jpg" alt="QR Donate VinhND Techcombank 5324 6789 10" title="Bấm vào để phóng to mã QR" class="qr-donate-thumb" style="width: 156px; height: auto; border-radius: 10px; border: 1px solid #e2e8f0; background: #fff; flex-shrink: 0;">
           <div style="flex: 1; min-width: 210px;">
             <p style="margin: 0 0 5px; font-weight: 700; font-size: 0.96rem; color: var(--brand);">☕ Một ly cà phê nhỏ khích lệ VinhND</p>
             <p style="margin: 0; font-size: 0.88rem; color: var(--text-muted); line-height: 1.55;">Nếu bài hướng dẫn này hữu ích, mang lại giá trị cho công việc của bạn, bạn có thể gửi chút <em>donate</em> nhẹ nhàng để Vinh có thêm động lực tìm tòi và chia sẻ nhiều tài liệu miễn phí nữa nhé. Cảm ơn bạn rất nhiều! 🙏</p>
             <p style="margin: 6px 0 0; font-size: 0.82rem; color: var(--text);">Techcombank · <strong>5324 6789 10</strong> · NGUYEN DINH VINH · <span style="color:var(--brand); font-weight:600;">🔍 Chạm QR để phóng to</span></p>
           </div>
         </div>`
      : "";
    document.getElementById("modal-post-text").innerHTML = post.noiDungChiTiet + donateHtml;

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

  // Global QR Donate Click-to-Zoom Dialog
  document.addEventListener("click", (e) => {
    const thumb = e.target.closest(".qr-donate-thumb");
    if (!thumb) return;
    let dlg = document.getElementById("qr-zoom-dialog");
    if (!dlg) {
      dlg = document.createElement("dialog");
      dlg.id = "qr-zoom-dialog";
      dlg.innerHTML = `
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
          <strong style="font-size:0.95rem; color:#087f70;">☕ Quét mã QR ủng hộ VinhND</strong>
          <button type="button" id="qr-zoom-close" style="border:none; background:#f1f5f9; color:#334155; width:30px; height:30px; border-radius:50%; font-weight:700; cursor:pointer;">✕</button>
        </div>
        <img id="qr-zoom-img" src="" alt="QR Donate phóng to" style="width:100%; height:auto; border-radius:12px; border:1px solid #e2e8f0;">
        <p style="margin:10px 0 2px; font-size:0.86rem; font-weight:700; color:#0f172a;">Techcombank · 5324 6789 10</p>
        <p style="margin:0; font-size:0.82rem; color:#475569;">NGUYEN DINH VINH · Cảm ơn bạn rất nhiều! 🙏</p>
      `;
      document.body.appendChild(dlg);
      dlg.querySelector("#qr-zoom-close").addEventListener("click", () => dlg.close());
      dlg.addEventListener("click", (ev) => { if (ev.target === dlg) dlg.close(); });
    }
    dlg.querySelector("#qr-zoom-img").src = thumb.src;
    if (typeof dlg.showModal === "function") dlg.showModal();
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
      const filtered = items.filter(item => {
        if (!searchQuery) return true;
        const q = searchQuery.toLowerCase();
        return item.tieuDe.toLowerCase().includes(q) ||
               (item.nhaCungCap && item.nhaCungCap.toLowerCase().includes(q)) ||
               item.tomTat.toLowerCase().includes(q);
      });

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

  // ================= 5.2. THƯ VIỆN BÀI VIẾT HƯỚNG DẪN (Compact List View & Pagination) =================
  if (typeof DANH_SACH_BAI_VIET !== "undefined") {
    let postCurrentCategory = "Tất cả";
    let postSearchQuery = "";
    let postCurrentPage = 1;
    const POST_PAGE_SIZE = 5;

    const pillsContainer = document.getElementById("category-pills");
    const postsContainer = document.getElementById("posts-container");
    const searchInput = document.getElementById("post-search-input");
    const postCountIndicator = document.getElementById("post-count-indicator");
    const postsPagination = document.getElementById("posts-pagination");

    // Render Category Pills
    if (pillsContainer && typeof CHUYEN_MUC_BAI_VIET !== "undefined") {
      pillsContainer.innerHTML = CHUYEN_MUC_BAI_VIET.map(cat => `
        <button class="cat-pill ${cat === postCurrentCategory ? "active" : ""}" data-cat="${cat}">
          ${cat}
        </button>
      `).join("");

      pillsContainer.querySelectorAll(".cat-pill").forEach(pill => {
        pill.addEventListener("click", () => {
          pillsContainer.querySelectorAll(".cat-pill").forEach(p => p.classList.remove("active"));
          pill.classList.add("active");
          postCurrentCategory = pill.getAttribute("data-cat");
          postCurrentPage = 1;
          renderPosts();
        });
      });
    }

    // Helper for category badge classes
    function getCategoryBadgeClass(category) {
      if (category.includes("Thuế") || category.includes("dichvucong")) return "article-cat-thue";
      if (category.includes("BHXH")) return "article-cat-bhxh";
      if (category.includes("Hóa đơn")) return "article-cat-hddt";
      return "article-cat-cks";
    }

    function getCategoryIcon(category) {
      if (category.includes("dichvucong")) return "🌐";
      if (category.includes("Thuế")) return "🏛️";
      if (category.includes("BHXH")) return "🛡️";
      if (category.includes("Hóa đơn")) return "🧾";
      return "🔑";
    }

    // Render Posts as Compact List Rows
    function renderPosts() {
      if (!postsContainer) return;

      const filtered = DANH_SACH_BAI_VIET.filter(post => {
        const matchCat = postCurrentCategory === "Tất cả" ||
          post.chuDe === postCurrentCategory ||
          (postCurrentCategory === "Hướng dẫn dichvucong.gov.vn" && post.seriId === "dvc-tncn") ||
          (postCurrentCategory === "Hải Quan" && post.seriId === "hai-quan");
        const matchSearch = postSearchQuery === "" || 
          post.tieuDe.toLowerCase().includes(postSearchQuery.toLowerCase()) || 
          post.tomTat.toLowerCase().includes(postSearchQuery.toLowerCase());
        return matchCat && matchSearch;
      });

      if (postCurrentCategory === "Hải Quan" || postCurrentCategory === "Hướng dẫn dichvucong.gov.vn") {
        filtered.sort((a, b) => (a.seriOrder || 99) - (b.seriOrder || 99));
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
            <p style="font-size: 1.05rem; font-weight: 600; color: var(--text); margin-bottom: 8px;">Không tìm thấy bài viết phù hợp với từ khóa "${postSearchQuery}".</p>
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
        const seriBadgeHtml = post.seriOrder
          ? `<span class="software-filename-tag" style="color:var(--brand); font-weight:700;">${post.seriId === "hai-quan" ? "🚢" : "📂"} Bài ${post.seriOrder}/${seriTotal}</span>`
          : "";
        return `
          <article class="article-list-item">
            <div class="article-list-main">
              <h3 class="article-list-title" onclick="openPostModal(${post.id})">${post.tieuDe}</h3>
              <div class="article-list-meta">
                ${seriBadgeHtml}
                <span class="software-filename-tag">📅 ${post.ngayDang}</span>
                <span class="software-filename-tag">✍️ ${post.tacGia}</span>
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

      renderPagination(postsPagination, postCurrentPage, totalPages, (newPage) => {
        postCurrentPage = newPage;
        renderPosts();
      }, "posts-container");
    }

    // Search Input Listener
    searchInput?.addEventListener("input", (e) => {
      postSearchQuery = e.target.value.trim();
      postCurrentPage = 1;
      renderPosts();
    });

    // Initial Render
    renderPosts();
  }

  // 6. Dynamic Software & Driver Library (Compact List View & Sorted A-Z)
  if (typeof DANH_SACH_PHAN_MEM !== "undefined") {
    let currentSoftwareCategory = "Tất cả";
    let softwareSearchQuery = "";
    let softwareViewMode = "list"; // Default: Compact List View

    // Numbered Pagination Config (Homepage strictly 5 tools per page)
    let softwareCurrentPage = 1;
    const isPhanMemPage = window.location.pathname.endsWith("phan-mem.html");
    const ITEMS_PER_PAGE = isPhanMemPage ? 10 : 5; // Homepage: 5 items per page!

    const softwarePills = document.getElementById("software-category-pills");
    const softwareContainer = document.getElementById("software-container");
    const softwareSearch = document.getElementById("software-search-input");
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
        const q = softwareSearchQuery.toLowerCase();
        const tagsStr = Array.isArray(item.tags) ? item.tags.join(" ").toLowerCase() : "";
        const matchSearch = softwareSearchQuery === "" ||
          item.tenHienThi.toLowerCase().includes(q) ||
          item.tenFile.toLowerCase().includes(q) ||
          item.moTa.toLowerCase().includes(q) ||
          item.danhMuc.toLowerCase().includes(q) ||
          tagsStr.includes(q);
        return matchCat && matchSearch;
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
        const sorted = DANH_SACH_PHAN_MEM.filter(item => {
          if (!query) return true;
          const q = query.toLowerCase();
          const tagsStr = Array.isArray(item.tags) ? item.tags.join(" ").toLowerCase() : "";
          return item.tenHienThi.toLowerCase().includes(q) ||
                 item.tenFile.toLowerCase().includes(q) ||
                 item.danhMuc.toLowerCase().includes(q) ||
                 tagsStr.includes(q);
        });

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
