#!/usr/bin/env python3
"""
build_posts.py - Auto-generates static SEO / Open Graph HTML pages (p/<id>.html)
for every article in assets/js/posts.js so Facebook, Zalo, and Google read each
article's exact title, description, and thumbnail image without executing JS.

Usage:
    python build_posts.py
"""
from datetime import datetime
import html
import json
import os
import re
import subprocess
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent
SITE_URL = "https://vinhnguyen2206.github.io/vinhnd"
CACHE_VER = "20261212c"
OUT_DIR = ROOT / "p"


def ensure_default_og_image():
    """Create a crisp 1200x630 PNG fallback OG image for articles without a raster photo."""
    og_path = ROOT / "assets" / "img" / "og-default.png"
    if og_path.exists():
        return
    og_path.parent.mkdir(parents=True, exist_ok=True)
    w, h = 1200, 630
    img = Image.new("RGB", (w, h), (11, 26, 43))
    draw = ImageDraw.Draw(img)

    # Teal-navy gradient background
    for y in range(h):
        r = int(11 + (8 - 11) * (y / h))
        g = int(26 + (127 - 26) * (y / h))
        b = int(43 + (112 - 43) * (y / h))
        draw.line([(0, y), (w, y)], fill=(r, g, b))

    # Decorative border card
    draw.rounded_rectangle([48, 48, w - 48, h - 48], radius=28, outline=(43, 212, 174), width=3)

    # Try system fonts on Windows/Linux with safe fallback
    font_candidates = [
        r"C:\Windows\Fonts\segoeuib.ttf",
        r"C:\Windows\Fonts\arialbd.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    ]
    font_regular_candidates = [
        r"C:\Windows\Fonts\segoeui.ttf",
        r"C:\Windows\Fonts\arial.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    ]
    bold_path = next((p for p in font_candidates if os.path.exists(p)), None)
    reg_path = next((p for p in font_regular_candidates if os.path.exists(p)), None)

    font_xl = ImageFont.truetype(bold_path, 64) if bold_path else ImageFont.load_default()
    font_md = ImageFont.truetype(bold_path, 34) if bold_path else ImageFont.load_default()
    font_sm = ImageFont.truetype(reg_path, 28) if reg_path else ImageFont.load_default()

    draw.text((96, 120), "VinhND Tax & BHXH", fill=(43, 212, 174), font=font_xl)
    draw.text((96, 225), "Huong Dan Thue • BHXH • Hai Quan • Hoa Don Dien Tu", fill=(255, 255, 255), font=font_md)
    draw.text((96, 290), "Cung cap Chu Ky So chinh hang tat ca cac nha mang", fill=(203, 213, 225), font=font_sm)
    draw.rounded_rectangle([96, 405, 580, 485], radius=16, fill=(43, 212, 174))
    draw.text((130, 427), "Hotline / Zalo: 0888 999 637", fill=(11, 26, 43), font=font_md)
    draw.text((96, 520), "https://vinhnguyen2206.github.io/vinhnd/", fill=(148, 163, 184), font=font_sm)

    img.save(og_path, "PNG", optimize=True)
    print(f"Created default OG image: {og_path}")


def load_posts_via_node():
    """Evaluate assets/js/posts.js in Node VM to extract exact article arrays."""
    js_path = (ROOT / "assets" / "js" / "posts.js").as_posix()
    node_script = (
        "const vm=require('vm'), fs=require('fs');"
        "const ctx={}; vm.createContext(ctx);"
        f"vm.runInContext(fs.readFileSync({json.dumps(js_path)},'utf8')"
        "+ '; this.all=DANH_SACH_TAT_CA_BAI_VIET; this.guides=DANH_SACH_BAI_VIET; this.seriMap={\"dvc-tncn\":getSeriPosts(\"dvc-tncn\"),\"hai-quan\":getSeriPosts(\"hai-quan\")};', ctx);"
        "process.stdout.write(JSON.stringify({all: ctx.all, guides: ctx.guides, seriMap: ctx.seriMap}));"
    )
    res = subprocess.run(
        ["node", "-e", node_script],
        capture_output=True,
        text=True,
        encoding="utf-8",
        check=True,
    )
    return json.loads(res.stdout)


def rewrite_relative_paths(content_html: str) -> str:
    """Rewrite root-relative paths inside article HTML so they resolve cleanly from /p/<id>.html."""
    # Rewrite img/video/source src="assets/...", video poster="assets/...", and doc download href="assets/..." -> ../assets/...
    out = re.sub(r'(src|poster|href)="assets/', r'\1="../assets/', content_html)
    # Rewrite internal post links href="post.html?id=123" -> href="123.html"
    out = re.sub(r'href="post\.html\?id=(\d+)"', r'href="\1.html"', out)
    # Rewrite top-level page links
    for page in ["index.html", "bai-viet.html", "phan-mem.html", "seri-dvc-tncn.html", "seri-hai-quan.html"]:
        out = out.replace(f'href="{page}', f'href="../{page}')
    return out


def get_og_image_meta(post: dict) -> tuple[str, int, int]:
    anh = (post.get("anh") or "").strip()
    if anh and not anh.lower().endswith(".svg"):
        full_file = ROOT / anh
        if full_file.exists():
            try:
                with Image.open(full_file) as im:
                    w, h = im.size
            except Exception:
                w, h = 1200, 630
            return f"{SITE_URL}/{anh.lstrip('/')}", w, h
    return f"{SITE_URL}/assets/img/og-default.png", 1200, 630


def to_iso_date(date_str: str) -> str:
    m = re.match(r"^(\d{2})/(\d{2})/(\d{4})$", (date_str or "").strip())
    if m:
        d, mo, y = m.groups()
        return f"{y}-{mo}-{d}T09:00:00+07:00"
    return "2026-12-07T09:00:00+07:00"


SERI_CONFIGS = {
    "dvc-tncn": {
        "page": "seri-dvc-tncn.html",
        "short_name": "Seri DVCQG &amp; TNCN (5 Bài)",
        "badge_prefix": "📂 Seri DVCQG & TNCN",
        "heading": "📂 Mục lục Seri: Doanh nghiệp nộp tờ khai TNCN qua DVC Quốc Gia",
        "complete_title": "Quay lại trang tổng hợp Seri DVCQG &amp; TNCN",
    },
    "hai-quan": {
        "page": "seri-hai-quan.html",
        "short_name": "Seri Hải Quan (6 Bài)",
        "badge_prefix": "🚢 Seri Hải Quan",
        "heading": "🚢 Mục lục Seri: Hải Quan Điện Tử VNACCS — customs.gov.vn",
        "complete_title": "Quay lại trang tổng hợp Seri Hải Quan (6 Bài)",
    },
}


def build_seri_nav_html(post: dict, seri_map: dict) -> str:
    seri_id = post.get("seriId")
    cfg = SERI_CONFIGS.get(seri_id)
    seri_posts = seri_map.get(seri_id) if cfg else None
    if not cfg or not seri_posts:
        return ""
    total_seri = len(seri_posts)
    current_idx = next((i for i, p in enumerate(seri_posts) if p["id"] == post["id"]), -1)
    prev_post = seri_posts[current_idx - 1] if current_idx > 0 else None
    next_post = seri_posts[current_idx + 1] if 0 <= current_idx < total_seri - 1 else None

    list_items = []
    for sp in seri_posts:
        is_cur = sp["id"] == post["id"]
        cur_cls = "is-current" if is_cur else ""
        suffix = " (Đang xem)" if is_cur else ""
        list_items.append(
            f'<li class="{cur_cls}"><a href="{sp["id"]}.html">'
            f'<span class="seri-nav-order">Bài {sp["seriOrder"]}</span>'
            f'<span>{html.escape(sp["tieuDe"])}{suffix}</span>'
            f'</a></li>'
        )

    if prev_post:
        prev_html = (
            f'<a href="{prev_post["id"]}.html" class="seri-pn-link prev">'
            f'<span class="seri-pn-dir">← Bài trước (Bài {prev_post["seriOrder"]}/{total_seri})</span>'
            f'<span class="seri-pn-title">{html.escape(prev_post["tieuDe"])}</span></a>'
        )
    else:
        prev_html = (
            f'<a href="../{cfg["page"]}" class="seri-pn-link prev">'
            f'<span class="seri-pn-dir">📂 Danh sách Seri</span>'
            f'<span class="seri-pn-title">Xem tổng quan trọn bộ {total_seri} bài hướng dẫn</span></a>'
        )

    if next_post:
        next_html = (
            f'<a href="{next_post["id"]}.html" class="seri-pn-link next">'
            f'<span class="seri-pn-dir">Bài tiếp theo (Bài {next_post["seriOrder"]}/{total_seri}) →</span>'
            f'<span class="seri-pn-title">{html.escape(next_post["tieuDe"])}</span></a>'
        )
    else:
        next_html = (
            f'<a href="../{cfg["page"]}" class="seri-pn-link next">'
            f'<span class="seri-pn-dir">✅ Hoàn thành Seri ({total_seri}/{total_seri})</span>'
            f'<span class="seri-pn-title">{cfg["complete_title"]}</span></a>'
        )

    return f"""
      <div class="seri-nav-box">
        <div class="seri-nav-header">
          <h4>{cfg["heading"]} (Bài {post["seriOrder"]}/{total_seri})</h4>
          <a href="../{cfg["page"]}" class="btn-action-small">Xem toàn bộ Seri ↗</a>
        </div>
        <ul class="seri-nav-list">{"".join(list_items)}</ul>
        <div class="seri-prev-next">
          {prev_html}
          {next_html}
        </div>
      </div>"""


def build_other_posts_html(post: dict, guide_posts: list) -> str:
    others = [p for p in guide_posts if p["id"] != post["id"]][:3]
    cards = []
    for p in others:
        cards.append(f"""
          <article class="post-card">
            <div class="post-header-meta">
              <span class="post-badge">{html.escape(p["chuDe"])}</span>
              <span class="post-date">{html.escape(p["ngayDang"])}</span>
            </div>
            <h3 class="post-title"><a href="{p["id"]}.html" style="color:inherit; text-decoration:none;">{html.escape(p["tieuDe"])}</a></h3>
            <p class="post-summary">{html.escape(p["tomTat"])}</p>
            <div class="post-footer">
              <span class="post-author">✍️ {html.escape(p["tacGia"])}</span>
              <a href="{p["id"]}.html" class="btn-read-post" style="text-decoration:none;">Đọc tiếp →</a>
            </div>
          </article>""")
    return "".join(cards)


def render_post_page(post: dict, guide_posts: list, seri_map: dict) -> str:
    post_id = post["id"]
    title = post["tieuDe"]
    desc = post["tomTat"]
    seri_cfg = SERI_CONFIGS.get(post.get("seriId"))
    total_seri = len(seri_map.get(post.get("seriId"), [])) if seri_cfg else 5
    badge_text = f'{seri_cfg["badge_prefix"]} · Bài {post["seriOrder"]}/{total_seri}' if (seri_cfg and post.get("seriOrder")) else post["chuDe"]
    author = post["tacGia"]
    date = post["ngayDang"]
    canonical_url = f"{SITE_URL}/p/{post_id}.html"
    og_image, og_w, og_h = get_og_image_meta(post)
    iso_date = to_iso_date(date)
    content_html = rewrite_relative_paths(post["noiDungChiTiet"])
    seri_nav_html = build_seri_nav_html(post, seri_map)
    is_quote = "Báo giá" in (post.get("chuDe") or "")
    donate_post_html = "" if is_quote else """
      <div style="margin: 1.5rem 0 1.25rem; padding: 16px 18px; border-radius: 12px; background: rgba(8, 127, 112, 0.05); border: 1px dashed rgba(8, 127, 112, 0.3); display: flex; align-items: center; gap: 18px; flex-wrap: wrap;">
        <img src="../assets/img/donate-vinhnd.jpg" alt="QR Donate VinhND Techcombank 5324 6789 10" title="Bấm vào để phóng to mã QR" class="qr-donate-thumb" style="width: 156px; height: auto; border-radius: 10px; border: 1px solid #e2e8f0; background: #fff; flex-shrink: 0;">
        <div style="flex: 1; min-width: 220px;">
          <p style="margin: 0 0 5px; font-weight: 700; font-size: 0.96rem; color: var(--brand);">☕ Một ly cà phê nhỏ khích lệ VinhND</p>
          <p style="margin: 0; font-size: 0.89rem; color: var(--text-muted); line-height: 1.55;">Nếu bài hướng dẫn này hữu ích, mang lại giá trị cho công việc của bạn, bạn có thể gửi chút <em>donate</em> nhẹ nhàng để Vinh có thêm động lực tìm tòi và chia sẻ nhiều tài liệu miễn phí nữa nhé. Cảm ơn bạn rất nhiều! 🙏</p>
          <p style="margin: 6px 0 0; font-size: 0.83rem; color: var(--text);">Techcombank · <strong>5324 6789 10</strong> · NGUYEN DINH VINH · <span style="color:var(--brand); font-weight:600;">🔍 Chạm QR để phóng to</span></p>
        </div>
      </div>"""
    other_posts_html = build_other_posts_html(post, guide_posts)

    schema_json = json.dumps({
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": title,
        "description": desc,
        "image": [og_image],
        "datePublished": iso_date,
        "dateModified": iso_date,
        "author": {"@type": "Person", "name": author},
        "publisher": {"@type": "Organization", "name": "VinhND Tax & BHXH"},
        "mainEntityOfPage": {"@type": "WebPage", "@id": canonical_url},
        "articleSection": post["chuDe"],
        "inLanguage": "vi-VN",
    }, ensure_ascii=False)

    if seri_cfg and post.get("seriOrder"):
        breadcrumb_html = (
            '<a href="../index.html">Trang chủ</a><span>/</span>'
            f'<a href="../{seri_cfg["page"]}">{seri_cfg["short_name"]}</a><span>/</span>'
            f'<span>Bài {post["seriOrder"]}/{total_seri}</span>'
        )
    else:
        breadcrumb_html = (
            '<a href="../index.html">Trang chủ</a><span>/</span>'
            '<a href="../bai-viet.html">Thư viện bài viết</a><span>/</span>'
            f'<span>{html.escape(post["chuDe"])}</span>'
        )

    esc_title = html.escape(title, quote=True)
    esc_desc = html.escape(desc, quote=True)
    esc_full_title = html.escape(f"{title} · VinhND", quote=True)

    return f"""<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <!-- Google tag (gtag.js) -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-770ED9XBN8"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){{dataLayer.push(arguments);}}
    gtag('js', new Date());
    gtag('config', 'G-770ED9XBN8');
  </script>
  <title>{esc_full_title}</title>
  <meta name="description" content="{esc_desc}">
  <link rel="canonical" href="{canonical_url}">

  <!-- Open Graph / Facebook / Zalo Preview Meta Tags -->
  <meta property="og:type" content="article">
  <meta property="og:locale" content="vi_VN">
  <meta property="og:site_name" content="VinhND Tax &amp; BHXH">
  <meta property="og:url" content="{canonical_url}">
  <meta property="og:title" content="{esc_title}">
  <meta property="og:description" content="{esc_desc}">
  <meta property="og:image" content="{og_image}">
  <meta property="og:image:secure_url" content="{og_image}">
  <meta property="og:image:width" content="{og_w}">
  <meta property="og:image:height" content="{og_h}">
  <meta property="og:image:alt" content="{esc_title}">
  <meta property="article:published_time" content="{iso_date}">
  <meta property="article:section" content="{html.escape(post['chuDe'], quote=True)}">

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="{esc_title}">
  <meta name="twitter:description" content="{esc_desc}">
  <meta name="twitter:image" content="{og_image}">
  <meta name="twitter:image:alt" content="{esc_title}">

  <!-- Structured Data (SEO) -->
  <script type="application/ld+json">{schema_json}</script>

  <link rel="icon" type="image/svg+xml" href="../assets/img/logo.svg">
  <link rel="stylesheet" href="../assets/css/style.css?v={CACHE_VER}">
  <style>
    .single-post-wrapper {{
      max-width: 860px;
      margin: 2.5rem auto 5rem;
      padding: 0 1.25rem;
    }}
    .single-post-card {{
      background: var(--paper);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      padding: 2.5rem 2.5rem;
      box-shadow: var(--shadow-md);
    }}
    @media (max-width: 768px) {{
      .single-post-card {{
        padding: 1.5rem 1.25rem;
      }}
    }}
    .single-breadcrumb {{
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 0.9rem;
      color: var(--text-muted);
      margin-bottom: 1.5rem;
      flex-wrap: wrap;
    }}
    .single-breadcrumb a {{
      color: var(--brand);
      text-decoration: none;
      font-weight: 600;
    }}
    .single-breadcrumb a:hover {{
      text-decoration: underline;
    }}
    .single-title {{
      font-size: clamp(1.6rem, 3.5vw, 2.3rem);
      font-weight: 800;
      line-height: 1.35;
      color: var(--text);
      margin-bottom: 1.25rem;
      letter-spacing: -0.02em;
      overflow-wrap: anywhere;
      word-break: break-word;
    }}
    .single-meta-bar {{
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 12px;
      padding-bottom: 1.5rem;
      margin-bottom: 2rem;
      border-bottom: 1px solid var(--border);
      font-size: 0.9rem;
      color: var(--text-muted);
    }}
    .single-meta-left {{
      display: flex;
      align-items: center;
      gap: 12px;
      flex-wrap: wrap;
    }}
    .single-share-actions {{
      display: flex;
      align-items: center;
      gap: 8px;
    }}
    .btn-action-small {{
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 14px;
      font-size: 0.85rem;
      font-weight: 600;
      border-radius: var(--radius-full);
      border: 1px solid var(--border);
      background: var(--paper);
      color: var(--text);
      cursor: pointer;
      text-decoration: none;
      transition: var(--transition);
    }}
    .btn-action-small:hover {{
      border-color: var(--brand);
      color: var(--brand);
    }}
    .single-content {{
      font-size: 1.08rem;
      line-height: 1.85;
      color: var(--text);
      overflow-wrap: anywhere;
    }}
    .single-content code,
    .single-content a {{
      overflow-wrap: anywhere;
      word-break: break-word;
    }}
    .single-content h3 {{
      font-size: 1.35rem;
      font-weight: 700;
      margin: 2rem 0 0.85rem;
      color: var(--brand);
    }}
    .single-content h4 {{
      font-size: 1.12rem;
      font-weight: 700;
      margin: 1.5rem 0 0.65rem;
      color: var(--text);
    }}
    .single-content p {{
      margin-bottom: 1.15rem;
    }}
    .single-content ul, .single-content ol {{
      margin: 0.85rem 0 1.5rem 1.5rem;
    }}
    .single-content li {{
      margin-bottom: 0.5rem;
    }}
    .single-author-card {{
      margin-top: 3rem;
      background: linear-gradient(135deg, rgba(8, 127, 112, 0.08) 0%, rgba(43, 212, 174, 0.06) 100%);
      border: 1px solid rgba(8, 127, 112, 0.2);
      border-radius: var(--radius);
      padding: 1.75rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 1.25rem;
    }}
    .single-author-info h4 {{
      font-size: 1.1rem;
      color: var(--brand);
      margin-bottom: 4px;
    }}
    .single-author-info p {{
      font-size: 0.92rem;
      color: var(--text-muted);
      margin: 0;
    }}
    .other-posts-sec {{
      margin-top: 3.5rem;
    }}
    .other-posts-title {{
      font-size: 1.35rem;
      font-weight: 700;
      margin-bottom: 1.5rem;
      color: var(--text);
    }}
    #toast-msg {{
      position: fixed;
      bottom: 30px;
      right: 30px;
      background: var(--navy);
      color: var(--mint);
      border: 1px solid var(--mint);
      padding: 10px 20px;
      border-radius: var(--radius-full);
      font-size: 0.9rem;
      font-weight: 600;
      box-shadow: var(--shadow-lg);
      transform: translateY(100px);
      opacity: 0;
      pointer-events: none;
      transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
      z-index: 10000;
    }}
    #toast-msg.show {{
      transform: translateY(0);
      opacity: 1;
    }}
  </style>
</head>
<body>

  <div id="pbar"></div>

  <!-- Sticky Header -->
  <header class="hdr">
    <div class="hdr-inner">
      <a href="../index.html" class="brand">
        <img src="../assets/img/logo.svg" alt="VinhND Tax Logo" class="brand-logo">
        <span>VinhND Tax &amp; BHXH</span>
      </a>

      <div class="hdr-actions">
        <a href="../index.html" class="btn btn-outline">
          <span>← Về trang chủ</span>
        </a>
        <div class="hdr-dropdown" id="quotes-dropdown">
          <a href="../index.html#bao-gia-cks" class="btn btn-outline hdr-dropdown-btn" style="border-color: var(--mint); color: var(--mint);">
            <span>🏷️ Báo Giá ▾</span>
          </a>
          <div class="hdr-dropdown-menu" style="width: 320px;">
            <div class="hdr-dropdown-header">
              <span>Bảng Giá Dịch Vụ 2026</span>
              <a href="https://zalo.me/0888999637" target="_blank" rel="noopener" class="hdr-dropdown-link-all">Chat Zalo ↗</a>
            </div>
            <div class="hdr-dropdown-list" style="max-height: none;">
              <a href="19.html" target="_blank" rel="noopener" class="hdr-dropdown-item" style="text-decoration:none;">
                <div class="hdr-dropdown-item-left"><span class="hdr-dropdown-item-name">🏷️ Báo Giá Chữ Ký Số (11 Nhà Mạng)</span></div>
                <span class="hdr-dropdown-item-dl">↗</span>
              </a>
              <a href="31.html" target="_blank" rel="noopener" class="hdr-dropdown-item" style="text-decoration:none;">
                <div class="hdr-dropdown-item-left"><span class="hdr-dropdown-item-name">🧾 Báo Giá Hóa Đơn Điện Tử (4 Hãng)</span></div>
                <span class="hdr-dropdown-item-dl">↗</span>
              </a>
              <a href="36.html" target="_blank" rel="noopener" class="hdr-dropdown-item" style="text-decoration:none;">
                <div class="hdr-dropdown-item-left"><span class="hdr-dropdown-item-name">🛡️ Báo Giá Phần Mềm BHXH (3 Hãng)</span></div>
                <span class="hdr-dropdown-item-dl">↗</span>
              </a>
              <a href="40.html" target="_blank" rel="noopener" class="hdr-dropdown-item" style="text-decoration:none;">
                <div class="hdr-dropdown-item-left"><span class="hdr-dropdown-item-name">📄 Báo Giá Chứng Từ Khấu Trừ TNCN</span></div>
                <span class="hdr-dropdown-item-dl">↗</span>
              </a>
            </div>
          </div>
        </div>
        <a href="../bai-viet.html" class="btn btn-outline" style="border-color: #a78bfa; color: #a78bfa;">
          <span>📚 Bài Viết</span>
        </a>
        <a href="../phan-mem.html" class="btn btn-outline" style="border-color: #38bdf8; color: #38bdf8;">
          <span>💾 Phần Mềm</span>
        </a>
        <a href="../tao-ho-so.html" target="_blank" rel="noopener" class="btn btn-outline" style="border-color: #fbbf24; color: #fbbf24;">
          <span>📝 Tạo Hồ Sơ</span>
        </a>
        <a href="https://zalo.me/0888999637" target="_blank" rel="noopener" class="btn btn-brand">
          <span>Nhắn Zalo ↗</span>
        </a>
        <button id="btn-menu-open" class="btn btn-menu" aria-label="Mở Menu">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </button>
      </div>
    </div>
  </header>

  <!-- Slide-over Drawer Navigation -->
  <div id="drawer-backdrop" class="drawer-backdrop"></div>
  <aside id="drawer" class="drawer">
    <div class="drawer-header">
      <div class="brand">
        <img src="../assets/img/logo.svg" alt="Logo" class="brand-logo">
        <span>VinhND Tax &amp; BHXH</span>
      </div>
      <button id="btn-menu-close" class="drawer-close" aria-label="Đóng Menu">✕</button>
    </div>

    <ul class="drawer-links">
      <li><a href="../index.html" class="drawer-link"><span>🏠 Trang chủ</span> <span>→</span></a></li>
      <li><a href="../seri-hai-quan.html" class="drawer-link" style="color: #38bdf8; font-weight: 700;"><span>🚢 Seri Hải Quan (6 Bài)</span> <span>→</span></a></li>
      <li><a href="../seri-dvc-tncn.html" class="drawer-link" style="color: #fbbf24; font-weight: 700;"><span>📂 Seri DVCQG &amp; Thuế TNCN (5 Bài)</span> <span>→</span></a></li>
      <li><a href="19.html" target="_blank" rel="noopener" class="drawer-link" style="color: var(--mint); font-weight: 700;"><span>🏷️ Báo Giá Chữ Ký Số</span> <span>↗</span></a></li>
      <li><a href="31.html" target="_blank" rel="noopener" class="drawer-link" style="color: #2dd4bf; font-weight: 700;"><span>🧾 Báo Giá Hóa Đơn Điện Tử</span> <span>↗</span></a></li>
      <li><a href="36.html" target="_blank" rel="noopener" class="drawer-link" style="color: #34d399; font-weight: 700;"><span>🛡️ Báo Giá Phần Mềm BHXH</span> <span>↗</span></a></li>
      <li><a href="40.html" target="_blank" rel="noopener" class="drawer-link" style="color: #60a5fa; font-weight: 700;"><span>📄 Báo Giá Chứng Từ Khấu Trừ TNCN</span> <span>↗</span></a></li>
      <li><a href="../bai-viet.html" class="drawer-link" style="color: #a78bfa; font-weight: 700;"><span>📚 Thư Viện Bài Viết Hướng Dẫn</span> <span>→</span></a></li>
      <li><a href="../phan-mem.html" class="drawer-link" style="color: #38bdf8; font-weight: 700;"><span>💾 Phần Mềm &amp; Driver (48 File)</span> <span>→</span></a></li>
      <li><a href="../tao-ho-so.html" target="_blank" rel="noopener" class="drawer-link" style="color: #fbbf24; font-weight: 700;"><span>📝 Auto Tạo Hồ Sơ CKS &amp; BHXH</span> <span>↗</span></a></li>
      <li><a href="../index.html#dich-vu" class="drawer-link"><span>💼 Lĩnh vực chuyên môn</span> <span>→</span></a></li>
      <li><a href="https://web.facebook.com/vinhndchukyso/" target="_blank" rel="noopener" class="drawer-link"><span>🔵 Facebook: vinhndchukyso</span> <span>↗</span></a></li>
    </ul>

    <div class="drawer-card">
      <p style="font-size:0.9rem; font-weight:700; color:#fff; margin-bottom:4px;">Đồng hành: VinhND</p>
      <p style="font-size:0.85rem; color:#94a3b8; margin-bottom:12px;">Tư vấn Thuế • Kế toán • BHXH</p>
      <a href="https://zalo.me/0888999637" target="_blank" rel="noopener" class="btn btn-mint" style="width:100%; margin-bottom:8px;">
        Chat Zalo: 0888 999 637 ↗
      </a>
      <a href="tel:0888999637" class="btn btn-outline" style="width:100%;">
        Gọi điện trực tiếp
      </a>
    </div>
  </aside>

  <!-- Main Single Post Content -->
  <main class="single-post-wrapper">
    <nav class="single-breadcrumb">{breadcrumb_html}</nav>

    <article class="single-post-card">
      <span class="post-badge" style="display:inline-block; margin-bottom:12px;">{html.escape(badge_text)}</span>
      <h1 class="single-title">{html.escape(title)}</h1>

      <div class="single-meta-bar">
        <div class="single-meta-left">
          <span>✍️ Tác giả: <strong style="color:var(--text);">{html.escape(author)}</strong></span>
          <span>•</span>
          <span>📅 Ngày đăng: <span>{html.escape(date)}</span></span>
        </div>

        <div class="single-share-actions">
          <button id="btn-copy-url" class="btn-action-small" title="Sao chép đường dẫn bài viết">
            <span>📋 Copy link</span>
          </button>
          <a href="https://zalo.me/0888999637" target="_blank" rel="noopener" class="btn-action-small">
            <span>💬 Tư vấn Zalo</span>
          </a>
        </div>
      </div>

      <div class="single-content">{content_html}</div>
      {seri_nav_html}
      {donate_post_html}

      <div class="single-author-card">
        <div class="single-author-info">
          <h4>Cần hỗ trợ nghiệp vụ hoặc cài đặt Chữ ký số / BHXH?</h4>
          <p>Liên hệ trực tiếp: <strong>VinhND</strong> để được hỗ trợ từ xa nhanh chóng 24/7.</p>
        </div>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <a href="https://zalo.me/0888999637" target="_blank" rel="noopener" class="btn btn-mint">
            <span>Chat Zalo: 0888 999 637</span>
          </a>
          <a href="tel:0888999637" class="btn btn-outline" style="color:var(--navy); border-color:var(--brand);">
            <span>Gọi điện</span>
          </a>
        </div>
      </div>
    </article>

    <section class="other-posts-sec">
      <h3 class="other-posts-title">Các bài viết hướng dẫn khác</h3>
      <div class="posts-grid">{other_posts_html}</div>
    </section>
  </main>

  <div id="toast-msg">✓ Đã sao chép liên kết bài viết!</div>

  <footer class="ftr">
    <div class="ftr-inner">
      <p style="font-weight:700; color:#fff; font-size:1.15rem; margin-bottom: 6px;">VinhND · Chuyên Cung Cấp &amp; Hỗ Trợ Chữ Ký Số, BHXH, Hóa Đơn Điện Tử</p>
      <p style="margin: 6px 0; color: #cbd5e1;">Phụ trách chuyên môn: <strong>VinhND</strong> · Hotline / Zalo: <strong>0888 999 637</strong></p>
      <div style="margin: 14px 0; display: flex; justify-content: center; gap: 12px; flex-wrap: wrap;">
        <a href="https://web.facebook.com/vinhndchukyso/" target="_blank" rel="noopener" class="btn btn-outline" style="padding: 7px 18px; font-size: 0.9rem; border-color: rgba(255,255,255,0.25);">
          <span>Facebook: vinhndchukyso ↗</span>
        </a>
        <a href="https://zalo.me/0888999637" target="_blank" rel="noopener" class="btn btn-brand" style="padding: 7px 18px; font-size: 0.9rem;">
          <span>Zalo: 0888 999 637 ↗</span>
        </a>
      </div>
      <p style="font-size:0.8rem; margin-top:1.25rem; opacity:0.75;">
        © 2026 VinhND. Xuất bản và phân phối trực tiếp qua GitHub Pages.
      </p>
      <div style="margin: 20px auto 6px; max-width: 620px; padding: 14px 18px; border-radius: 12px; background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.12); display: flex; align-items: center; justify-content: center; gap: 16px; flex-wrap: wrap; text-align: left;">
        <img src="../assets/img/donate-vinhnd.jpg" alt="QR Donate VinhND Techcombank" title="Bấm vào để phóng to mã QR" class="qr-donate-thumb" style="width: 136px; height: auto; border-radius: 10px; background: #fff; padding: 4px; flex-shrink: 0;">
        <div style="flex: 1; min-width: 210px;">
          <p style="margin: 0 0 5px; font-weight: 700; color: var(--mint); font-size: 0.94rem;">☕ Ủng hộ tinh thần tác giả (Donate)</p>
          <p style="margin: 0; font-size: 0.85rem; color: #cbd5e1; line-height: 1.55;">Bạn đọc nào thấy bài viết hữu ích, có giá trị có thể donate nhẹ nhàng ủng hộ Vinh để có thêm động lực tìm tòi và chia sẻ nhiều hướng dẫn miễn phí hơn ạ. Trân trọng cảm ơn! 💙</p>
          <p style="margin: 6px 0 0; font-size: 0.8rem; color: #94a3b8;">Techcombank: <strong style="color:#fff;">5324 6789 10</strong> · NGUYEN DINH VINH · <span style="color:var(--mint);">🔍 Chạm QR phóng to</span></p>
        </div>
      </div>
    </div>
  </footer>

  <script>
    document.addEventListener("DOMContentLoaded", () => {{
      const btnMenuOpen = document.getElementById("btn-menu-open");
      const btnMenuClose = document.getElementById("btn-menu-close");
      const drawer = document.getElementById("drawer");
      const drawerBackdrop = document.getElementById("drawer-backdrop");
      const drawerLinks = document.querySelectorAll(".drawer-link");

      function openDrawer() {{
        drawer?.classList.add("active");
        drawerBackdrop?.classList.add("active");
        document.body.style.overflow = "hidden";
      }}
      function closeDrawer() {{
        drawer?.classList.remove("active");
        drawerBackdrop?.classList.remove("active");
        document.body.style.overflow = "";
      }}

      btnMenuOpen?.addEventListener("click", openDrawer);
      btnMenuClose?.addEventListener("click", closeDrawer);
      drawerBackdrop?.addEventListener("click", closeDrawer);
      drawerLinks.forEach(link => link.addEventListener("click", closeDrawer));

      document.querySelectorAll(".hdr-dropdown").forEach(dd => {{
        const btn = dd.querySelector(".hdr-dropdown-btn");
        btn?.addEventListener("click", (e) => {{
          e.preventDefault();
          e.stopPropagation();
          dd.classList.toggle("open");
        }});
      }});
      document.addEventListener("click", (e) => {{
        document.querySelectorAll(".hdr-dropdown").forEach(dd => {{
          if (!dd.contains(e.target)) dd.classList.remove("open");
        }});
      }});

      const pbar = document.getElementById("pbar");
      window.addEventListener("scroll", () => {{
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        if (pbar) pbar.style.width = `${{scrollPercent}}%`;
      }});

      const copyBtn = document.getElementById("btn-copy-url");
      const toast = document.getElementById("toast-msg");
      copyBtn?.addEventListener("click", () => {{
        navigator.clipboard.writeText(window.location.href).then(() => {{
          if (toast) {{
            toast.classList.add("show");
            setTimeout(() => toast.classList.remove("show"), 2500);
          }}
        }});
      }});

      (function initHqFaqFilter() {{
        const toolbar = document.querySelector(".hq-faq-toolbar");
        if (!toolbar) return;
        const input = document.getElementById("hq-error-search-input");
        const countEl = document.getElementById("hq-faq-count");
        const emptyEl = document.getElementById("hq-faq-empty");
        const items = Array.from(document.querySelectorAll("details.hq-faq-item"));
        const groups = Array.from(document.querySelectorAll(".hq-faq-group"));
        const filterBtns = Array.from(document.querySelectorAll(".hq-filter-btn"));
        let activeCat = "all";
        const norm = (s) => (s || "").toLowerCase().normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").replace(/đ/g, "d");

        function applyFilter() {{
          const q = norm(input ? input.value.trim() : "");
          let shown = 0;
          items.forEach(item => {{
            const catOk = activeCat === "all" || item.dataset.cat === activeCat;
            const textOk = !q || norm(item.textContent).includes(q);
            const match = catOk && textOk;
            item.style.display = match ? "" : "none";
            if (match) shown++;
          }});
          groups.forEach(g => {{
            const vis = Array.from(g.querySelectorAll("details.hq-faq-item")).filter(el => el.style.display !== "none").length;
            g.style.display = vis > 0 ? "" : "none";
          }});
          if (q && shown > 0 && shown <= 5) {{
            items.forEach(item => {{ if (item.style.display !== "none") item.open = true; }});
          }}
          if (countEl) countEl.textContent = `Đang hiển thị ${{shown}} / ${{items.length}} lỗi & thắc mắc`;
          if (emptyEl) emptyEl.style.display = shown === 0 ? "block" : "none";
        }}

        input?.addEventListener("input", applyFilter);
        filterBtns.forEach(btn => {{
          btn.addEventListener("click", () => {{
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activeCat = btn.dataset.filter || "all";
            applyFilter();
          }});
        }});
        document.getElementById("hq-expand-all")?.addEventListener("click", () => {{
          items.forEach(i => {{ if (i.style.display !== "none") i.open = true; }});
        }});
        document.getElementById("hq-collapse-all")?.addEventListener("click", () => {{
          items.forEach(i => {{ i.open = false; }});
        }});
        document.getElementById("hq-reset-filter")?.addEventListener("click", () => {{
          if (input) input.value = "";
          activeCat = "all";
          filterBtns.forEach(b => b.classList.toggle("active", b.dataset.filter === "all"));
          applyFilter();
        }});
      }})();

      document.addEventListener("click", (e) => {{
        const thumb = e.target.closest(".qr-donate-thumb");
        if (thumb) {{
          let dlg = document.getElementById("qr-zoom-dialog");
          if (!dlg) {{
            dlg = document.createElement("dialog");
            dlg.id = "qr-zoom-dialog";
            dlg.innerHTML = '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;"><strong style="font-size:0.95rem;color:#087f70;">☕ Quét mã QR ủng hộ VinhND</strong><button type="button" id="qr-zoom-close" style="border:none;background:#f1f5f9;color:#334155;width:30px;height:30px;border-radius:50%;font-weight:700;cursor:pointer;">✕</button></div><img id="qr-zoom-img" src="" alt="QR Donate phóng to" style="width:100%;height:auto;border-radius:12px;border:1px solid #e2e8f0;"><p style="margin:10px 0 2px;font-size:0.86rem;font-weight:700;color:#0f172a;">Techcombank · 5324 6789 10</p><p style="margin:0;font-size:0.82rem;color:#475569;">NGUYEN DINH VINH · Cảm ơn bạn rất nhiều! 🙏</p>';
            document.body.appendChild(dlg);
            dlg.querySelector("#qr-zoom-close").addEventListener("click", () => dlg.close());
            dlg.addEventListener("click", (ev) => {{ if (ev.target === dlg) dlg.close(); }});
          }}
          dlg.querySelector("#qr-zoom-img").src = thumb.src;
          if (typeof dlg.showModal === "function") dlg.showModal();
          return;
        }}
        const link = e.target.closest("a[href]");
        if (!link || typeof gtag !== "function") return;
        const href = link.getAttribute("href") || "";
        if (href.includes("zalo.me/")) {{
          gtag("event", "click_zalo", {{ link_url: href, page_path: window.location.pathname }});
        }}
      }});
    }});
  </script>
</body>
</html>
"""


def generate_sitemap_and_robots(all_posts: list):
    """Generate sitemap.xml and robots.txt in ROOT for Google Search Console."""
    today = datetime.now().strftime("%Y-%m-%d")
    core_pages = [
        ("", today, "daily", "1.0"),
        ("bai-viet.html", today, "weekly", "0.9"),
        ("phan-mem.html", today, "weekly", "0.9"),
        ("seri-dvc-tncn.html", today, "monthly", "0.85"),
        ("seri-hai-quan.html", today, "monthly", "0.85"),
    ]

    url_blocks = []
    for rel, lastmod, freq, prio in core_pages:
        loc = f"{SITE_URL}/{rel}" if rel else f"{SITE_URL}/"
        url_blocks.append(
            f"  <url>\n"
            f"    <loc>{html.escape(loc)}</loc>\n"
            f"    <lastmod>{lastmod}</lastmod>\n"
            f"    <changefreq>{freq}</changefreq>\n"
            f"    <priority>{prio}</priority>\n"
            f"  </url>"
        )

    for post in sorted(all_posts, key=lambda p: p["id"], reverse=True):
        loc = f'{SITE_URL}/p/{post["id"]}.html'
        lastmod = to_iso_date(post.get("ngayDang", ""))[:10]
        prio = "0.7" if "Báo giá" in (post.get("chuDe") or "") and "Tổng hợp" not in (post.get("tieuDe") or "") else "0.8"
        url_blocks.append(
            f"  <url>\n"
            f"    <loc>{html.escape(loc)}</loc>\n"
            f"    <lastmod>{lastmod}</lastmod>\n"
            f"    <changefreq>monthly</changefreq>\n"
            f"    <priority>{prio}</priority>\n"
            f"  </url>"
        )

    sitemap_xml = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "\n".join(url_blocks)
        + "\n</urlset>\n"
    )
    (ROOT / "sitemap.xml").write_text(sitemap_xml, encoding="utf-8")

    robots_txt = (
        "User-agent: *\n"
        "Allow: /\n\n"
        f"Sitemap: {SITE_URL}/sitemap.xml\n"
    )
    (ROOT / "robots.txt").write_text(robots_txt, encoding="utf-8")
    print(f"Generated sitemap.xml ({len(url_blocks)} URLs) and robots.txt in {ROOT}")


def verify_generated_pages(all_posts: list):
    """Verify every generated static post HTML resolves all local assets cleanly."""
    missing = []
    for post in all_posts:
        page_file = OUT_DIR / f'{post["id"]}.html'
        if not page_file.exists():
            missing.append(f"Missing page: {page_file}")
            continue
        content = page_file.read_text(encoding="utf-8")
        for ref in re.findall(r'(?:src|poster|href)="(\.\./assets/[^"?]+)', content):
            resolved = (OUT_DIR / ref).resolve()
            if not resolved.exists():
                missing.append(f'p/{post["id"]}.html -> missing {ref}')
        if 'href="assets/' in content or 'src="assets/' in content:
            missing.append(f'p/{post["id"]}.html -> unrewritten assets/ reference')

    if missing:
        raise RuntimeError("Asset verification failed:\n" + "\n".join(missing))
    print(f"Verified all {len(all_posts)} static pages: 0 missing assets!")


def main():
    ensure_default_og_image()
    data = load_posts_via_node()
    all_posts = data["all"]
    guide_posts = data["guides"]
    seri_map = data["seriMap"]

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    for post in all_posts:
        out_file = OUT_DIR / f'{post["id"]}.html'
        out_file.write_text(render_post_page(post, guide_posts, seri_map), encoding="utf-8")

    print(f"Generated {len(all_posts)} static SEO pages in {OUT_DIR}")
    generate_sitemap_and_robots(all_posts)
    if "--verify" in sys.argv:
        verify_generated_pages(all_posts)


if __name__ == "__main__":
    main()
