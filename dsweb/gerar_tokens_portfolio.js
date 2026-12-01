// Gera os tokens do DS com a marca do portfólio (usado pela simulação de troca no site).
const E = require('./src/ds-engine.js'), A = require('./dist/ds-assets.json'), fs = require('fs'), path = require('path');
const f = E.exportFiles({ name: 'Érick Jesus', brand: '#17352a', accent: '#c9a227', radius: 8, font: 'portfolio' }, A).files;
const out = path.join(__dirname, 'site', 'assets', 'css', 'ds-tokens.css');
fs.writeFileSync(out, '/* Tokens do Design System com a marca do portfólio. Gerado por gerar_tokens_portfolio.js. Não edite à mão. */\n' + f['tokens.css'].replace(/^\/\* Fontes incluídas[^\n]*\n(@font-face[^\n]*\n)*/, ''))  // o site já carrega as fontes dele;
console.log('ok', path.relative(__dirname, out));
