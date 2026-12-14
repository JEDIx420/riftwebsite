#!/bin/sh
# Run after npm run build. Bundle only public site files and the form handler.
set -eu
cd "$(dirname "$0")/.."
test -f out/index.html
grep -q 'https://rift.lt/' out/sitemap.xml
mkdir -p .wrangler
archive="$PWD/.wrangler/rift-hostinger.zip"
staging=$(mktemp -d)
trap 'rm -rf "$staging"' EXIT
(cd out && zip -qr "$staging/site.zip" . -x 'assets/*' 'images/rift-valley.webp' '.assetsignore' '_headers' '.DS_Store' '*/.DS_Store')
(cd deploy/hostinger && zip -q "$staging/site.zip" .htaccess api/access.php)
unzip -tq "$staging/site.zip"
mv "$staging/site.zip" "$archive"
printf '%s\n' "$archive"
