#!/bin/sh
# Draai dit na elke wijziging in js/ of style.css, vóór het publiceren.
# Elk bestand krijgt in index.html een code die bij de inhoud hoort. Zo gebruikt een gsm nooit oud en nieuw door elkaar.
cd "$(dirname "$0")" || exit 1
for f in style.css js/*.js; do
  v=$(sha256sum "$f" | cut -c1-8)
  sed -i -E "s#\"$f(\?v=[0-9a-f]*)?\"#\"$f?v=$v\"#" index.html
done
