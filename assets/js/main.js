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

  // 5. Dynamic Post Library & Modal Reader
  if (typeof DANH_SACH_BAI_VIET !== "undefined") {
    let currentCategory = "Tất cả";
    let searchQuery = "";
    const PAGE_SIZE = 6;
    let visibleCount = PAGE_SIZE;

    const pillsContainer = document.getElementById("category-pills");
    const postsContainer = document.getElementById("posts-container");
    const searchInput = document.getElementById("post-search-input");
    const postModal = document.getElementById("post-modal");
    const modalCloseBtn = document.getElementById("modal-close-btn");
    const loadMoreWrap = document.getElementById("load-more-wrap");
    const btnLoadMore = document.getElementById("btn-load-more");

    // Render Category Pills
    if (pillsContainer && typeof CHUYEN_MUC_BAI_VIET !== "undefined") {
      pillsContainer.innerHTML = CHUYEN_MUC_BAI_VIET.map(cat => `
        <button class="cat-pill ${cat === currentCategory ? "active" : ""}" data-cat="${cat}">
          ${cat}
        </button>
      `).join("");

      pillsContainer.querySelectorAll(".cat-pill").forEach(pill => {
        pill.addEventListener("click", () => {
          pillsContainer.querySelectorAll(".cat-pill").forEach(p => p.classList.remove("active"));
          pill.classList.add("active");
          currentCategory = pill.getAttribute("data-cat");
          visibleCount = PAGE_SIZE;
          renderPosts();
        });
      });

      // Check if URL hash requests specific category
      if (window.location.hash === "#bao-gia-cks" || window.location.hash === "#bao-gia") {
        const cksPill = pillsContainer.querySelector('[data-cat="Báo giá Chữ ký số"]');
        if (cksPill) {
          cksPill.click();
        }
      }
    }

    // Render Posts
    function renderPosts() {
      if (!postsContainer) return;

      const filtered = DANH_SACH_BAI_VIET.filter(post => {
        const matchCat = currentCategory === "Tất cả" || post.chuDe === currentCategory;
        const matchSearch = searchQuery === "" || 
          post.tieuDe.toLowerCase().includes(searchQuery.toLowerCase()) || 
          post.tomTat.toLowerCase().includes(searchQuery.toLowerCase());
        return matchCat && matchSearch;
      });

      if (filtered.length === 0) {
        postsContainer.innerHTML = `
          <div style="grid-column: 1/-1; text-align: center; padding: 3rem 1rem; color: var(--text-muted);">
            <p style="font-size: 1.1rem; margin-bottom: 8px;">Không tìm thấy bài viết phù hợp với từ khóa "${searchQuery}".</p>
            <p style="font-size: 0.9rem;">Vui lòng thử tìm với từ khóa khác (ví dụ: eTax, Java, BHXH, XML, hóa đơn)...</p>
          </div>
        `;
        if (loadMoreWrap) loadMoreWrap.style.display = "none";
        return;
      }

      const toShow = filtered.slice(0, visibleCount);

      postsContainer.innerHTML = toShow.map(post => `
        <article class="post-card">
          <div class="post-header-meta">
            <span class="post-badge">${post.chuDe}</span>
            <span class="post-date">${post.ngayDang}</span>
          </div>
          <h3 class="post-title" onclick="openPostModal(${post.id})">${post.tieuDe}</h3>
          <p class="post-summary">${post.tomTat}</p>
          <div class="post-footer">
            <span class="post-author">✍️ ${post.tacGia}</span>
            <button class="btn-read-post" onclick="openPostModal(${post.id})">
              Đọc chi tiết →
            </button>
          </div>
        </article>
      `).join("");

      // Update Load More Button visibility & text
      if (loadMoreWrap && btnLoadMore) {
        if (visibleCount < filtered.length) {
          loadMoreWrap.style.display = "block";
          const remaining = filtered.length - visibleCount;
          const nextBatch = Math.min(PAGE_SIZE, remaining);
          btnLoadMore.innerHTML = `<span>Xem thêm ${nextBatch} bài viết khác (còn ${remaining} bài)</span> <span>↓</span>`;
        } else {
          loadMoreWrap.style.display = "none";
        }
      }
    }

    // Load More Button Click Listener
    btnLoadMore?.addEventListener("click", () => {
      visibleCount += PAGE_SIZE;
      renderPosts();
    });

    // Search Input Listener
    searchInput?.addEventListener("input", (e) => {
      searchQuery = e.target.value.trim();
      visibleCount = PAGE_SIZE;
      renderPosts();
    });

    // Open Post Modal
    window.openPostModal = function(postId) {
      const post = DANH_SACH_BAI_VIET.find(p => p.id === postId);
      if (!post || !postModal) return;

      document.getElementById("modal-post-badge").textContent = post.chuDe;
      document.getElementById("modal-post-date").textContent = post.ngayDang;
      document.getElementById("modal-post-title").textContent = post.tieuDe;
      document.getElementById("modal-post-author").textContent = post.tacGia;
      document.getElementById("modal-post-text").innerHTML = post.noiDungChiTiet;

      // Update Standalone link
      const openStandaloneBtn = document.getElementById("modal-open-standalone");
      if (openStandaloneBtn) {
        openStandaloneBtn.href = `post.html?id=${post.id}`;
      }

      // Copy link button
      const copyLinkBtn = document.getElementById("modal-copy-link");
      if (copyLinkBtn) {
        copyLinkBtn.onclick = function() {
          const url = new URL(`post.html?id=${post.id}`, window.location.href).href;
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
    };

    // Auto-open modal if URL parameter ?id=... is present
    const urlParams = new URLSearchParams(window.location.search);
    const initialId = parseInt(urlParams.get("id"), 10);
    if (!isNaN(initialId)) {
      setTimeout(() => window.openPostModal(initialId), 150);
    }

    // Close Modal
    modalCloseBtn?.addEventListener("click", () => {
      postModal?.close();
    });

    postModal?.addEventListener("click", (e) => {
      if (e.target === postModal) {
        postModal.close();
      }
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

    // Render Category Pills with File Counts
    if (softwarePills && typeof DANH_MUC_PHAN_MEM !== "undefined") {
      softwarePills.innerHTML = DANH_MUC_PHAN_MEM.map(cat => {
        const count = cat === "Tất cả" 
          ? DANH_SACH_PHAN_MEM.length 
          : DANH_SACH_PHAN_MEM.filter(item => item.danhMuc === cat).length;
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
        const matchCat = currentSoftwareCategory === "Tất cả" || item.danhMuc === currentSoftwareCategory;
        const matchSearch = softwareSearchQuery === "" ||
          item.tenHienThi.toLowerCase().includes(softwareSearchQuery.toLowerCase()) ||
          item.tenFile.toLowerCase().includes(softwareSearchQuery.toLowerCase()) ||
          item.moTa.toLowerCase().includes(softwareSearchQuery.toLowerCase()) ||
          item.danhMuc.toLowerCase().includes(softwareSearchQuery.toLowerCase());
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

          return `
            <article class="software-list-item">
              <div class="software-list-left">
                <span class="file-badge ${badgeClass}">.${item.loaiFile.toUpperCase()}</span>
              </div>
              <div class="software-list-main">
                <div class="software-list-title-row">
                  <h3 class="software-list-title">${item.tenHienThi}</h3>
                  <span class="software-cat-tag">${item.danhMuc}</span>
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

          return `
            <article class="software-card">
              <div class="software-card-top">
                <span class="software-cat-tag">${item.danhMuc}</span>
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
      if (paginationContainer) {
        if (totalPages <= 1) {
          paginationContainer.innerHTML = "";
          paginationContainer.style.display = "none";
        } else {
          paginationContainer.style.display = "flex";
          let pagHtml = "";

          // Nút Trước
          pagHtml += `
            <button class="software-page-btn" ${softwareCurrentPage === 1 ? "disabled" : ""} data-page="${softwareCurrentPage - 1}" title="Trang trước" aria-label="Trang trước">
              ‹
            </button>
          `;

          // Các nút số trang: Hiển thị 1, 2, 3, 4...
          for (let p = 1; p <= totalPages; p++) {
            if (totalPages <= 10 || p === 1 || p === totalPages || (p >= softwareCurrentPage - 2 && p <= softwareCurrentPage + 2)) {
              pagHtml += `
                <button class="software-page-btn ${p === softwareCurrentPage ? "active" : ""}" data-page="${p}" aria-label="Trang ${p}" ${p === softwareCurrentPage ? 'aria-current="page"' : ""}>
                  ${p}
                </button>
              `;
            } else if (p === softwareCurrentPage - 3 || p === softwareCurrentPage + 3) {
              pagHtml += `<span class="software-page-dots">...</span>`;
            }
          }

          // Nút Sau
          pagHtml += `
            <button class="software-page-btn" ${softwareCurrentPage === totalPages ? "disabled" : ""} data-page="${softwareCurrentPage + 1}" title="Trang tiếp" aria-label="Trang tiếp">
              ›
            </button>
          `;

          paginationContainer.innerHTML = pagHtml;

          // Event listeners cho các nút phân trang
          paginationContainer.querySelectorAll(".software-page-btn:not(:disabled)").forEach(btn => {
            btn.addEventListener("click", () => {
              const targetPage = parseInt(btn.getAttribute("data-page"), 10);
              if (!isNaN(targetPage) && targetPage !== softwareCurrentPage) {
                softwareCurrentPage = targetPage;
                renderSoftwareList();

                // Cuộn mượt về đầu danh sách phần mềm nếu người dùng đang ở quá thấp
                const containerTop = softwareContainer.getBoundingClientRect().top + window.pageYOffset - 110;
                if (window.pageYOffset > containerTop + 150) {
                  window.scrollTo({ top: containerTop, behavior: "smooth" });
                }
              }
            });
          });
        }
      }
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
          return item.tenHienThi.toLowerCase().includes(query.toLowerCase()) ||
                 item.tenFile.toLowerCase().includes(query.toLowerCase()) ||
                 item.danhMuc.toLowerCase().includes(query.toLowerCase());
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

      // Toggle dropdown on button click (mobile/touch friendly)
      hdrDropdownBtn?.addEventListener("click", (e) => {
        e.stopPropagation();
        hdrDropdown?.classList.toggle("open");
      });

      document.addEventListener("click", (e) => {
        if (!hdrDropdown?.contains(e.target)) {
          hdrDropdown?.classList.remove("open");
        }
      });
    }
  }
});
