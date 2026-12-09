/* ==========================================================================
   VinhND Tax & BHXH - Auto Tạo Hồ Sơ Client-Side Engine (v2 - Unified + Xinvoice)
   - Tra cứu MST chuẩn mới Xinvoice (https://api.xinvoice.vn/gdt-api/tax-payer/{mst})
   - Nút MASOTHUE: ghép link chuẩn https://masothue.com/{mst}-{slug} từ Xinvoice
   - Thứ tự 7 trường: Mã số thuế -> Tên công ty -> Địa chỉ -> Người đại diện ->
     Quản lý bởi -> Tình trạng -> Ngày cập nhật (+ Copy từng dòng & Sao chép tất cả)
   - 2 danh sách xổ xuống (Nhà cung cấp & Gói cước/File) liền mạch
   - Tự động tách Tỉnh/TP cho ngày tháng ký tên, đóng dấu
   - Xem trước Word A4 (docx-preview), chỉnh sửa thông tin & nút Trả về
   ========================================================================== */

(function () {
  "use strict";

  const MANIFEST_URL = "assets/templates/manifest.json";
  const STORAGE_HISTORY_KEY = "vinhnd_auto_hoso_history_v2";

  const PROVINCES = [
    "TP. Hà Nội", "TP. Hồ Chí Minh", "TP. Hải Phòng", "TP. Đà Nẵng", "TP. Cần Thơ", "TP. Huế",
    "An Giang", "Bà Rịa - Vũng Tàu", "Bắc Giang", "Bắc Kạn", "Bạc Liêu", "Bắc Ninh",
    "Bến Tre", "Bình Định", "Bình Dương", "Bình Phước", "Bình Thuận", "Cà Mau",
    "Cao Bằng", "Đắk Lắk", "Đắk Nông", "Điện Biên", "Đồng Nai", "Đồng Tháp",
    "Gia Lai", "Hà Giang", "Hà Nam", "Hà Tĩnh", "Hải Dương", "Hậu Giang",
    "Hòa Bình", "Hưng Yên", "Khánh Hòa", "Kiên Giang", "Kon Tum", "Lai Châu",
    "Lâm Đồng", "Lạng Sơn", "Lào Cai", "Long An", "Nam Định", "Nghệ An",
    "Ninh Bình", "Ninh Thuận", "Phú Thọ", "Phú Yên", "Quảng Bình", "Quảng Nam",
    "Quảng Ngãi", "Quảng Ninh", "Quảng Trị", "Sóc Trăng", "Sơn La", "Tây Ninh",
    "Thái Bình", "Thái Nguyên", "Thanh Hóa", "Thừa Thiên Huế", "Tiền Giang",
    "Trà Vinh", "Tuyên Quang", "Vĩnh Long", "Vĩnh Phúc", "Yên Bái"
  ];

  const PROVINCE_MATCHERS = [
    { regex: /(?:thành phố|tp\.?)\s*hồ chí minh|tp\s*hcm|hcm\b|sài gòn/i, value: "TP. Hồ Chí Minh" },
    { regex: /(?:thành phố|tp\.?)\s*hà nội|hà nội/i, value: "Hà Nội" },
    { regex: /(?:thành phố|tp\.?)\s*đà nẵng|đà nẵng/i, value: "Đà Nẵng" },
    { regex: /(?:thành phố|tp\.?)\s*hải phòng|hải phòng/i, value: "Hải Phòng" },
    { regex: /(?:thành phố|tp\.?)\s*cần thơ|cần thơ/i, value: "Cần Thơ" },
    { regex: /thừa thiên[\s-]*huế|(?:thành phố|tp\.?)\s*huế\b/i, value: "Huế" },
    ...PROVINCES.filter(
      (p) => !p.startsWith("TP.") && p !== "Thừa Thiên Huế"
    ).map((p) => ({
      regex: new RegExp("(?:tỉnh\\s+)?" + escapeRegex(p) + "(?:\\s*$|\\s*,)", "i"),
      value: p
    }))
  ];

  const PRESET_ROLES = [
    "Giám Đốc",
    "Tổng Giám Đốc",
    "Chủ tịch hội đồng quản trị",
    "Chủ tịch công ty kiêm Giám Đốc",
    "Người đứng đầu chi nhánh",
    "Chủ hộ"
  ];

  const PRESET_CCCD_PLACES = [
    "Cục CS QLHC về TTXH",
    "Bộ Công An",
    "Cục CS ĐKQL cư trú và DLQG về dân cư"
  ];

  const state = {
    manifest: null,
    selectedVendorFolder: "",
    selectedFileName: "",
    previewBlob: null,
    autoCityEnabled: true,
    dirtyInPreview: false,
    extraFields: {
      cccd: "",
      cccdDateIso: "",
      cccdPlace: "",
      serial: ""
    },
    history: []
  };

  const $ = (id) => document.getElementById(id);

  function escapeRegex(str) {
    return String(str).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function slugifyVi(str) {
    return String(str || "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  function buildMasothueUrl(mst, companyName) {
    const cleanMst = (mst || "").trim();
    if (!cleanMst) return "https://masothue.com/";
    const slug = slugifyVi(companyName);
    if (slug) {
      return `https://masothue.com/${encodeURIComponent(cleanMst)}-${slug}`;
    }
    return `https://masothue.com/Search/?q=${encodeURIComponent(cleanMst)}&type=auto`;
  }

  function formatIsoDateVn(isoStr) {
    if (!isoStr) return "";
    const d = new Date(isoStr);
    if (Number.isNaN(d.getTime())) return String(isoStr).slice(0, 10);
    const dd = String(d.getDate()).padStart(2, "0");
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const yyyy = d.getFullYear();
    return `${dd}/${mm}/${yyyy}`;
  }

  function showToast(msg, type = "success") {
    const toast = $("ah-toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.className = "ah-toast show " + type;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.classList.remove("show");
    }, 3200);
  }

  function extractProvinceFromAddress(address) {
    if (!address || typeof address !== "string") return "";
    const cleaned = address.replace(/\s+/g, " ").trim();
    if (!cleaned) return "";

    const parts = cleaned.split(",").map((s) => s.trim()).filter(Boolean);
    const tailText = parts.length ? parts[parts.length - 1] : cleaned;

    for (const m of PROVINCE_MATCHERS) {
      if (m.regex.test(tailText)) return m.value;
    }
    for (const m of PROVINCE_MATCHERS) {
      if (m.regex.test(cleaned)) return m.value;
    }
    const matchTail = tailText.match(/(?:Tỉnh|Thành phố|TP\.?)\s+([^,.;]+)/i);
    if (matchTail && matchTail[1]) {
      return matchTail[1].trim();
    }
    return "";
  }

  function getTodayIsoAndParts() {
    const now = new Date();
    const dd = String(now.getDate()).padStart(2, "0");
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const yyyy = String(now.getFullYear());
    return { dd, mm, yyyy, iso: `${yyyy}-${mm}-${dd}` };
  }

  function getSignDateParts() {
    const t = getTodayIsoAndParts();
    const raw = ($("valSignDatePicker")?.value || t.iso).trim();
    const m = raw.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (m) {
      return { yyyy: m[1], mm: m[2], dd: m[3], iso: raw };
    }
    return t;
  }

  function getRoleValue(selectId, customId) {
    const sel = $(selectId)?.value || PRESET_ROLES[0];
    if (sel === "__CUSTOM__") {
      return ($(customId)?.value || "").trim() || PRESET_ROLES[0];
    }
    return sel;
  }

  function setRoleControls(selectId, customId, wrapId, roleStr) {
    const selEl = $(selectId);
    const customEl = $(customId);
    const wrapEl = $(wrapId);
    if (!selEl) return;
    const clean = (roleStr || PRESET_ROLES[0]).trim();
    const matched = PRESET_ROLES.find((r) => r.toLowerCase() === clean.toLowerCase());
    if (matched) {
      selEl.value = matched;
      if (wrapEl) wrapEl.style.display = "none";
      if (customEl) customEl.value = "";
    } else {
      selEl.value = "__CUSTOM__";
      if (wrapEl) wrapEl.style.display = "inline-flex";
      if (customEl) customEl.value = clean;
    }
  }

  function getCccdPlaceValue() {
    const sel = $("qeCccdPlaceSelect")?.value || "";
    if (sel === "__CUSTOM__") {
      return ($("qeCccdPlaceCustom")?.value || "").trim();
    }
    return sel;
  }

  function setCccdPlaceControls(val) {
    const selEl = $("qeCccdPlaceSelect");
    const customEl = $("qeCccdPlaceCustom");
    const wrapEl = $("qeCccdPlaceCustomWrap");
    if (!selEl) return;
    const clean = (val || "").trim();
    if (!clean) {
      selEl.value = "";
      if (wrapEl) wrapEl.style.display = "none";
      if (customEl) customEl.value = "";
      return;
    }
    const matched = PRESET_CCCD_PLACES.find((p) => p.toLowerCase() === clean.toLowerCase());
    if (matched) {
      selEl.value = matched;
      if (wrapEl) wrapEl.style.display = "none";
      if (customEl) customEl.value = "";
    } else {
      selEl.value = "__CUSTOM__";
      if (wrapEl) wrapEl.style.display = "block";
      if (customEl) customEl.value = clean;
    }
  }

  function readFormData() {
    const parts = getSignDateParts();
    return {
      mst: ($("valMst")?.value || "").trim(),
      name: ($("valName")?.value || "").trim(),
      address: ($("valAddress")?.value || "").trim(),
      rep: ($("valRep")?.value || "").trim(),
      managed: ($("valManaged")?.value || "").trim(),
      status: ($("valStatus")?.value || "").trim(),
      updatedAt: ($("valUpdatedAt")?.value || "").trim(),
      role: getRoleValue("valRoleSelect", "valRoleCustom"),
      city: ($("valCity")?.value || "").trim(),
      dd: parts.dd,
      mm: parts.mm,
      yyyy: parts.yyyy,
      isoSignDate: parts.iso,
      cccd: state.extraFields.cccd || "",
      cccdDate: formatIsoDateVn(state.extraFields.cccdDateIso || ""),
      cccdPlace: state.extraFields.cccdPlace || "",
      serial: state.extraFields.serial || ""
    };
  }

  function writeFormData(patch) {
    const map = {
      mst: "valMst",
      name: "valName",
      address: "valAddress",
      rep: "valRep",
      managed: "valManaged",
      status: "valStatus",
      updatedAt: "valUpdatedAt",
      city: "valCity",
      isoSignDate: "valSignDatePicker"
    };
    for (const [key, id] of Object.entries(map)) {
      if (patch[key] !== undefined && $(id)) {
        $(id).value = patch[key];
      }
    }
    if (patch.role !== undefined) {
      setRoleControls("valRoleSelect", "valRoleCustom", "valRoleCustomWrap", patch.role);
    }
    if (patch.dd && patch.mm && patch.yyyy && $("valSignDatePicker")) {
      $("valSignDatePicker").value = `${patch.yyyy}-${String(patch.mm).padStart(2, "0")}-${String(patch.dd).padStart(2, "0")}`;
    }
    updateStatusStyle();
    updateSignaturePreviewBadge();
    updateMasothueLinkPreview();
    syncQuickEditFromMain();
  }

  function updateStatusStyle() {
    const el = $("valStatus");
    if (!el) return;
    const val = (el.value || "").toLowerCase();
    el.classList.remove("status-active", "status-warn");
    if (!val) return;
    if (val.includes("ngừng") || val.includes("không hoạt động") || val.includes("khóa") || val.includes("giải thể")) {
      el.classList.add("status-warn");
    } else if (val.includes("đang hoạt động")) {
      el.classList.add("status-active");
    }
  }

  function updateSignaturePreviewBadge() {
    const d = readFormData();
    const el = $("city-date-preview");
    if (!el) return;
    const cityLabel = d.city ? d.city : "[Chưa rõ Tỉnh/TP]";
    el.textContent = `${cityLabel}, ngày ${d.dd} tháng ${d.mm} năm ${d.yyyy}`;
  }

  function updateMasothueLinkPreview() {
    const d = readFormData();
    const linkEl = $("masothueGeneratedLink");
    if (!linkEl) return;
    const targetMst = d.mst || ($("mstInput")?.value || "").trim();
    if (!targetMst) {
      linkEl.style.display = "none";
      return;
    }
    const url = buildMasothueUrl(targetMst, d.name);
    linkEl.href = url;
    linkEl.textContent = `Mở nhanh: ${url.replace("https://", "")} ↗`;
    linkEl.style.display = "inline-flex";
  }

  // --------------------------------------------------------------------------
  // Xinvoice API Lookup (+ VietQR fallback) & Masothue URL Builder
  // --------------------------------------------------------------------------
  async function fetchXinvoiceByMst(cleanMst) {
    const resp = await fetch(`https://api.xinvoice.vn/gdt-api/tax-payer/${encodeURIComponent(cleanMst)}`, {
      method: "GET",
      headers: { Accept: "application/json" }
    });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const data = await resp.json();
    if (!data || (!data.taxID && !data.name)) {
      throw new Error("Xinvoice không trả về dữ liệu doanh nghiệp.");
    }
    return {
      source: "Xinvoice (Tổng cục Thuế)",
      mst: (data.taxID || cleanMst).trim(),
      name: (data.name || "").trim(),
      address: (data.address || "").trim(),
      managed: (data.taxDepartment || "").trim(),
      status: (data.status || "").trim(),
      updatedAt: formatIsoDateVn(data.updatedAt)
    };
  }

  async function fetchVietQrFallback(cleanMst) {
    const resp = await fetch(`https://api.vietqr.io/v2/business/${encodeURIComponent(cleanMst)}`, {
      method: "GET",
      headers: { Accept: "application/json" }
    });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const json = await resp.json();
    if (!json || json.code !== "00" || !json.data) {
      throw new Error(json?.desc || "Không tìm thấy MST");
    }
    return {
      source: "VietQR (Dự phòng)",
      mst: (json.data.id || cleanMst).trim(),
      name: (json.data.name || "").trim(),
      address: (json.data.address || "").trim(),
      managed: "",
      status: (json.data.status || "").trim(),
      updatedAt: formatIsoDateVn(json.metadata?.updatedAt)
    };
  }

  async function lookupXinvoice(rawMst) {
    const cleanMst = (rawMst || "").replace(/\s+/g, "").trim();
    if (!/^\d{10}(?:-\d{3})?$/.test(cleanMst)) {
      showToast("Vui lòng nhập Mã số thuế hợp lệ (10 số hoặc 10-3 số chi nhánh).", "error");
      $("mstInput")?.focus();
      return null;
    }

    const btn = $("btnXinvoice");
    const statusBox = $("lookupStatus");
    if (btn) {
      btn.disabled = true;
      btn.textContent = "ĐANG TRA...";
    }
    if (statusBox) {
      statusBox.className = "ah-status loading";
      statusBox.textContent = `Đang lấy dữ liệu từ Xinvoice cho MST ${cleanMst}...`;
    }

    const cached = state.history.find((h) => h.mst === cleanMst);

    try {
      let info;
      try {
        info = await fetchXinvoiceByMst(cleanMst);
      } catch (xErr) {
        info = await fetchVietQrFallback(cleanMst);
      }

      const detectedCity = extractProvinceFromAddress(info.address);
      writeFormData({
        mst: info.mst,
        name: info.name,
        address: info.address,
        rep: "",
        managed: info.managed || cached?.managed || "",
        status: info.status,
        updatedAt: info.updatedAt,
        role: cached?.role || PRESET_ROLES[0],
        city: detectedCity || cached?.city || ""
      });

      saveToHistory(readFormData());

      if (statusBox) {
        statusBox.className = "ah-status ok";
        statusBox.textContent =
          `Đã lấy dữ liệu thành công từ ${info.source}!` +
          (detectedCity ? ` (Tỉnh/TP ký: ${detectedCity})` : "");
      }
      showToast(`✓ Đã lấy dữ liệu MST ${info.mst} (${info.source})`);
      return info;
    } catch (err) {
      if (cached) {
        writeFormData(cached);
        if (statusBox) {
          statusBox.className = "ah-status warn";
          statusBox.textContent = `API tạm bận (${err.message}). Đã nạp dữ liệu MST ${cleanMst} từ lịch sử lưu.`;
        }
      } else {
        writeFormData({ mst: cleanMst });
        if (statusBox) {
          statusBox.className = "ah-status error";
          statusBox.textContent = `Không tra được MST ${cleanMst} (${err.message}). Bạn có thể bấm nút MASOTHUE để mở trực tiếp.`;
        }
      }
      return null;
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.textContent = "XINVOICE";
      }
    }
  }

  // Way 1: MASOTHUE button -> ensure we have Xinvoice slug if available, then open exact https://masothue.com/{mst}-{slug}
  async function openMasothueDirect() {
    const inputMst = ($("mstInput")?.value || "").replace(/\s+/g, "").trim();
    const current = readFormData();
    const targetMst = inputMst || current.mst;

    if (!/^\d{10}(?:-\d{3})?$/.test(targetMst)) {
      window.open("https://masothue.com/", "_blank", "noopener");
      return;
    }

    // Open blank window synchronously to prevent popup blocker, then resolve exact slug
    const tab = window.open("about:blank", "_blank");
    let companyName = current.mst === targetMst ? current.name : "";

    if (!companyName) {
      const res = await lookupXinvoice(targetMst);
      if (res?.name) companyName = res.name;
    }

    const url = buildMasothueUrl(targetMst, companyName);
    if (tab && !tab.closed) {
      tab.location.href = url;
    } else {
      window.open(url, "_blank", "noopener");
    }

    const pasteBox = $("masothuePasteArea");
    if (pasteBox) pasteBox.open = true;
    showToast("Đã mở trang chi tiết Masothue — copy Người đại diện để dán nhanh nếu cần.");
  }

  // Parse pasted Masothue text block for instant Representative + ManagedBy auto-fill
  function parsePastedMasothueText(rawText) {
    const text = (rawText || "").trim();
    if (!text) return;
    const patch = {};

    const repMatch = text.match(/(?:Người đại diện|Đại diện pháp luật|Giám đốc)\s*[:\t]+\s*([^\n\r]+)/i);
    if (repMatch && repMatch[1]) {
      patch.rep = repMatch[1].replace(/\(.*?\)/g, "").trim();
    }
    const mgMatch = text.match(/(?:Quản lý bởi|Cơ quan thuế)\s*[:\t]+\s*([^\n\r]+)/i);
    if (mgMatch && mgMatch[1]) {
      patch.managed = mgMatch[1].trim();
    }
    const stMatch = text.match(/(?:Tình trạng)\s*[:\t]+\s*([^\n\r]+)/i);
    if (stMatch && stMatch[1]) {
      patch.status = stMatch[1].trim();
    }

    if (Object.keys(patch).length > 0) {
      writeFormData(patch);
      saveToHistory(readFormData());
      showToast("✓ Đã bóc tách thông tin dán từ Masothue!");
    } else {
      // If user pasted just the person's name cleanly (1 single short line)
      const firstLine = text.split(/\r?\n/)[0].trim();
      if (firstLine && firstLine.length <= 60 && !firstLine.includes("http")) {
        writeFormData({ rep: firstLine });
        saveToHistory(readFormData());
        showToast(`✓ Đã điền Người đại diện: ${firstLine}`);
      } else {
        showToast("Không nhận diện được dòng Người đại diện từ đoạn vừa dán.", "error");
      }
    }
  }

  // Copy helper (single field or all 7 fields in exact requested order)
  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    showToast(successMsg);
  }

  function copyAllCompanyInfo() {
    const d = readFormData();
    if (!d.mst && !d.name) {
      showToast("Chưa có thông tin doanh nghiệp để sao chép.", "error");
      return;
    }
    const lines = [
      `Mã số thuế: ${d.mst}`,
      `Tên công ty: ${d.name}`,
      `Địa chỉ: ${d.address}`,
      `Người đại diện: ${d.rep}`,
      `Quản lý bởi: ${d.managed}`,
      `Tình trạng: ${d.status}`,
      `Ngày cập nhật: ${d.updatedAt}`
    ];
    copyText(lines.join("\n"), "✓ Đã sao chép tất cả 7 trường thông tin!");
  }

  // History persistence
  function loadHistory() {
    try {
      const raw = localStorage.getItem(STORAGE_HISTORY_KEY);
      state.history = raw ? JSON.parse(raw) : [];
    } catch (_) {
      state.history = [];
    }
    renderHistoryChips();
  }

  function saveToHistory(data) {
    if (!data.mst) return;
    const idx = state.history.findIndex((h) => h.mst === data.mst);
    // Explicitly omit Người đại diện (rep) so representative is not cached in history
    const entry = {
      mst: data.mst,
      name: data.name,
      address: data.address,
      managed: data.managed,
      status: data.status,
      updatedAt: data.updatedAt,
      role: data.role,
      city: data.city,
      savedAt: Date.now()
    };
    if (idx >= 0) state.history.splice(idx, 1);
    state.history.unshift(entry);
    state.history = state.history.slice(0, 6);
    try {
      localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(state.history));
    } catch (_) {}
    renderHistoryChips();
  }

  function renderHistoryChips() {
    const wrap = $("recentMstChips");
    if (!wrap) return;
    const demos = [
      { mst: "5701753628", label: "Thử: 5701753628 (Lợi Thủy)" },
      { mst: "0101248141", label: "Thử: 0101248141 (FPT)" },
      { mst: "0313025972", label: "Thử: 0313025972 (Twins HCM)" }
    ];
    const items = [];
    for (const h of state.history) {
      items.push({ mst: h.mst, label: `${h.mst}${h.city ? " · " + h.city : ""}`, isSaved: true });
    }
    for (const d of demos) {
      if (!items.some((i) => i.mst === d.mst)) {
        items.push({ mst: d.mst, label: d.label, isSaved: false });
      }
    }
    wrap.innerHTML = items
      .slice(0, 6)
      .map(
        (it) =>
          `<button type="button" class="ah-chip-btn${it.isSaved ? " saved" : ""}" data-mst="${it.mst}">${it.label}</button>`
      )
      .join("");
  }

  // --------------------------------------------------------------------------
  // 2 Cascading Dropdowns (Vendor -> Package/Template File)
  // --------------------------------------------------------------------------
  async function loadManifest(forceReload = false) {
    const providerSelect = $("providerSelect");
    const fileSelect = $("fileSelect");
    try {
      const url = forceReload ? `${MANIFEST_URL}?t=${Date.now()}` : MANIFEST_URL;
      const resp = await fetch(url);
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      state.manifest = await resp.json();

      if ($("manifestStats")) {
        $("manifestStats").textContent =
          `${state.manifest.totalVendors} nhà cung cấp · ${state.manifest.totalFiles} biểu mẫu (.dotx/.docx)`;
      }

      if (!providerSelect) return;
      const prevVendor = state.selectedVendorFolder;
      providerSelect.innerHTML = state.manifest.vendors
        .map(
          (v) =>
            `<option value="${v.folder}">${v.folder} (${v.count})</option>`
        )
        .join("");

      if (prevVendor && state.manifest.vendors.some((v) => v.folder === prevVendor)) {
        state.selectedVendorFolder = prevVendor;
      } else if (state.manifest.vendors.length > 0) {
        // Default to Newtel-CA if available, else first vendor
        const def = state.manifest.vendors.find((v) => v.folder === "Newtel-CA") || state.manifest.vendors[0];
        state.selectedVendorFolder = def.folder;
      }
      providerSelect.value = state.selectedVendorFolder;
      populateFileDropdown();
    } catch (err) {
      if (providerSelect) providerSelect.innerHTML = `<option value="">Lỗi tải (${err.message})</option>`;
      if (fileSelect) fileSelect.innerHTML = `<option value="">Không có dữ liệu</option>`;
    }
  }

  function populateFileDropdown() {
    const fileSelect = $("fileSelect");
    const metaHint = $("selectedFileMetaHint");
    if (!fileSelect || !state.manifest) return;

    const vendor = state.manifest.vendors.find((v) => v.folder === state.selectedVendorFolder);
    if (!vendor || !vendor.files.length) {
      fileSelect.innerHTML = '<option value="">Chưa có biểu mẫu trong thư mục này</option>';
      state.selectedFileName = "";
      if (metaHint) metaHint.textContent = "";
      return;
    }

    const prevFile = state.selectedFileName;
    fileSelect.innerHTML = vendor.files
      .map((f) => `<option value="${f.file}">${f.file}</option>`)
      .join("");

    if (prevFile && vendor.files.some((f) => f.file === prevFile)) {
      state.selectedFileName = prevFile;
    } else {
      state.selectedFileName = vendor.files[0].file;
    }
    fileSelect.value = state.selectedFileName;
    updateSelectedFileMetaHint();
  }

  function updateSelectedFileMetaHint() {
    const metaHint = $("selectedFileMetaHint");
    if (!metaHint || !state.manifest) return;
    const vendor = state.manifest.vendors.find((v) => v.folder === state.selectedVendorFolder);
    const f = vendor?.files.find((x) => x.file === state.selectedFileName);
    if (!f) {
      metaHint.textContent = "";
      return;
    }
    metaHint.textContent = `${f.badge} · ${f.ext} (${f.sizeKb} KB)`;
  }

  // --------------------------------------------------------------------------
  // OpenXML Line-Segment Replacement Engine (.dotx / .docx -> .docx Blob)
  // --------------------------------------------------------------------------
  function buildReplacementsMap(d) {
    return {
      "«Tencongty»": d.name,
      "«Masothue»": d.mst,
      "«Diachi»": d.address,
      "«Nguoidaidien»": d.rep,
      "«Chucvu»": d.role || PRESET_ROLES[0],
      "«dd»": d.dd,
      "«MM»": d.mm,
      "«yyyy»": d.yyyy,
      "[TCT]": d.name,
      "[TEN_CONG_TY]": d.name,
      "[MA_SO_THUE]": d.mst,
      "[MST]": d.mst,
      "[DC]": d.address,
      "[DIA_CHI]": d.address,
      "[NDD]": d.rep,
      "[NGUOI_DAI_DIEN]": d.rep,
      "[CV]": d.role || PRESET_ROLES[0],
      "[CHUC_VU]": d.role || PRESET_ROLES[0],
      "[NGAY]": d.dd,
      "[THANG]": d.mm,
      "[NAM]": d.yyyy
    };
  }

  function applyCityAndDateTransform(text, d, autoCityEnabled) {
    let out = text;

    out = out.replace(
      /([Nn]gày)\s*[\.…]{1,}\s*tháng\s*[\.…]{1,}\s*năm\s*[\.…]{1,}/g,
      `$1 ${d.dd} tháng ${d.mm} năm ${d.yyyy}`
    );

    if (autoCityEnabled && d.city) {
      out = out.replace(/[\.…]{3,}\s*,\s*([Nn]gày\b)/g, `${d.city}, $1`);
      out = out.replace(
        /^(\s*)(?:Hà Nội|TP\.?\s*Hồ Chí Minh|Thành phố Hồ Chí Minh)\s*,\s*([Nn]gày\s+\d{1,2}\s+tháng\s+\d{1,2}\s+năm\s+\d{4})/i,
        `$1${d.city}, $2`
      );
      if (
        /^\s*Ngày\s+\d{1,2}\s+tháng\s+\d{1,2}\s+năm\s+\d{4}\s*[,.;]?\s*$/i.test(out)
      ) {
        out = out.replace(/^(\s*)(Ngày\b)/i, `$1${d.city}, $2`);
      }
    }

    return out;
  }

  function applyExtraCustomFields(text, d, allowCccdFields) {
    let out = text;

    if (allowCccdFields && !/\(áp dụng cho gói cá nhân/i.test(out)) {
      if (d.cccd) {
        out = out.replace(
          /((?:Số\s+)?(?:CMND\/CCCD\/Hộ chiếu|CCCD\/TCC\/\s*HC\/MST cá nhân|CMND\/CCCD\/Hộ chiếu người đại diện|CCCD\/Hộ chiếu(?:\s+người đại diện)?|CMND(?:\s+người đại diện\/cá nhân|\/Hộ chiếu)|Số\s+căn cước\/Hộ chiếu|CCCD\/CC\/GCNCC\/Hộ chiếu|Thẻ CCCD\/Thẻ CC\/Giấy chứng nhận CC\/Hộ chiếu\/?)(?:\s+số)?\s*\*?\s*:)([ \t\.…]*?)(?=(?:\s*(?:Ngày cấp|Nơi cấp|Địa chỉ|Số điện thoại|Email|Chức vụ|\(áp dụng)|$))/gi,
          (_, lbl, gap) => `${lbl} ${d.cccd}${gap && gap.length > 8 ? "   " : ""}`
        );
        out = out.replace(
          /(CCCD\/Hộ chiếu số\s*\*?\s*:)([ \t\.…]*)$/gi,
          (_, lbl) => `${lbl} ${d.cccd}`
        );
      }

      if (d.cccdDate) {
        out = out.replace(
          /(Ngày cấp\s*\*?\s*:)([ \t\.…]*?)(?=(?:\s*(?:Nơi cấp|Địa chỉ|Số điện thoại|Email)|$))/gi,
          (_, lbl, gap) => `${lbl} ${d.cccdDate}${gap && gap.length > 6 ? "   " : ""}`
        );
      }

      if (d.cccdPlace) {
        out = out.replace(
          /(Nơi cấp\s*\*?\s*:)([ \t\.…]*?)(?=(?:\s*(?:Địa chỉ|Số điện thoại|Email)|$))/gi,
          (_, lbl) => `${lbl} ${d.cccdPlace}`
        );
      }
    }

    if (d.serial) {
      out = out.replace(
        /((?:Số\s+Serial\s+chứng\s+thư|Serial\s+chứng\s+thư\s+số|Serial\s+Number\s+CTS|Số\s+serial|Số\s+sê-ri)\s*\*?\s*:+)\s*(?:Điền serial cer vào đây|[\.…\s]*)/gi,
        (_, lbl) => `${lbl} ${d.serial}`
      );
      out = out.replace(
        /(\(Serial Number\s*:\s*)([ \t\.…]*)\)/gi,
        (_, lbl) => `${lbl}${d.serial})`
      );
    }

    return out;
  }

  function detectPersonalSectionTransition(plainText, curState) {
    const t = (plainText || "").normalize("NFC").replace(/\s+/g, " ").trim();
    if (!t) return curState;

    // Enter personal / recipient / provider-B blocks where representative CCCD must NOT be injected
    if (
      /^(?:II|B|C|2)[\.\s:]+.*(?:cá nhân|người nhận bàn giao|nhận chứng thư|người được ủy quyền|thành viên|bên cung cấp|bên b)/i.test(t) ||
      /thông tin cá nhân|dành cho cá nhân|cá nhân thuộc tổ chức|thông tin người nhận bàn giao|đối với cá nhân\s*:|trường hợp ủy quyền/i.test(t) ||
      /^(?:BÊN CUNG CẤP|BÊN B)\b/i.test(t)
    ) {
      return true;
    }

    // Return to organization / legal-representative / certificate-info sections
    if (
      /^(?:I|A|1)[\.\s:]+.*(?:tổ chức|doanh nghiệp|thuê bao|bên mua|đăng ký dịch vụ|bên a)/i.test(t) ||
      /^(?:III|IV|V|VI|VII|D|E)[\.\s:]+/i.test(t) ||
      /^(?:BÊN MUA|BÊN A|BÊN SỬ DỤNG DỊCH VỤ)\b/i.test(t)
    ) {
      return false;
    }

    return curState;
  }

  function setCellTextSafe(tc, value) {
    const tNodes = tc.getElementsByTagName("w:t");
    if (tNodes.length > 0) {
      tNodes[0].textContent = value;
      tNodes[0].setAttribute("xml:space", "preserve");
      for (let i = 1; i < tNodes.length; i++) {
        tNodes[i].textContent = "";
      }
      return;
    }
    const pNodes = tc.getElementsByTagName("w:p");
    const targetP = pNodes[0];
    if (!targetP) return;
    const ns = targetP.namespaceURI || "http://schemas.openxmlformats.org/wordprocessingml/2006/main";
    const r = targetP.ownerDocument.createElementNS(ns, "w:r");
    const t = targetP.ownerDocument.createElementNS(ns, "w:t");
    t.setAttribute("xml:space", "preserve");
    t.textContent = value;
    r.appendChild(t);
    targetP.appendChild(r);
  }

  function processParagraphNode(p, replacements, keys, formData, autoCityEnabled, inPersonalSection) {
    const runs = p.getElementsByTagName("w:r");
    const segments = [[]];

    for (let r = 0; r < runs.length; r++) {
      const children = runs[r].childNodes;
      for (let c = 0; c < children.length; c++) {
        const node = children[c];
        if (node.nodeName === "w:t") {
          segments[segments.length - 1].push(node);
        } else if (node.nodeName === "w:br") {
          segments.push([]);
        }
      }
    }

    for (const seg of segments) {
      if (seg.length === 0) continue;
      let rawCombined = "";
      for (const tNode of seg) {
        rawCombined += tNode.textContent || "";
      }

      const combinedNfc = rawCombined.normalize("NFC");
      let updated = combinedNfc;
      for (const k of keys) {
        if (updated.includes(k)) {
          updated = updated.split(k).join(replacements[k] ?? "");
        }
      }

      updated = applyCityAndDateTransform(updated, formData, autoCityEnabled);
      updated = applyExtraCustomFields(updated, formData, !inPersonalSection);

      if (updated !== combinedNfc) {
        seg[0].textContent = updated;
        seg[0].setAttribute("xml:space", "preserve");
        for (let j = 1; j < seg.length; j++) {
          seg[j].textContent = "";
        }
      }
    }
  }

  function processTableNode(tblEl, replacements, keys, formData, autoCityEnabled, stateRef) {
    const rows = tblEl.getElementsByTagName("w:tr");
    for (let i = 0; i < rows.length; i++) {
      const rowText = (rows[i].textContent || "").normalize("NFC").replace(/\s+/g, " ").trim();
      stateRef.inPersonal = detectPersonalSectionTransition(rowText, stateRef.inPersonal);

      // Process paragraphs inside each cell (handles replacements + inline extra fields)
      const paras = rows[i].getElementsByTagName("w:p");
      for (let pIdx = 0; pIdx < paras.length; pIdx++) {
        const pText = (paras[pIdx].textContent || "").normalize("NFC");
        stateRef.inPersonal = detectPersonalSectionTransition(pText, stateRef.inPersonal);
        processParagraphNode(paras[pIdx], replacements, keys, formData, autoCityEnabled, stateRef.inPersonal);
      }

      // Fill empty adjacent table value cells ONLY in Organization / Mục I (not personal / authorization rows)
      const hasAnyExtra = formData.cccd || formData.cccdDate || formData.cccdPlace || formData.serial;
      if (!hasAnyExtra) continue;

      const allowRowCccd = !stateRef.inPersonal && !/giấy ủy quyền/i.test(rowText);
      const cells = [];
      for (let c = 0; c < rows[i].childNodes.length; c++) {
        if (rows[i].childNodes[c].nodeName === "w:tc") {
          cells.push(rows[i].childNodes[c]);
        }
      }
      for (let j = 0; j < cells.length - 1; j++) {
        const labelTxt = (cells[j].textContent || "").normalize("NFC").replace(/\s+/g, " ").trim();
        const nextCell = cells[j + 1];
        const nextRaw = (nextCell.textContent || "").normalize("NFC").trim();
        if (!/^[:\.\s…]*$/.test(nextRaw)) continue;

        const hasColonPrefix = nextRaw.startsWith(":");
        if (allowRowCccd && formData.cccd && /^(?:Số\s*(?:CMND|CCCD|CCC)(?:\/Hộ chiếu| người đại diện\/cá nhân)?|CCCD\/Hộ chiếu[^:]*)\s*\*?:?$/i.test(labelTxt)) {
          setCellTextSafe(nextCell, hasColonPrefix ? `: ${formData.cccd}` : formData.cccd);
        } else if (allowRowCccd && formData.cccdDate && /^(?:Ngày\s+cấp|Cấp\s+ngày)\s*\*?:?$/i.test(labelTxt)) {
          setCellTextSafe(nextCell, hasColonPrefix ? `: ${formData.cccdDate}` : formData.cccdDate);
        } else if (allowRowCccd && formData.cccdPlace && /^(?:Nơi\s+cấp|Tại)\s*\*?:?$/i.test(labelTxt)) {
          setCellTextSafe(nextCell, hasColonPrefix ? `: ${formData.cccdPlace}` : formData.cccdPlace);
        } else if (formData.serial && /^Số\s*Serial\s*\*?:?$/i.test(labelTxt)) {
          setCellTextSafe(nextCell, hasColonPrefix ? `: ${formData.serial}` : formData.serial);
        }
      }
    }
  }

  function replaceInWordXml(xmlString, replacements, formData, autoCityEnabled) {
    const parser = new DOMParser();
    const serializer = new XMLSerializer();
    const xmlDoc = parser.parseFromString(xmlString, "application/xml");
    if (xmlDoc.querySelector("parsererror")) {
      return xmlString;
    }

    const keys = Object.keys(replacements).sort((a, b) => b.length - a.length);
    const bodyEl = xmlDoc.getElementsByTagName("w:body")[0] || xmlDoc.documentElement;
    const stateRef = { inPersonal: false };

    const children = Array.from(bodyEl.childNodes);
    for (const node of children) {
      if (node.nodeName === "w:p") {
        const plain = (node.textContent || "").normalize("NFC");
        stateRef.inPersonal = detectPersonalSectionTransition(plain, stateRef.inPersonal);
        processParagraphNode(node, replacements, keys, formData, autoCityEnabled, stateRef.inPersonal);
      } else if (node.nodeName === "w:tbl") {
        processTableNode(node, replacements, keys, formData, autoCityEnabled, stateRef);
      } else if (node.getElementsByTagName) {
        const innerPs = node.getElementsByTagName("w:p");
        for (let k = 0; k < innerPs.length; k++) {
          const plain = (innerPs[k].textContent || "").normalize("NFC");
          stateRef.inPersonal = detectPersonalSectionTransition(plain, stateRef.inPersonal);
          processParagraphNode(innerPs[k], replacements, keys, formData, autoCityEnabled, stateRef.inPersonal);
        }
      }
    }

    return serializer.serializeToString(xmlDoc);
  }

  function buildTemplateUrl(vendorFolder, fileName) {
    return `assets/templates/${encodeURIComponent(vendorFolder)}/${encodeURIComponent(fileName)}`;
  }

  function buildOutputFilename(fileName, mst, d, ext = "docx") {
    const base = fileName.replace(/\.(dotx|docx)$/i, "");
    const cleanMst = (mst || "HoSo").replace(/[^A-Za-z0-9_-]/g, "");
    return `${base}_${cleanMst}_${d.dd}${d.mm}${d.yyyy}.${ext}`;
  }

  async function generateFilledDocxBlob(vendorFolder, fileName, formData) {
    if (typeof JSZip === "undefined") {
      throw new Error("Thư viện JSZip chưa sẵn sàng.");
    }
    const resp = await fetch(buildTemplateUrl(vendorFolder, fileName));
    if (!resp.ok) {
      throw new Error(`Không tải được file mẫu (${resp.status}): ${fileName}`);
    }
    const buffer = await resp.arrayBuffer();
    const zip = await JSZip.loadAsync(buffer);
    const replacements = buildReplacementsMap(formData);

    const targets = Object.keys(zip.files).filter(
      (n) =>
        n === "word/document.xml" ||
        /^word\/header\d*\.xml$/i.test(n) ||
        /^word\/footer\d*\.xml$/i.test(n)
    );

    for (const path of targets) {
      const xmlStr = await zip.file(path).async("string");
      zip.file(
        path,
        replaceInWordXml(xmlStr, replacements, formData, state.autoCityEnabled)
      );
    }

    if (zip.file("[Content_Types].xml")) {
      const ct = await zip.file("[Content_Types].xml").async("string");
      zip.file(
        "[Content_Types].xml",
        ct.replace(
          "wordprocessingml.template.main+xml",
          "wordprocessingml.document.main+xml"
        )
      );
    }

    return await zip.generateAsync({
      type: "blob",
      mimeType:
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    });
  }

  function triggerBlobDownload(blob, filename) {
    const a = document.createElement("a");
    const objUrl = URL.createObjectURL(blob);
    a.href = objUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(objUrl), 2500);
  }

  // --------------------------------------------------------------------------
  // Preview Modal + Quick Edit + Direct Edit + Return Button
  // --------------------------------------------------------------------------
  function syncQuickEditFromMain() {
    const d = readFormData();
    if ($("qeMst")) $("qeMst").value = d.mst;
    if ($("qeName")) $("qeName").value = d.name;
    if ($("qeAddress")) $("qeAddress").value = d.address;
    if ($("qeRep")) $("qeRep").value = d.rep;
    setRoleControls("qeRoleSelect", "qeRoleCustom", "qeRoleCustomWrap", d.role);
    if ($("qeCity")) $("qeCity").value = d.city;
    if ($("qeDatePicker")) $("qeDatePicker").value = d.isoSignDate;
    if ($("qeCccd")) $("qeCccd").value = state.extraFields.cccd || "";
    if ($("qeCccdDate")) $("qeCccdDate").value = state.extraFields.cccdDateIso || "";
    setCccdPlaceControls(state.extraFields.cccdPlace || "");
    if ($("qeSerial")) $("qeSerial").value = state.extraFields.serial || "";
  }

  function applyQuickEditToMain() {
    state.extraFields.cccd = ($("qeCccd")?.value || "").trim();
    state.extraFields.cccdDateIso = ($("qeCccdDate")?.value || "").trim();
    state.extraFields.cccdPlace = getCccdPlaceValue();
    state.extraFields.serial = ($("qeSerial")?.value || "").trim();

    writeFormData({
      mst: $("qeMst")?.value ?? "",
      name: $("qeName")?.value ?? "",
      address: $("qeAddress")?.value ?? "",
      rep: $("qeRep")?.value ?? "",
      role: getRoleValue("qeRoleSelect", "qeRoleCustom"),
      city: $("qeCity")?.value ?? "",
      isoSignDate: $("qeDatePicker")?.value ?? getTodayIsoAndParts().iso
    });
    saveToHistory(readFormData());
  }

  function postProcessPreviewPages(stage) {
    const sections = Array.from(stage.querySelectorAll("section.docx"));
    if (sections.length === 0) return;

    // 1. Remove phantom blank pages where body <article> is empty (e.g. ONECA trailing sectPr, FPT footer-only 2nd page)
    if (sections.length > 1) {
      sections.forEach((sec, idx) => {
        if (idx === 0) return;
        const bodyEl = sec.querySelector("article");
        const target = bodyEl || sec;
        const textOnly = (target.innerText || "").replace(/\s+/g, "");
        const mediaCount = target.querySelectorAll("img, svg, table").length;
        if (textOnly.length === 0 && mediaCount === 0) {
          sec.remove();
        }
      });
    }

    // 2. Clamp/nudge floating images, decorative VML SVGs, or oversized tables back inside page printable area
    const activeSections = Array.from(stage.querySelectorAll("section.docx"));
    activeSections.forEach((sec) => {
      const sr = sec.getBoundingClientRect();
      if (!sr.width) return;
      const safeRight = sr.right - 20;

      // Clamp overflowing tables safely
      sec.querySelectorAll("table").forEach((tbl) => {
        const tr = tbl.getBoundingClientRect();
        if (tr.right > safeRight + 2) {
          tbl.style.maxWidth = "100%";
          tbl.style.width = "100%";
        }
      });

      // Nudge overflowing floating logos/images inward so logos aren't clipped at paper edge (e.g. EFY-CA)
      sec.querySelectorAll("img").forEach((img) => {
        const ir = img.getBoundingClientRect();
        if (ir.right > safeRight) {
          const shift = Math.ceil(ir.right - safeRight);
          const curLeft = parseFloat(getComputedStyle(img).left) || 0;
          img.style.position = "relative";
          img.style.left = `${curLeft - shift}px`;
        }
      });

      // Clamp decorative VML SVGs that extend beyond the right margin or bottom edge of section.docx
      sec.querySelectorAll("svg").forEach((svg) => {
        const vr = svg.getBoundingClientRect();
        if (vr.right > safeRight) {
          const shift = Math.ceil(vr.right - safeRight);
          const curML = parseFloat(getComputedStyle(svg).marginLeft) || 0;
          if (vr.width >= sr.width * 0.85) {
            svg.style.maxWidth = "100%";
            svg.style.marginLeft = "0px";
          } else {
            svg.style.marginLeft = `${curML - shift}px`;
          }
        }
        if (vr.bottom > sr.bottom + 8) {
          const curMT = parseFloat(getComputedStyle(svg).marginTop) || 0;
          const vShift = Math.ceil(vr.bottom - (sr.bottom - 18));
          svg.style.marginTop = `${Math.max(0, curMT - vShift)}px`;
        }
      });
    });
  }

  function printVectorPdfWithFilename() {
    const d = readFormData();
    const prevTitle = document.title;
    if (state.selectedFileName) {
      document.title = buildOutputFilename(state.selectedFileName, d.mst, d, "pdf").replace(/\.pdf$/i, "");
    }
    window.print();
    setTimeout(() => {
      document.title = prevTitle;
    }, 1000);
  }

  function applyPreviewZoom(mode) {
    const canvas = $("previewCanvas");
    const pane = document.querySelector(".ah-preview-pane");
    if (!canvas || !pane) return;
    canvas.style.zoom = "";
    canvas.style.transform = "";
    if (mode === "fit") {
      const firstSec = canvas.querySelector("section.docx");
      const targetW = firstSec ? firstSec.getBoundingClientRect().width : 800;
      const availW = Math.max(300, pane.clientWidth - 40);
      if (targetW > availW) {
        const scale = Math.max(0.4, Math.min(1, availW / targetW));
        canvas.style.zoom = String(Number(scale.toFixed(2)));
      }
    } else if (mode === "75" || mode === "85" || mode === "100") {
      canvas.style.zoom = String(Number(mode) / 100);
    }
  }

  async function renderActivePreview() {
    const stage = $("previewCanvas");
    const titleEl = $("previewDocTitle");
    if (!state.selectedVendorFolder || !state.selectedFileName || !stage) return;

    if (titleEl) {
      titleEl.textContent = `${state.selectedVendorFolder} / ${state.selectedFileName}`;
    }

    stage.style.zoom = "";
    stage.innerHTML =
      '<div class="ah-preview-loading"><span class="ah-spinner"></span> Đang dựng bản xem trước Word A4...</div>';

    try {
      const formData = readFormData();
      const blob = await generateFilledDocxBlob(
        state.selectedVendorFolder,
        state.selectedFileName,
        formData
      );
      state.previewBlob = blob;
      stage.innerHTML = "";

      if (window.docx && typeof window.docx.renderAsync === "function") {
        await window.docx.renderAsync(blob, stage, null, {
          inWrapper: true,
          ignoreWidth: false,
          ignoreHeight: false,
          ignoreLastRenderedPageBreak: true,
          breakPages: true,
          experimental: true,
          useBase64URL: true
        });
        postProcessPreviewPages(stage);
        applyPreviewZoom($("previewZoomSelect")?.value || "fit");
      } else {
        stage.innerHTML =
          '<div class="ah-empty">Trình duyệt chưa tải được docx-preview. Bạn vẫn có thể bấm Tải Word (.docx).</div>';
      }
    } catch (err) {
      stage.innerHTML = `<div class="ah-empty">Lỗi khi dựng xem trước: ${err.message}</div>`;
    }
  }

  async function openPreviewModal(autoPrint = false) {
    if (!state.selectedVendorFolder || !state.selectedFileName) {
      showToast("Vui lòng chọn Nhà cung cấp và Gói cước / Biểu mẫu.", "error");
      return;
    }
    state.dirtyInPreview = false;
    syncQuickEditFromMain();

    const modal = $("previewModal");
    if (modal) {
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }
    await renderActivePreview();
    if (autoPrint) {
      setTimeout(() => printVectorPdfWithFilename(), 250);
    }
  }

  function closePreviewModal(applyChanges = true) {
    if (applyChanges && state.dirtyInPreview) {
      applyQuickEditToMain();
      showToast("Đã lưu thay đổi thông tin và trả về Trang 1.");
    } else if (applyChanges) {
      showToast("Đã quay lại màn hình chính.");
    }

    const modal = $("previewModal");
    if (modal) {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }
  }

  async function exportCurrentWord() {
    if (!state.selectedVendorFolder || !state.selectedFileName) {
      showToast("Vui lòng chọn Nhà cung cấp và Biểu mẫu.", "error");
      return;
    }
    if ($("previewModal")?.classList.contains("open") && state.dirtyInPreview) {
      applyQuickEditToMain();
    }
    const d = readFormData();
    try {
      const blob = await generateFilledDocxBlob(
        state.selectedVendorFolder,
        state.selectedFileName,
        d
      );
      saveToHistory(d);
      const outName = buildOutputFilename(state.selectedFileName, d.mst, d, "docx");
      triggerBlobDownload(blob, outName);
      showToast(`✓ Đã xuất file Word: ${outName}`);
    } catch (err) {
      showToast("Lỗi tạo file Word: " + err.message, "error");
    }
  }

  // --------------------------------------------------------------------------
  // Events & Init
  // --------------------------------------------------------------------------
  function bindEvents() {
    $("btnXinvoice")?.addEventListener("click", () => {
      lookupXinvoice($("mstInput")?.value);
    });

    $("btnMasothue")?.addEventListener("click", openMasothueDirect);

    $("mstInput")?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        lookupXinvoice(e.target.value);
      }
    });

    $("mstInput")?.addEventListener("input", updateMasothueLinkPreview);

    $("recentMstChips")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-mst]");
      if (!btn) return;
      const mst = btn.dataset.mst;
      if ($("mstInput")) $("mstInput").value = mst;
      lookupXinvoice(mst);
    });

    $("btnCopyAll")?.addEventListener("click", copyAllCompanyInfo);

    // Individual copy buttons per row
    document.querySelectorAll("[data-copy-target]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = $(btn.dataset.copyTarget);
        const label = btn.dataset.copyLabel || "Thông tin";
        const val = (target?.value || "").trim();
        if (!val) {
          showToast(`${label} hiện đang trống.`, "error");
          return;
        }
        copyText(val, `✓ Đã copy ${label}`);
      });
    });

    $("btnParseMasothuePaste")?.addEventListener("click", () => {
      parsePastedMasothueText($("masothuePasteInput")?.value);
    });

    $("valAddress")?.addEventListener("input", (e) => {
      if (state.autoCityEnabled) {
        const city = extractProvinceFromAddress(e.target.value);
        if (city && $("valCity")) {
          $("valCity").value = city;
          updateSignaturePreviewBadge();
        }
      }
    });

    ["valMst", "valName", "valStatus", "valCity", "valSignDatePicker"].forEach((id) => {
      $(id)?.addEventListener("input", () => {
        updateStatusStyle();
        updateSignaturePreviewBadge();
        updateMasothueLinkPreview();
      });
    });

    $("btnExtractCity")?.addEventListener("click", () => {
      const city = extractProvinceFromAddress($("valAddress")?.value || "");
      if (city) {
        writeFormData({ city });
        showToast(`✓ Đã tách Tỉnh/TP ký: ${city}`);
      } else {
        showToast("Chưa nhận diện được Tỉnh/TP từ địa chỉ.", "error");
      }
    });

    $("chkAutoCity")?.addEventListener("change", (e) => {
      state.autoCityEnabled = e.target.checked;
    });

    // Two cascading dropdowns
    $("providerSelect")?.addEventListener("change", (e) => {
      state.selectedVendorFolder = e.target.value;
      state.selectedFileName = "";
      populateFileDropdown();
    });

    $("fileSelect")?.addEventListener("change", (e) => {
      state.selectedFileName = e.target.value;
      updateSelectedFileMetaHint();
    });

    $("btnRefreshTemplates")?.addEventListener("click", async () => {
      await loadManifest(true);
      showToast("✓ Đã làm mới danh sách nhà cung cấp & biểu mẫu!");
    });

    // Actions
    $("btnOpenPreview")?.addEventListener("click", () => openPreviewModal(false));
    $("btnExportWord")?.addEventListener("click", exportCurrentWord);
    $("btnExportPdf")?.addEventListener("click", () => openPreviewModal(true));

    // Preview Modal actions
    $("btnModalReturnTop")?.addEventListener("click", () => closePreviewModal(true));
    $("btnModalReturnBottom")?.addEventListener("click", () => closePreviewModal(true));
    $("btnPreviewApply")?.addEventListener("click", async () => {
      applyQuickEditToMain();
      state.dirtyInPreview = false;
      await renderActivePreview();
      showToast("✓ Đã cập nhật dữ liệu mới vào bản xem trước!");
    });

    // Role presets + custom toggle
    $("valRoleSelect")?.addEventListener("change", (e) => {
      const isCustom = e.target.value === "__CUSTOM__";
      if ($("valRoleCustomWrap")) $("valRoleCustomWrap").style.display = isCustom ? "inline-flex" : "none";
      if (isCustom) $("valRoleCustom")?.focus();
      syncQuickEditFromMain();
    });
    $("valRoleCustom")?.addEventListener("input", syncQuickEditFromMain);

    $("qeRoleSelect")?.addEventListener("change", (e) => {
      const isCustom = e.target.value === "__CUSTOM__";
      if ($("qeRoleCustomWrap")) $("qeRoleCustomWrap").style.display = isCustom ? "block" : "none";
      if (isCustom) $("qeRoleCustom")?.focus();
      state.dirtyInPreview = true;
    });
    $("qeRoleCustom")?.addEventListener("input", () => {
      state.dirtyInPreview = true;
    });

    $("previewZoomSelect")?.addEventListener("change", (e) => {
      applyPreviewZoom(e.target.value);
    });

    $("qeCccdPlaceSelect")?.addEventListener("change", (e) => {
      const isCustom = e.target.value === "__CUSTOM__";
      if ($("qeCccdPlaceCustomWrap")) $("qeCccdPlaceCustomWrap").style.display = isCustom ? "block" : "none";
      if (isCustom) $("qeCccdPlaceCustom")?.focus();
      state.dirtyInPreview = true;
    });
    $("qeCccdPlaceCustom")?.addEventListener("input", () => {
      state.dirtyInPreview = true;
    });

    ["qeMst", "qeName", "qeAddress", "qeRep", "qeCity", "qeDatePicker", "qeCccd", "qeCccdDate", "qeSerial"].forEach((id) => {
      $(id)?.addEventListener("input", () => {
        state.dirtyInPreview = true;
      });
    });

    $("btnPreviewDownloadDocx")?.addEventListener("click", exportCurrentWord);
    $("btnPreviewPrintPdf")?.addEventListener("click", printVectorPdfWithFilename);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && $("previewModal")?.classList.contains("open")) {
        closePreviewModal(true);
      }
    });
  }

  function init() {
    const today = getTodayIsoAndParts();
    writeFormData({ isoSignDate: today.iso, role: PRESET_ROLES[0] });
    loadHistory();
    loadManifest();
    bindEvents();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
