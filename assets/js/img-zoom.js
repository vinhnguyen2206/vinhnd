// Universal Click-to-Zoom Image Lightbox for VinhND Tax & BHXH guides
(function () {
  if (window.__vinhndImgZoomInit) return;
  window.__vinhndImgZoomInit = true;

  let overlayEl = null;
  let stageEl = null;
  let imgEl = null;
  let captionEl = null;
  let counterEl = null;
  let zoomBtnEl = null;
  let currentList = [];
  let currentIndex = 0;
  let isNativeZoom = false;

  function ensureLightbox() {
    if (overlayEl) return overlayEl;
    overlayEl = document.createElement("dialog");
    overlayEl.id = "vinhnd-img-lightbox";
    overlayEl.className = "vinhnd-lightbox";
    overlayEl.setAttribute("aria-label", "Xem ảnh phóng to");
    overlayEl.innerHTML = `
      <div class="vinhnd-lightbox-bar">
        <div class="vinhnd-lightbox-meta">
          <span class="vinhnd-lightbox-counter" id="vlb-counter">1 / 1</span>
          <span class="vinhnd-lightbox-caption" id="vlb-caption"></span>
        </div>
        <div class="vinhnd-lightbox-controls">
          <button type="button" class="vinhnd-lb-btn" id="vlb-prev" title="Ảnh trước (←)">‹ Trước</button>
          <button type="button" class="vinhnd-lb-btn" id="vlb-next" title="Ảnh sau (→)">Sau ›</button>
          <button type="button" class="vinhnd-lb-btn is-primary" id="vlb-zoom-toggle" title="Phóng to kích thước thật 100% / Thu vừa màn hình">🔍+ Phóng to 100%</button>
          <button type="button" class="vinhnd-lb-close" id="vlb-close" aria-label="Đóng ảnh (Esc)">✕</button>
        </div>
      </div>
      <div class="vinhnd-lightbox-stage" id="vlb-stage">
        <img id="vlb-img" alt="Ảnh hướng dẫn phóng to">
      </div>
    `;
    document.body.appendChild(overlayEl);

    stageEl = overlayEl.querySelector("#vlb-stage");
    imgEl = overlayEl.querySelector("#vlb-img");
    captionEl = overlayEl.querySelector("#vlb-caption");
    counterEl = overlayEl.querySelector("#vlb-counter");
    zoomBtnEl = overlayEl.querySelector("#vlb-zoom-toggle");

    overlayEl.querySelector("#vlb-close").addEventListener("click", closeLightbox);
    overlayEl.querySelector("#vlb-prev").addEventListener("click", () => stepLightbox(-1));
    overlayEl.querySelector("#vlb-next").addEventListener("click", () => stepLightbox(1));
    zoomBtnEl.addEventListener("click", toggleNativeZoom);
    imgEl.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleNativeZoom();
    });
    stageEl.addEventListener("click", (e) => {
      if (e.target === stageEl) closeLightbox();
    });

    overlayEl.addEventListener("cancel", (e) => {
      e.preventDefault();
      closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      const isOpen = overlayEl && (overlayEl.open || overlayEl.classList.contains("active"));
      if (!isOpen) return;
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        closeLightbox();
      } else if (e.key === "ArrowLeft") stepLightbox(-1);
      else if (e.key === "ArrowRight") stepLightbox(1);
    }, true);
    return overlayEl;
  }

  function applyZoomMode() {
    if (!imgEl || !stageEl || !zoomBtnEl) return;
    stageEl.classList.toggle("is-native-zoom", isNativeZoom);
    imgEl.classList.toggle("is-native-zoom", isNativeZoom);
    zoomBtnEl.textContent = isNativeZoom ? "🔍- Thu vừa màn hình" : "🔍+ Phóng to 100%";
    if (isNativeZoom) {
      stageEl.scrollTop = 0;
      stageEl.scrollLeft = Math.max(0, (imgEl.naturalWidth - stageEl.clientWidth) / 2);
    }
  }

  function toggleNativeZoom() {
    isNativeZoom = !isNativeZoom;
    applyZoomMode();
  }

  function renderCurrent() {
    if (!currentList.length) return;
    const target = currentList[currentIndex];
    imgEl.src = target.currentSrc || target.src;
    imgEl.alt = target.alt || "Ảnh hướng dẫn";
    captionEl.textContent = target.alt || "";
    counterEl.textContent = `${currentIndex + 1} / ${currentList.length}`;

    const prevBtn = overlayEl.querySelector("#vlb-prev");
    const nextBtn = overlayEl.querySelector("#vlb-next");
    const hasMany = currentList.length > 1;
    prevBtn.style.display = hasMany ? "inline-flex" : "none";
    nextBtn.style.display = hasMany ? "inline-flex" : "none";

    isNativeZoom = false;
    applyZoomMode();
  }

  function stepLightbox(delta) {
    if (currentList.length < 2) return;
    currentIndex = (currentIndex + delta + currentList.length) % currentList.length;
    renderCurrent();
  }

  function openLightbox(clickedImg) {
    ensureLightbox();
    const scope = clickedImg.closest(".single-content, .modal-post-text, #post-body") || document;
    currentList = Array.from(scope.querySelectorAll("img.post-img-step, img.zoomable-img"));
    if (!currentList.includes(clickedImg)) currentList = [clickedImg];
    currentIndex = Math.max(0, currentList.indexOf(clickedImg));
    renderCurrent();
    overlayEl.classList.add("active");
    if (typeof overlayEl.showModal === "function" && !overlayEl.open) {
      overlayEl.showModal();
    }
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!overlayEl) return;
    overlayEl.classList.remove("active");
    if (typeof overlayEl.close === "function" && overlayEl.open) {
      overlayEl.close();
    }
    const postModalOpen = Boolean(document.getElementById("post-modal")?.open);
    if (!postModalOpen) {
      document.body.style.overflow = "";
    }
  }

  document.addEventListener("click", (e) => {
    const img = e.target.closest("img.post-img-step, img.zoomable-img");
    if (!img || e.target.closest("#vinhnd-img-lightbox")) return;
    if (img.closest("a")) return;
    openLightbox(img);
  });

  function annotateZoomTitles() {
    document.querySelectorAll("img.post-img-step, img.zoomable-img").forEach((img) => {
      if (!img.getAttribute("title")) {
        img.setAttribute("title", "Bấm vào ảnh để phóng to xem rõ hơn");
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", annotateZoomTitles);
  } else {
    annotateZoomTitles();
  }
})();
