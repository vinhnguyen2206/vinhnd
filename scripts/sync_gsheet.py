#!/usr/bin/env python3
"""
sync_gsheet.py - Extracts all posts & quotations from assets/js/posts.js
and pushes them to the Google Apps Script Web App webhook to populate/update
Google Sheets tabs automatically during GitHub Actions CI/CD.

Usage:
    python scripts/sync_gsheet.py --dry-run
    GSHEET_WEBHOOK_URL=... GSHEET_SECRET=... python scripts/sync_gsheet.py
"""

from __future__ import annotations

import json
import os
import sys
import urllib.error
import urllib.request
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

import build_posts  # noqa: E402


def build_payload(secret: str) -> dict:
    data = build_posts.load_posts_via_node()
    all_posts = data["all"]
    site_url = build_posts.SITE_URL.rstrip("/")

    items = []
    for p in all_posts:
        pid = p["id"]
        category = (p.get("chuDe") or "Khác").strip()
        group = "Báo giá" if "Báo giá" in category else "Hướng dẫn"
        items.append(
            {
                "id": pid,
                "group": group,
                "category": category,
                "title": (p.get("tieuDe") or "").strip(),
                "date": (p.get("ngayDang") or "").strip(),
                "seoUrl": f"{site_url}/p/{pid}.html",
                "webUrl": f"{site_url}/post.html?id={pid}",
                "summary": (p.get("tomTat") or "").strip(),
            }
        )

    return {
        "secret": secret,
        "siteUrl": site_url,
        "updatedAt": datetime.utcnow().strftime("%Y-%m-%dT%H:%M:%SZ"),
        "posts": items,
    }


def main() -> None:
    dry_run = "--dry-run" in sys.argv
    webhook_url = os.environ.get("GSHEET_WEBHOOK_URL", "").strip()
    secret = os.environ.get("GSHEET_SECRET", "VinhND_2026_Sync_Secret").strip()

    payload = build_payload(secret)
    print(f"Prepared {len(payload['posts'])} posts for Google Sheet sync.")

    if dry_run:
        cats: dict[str, int] = {}
        for item in payload["posts"]:
            cats[item["category"]] = cats.get(item["category"], 0) + 1
        print("Category breakdown:", json.dumps(cats, ensure_ascii=False))
        print("Sample item:", json.dumps(payload["posts"][0], ensure_ascii=False))
        return

    if not webhook_url:
        print("[INFO] GSHEET_WEBHOOK_URL is not configured in GitHub Secrets; skipping Google Sheet sync.")
        return

    body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
    req = urllib.request.Request(
        webhook_url,
        data=body,
        method="POST",
        headers={
            "Content-Type": "application/json; charset=utf-8",
            "User-Agent": "VinhND-GitHubActions-SheetSync/1.0",
        },
    )

    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            resp_text = resp.read().decode("utf-8", errors="ignore")
            print(f"Webhook HTTP {resp.status}: {resp_text[:400]}")
            try:
                parsed = json.loads(resp_text)
                if not parsed.get("ok"):
                    raise RuntimeError(f"Apps Script returned error: {parsed}")
            except json.JSONDecodeError:
                pass
    except urllib.error.HTTPError as e:
        err_body = e.read().decode("utf-8", errors="ignore")
        raise RuntimeError(f"Webhook HTTP {e.code}: {err_body[:400]}") from e


if __name__ == "__main__":
    main()
