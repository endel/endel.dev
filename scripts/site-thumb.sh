#!/bin/sh
# Renders site-thumb.html into images/og/endel.jpg (1200x630). Needs Chrome and sips (macOS).
# JPEG, not WebP: several link-preview scrapers still reject WebP.
set -e
cd "$(dirname "$0")"
CHROME=${CHROME:-"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"}
PNG=$(mktemp -t site-thumb).png

# --virtual-time-budget: wait for the webfonts and the avatar before capturing
"$CHROME" --headless=new --disable-gpu --hide-scrollbars \
  --force-device-scale-factor=1 --window-size=1200,630 \
  --virtual-time-budget=8000 \
  --screenshot="$PNG" "file://$PWD/site-thumb.html" 2>/dev/null
sips -s format jpeg -s formatOptions 90 "$PNG" --out ../images/og/endel.jpg >/dev/null
rm "$PNG"
echo "wrote images/og/endel.jpg"
