#!/bin/sh
# Renders netcode-thumb.html into images/og/netcode-io.webp (1200x630). Needs Chrome and cwebp.
set -e
cd "$(dirname "$0")"
CHROME=${CHROME:-"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"}
PNG=$(mktemp -t netcode-thumb).png

# --virtual-time-budget: wait for the Montserrat webfont before capturing
"$CHROME" --headless=new --disable-gpu --hide-scrollbars \
  --force-device-scale-factor=1 --window-size=1200,630 \
  --virtual-time-budget=8000 \
  --screenshot="$PNG" "file://$PWD/netcode-thumb.html" 2>/dev/null
cwebp -quiet -q 88 "$PNG" -o ../images/og/netcode-io.webp
rm "$PNG"
echo "wrote images/og/netcode-io.webp"
