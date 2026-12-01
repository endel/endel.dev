#!/bin/sh
# Renders porth-thumb.html into images/og/porth.webp (the card) and porth.jpg (1200x630). Needs Chrome, cwebp and sips (macOS).
# The JPEG is /porth/'s share image: several link-preview scrapers still reject WebP.
set -e
cd "$(dirname "$0")"
CHROME=${CHROME:-"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"}
PNG=$(mktemp -t porth-thumb).png

# --virtual-time-budget: wait for the Fredoka webfont before capturing
"$CHROME" --headless=new --disable-gpu --hide-scrollbars \
  --force-device-scale-factor=1 --window-size=1200,630 \
  --virtual-time-budget=8000 \
  --screenshot="$PNG" "file://$PWD/porth-thumb.html" 2>/dev/null
cwebp -quiet -q 88 "$PNG" -o ../images/og/porth.webp
sips -s format jpeg -s formatOptions 90 "$PNG" --out ../images/og/porth.jpg >/dev/null
rm "$PNG"
echo "wrote images/og/porth.webp and images/og/porth.jpg"
