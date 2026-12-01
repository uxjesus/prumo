#!/usr/bin/env bash
# Copia o motor de um build do Prumo (pasta prumo/ do site) para motor/.
# Uso: ferramentas/montar-motor.sh <pasta prumo/ do build> <versao>
set -euo pipefail
SRC="$1"; VER="$2"; DIR="$(cd "$(dirname "$0")/.." && pwd)"
# guarda a versão que está saindo (versão -> commit) para quem precisar instalar uma versão antiga
node -e "const fs=require('fs'),f='$DIR/versoes.json',h=fs.existsSync(f)?JSON.parse(fs.readFileSync(f)):{};const v=require('$DIR/prumo.json').versao;const sha=require('child_process').execSync('git -C $DIR rev-parse HEAD').toString().trim();if(v&&v!=='0.0.0'&&v!=='$VER')h[v]=sha;fs.writeFileSync(f,JSON.stringify(h,null,2)+'\\n')"
cp "$SRC/assets/js/ds-engine.js" "$SRC/assets/js/ds-assets.js" "$DIR/motor/"
rm -f "$DIR/motor/fonts/"*; cp "$SRC/assets/fonts/"* "$DIR/motor/fonts/"
node -e "const f='$DIR/prumo.json';const j=require(f);j.versao='$VER';j.data=new Date().toISOString().slice(0,10);require('fs').writeFileSync(f,JSON.stringify(j,null,2)+'\n')"
echo "motor/ atualizado para $VER. Agora: escreva a versão no MUDANCAS.md, faça o commit \"Prumo $VER\" e o push do main."
