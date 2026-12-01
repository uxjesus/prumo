#!/usr/bin/env bash
# Copia o motor de um build do Prumo (pasta prumo/ do site) para motor/.
# Uso: ferramentas/montar-motor.sh <pasta prumo/ do build> <versao>
set -euo pipefail
SRC="$1"; VER="$2"; DIR="$(cd "$(dirname "$0")/.." && pwd)"
cp "$SRC/assets/js/ds-engine.js" "$SRC/assets/js/ds-assets.js" "$DIR/motor/"
rm -f "$DIR/motor/fonts/"*; cp "$SRC/assets/fonts/"* "$DIR/motor/fonts/"
node -e "const f='$DIR/prumo.json';const j=require(f);j.versao='$VER';j.data=new Date().toISOString().slice(0,10);require('fs').writeFileSync(f,JSON.stringify(j,null,2)+'\n')"
echo "motor/ atualizado para $VER"
