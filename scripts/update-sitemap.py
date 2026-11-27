#!/usr/bin/env python3
"""Regenerate sitemap.xml for enoch.goodcode.ca from the pages in this repo.

Run from the repo root after any page is added, removed, or changed:
    python3 scripts/update-sitemap.py

lastmod for each page comes from that page file's modification date, so a
page that has not changed keeps its date. Pages are listed in priority order.

Indexing steps (do once, then after major changes):
1. In Google Search Console, confirm ownership of enoch.goodcode.ca.
2. Submit sitemap.xml in Search Console (Sitemaps section).
3. Use "Request indexing" in Search Console for the home page after a
   significant change. Indexing is Google's decision; requesting it does
   not guarantee it.
4. Check the Sitemaps report for errors after each regeneration.
"""

import os
from datetime import date

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = 'https://enoch.goodcode.ca'

# (path in repo, URL path, priority)
PAGES = [
    ('index.html', '/', '1.0'),
    ('simplify/index.html', '/simplify/', '0.9'),
    ('pricing/index.html', '/pricing/', '0.7'),
    ('pilot/index.html', '/pilot/', '0.7'),
    ('verify/index.html', '/verify/', '0.7'),
    ('privacy/index.html', '/privacy/', '0.5'),
    ('terms/index.html', '/terms/', '0.5'),
    ('cookies/index.html', '/cookies/', '0.5'),
]

lines = ['<?xml version="1.0" encoding="UTF-8"?>',
         '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
for repo_path, url_path, priority in PAGES:
    full = os.path.join(ROOT, repo_path)
    assert os.path.exists(full), 'missing page: ' + repo_path
    lastmod = date.fromtimestamp(os.path.getmtime(full)).isoformat()
    lines.append('  <url>')
    lines.append('    <loc>%s%s</loc>' % (BASE, url_path))
    lines.append('    <lastmod>%s</lastmod>' % lastmod)
    lines.append('    <changefreq>monthly</changefreq>')
    lines.append('    <priority>%s</priority>' % priority)
    lines.append('  </url>')
lines.append('</urlset>')

out = os.path.join(ROOT, 'sitemap.xml')
open(out, 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
print('wrote', out, 'with', len(PAGES), 'urls')
