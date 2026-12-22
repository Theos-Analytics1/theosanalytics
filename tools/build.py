#!/usr/bin/env python3
"""Builds the static pages from src/ into the repository root.

Usage:  python3 tools/build.py
Edit the files in src/ (page bodies and _layout.html), then run this to regenerate the site.
If you connect a custom domain, change SITE_URL below and rebuild.
"""
import re
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src"
SITE_URL = "https://theos-analytics1.github.io/theosanalytics"   # no trailing slash
EMAIL = "hello@theosanalytics.co"

PAGES = [
    # file, nav key, title, description
    ("index.html", "home", "Theos Analytics | Business Intelligence & Strategic Research",
     "Executive-grade competitive intelligence, market research and strategic analysis for growth companies in the UK, US and Canada. Board-ready reports, decks and dashboards."),
    ("services.html", "services", "Services | Theos Analytics",
     "Competitor intelligence, market entry research, growth strategy, sales and lead intelligence, investor reports and BI dashboards. Clear scope, prices and turnaround."),
    ("portfolio.html", "portfolio", "Research Portfolio | Theos Analytics",
     "Eleven strategic research analyses across retail, FMCG, fintech and services, with the frameworks used and what each analysis found."),
    ("about.html", "about", "About | Theos Analytics",
     "Theos Analytics is a business intelligence and strategic research consultancy led by its founder, with about ten years of data analytics experience."),
    ("contact.html", "contact", "Contact | Theos Analytics",
     "Book a free 30-minute discovery call or send a brief. We reply within 24 hours on business days."),
    ("404.html", "", "Page not found | Theos Analytics", "That page does not exist."),
]

ICONS = {
    "search": '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    "globe": '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18"/>',
    "trend": '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    "target": '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
    "bolt": '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    "doc": '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',
    "bars": '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    "shield": '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    "layers": '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
    "clock": '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    "lock": '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    "mail": '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    "arrow": '<path d="M5 12h14M13 6l6 6-6 6"/>',
    "check": '<path d="m5 12 4.5 4.5L19 7"/>',
    "book": '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>',
    "users": '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',
    "pin": '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
}


def icon(name):
    return ('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" '
            'stroke-linejoin="round" aria-hidden="true">%s</svg>' % ICONS[name])


def render(text):
    text = re.sub(r"\{\{icon:([a-z]+)\}\}", lambda m: icon(m.group(1)), text)
    return text.replace("{{email}}", EMAIL).replace("{{site}}", SITE_URL)


def main():
    layout = (SRC / "_layout.html").read_text(encoding="utf-8")
    today = date.today().isoformat()
    for fname, key, title, desc in PAGES:
        body = (SRC / fname).read_text(encoding="utf-8")
        extra = ""
        if (SRC / (fname + ".head")).exists():
            extra = (SRC / (fname + ".head")).read_text(encoding="utf-8")
        page = layout
        for k, v in {
            "{{title}}": title, "{{desc}}": desc, "{{canonical}}": SITE_URL + "/" + ("" if fname == "index.html" else fname),
            "{{extra_head}}": extra, "{{body}}": body,
            "{{base}}": ('<script>document.write(\'<base href="\'+(location.hostname.slice(-9)==="github.io"?"/"+location.pathname.split("/")[1]+"/":"/")+\'">\')</script>' if fname == "404.html" else ""),
            "{{robots}}": '<meta name="robots" content="noindex">' if fname == "404.html" else "",
        }.items():
            page = page.replace(k, v)
        for nk in ("home", "services", "portfolio", "about", "contact"):
            page = page.replace("{{cur:%s}}" % nk, ' aria-current="page"' if nk == key else "")
        (ROOT / fname).write_text(render(page), encoding="utf-8")
        print("built", fname)

    urls = [("", "1.0"), ("services.html", "0.9"), ("portfolio.html", "0.9"), ("about.html", "0.7"), ("contact.html", "0.8")]
    sm = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for u, p in urls:
        sm.append("  <url><loc>%s/%s</loc><lastmod>%s</lastmod><priority>%s</priority></url>" % (SITE_URL, u, today, p))
    sm.append("</urlset>")
    (ROOT / "sitemap.xml").write_text("\n".join(sm) + "\n", encoding="utf-8")
    (ROOT / "robots.txt").write_text("User-agent: *\nAllow: /\n\nSitemap: %s/sitemap.xml\n" % SITE_URL, encoding="utf-8")
    (ROOT / ".nojekyll").write_text("", encoding="utf-8")
    print("built sitemap.xml, robots.txt")


if __name__ == "__main__":
    main()
