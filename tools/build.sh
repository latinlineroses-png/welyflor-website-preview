#!/bin/sh
# Full site build: shared header/footer pages, then SEO head + static language copies + sitemap/robots.
set -e
cd "$(dirname "$0")/.."
python3 tools/build-pages.py
node tools/prerender.mjs
node tools/seo-pages.mjs
