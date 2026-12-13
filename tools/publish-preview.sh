#!/bin/sh
# Push the current site to the public team preview (owner 2026-11-30, option A):
#   https://latinlineroses-png.github.io/welyflor-website-preview/   (noindex; repo latinlineroses-png/welyflor-website-preview)
set -e
N="$HOME/Downloads/welyflor-website/new"; R="$HOME/Downloads/welyflor-website/preview-repo"
cd "$N" && sh tools/build.sh
rsync -a --delete --exclude .git --exclude .gitignore --exclude .nojekyll --exclude cloudflare --exclude functions --exclude dist --exclude .wrangler --exclude robots.txt --exclude sitemap.xml --exclude .htaccess --exclude README.md --exclude tools --exclude REVIEW.md --exclude '*.php' --exclude .DS_Store --exclude assets/img/varieties "$N/" "$R/"
cd "$R"
for f in *.html */*.html; do grep -q 'name="robots"' "$f" || sed -i '' 's#<meta charset="utf-8">#<meta charset="utf-8">\
<meta name="robots" content="noindex, nofollow">#' "$f"; done
git add -A && (git diff --cached --quiet && echo "nothing changed" || (git commit -q -m "Update website preview" && git push -q && echo "pushed; live in ~1 min"))
