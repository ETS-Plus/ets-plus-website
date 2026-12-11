#!/bin/sh
# Renders the share cards with Playwright's headless Chrome; run from store/site/og.
H=$(find ~/.cache/ms-playwright -name chrome-headless-shell -type f | head -1)
for l in fr en; do
  "$H" --no-sandbox --hide-scrollbars --window-size=1200,630 --virtual-time-budget=3000 \
    --allow-file-access-from-files --screenshot="../public/img/og-$l.png" "file://$PWD/card.html?lang=$l" 2>/dev/null
done
