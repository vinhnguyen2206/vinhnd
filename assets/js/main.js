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
});
