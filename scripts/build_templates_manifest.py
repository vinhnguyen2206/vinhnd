#!/usr/bin/env python3
"""
Copy clean Word (.dotx/.docx) templates from auto_tao_hoso/template into
cntaxtools-replica/assets/templates/ and build assets/templates/manifest.json.
Excludes 'Báo Giá tổng hợp' and legacy binary .doc files.
"""

from __future__ import annotations

import json
import os
import re
import shutil
import zipfile
from pathlib import Path

WORKSPACE_ROOT = Path(__file__).resolve().parents[2]
SRC_TEMPLATE_ROOT = WORKSPACE_ROOT / "auto_tao_hoso" / "template"
DEST_TEMPLATE_ROOT = Path(__file__).resolve().parents[1] / "assets" / "templates"

SKIP_DIRS = {"Báo Giá tổng hợp", "W.Thông báo thu hồ sơ", "Đề nghị TT"}
ALLOWED_EXTS = {".dotx", ".docx"}

FOLDER_META = {
    "EFY-CA": {"label": "EFY-CA (Chữ ký số)", "group": "Chữ ký số"},
    "EFY-BHXH": {"label": "EFY-BHXH (Phần mềm BHXH)", "group": "BHXH"},
    "FASTCA": {"label": "FastCA (Chữ ký số)", "group": "Chữ ký số"},
    "FPT-CA": {"label": "FPT-CA (Chữ ký số)", "group": "Chữ ký số"},
    "ICA": {"label": "I-CA (Chữ ký số)", "group": "Chữ ký số"},
    "Vin-ICA": {"label": "Vin-ICA / KVINA (Chữ ký số)", "group": "Chữ ký số"},
    "Nacencomm": {"label": "Nacencomm / CA2 (Chữ ký số)", "group": "Chữ ký số"},
    "NCCA": {"label": "NC-CA (Chữ ký số)", "group": "Chữ ký số"},
    "Newtel-CA": {"label": "Newtel-CA (Chữ ký số)", "group": "Chữ ký số"},
    "VIN-NewtelCA": {"label": "VIN-NewtelCA (Chữ ký số)", "group": "Chữ ký số"},
    "ONECA": {"label": "ONE-CA (Chữ ký số)", "group": "Chữ ký số"},
    "Vina-CA_01-10-2026": {"label": "Vina-CA / SmartSign", "group": "Chữ ký số"},
    "WinCA": {"label": "WinCA (Chữ ký số)", "group": "Chữ ký số"},
    "W.Thông báo thu hồ sơ": {"label": "Thông báo thu hồ sơ", "group": "Biểu mẫu chung"},
    "Đề nghị TT": {"label": "Đề nghị thanh toán", "group": "Biểu mẫu chung"},
}


def detect_package_badge(filename: str) -> str:
    upper = filename.upper()
    if any(k in upper for k in ("CM1Y", "DKM-1Y", "DKM1Y", "-1Y", "1Y")):
        if "GH" in upper or "GIAHAN" in upper:
            return "Gia hạn 1 năm"
        if "CD" in upper:
            return "Chuyển đổi 1 năm"
        if "CM" in upper or "DKM" in upper or "-1Y" in upper:
            return "Cấp mới 1 năm"
    if any(k in upper for k in ("CM2Y", "DKM-2Y", "DKM2Y", "-2Y", "2Y")):
        if "GH" in upper or "GIAHAN" in upper:
            return "Gia hạn 2 năm"
        if "CD" in upper:
            return "Chuyển đổi 2 năm"
        return "Cấp mới 2 năm"
    if any(k in upper for k in ("CM3Y", "DKM-3Y", "DKM3Y", "-3Y", "3Y")):
        if "GH" in upper or "GIAHAN" in upper:
            return "Gia hạn 3 năm"
        if "CD" in upper:
            return "Chuyển đổi 3 năm"
        return "Cấp mới 3 năm"
    if "4Y" in upper:
        return "Cấp mới 4 năm"
    if "6M" in upper:
        return "Gia hạn 6 tháng" if "GH" in upper else "Cấp mới 6 tháng"
    if "TDTT" in upper or "DOITHONGTIN" in upper or "THAY ĐỔI" in upper:
        return "Thay đổi thông tin"
    if "CAPLAI" in upper or "CAP-LAI" in upper or "CẤP LẠI" in upper:
        return "Cấp lại"
    if "THUHOI" in upper or "THU-HOI" in upper or "THU HỒI" in upper:
        return "Thu hồi"
    if "THUHOSO" in upper:
        return "Thu hồ sơ"
    if "DNTT" in upper:
        return "Đề nghị thanh toán"
    if "HOPDONG" in upper or "MAUHD" in upper or "ĐK" in upper:
        return "Hợp đồng / Đăng ký"
    if "BG" in upper or "BÀN GIAO" in upper:
        return "Biên bản bàn giao"
    if "MUATOKEN" in upper:
        return "Mua USB Token"
    if "XNTT" in upper:
        return "Xác nhận thông tin"
    return "Biểu mẫu"


def inspect_docx_tokens(path: Path) -> list[str]:
    found: set[str] = set()
    try:
        with zipfile.ZipFile(path, "r") as z:
            for name in z.namelist():
                if name == "word/document.xml" or name.startswith("word/header") or name.startswith("word/footer"):
                    xml_str = z.read(name).decode("utf-8", errors="ignore")
                    paras = re.findall(r"<w:p(?:\s[^>]*)?>.*?</w:p>", xml_str, re.S)
                    for p in paras:
                        txt = "".join(re.findall(r"<w:t(?:\s[^>]*)?>(.*?)</w:t>", p, re.S))
                        for tok in re.findall(r"«[^»]{1,40}»", txt):
                            found.add(tok)
    except Exception:
        pass
    return sorted(found)


def sanitize_template_copy(path: Path) -> None:
    """Fix known oversized header tables in copies (e.g. VIN-ICA-CM*) so A4 margins match neatly."""
    if not path.name.upper().startswith("VIN-ICA-CM"):
        return
    try:
        with zipfile.ZipFile(path, "r") as zin:
            items = {name: zin.read(name) for name in zin.namelist()}
        doc_xml = items.get("word/document.xml", b"").decode("utf-8", errors="ignore")
        if 'w:w="11187"' not in doc_xml:
            return
        scale = 9700 / 11187.0
        tbl_match = re.search(r"<w:tbl\b.*?</w:tbl>", doc_xml, re.S)
        if not tbl_match:
            return
        tbl_xml = tbl_match.group(0)

        def scale_attr(m: re.Match) -> str:
            val = int(m.group(2))
            return f'{m.group(1)}"{max(200, int(round(val * scale)))}"'

        new_tbl_xml = re.sub(r'(<(?:w:tblW|w:gridCol|w:tcW)[^>]*\bw:w=)"(\d+)"', scale_attr, tbl_xml)
        items["word/document.xml"] = (doc_xml[:tbl_match.start()] + new_tbl_xml + doc_xml[tbl_match.end():]).encode("utf-8")
        with zipfile.ZipFile(path, "w", compression=zipfile.ZIP_DEFLATED) as zout:
            for name, data in items.items():
                zout.writestr(name, data)
    except Exception:
        pass


def main() -> None:
    if not SRC_TEMPLATE_ROOT.exists():
        raise SystemExit(f"Source template root not found: {SRC_TEMPLATE_ROOT}")

    DEST_TEMPLATE_ROOT.mkdir(parents=True, exist_ok=True)
    # Clean stale subfolders in destination while preserving README/scripts if any
    for child in list(DEST_TEMPLATE_ROOT.iterdir()):
        if child.is_dir():
            shutil.rmtree(child)
        elif child.name == "manifest.json":
            child.unlink()

    vendors = []
    skipped_legacy = []
    total_files = 0
    total_bytes = 0

    for folder in sorted(SRC_TEMPLATE_ROOT.iterdir(), key=lambda p: p.name.lower()):
        if not folder.is_dir() or folder.name in SKIP_DIRS:
            continue

        dest_folder = DEST_TEMPLATE_ROOT / folder.name
        files_list = []

        for item in sorted(folder.iterdir(), key=lambda p: p.name.lower()):
            if not item.is_file():
                continue
            ext = item.suffix.lower()
            if ext == ".doc":
                skipped_legacy.append(f"{folder.name}/{item.name}")
                continue
            if ext not in ALLOWED_EXTS:
                continue

            dest_folder.mkdir(parents=True, exist_ok=True)
            dest_file = dest_folder / item.name
            shutil.copy2(item, dest_file)
            sanitize_template_copy(dest_file)
            size_bytes = dest_file.stat().st_size
            total_bytes += size_bytes
            total_files += 1

            files_list.append(
                {
                    "file": item.name,
                    "title": item.stem.replace("_", " "),
                    "badge": detect_package_badge(item.name),
                    "ext": ext,
                    "sizeKb": round(size_bytes / 1024, 1),
                    "tokens": inspect_docx_tokens(dest_file),
                }
            )

        if files_list:
            meta = FOLDER_META.get(folder.name, {"label": folder.name, "group": "Khác"})
            vendors.append(
                {
                    "folder": folder.name,
                    "label": meta["label"],
                    "group": meta["group"],
                    "count": len(files_list),
                    "files": files_list,
                }
            )

    manifest = {
        "version": "1.0",
        "totalVendors": len(vendors),
        "totalFiles": total_files,
        "totalMb": round(total_bytes / (1024 * 1024), 2),
        "skippedLegacyDoc": skipped_legacy,
        "vendors": vendors,
    }

    manifest_path = DEST_TEMPLATE_ROOT / "manifest.json"
    manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Generated {manifest_path}")
    print(f"Vendors: {len(vendors)}, Files: {total_files}, Size: {manifest['totalMb']} MB")
    if skipped_legacy:
        print(f"Skipped legacy .doc ({len(skipped_legacy)}): {skipped_legacy}")


if __name__ == "__main__":
    main()
