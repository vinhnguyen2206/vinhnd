/**
 * VinhND Tax & BHXH - Tự Động Đồng Bộ Danh Sách Bài Viết Lên Google Sheet
 * Hướng dẫn cài đặt:
 * 1. Mở Google Sheet -> Tiện ích mở rộng -> Apps Script -> dán toàn bộ code này vào Code.gs
 * 2. Đổi SECRET_TOKEN (hoặc giữ nguyên và nhập giống hệt vào GitHub Secret GSHEET_SECRET)
 * 3. Bấm Triển khai (Deploy) -> Tùy chọn triển khai mới -> Ứng dụng web (Web App)
 *    - Thực thi dưới dạng: Tôi (Me)
 *    - Người có quyền truy cập: Bất kỳ ai (Anyone)
 * 4. Copy URL Web App (/exec) lưu vào GitHub Secret GSHEET_WEBHOOK_URL
 */

const SECRET_TOKEN = "VinhND_2026_Sync_Secret";

const HEADERS = [
  "ID",
  "Nhóm",
  "Chuyên mục",
  "Tiêu đề bài viết",
  "Ngày đăng",
  "Link chia sẻ SEO (FB/Zalo)",
  "Link đọc trên Web",
  "Tóm tắt ngắn",
  "Trạng thái đăng FB",
  "Link bài Facebook",
  "Ghi chú"
];

const TAB_ORDER = [
  "Thống Kê",
  "Tổng Hợp Tất Cả",
  "Hải Quan",
  "Thuế & DVCQG",
  "BHXH & Lao Động",
  "Hóa Đơn Điện Tử",
  "Chữ Ký Số & Kỹ Thuật",
  "Bảng Giá Dịch Vụ"
];

function mapCategoryToTab(category) {
  const cat = String(category || "").trim();
  if (cat.indexOf("Báo giá") !== -1) return "Bảng Giá Dịch Vụ";
  if (cat === "Hải Quan") return "Hải Quan";
  if (cat === "Thuế & Kê khai" || cat === "Hướng dẫn dichvucong.gov.vn") return "Thuế & DVCQG";
  if (cat === "BHXH & Lao động") return "BHXH & Lao Động";
  if (cat === "Hóa đơn điện tử") return "Hóa Đơn Điện Tử";
  if (cat === "Chữ ký số & Kỹ thuật") return "Chữ Ký Số & Kỹ Thuật";
  return "Chuyên Mục Khác";
}

function parseDateScore(dateStr) {
  const m = String(dateStr || "").match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (!m) return 0;
  return Number(m[3]) * 10000 + Number(m[2]) * 100 + Number(m[1]);
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, service: "VinhND Post Sync Webhook" }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : "{}";
    const payload = JSON.parse(raw);

    if (!payload || payload.secret !== SECRET_TOKEN) {
      return jsonResponse({ ok: false, error: "Invalid secret token" });
    }

    const posts = Array.isArray(payload.posts) ? payload.posts.slice() : [];
    // Sort newest post first (by date descending, then ID descending)
    posts.sort(function (a, b) {
      const diff = parseDateScore(b.date) - parseDateScore(a.date);
      return diff !== 0 ? diff : (Number(b.id) - Number(a.id));
    });

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    // Read existing manual tracking notes (columns 9..11) from "Tổng Hợp Tất Cả" so nothing is lost
    const trackingMap = readExistingTrackingMap(ss);

    // Group posts by category tab
    const buckets = { "Tổng Hợp Tất Cả": posts };
    posts.forEach(function (p) {
      const tab = mapCategoryToTab(p.category);
      if (!buckets[tab]) buckets[tab] = [];
      buckets[tab].push(p);
    });

    // Write each data sheet cleanly
    Object.keys(buckets).forEach(function (tabName) {
      writePostSheet(ss, tabName, buckets[tabName], trackingMap);
    });

    // Write summary dashboard sheet
    writeSummarySheet(ss, posts, buckets, payload);

    // Order sheets nicely
    reorderTabs(ss);

    return jsonResponse({
      ok: true,
      syncedCount: posts.length,
      tabs: Object.keys(buckets)
    });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

function readExistingTrackingMap(ss) {
  const map = {};
  const sheetNames = TAB_ORDER.slice(1);
  sheetNames.forEach(function (name) {
    const sh = ss.getSheetByName(name);
    if (!sh) return;
    const lastRow = sh.getLastRow();
    if (lastRow < 2) return;
    const data = sh.getRange(2, 1, lastRow - 1, HEADERS.length).getValues();
    data.forEach(function (row) {
      const id = String(row[0] || "").trim();
      if (!id) return;
      const fbStatus = row[8] || "";
      const fbLink = row[9] || "";
      const note = row[10] || "";
      if (fbStatus || fbLink || note) {
        map[id] = [fbStatus, fbLink, note];
      }
    });
  });
  return map;
}

function writePostSheet(ss, tabName, rowsData, trackingMap) {
  let sh = ss.getSheetByName(tabName);
  if (!sh) {
    sh = ss.insertSheet(tabName);
  }

  const existingFilter = sh.getFilter();
  if (existingFilter) existingFilter.remove();
  sh.clearContents();
  sh.clearFormats();

  // Header row
  const headerRange = sh.getRange(1, 1, 1, HEADERS.length);
  headerRange.setValues([HEADERS]);
  headerRange
    .setBackground("#0B1A2B")
    .setFontColor("#FFFFFF")
    .setFontWeight("bold")
    .setHorizontalAlignment("center")
    .setVerticalAlignment("middle");
  sh.setRowHeight(1, 34);
  sh.setFrozenRows(1);

  if (rowsData.length > 0) {
    const values = rowsData.map(function (p) {
      const keep = trackingMap[String(p.id)] || ["Chưa đăng", "", ""];
      return [
        p.id,
        p.group,
        p.category,
        p.title,
        p.date,
        p.seoUrl,
        p.webUrl,
        p.summary,
        keep[0],
        keep[1],
        keep[2]
      ];
    });

    const dataRange = sh.getRange(2, 1, values.length, HEADERS.length);
    dataRange.setValues(values);
    dataRange.setVerticalAlignment("middle").setWrap(true);

    // Center ID and Date columns
    sh.getRange(2, 1, values.length, 1).setHorizontalAlignment("center").setFontWeight("bold");
    sh.getRange(2, 5, values.length, 1).setHorizontalAlignment("center");
    sh.getRange(2, 9, values.length, 1).setHorizontalAlignment("center");

    // Highlight links cleanly
    sh.getRange(2, 6, values.length, 2).setFontColor("#087F70");

    // Alternating subtle row backgrounds
    for (let i = 0; i < values.length; i++) {
      const bg = i % 2 === 0 ? "#FFFFFF" : "#F8FAFC";
      sh.getRange(i + 2, 1, 1, HEADERS.length).setBackground(bg);
    }

    // Apply border & filter
    sh.getRange(1, 1, values.length + 1, HEADERS.length)
      .setBorder(true, true, true, true, true, true, "#E2E8F0", SpreadsheetApp.BorderStyle.SOLID);
    sh.getRange(1, 1, values.length + 1, HEADERS.length).createFilter();
  }

  // Professional fixed column widths
  const widths = [55, 115, 200, 340, 95, 290, 290, 340, 125, 220, 180];
  widths.forEach(function (w, idx) {
    sh.setColumnWidth(idx + 1, w);
  });
}

function writeSummarySheet(ss, posts, buckets, payload) {
  let sh = ss.getSheetByName("Thống Kê");
  if (!sh) sh = ss.insertSheet("Thống Kê");
  sh.clearContents();
  sh.clearFormats();

  const nowStr = Utilities.formatDate(new Date(), "Asia/Ho_Chi_Minh", "dd/MM/yyyy HH:mm:ss");
  const titleRows = [
    ["HỆ THỐNG QUẢN LÝ BÀI VIẾT & BÁO GIÁ · VINHND TAX & BHXH", ""],
    ["Cập nhật tự động từ GitHub Actions", nowStr],
    ["Trang chủ Website", payload.siteUrl || "https://vinhnguyen2206.github.io/vinhnd/"],
    ["Sitemap Google SEO", (payload.siteUrl || "https://vinhnguyen2206.github.io/vinhnd") + "/sitemap.xml"],
    ["Công cụ Auto Tạo Hồ Sơ", (payload.siteUrl || "https://vinhnguyen2206.github.io/vinhnd") + "/tao-ho-so.html"],
    ["", ""],
    ["CHUYÊN MỤC (TABS)", "SỐ LƯỢNG BÀI VIẾT"]
  ];

  const statsRows = [];
  TAB_ORDER.slice(1).forEach(function (tabName) {
    const cnt = buckets[tabName] ? buckets[tabName].length : 0;
    statsRows.push([tabName, cnt]);
  });
  if (buckets["Chuyên Mục Khác"]) {
    statsRows.push(["Chuyên Mục Khác", buckets["Chuyên Mục Khác"].length]);
  }

  const allRows = titleRows.concat(statsRows);
  sh.getRange(1, 1, allRows.length, 2).setValues(allRows);

  sh.getRange(1, 1, 1, 2)
    .merge()
    .setBackground("#0B1A2B")
    .setFontColor("#2BD4AE")
    .setFontWeight("bold")
    .setFontSize(13)
    .setHorizontalAlignment("center");
  sh.setRowHeight(1, 38);

  sh.getRange(7, 1, 1, 2)
    .setBackground("#087F70")
    .setFontColor("#FFFFFF")
    .setFontWeight("bold")
    .setHorizontalAlignment("center");

  sh.getRange(2, 1, 4, 1).setFontWeight("bold").setBackground("#F1F5F9");
  sh.getRange(8, 2, statsRows.length, 1).setHorizontalAlignment("center").setFontWeight("bold");
  sh.getRange(7, 1, statsRows.length + 1, 2)
    .setBorder(true, true, true, true, true, true, "#CBD5E1", SpreadsheetApp.BorderStyle.SOLID);

  sh.setColumnWidth(1, 320);
  sh.setColumnWidth(2, 420);
}

function reorderTabs(ss) {
  let pos = 1;
  TAB_ORDER.forEach(function (name) {
    const sh = ss.getSheetByName(name);
    if (sh) {
      ss.setActiveSheet(sh);
      ss.moveActiveSheet(pos++);
    }
  });
  // Clean up default empty "Sheet1" / "Trang tính1" if present
  ["Sheet1", "Trang tính1"].forEach(function (defName) {
    const defSh = ss.getSheetByName(defName);
    if (defSh && ss.getSheets().length > 1 && defSh.getLastRow() === 0) {
      ss.deleteSheet(defSh);
    }
  });
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
