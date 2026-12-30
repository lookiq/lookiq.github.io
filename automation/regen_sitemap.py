"""Regenerate sitemap.xml: all core pages + all real (non-redirect) product pages."""
import os
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BASE = "https://lookiqfashion.com"
today = date.today().isoformat()

core_pages = [
    ("deals", "daily", "0.95"),
    ("blog", "weekly", "0.8"),
    ("", "daily", "1.0"),
    ("shop", "daily", "0.95"),
    ("holiday-event-shop", "daily", "0.95"),
    ("top-sellers", "weekly", "0.9"),
    ("catalog", "weekly", "0.9"),
    ("freebie-25-finds-under-50", "weekly", "0.8"),
    ("look-for-less", "weekly", "0.9"),
    ("lookbook", "weekly", "0.85"),
    ("guides", "weekly", "0.8"),
    ("about", "monthly", "0.6"),
    ("contact", "monthly", "0.5"),
    ("privacy-policy", "yearly", "0.3"),
    ("disclosure", "yearly", "0.3"),
]

urls = []
for page, freq, prio in core_pages:
    loc = f"{BASE}/{page}" if page else f"{BASE}/"
    urls.append((loc, today if freq == "daily" else "2026-10-10", freq, prio))

# Individual guide pages (guides/<slug>.html)
guides_dir = ROOT / "guides"
if guides_dir.is_dir():
    for f in sorted(guides_dir.glob("*.html")):
        html = f.read_text(encoding="utf-8", errors="ignore")
        if 'http-equiv="refresh"' in html or "noindex" in html:
            continue
        urls.append((f"{BASE}/guides/{f.stem}", today, "weekly", "0.8"))
    for f in sorted((ROOT / "blog").glob("*.html")):
        urls.append((f"{BASE}/blog/{f.stem}", today, "weekly", "0.8"))

# Real product pages only (skip meta-refresh redirect stubs)
for f in sorted((ROOT / "products").glob("*.html")):
    html = f.read_text(encoding="utf-8", errors="ignore")
    if 'http-equiv="refresh"' in html:
        continue
    urls.append((f"{BASE}/products/{f.stem}", today, "weekly", "0.85"))

import re as _re, xml.sax.saxutils as _xu
_videos = {}
_vjs = (ROOT / "js" / "videos.js").read_text(encoding="utf-8", errors="ignore") if (ROOT / "js" / "videos.js").exists() else ""
for _m in _re.finditer(r'\{ id: "([^"]+)", title: "([^"]+)", description: "([^"]+)", uploadDate: "([^"]+)"', _vjs):
    _videos[f"{BASE}/products/{_m.group(1)}"] = _m.groups()
xml = ['<?xml version="1.0" encoding="UTF-8"?>',
       '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">']
for loc, lastmod, freq, prio in urls:
    xml.append("  <url>")
    xml.append(f"    <loc>{loc}</loc>")
    xml.append(f"    <lastmod>{lastmod}</lastmod>")
    xml.append(f"    <changefreq>{freq}</changefreq>")
    xml.append(f"    <priority>{prio}</priority>")
    if loc in _videos:
        _vid, _title, _desc, _date = _videos[loc]
        xml.append("    <video:video>")
        xml.append(f"      <video:thumbnail_loc>{BASE}/assets/videos/{_vid}-poster.webp</video:thumbnail_loc>")
        xml.append(f"      <video:title>{_xu.escape(_title + ' — Styled Look Video')}</video:title>")
        xml.append(f"      <video:description>{_xu.escape(_desc)}</video:description>")
        xml.append(f"      <video:content_loc>{BASE}/assets/videos/{_vid}.mp4</video:content_loc>")
        xml.append("      <video:duration>10</video:duration>")
        xml.append(f"      <video:publication_date>{_date}</video:publication_date>")
        xml.append("      <video:family_friendly>yes</video:family_friendly>")
        xml.append("    </video:video>")
    xml.append("  </url>")
xml.append("</urlset>")

(ROOT / "sitemap.xml").write_text("\n".join(xml) + "\n", encoding="utf-8")
print(f"sitemap.xml regenerated: {len(urls)} URLs ({len(urls)-len(core_pages)} products)")
