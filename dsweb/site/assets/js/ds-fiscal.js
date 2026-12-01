#!/usr/bin/env node
/* Fiscal do Prumo: confere se um site segue o design system e REPROVA o que sai do manual.
   Uso:   node design-system/fiscal.cjs <pasta-do-site>
   Opções: --sem-navegador   só a parte que lê os arquivos (o resultado fica INCOMPLETO)
           --json            saída em JSON (para a IA ler)
           --ds <pasta>      onde está o design system (padrão: a pasta deste arquivo)
           --ciclo           modo correção: guarda as tentativas e manda parar quando não há progresso
           --novo-ciclo      zera as tentativas e começa um ciclo novo
   Resultado: APROVADO (0), REPROVADO: a IA corrige e roda de novo (1), INCOMPLETO: falta ferramenta (2),
              PRECISA DE HUMANO (3): sobrou só o que pede decisão de gente, ou o ciclo parou de avançar.
   Quem edita é a IA (ou você). O fiscal só confere: ele não muda nenhum arquivo do site.
   A parte do navegador precisa de: npm i -D playwright axe-core  e  npx playwright install chromium
   Exceções conscientes ficam em prumo-fiscal.json, na pasta do site, sempre com motivo, e aparecem no relatório. */
'use strict';
// ---------- o que é do Prumo ----------
function semComentarios(css) { return css.replace(/\/\*[\s\S]*?\*\//g, m => m.replace(/[^\n]/g, ' ')); }
function classesDoCss(css) {
  const s = new Set();
  for (const r of parseCss(css)) if (r.sel) for (const m of r.sel.matchAll(/\.(-?[_a-zA-Z][\w-]*)/g)) s.add(m[1]);
  return s;
}
function paraPx(v) { const m = String(v).match(/^(-?[\d.]+)(px|rem)?$/); if (!m) return null; return m[2] === 'rem' ? +m[1] * 16 : +m[1]; }
// ---------- leitura de CSS (simples, sem dependências) ----------
function parseCss(src) {
  const css = semComentarios(src), out = [], pilha = [];
  let i = 0, ini = 0;
  const linhaDe = idx => css.slice(0, idx).split('\n').length;
  while (i < css.length) {
    const c = css[i];
    if (c === '{') {
      const cab = css.slice(ini, i).trim();
      if (cab.startsWith('@')) {
        if (/^@(media|supports|layer|container|document|scope)\b/.test(cab)) { pilha.push(cab); i++; ini = i; continue; }
        // bloco opaco (@font-face, @keyframes, @page...): pula inteiro
        let d = 1, j = i + 1; while (j < css.length && d) { if (css[j] === '{') d++; else if (css[j] === '}') d--; j++; }
        out.push({ at: cab, corpo: css.slice(i + 1, j - 1), linha: linhaDe(ini), pilha: pilha.slice() });
        i = j; ini = i; continue;
      }
      let d = 1, j = i + 1; while (j < css.length && d) { if (css[j] === '{') d++; else if (css[j] === '}') d--; j++; }
      out.push({ sel: cab, corpo: css.slice(i + 1, j - 1), linha: linhaDe(ini + (css.slice(ini, i).length - css.slice(ini, i).trimStart().length)), pilha: pilha.slice() });
      i = j; ini = i; continue;
    }
    if (c === '}') { pilha.pop(); i++; ini = i; continue; }
    if (c === ';' && css.slice(ini, i).trim().startsWith('@')) { ini = i + 1; } // @import, @charset
    i++;
  }
  return out;
}
function declaracoes(corpo) {
  const out = [];
  for (const parte of corpo.split(/;(?![^(]*\))/)) {
    const k = parte.indexOf(':'); if (k < 0) continue;
    const prop = parte.slice(0, k).trim().toLowerCase(), val = parte.slice(k + 1).trim();
    if (prop && val && !prop.includes('{')) out.push([prop, val]);
  }
  return out;
}

function fiscalNucleo(E) {
  // ---------- configuração de exceções ----------
  const CFG = E.cfg || {};
  const PROPRIAS = CFG.pecasProprias || {};      // { "pf-*": "motivo" } classes do projeto que o Prumo não tem
  const CORES_PROPRIAS = CFG.coresProprias || {}; // { "--marca-case": "motivo" } cores fora dos tokens
  const EXCECOES = CFG.excecoes || [];             // [{ regra, arquivo?, motivo }]
  const IGNORAR = (CFG.ignorarArquivos || []).map(g => new RegExp('^' + g.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*\*/g, '§').replace(/\*/g, '[^/]*').replace(/§/g, '.*') + '$'));
  const BASE_DS = E.baseCss, TOKENS_DS = E.tokensCss || '', CATALOGO = E.catalogo || { components: [] }, COMPONENTS_JS = E.componentsJs || '';
  const ARQS = E.arquivos.filter(rel => !IGNORAR.some(r => r.test(rel)));
  const HTMLS = ARQS.filter(f => /\.html?$/i.test(f));
  const CSSS = ARQS.filter(f => /\.css$/i.test(f));
  const CLASSES_PRUMO = classesDoCss(BASE_DS);
  for (const c of CATALOGO.components || []) for (const k of c.classes || []) CLASSES_PRUMO.add(k);
  const BLOCOS_PRUMO = new Set([...CLASSES_PRUMO].map(c => c.split(/__|--/)[0]));
  const TOKENS = new Map();
  for (const m of TOKENS_DS.matchAll(/(--[\w-]+)\s*:\s*([^;}]+)/g)) if (!TOKENS.has(m[1])) TOKENS.set(m[1], m[2].trim());
  const ESPACOS = [...TOKENS].filter(([k]) => /^--space-\d+$/.test(k)).map(([k, v]) => [k, paraPx(v)]);
  const ATRIBUTOS_DS = new Set([...(COMPONENTS_JS + BASE_DS).matchAll(/data-ds-[a-z-]+/g)].map(m => m[0]));
  const MARCA_PRUMO = /SPDX-License-Identifier: MIT[\s\S]{0,200}Érick Jesus|Prumo/;



  // ---------- registro de problemas ----------
  const PROBLEMAS = []; // { regra, nivel: 'erro'|'atencao', arquivo, linha, onde, msg, como }
  const REGRAS = {
    'peca-inventada': ['Peça inventada', 'Use uma peça do catálogo (components.json). Se o Prumo não tem a peça, declare em prumo-fiscal.json > pecasProprias com o motivo.'],
    'peca-propria-sem-declarar': ['Peça própria sem declarar', 'Toda classe que não é do Prumo precisa estar em prumo-fiscal.json > pecasProprias, com o motivo. Antes, confira se não existe peça pronta.'],
    'peca-reinventada': ['Parece uma peça que o Prumo já tem', 'Troque pela peça do Prumo com o mesmo papel (veja components.json).'],
    'peca-alterada': ['Peça do Prumo modificada por fora', 'Não mude cor, borda, raio, fonte ou tamanho de uma peça do Prumo. Use a variante certa, ou só posicione a peça (margem, grid).'],
    'peca-mal-montada': ['Peça mal montada', 'Monte como no exemplo da peça (components/<nome>.html): a parte precisa ficar dentro do bloco, e a variante junto da classe base.'],
    'uso-invalido': ['Peça usada fora da regra', 'Veja "quando NÃO usar" da peça em components.json.'],
    'falta-components-js': ['Peça com comportamento sem o components.js', 'Carregue <script src="components.js" defer></script> na página.'],
    'atributo-inventado': ['Atributo data-ds inventado', 'Use só os atributos data-ds-* do components.js.'],
    'cor-solta': ['Cor fora dos tokens', 'Use var(--color-...) do tokens.css. Cor nova de verdade vai em prumo-fiscal.json > coresProprias, com o motivo.'],
    'fonte-solta': ['Fonte fora dos tokens', 'Use var(--font-base) ou var(--font-display).'],
    'fonte-em-px': ['Tamanho de fonte em px', 'Use rem: em px o texto não cresce quando a pessoa aumenta a fonte do celular.'],
    'espaco-solto': ['Espaçamento fora da escala', 'Use var(--space-1) a var(--space-10).'],
    'raio-solto': ['Canto arredondado fora dos tokens', 'Use var(--radius-sm|md|lg|xl|2xl|pill).'],
    'sombra-solta': ['Sombra fora dos tokens', 'Use var(--elevation-0) a var(--elevation-5).'],
    'duracao-solta': ['Duração de animação fora dos tokens', 'Use var(--duration-fast|base|enter...).'],
    'hover-sem-mouse': [':hover fora de @media (hover: hover)', 'No celular o hover "gruda" depois do toque. Coloque a regra dentro de @media (hover: hover) { ... }.'],
    'foco-removido': ['Foco removido', 'Não use outline: none no :focus. Se quiser tirar o anel do clique, use :focus:not(:focus-visible) e mantenha o :focus-visible.'],
    'foco-invisivel': ['Foco invisível no teclado', 'Ao chegar com Tab, o controle precisa mudar de aparência (anel de 3px do Prumo).'],
    'sem-movimento-reduzido': ['Movimento sem opção de reduzir', 'Adicione @media (prefers-reduced-motion: reduce) desligando animações e transições.'],
    'contraste-e-a11y': ['Acessibilidade (axe, WCAG AAA)', 'Corrija o item apontado. Contraste: texto 7:1, texto grande 4,5:1.'],
    'alvo-pequeno': ['Área de toque menor que 44px', 'Use as peças do Prumo (têm 44px) ou aumente a área clicável.'],
    'card-so-no-botao': ['Card que leva a conteúdo, mas só o botão é clicável', 'Use card--link: um único link por card (no título ou no botão) com ::after esticado sobre o card inteiro, card com position:relative, foco visível no card (:focus-within).'],
    'card-so-no-botao': ['Card que leva a conteúdo, mas só o botão é clicável', 'Use card--link: um único link por card (no título ou no botão) com ::after esticado sobre o card inteiro, card com position:relative e foco visível no card (:focus-within).'],
    'clique-sem-reacao': ['Clica e nada acontece', 'Carregue o components.js do Prumo (ou o script do site) e confira se a peça tem o atributo certo. Menu, abas, alternar, copiar e avatar precisam responder ao clique e ao teclado.'],
    'variavel-inexistente': ['Variável de estilo que não existe', 'Defina a variável (ou carregue o tokens.css antes) ou troque pelo token certo do Prumo. Teste o site inteiro como vai pro ar, com todas as pastas juntas.'],
    'fonte-padrao': ['Texto na fonte padrão do navegador', 'Carregue a fonte (tokens.css e a pasta fonts) e use var(--font-base) ou var(--font-display).'],
    'rolagem-lateral': ['Rolagem lateral', 'Nada pode passar da largura da tela. Confira imagens, tabelas e textos longos (min-width: 0, overflow-wrap).'],
    'pagina-basica': ['Falta o básico da página', 'Veja o item apontado (idioma, título, descrição, h1 único, <main>, link "pular para o conteúdo", zoom liberado).'],
    'dark-pattern': ['Possível dark pattern', 'Não pré-marque consentimento e não use urgência falsa. Se a oferta for real, mostre a data verdadeira.'],
    'excecao-sem-motivo': ['Exceção sem motivo', 'Toda exceção em prumo-fiscal.json precisa de um motivo escrito.'],
  };
  // Quem resolve cada tipo: 'ia' corrige sozinha; 'humano' pede decisão de gente (marca, conteúdo, ética, exceção).
  const HUMANO = new Set(['dark-pattern', 'excecao-sem-motivo', 'excecao-alterada', 'peca-reinventada']);
  const quem = regra => HUMANO.has(regra) ? 'humano' : 'ia';
  REGRAS['excecao-alterada'] = ['Exceções mudaram durante o ciclo', 'Só uma pessoa pode criar exceção. Desfaça a mudança no prumo-fiscal.json ou peça o OK de quem decide.'];
  function excecaoCobre(regra, arquivo) {
    return EXCECOES.some(e => e.regra === regra && e.motivo && (!e.arquivo || e.arquivo === arquivo || new RegExp('^' + e.arquivo.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*') + '$').test(arquivo)));
  }
  function add(regra, nivel, arquivo, linha, onde, msg) {
    if (excecaoCobre(regra, arquivo)) return;
    const chave = [regra, arquivo, linha, onde, msg].join('|');
    if (PROBLEMAS.some(p => p.chave === chave)) return;
    if (/^\d+px$/.test(onde || '')) { // mesmo problema em outra largura: junta numa linha só
      const igual = PROBLEMAS.find(p => p.regra === regra && p.arquivo === arquivo && /^\d+px/.test(p.onde || '') && p.msg.replace(/ em \d+px\.$/, '') === msg.replace(/ em \d+px\.$/, ''));
      if (igual) { igual.onde += ', ' + onde; return; }
    }
    PROBLEMAS.push({ chave, regra, nivel, quem: quem(regra), arquivo, linha, onde, msg, como: (REGRAS[regra] || [])[1] || '' });
  }
  for (const e of EXCECOES) if (!e.motivo) add('excecao-sem-motivo', 'erro', 'prumo-fiscal.json', null, e.regra || '?', 'Exceção para "' + (e.regra || '?') + '" sem motivo.');
  for (const [k, v] of Object.entries(PROPRIAS)) if (!v) add('excecao-sem-motivo', 'erro', 'prumo-fiscal.json', null, k, 'Peça própria "' + k + '" sem motivo.');
  for (const [k, v] of Object.entries(CORES_PROPRIAS)) if (!v) add('excecao-sem-motivo', 'erro', 'prumo-fiscal.json', null, k, 'Cor própria "' + k + '" sem motivo.');

  function declarada(cls) {
    return Object.keys(PROPRIAS).some(k => k.endsWith('*') ? cls.startsWith(k.slice(0, -1)) : k === cls);
  }
  const ESTADO = /^(is|has|js)-/;
  function blocoParecido(cls) {
    const partes = cls.toLowerCase().split(/[-_]+/);
    const nomes = ['btn', 'button', 'card', 'modal', 'dialog', 'tabs', 'tab', 'accordion', 'toast', 'badge', 'chip', 'tag', 'alert', 'tooltip', 'dropdown', 'menu', 'navbar', 'breadcrumb', 'pagination', 'stepper', 'avatar', 'drawer', 'toggle', 'switch', 'checkbox', 'radio', 'input', 'field', 'select', 'table', 'banner', 'hero', 'footer', 'header'];
    const achou = nomes.find(n => partes.includes(n));
    return achou && !CLASSES_PRUMO.has(cls) ? achou : null;
  }

  // ---------- 1) CSS do projeto ----------
  const CLASSES_DO_PROJETO = new Map(); // classe -> {arquivo, linha}
  const CSS_PROJETO = []; // { arquivo, css, inline }
  for (const f of CSSS) {
    const css = E.ler(f);
    const nome = f.split('/').pop();
    const ehPrumo = (MARCA_PRUMO.test(css.slice(0, 600)) && /base|prumo/.test(nome)) || (/--color-action-primary-default\s*:/.test(css) && /--space-1\s*:/.test(css) && /token/.test(nome));
    if (ehPrumo) continue;
    CSS_PROJETO.push({ arquivo: f, css });
  }
  for (const f of HTMLS) {
    const html = E.ler(f);
    for (const m of html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)) {
      const antes = html.slice(0, m.index).split('\n').length - 1;
      CSS_PROJETO.push({ arquivo: f, css: '\n'.repeat(antes) + m[1], inline: true });
    }
  }

  const COR_LITERAL = /#[0-9a-f]{3,8}\b|(?<![-\w])(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(|(?<![-\w])(white|black|red|blue|green|yellow|orange|purple|gray|grey|pink|brown|navy|teal|silver|gold)(?![-\w])/i;
  const PROPS_VISUAIS = /^(color|background|background-color|background-image|border|border-(top|right|bottom|left)(-color)?|border-color|border-radius|border-width|box-shadow|font|font-(family|size|weight)|line-height|letter-spacing|padding|padding-(top|right|bottom|left|inline|block)|height|min-height|outline|text-transform|text-decoration)$/;
  let temMovimento = false, temReduzido = false;

  for (const { arquivo, css } of CSS_PROJETO) {
    const regras = parseCss(css);
    for (const r of regras) {
      if (r.at && /^@media[^{]*prefers-reduced-motion/.test(r.at)) temReduzido = true;
      if (r.pilha.some(p => /prefers-reduced-motion/.test(p))) temReduzido = true;
      if (r.at) continue; // @font-face e @keyframes: não confere
      const sel = r.sel, decl = declaracoes(r.corpo), emHover = r.pilha.some(p => /hover\s*:\s*hover/.test(p));
      // classes definidas pelo projeto
      for (const m of sel.matchAll(/\.(-?[_a-zA-Z][\w-]*)/g)) {
        const c = m[1];
        if (CLASSES_PRUMO.has(c) || ESTADO.test(c)) continue;
        if (!CLASSES_DO_PROJETO.has(c)) CLASSES_DO_PROJETO.set(c, { arquivo, linha: r.linha });
      }
      // :hover fora de @media (hover: hover)
      if (/:hover/.test(sel) && !emHover) add('hover-sem-mouse', 'erro', arquivo, r.linha, sel.slice(0, 80), 'Regra com :hover fora de @media (hover: hover).');
      // foco removido
      if (decl.some(([p, v]) => p === 'outline' && /^(none|0)\b/.test(v) || p === 'outline-style' && v === 'none')) {
        if (/:focus(?!-visible)(?!:not)/.test(sel) && !/:not\(:focus-visible\)/.test(sel)) add('foco-removido', 'erro', arquivo, r.linha, sel.slice(0, 80), 'outline: none no :focus.');
      }
      // peça do Prumo alterada por fora: o "sujeito" do seletor (último pedaço) é uma classe do Prumo
      const ultimo = sel.split(/,(?![^(]*\))/).map(s => s.trim().replace(/:(has|not|is|where)\((?:[^()]|\([^()]*\))*\)/g, '').split(/[\s>+~]+/).pop());
      const alvoPrumo = ultimo.map(u => (u.match(/\.(-?[_a-zA-Z][\w-]*)/g) || []).map(x => x.slice(1))).flat().filter(c => CLASSES_PRUMO.has(c));
      if (alvoPrumo.length) {
        const visuais = decl.filter(([p]) => PROPS_VISUAIS.test(p)).map(([p]) => p);
        if (visuais.length) add('peca-alterada', 'erro', arquivo, r.linha, sel.slice(0, 80), 'Muda ' + [...new Set(visuais)].join(', ') + ' de .' + alvoPrumo[0] + '.');
      }
      for (const [p, v0] of decl) {
        const v = v0.replace(/var\([^()]*(\([^()]*\))*[^()]*\)/g, 'VAR'); // ignora fallback dentro de var()
        if (p.startsWith('--')) {
          if (COR_LITERAL.test(v) && !CORES_PROPRIAS[p] && !/^--(space|radius|duration|ease|lift|enter)/.test(p)) add('cor-solta', 'erro', arquivo, r.linha, p, 'Variável nova com cor solta: ' + p + ': ' + v0.slice(0, 40) + '.');
          continue;
        }
        if (/^(color|background|background-color|background-image|border|border-[a-z-]*color|border-(top|right|bottom|left)|outline|outline-color|fill|stroke|text-decoration|text-decoration-color|caret-color|accent-color|column-rule)$/.test(p) && COR_LITERAL.test(v) && !/url\(/.test(v))
          add('cor-solta', 'erro', arquivo, r.linha, sel.slice(0, 60), p + ': ' + v0.slice(0, 50));
        if ((p === 'font-family' || p === 'font') && /["']|\b(arial|helvetica|roboto|inter|georgia|times|serif|sans-serif|monospace|system-ui)\b/i.test(v) && !/^VAR/.test(v) && !/^(inherit|initial)$/.test(v))
          add('fonte-solta', 'erro', arquivo, r.linha, sel.slice(0, 60), p + ': ' + v0.slice(0, 50));
        if ((p === 'font-size' || p === 'font') && /\b\d+(\.\d+)?px\b/.test(v))
          add('fonte-em-px', 'erro', arquivo, r.linha, sel.slice(0, 60), p + ': ' + v0.slice(0, 40));
        if (/^(margin|padding|gap|row-gap|column-gap)(-(top|right|bottom|left|inline|block)(-start|-end)?)?$/.test(p)) {
          const soltos = (v.match(/-?\d*\.?\d+(px|rem)\b/g) || []).filter(x => { const n = Math.abs(paraPx(x)); return n > 2; });
          if (soltos.length && !/calc\(/.test(v)) {
            const sug = soltos.map(x => { const n = Math.abs(paraPx(x)); const t = ESPACOS.slice().sort((a, b) => Math.abs(a[1] - n) - Math.abs(b[1] - n))[0]; return t ? x + ' → var(' + t[0] + ')' : x; });
            add('espaco-solto', 'erro', arquivo, r.linha, sel.slice(0, 60), p + ': ' + v0.slice(0, 40) + (sug.length ? ' (troque ' + sug.join(', ') + ')' : ''));
          }
        }
        if (/^border(-[a-z]+)*-radius$/.test(p) && /\d(px|rem|em)\b/.test(v) && !/^(0|50%|999px|9999px)$/.test(v))
          add('raio-solto', 'erro', arquivo, r.linha, sel.slice(0, 60), p + ': ' + v0.slice(0, 40));
        if (p === 'box-shadow' && !/^(none|VAR|inset VAR)/.test(v) && /\dpx/.test(v) && !/^0 0 0 \d+px VAR$/.test(v))
          add('sombra-solta', 'atencao', arquivo, r.linha, sel.slice(0, 60), p + ': ' + v0.slice(0, 50));
        if (/^(transition|animation)(-duration)?$/.test(p) && /\b\d*\.?\d+m?s\b/.test(v) && !/\b0m?s\b/.test(v)) {
          add('duracao-solta', 'atencao', arquivo, r.linha, sel.slice(0, 60), p + ': ' + v0.slice(0, 50));
        }
        if (/^(transition|animation)/.test(p) && !/^(none|0s?)$/.test(v)) temMovimento = true;
        if (p === 'scroll-behavior' && v === 'smooth') temMovimento = true;
      }
    }
  }
  if (temMovimento && !temReduzido) add('sem-movimento-reduzido', 'erro', CSS_PROJETO[0] ? CSS_PROJETO[0].arquivo : '-', null, '', 'O CSS do projeto tem animação ou transição e nenhum @media (prefers-reduced-motion: reduce).');

  // classes próprias definidas no CSS
  for (const [c, { arquivo, linha }] of CLASSES_DO_PROJETO) {
    const parece = blocoParecido(c);
    if (!declarada(c)) add('peca-propria-sem-declarar', 'erro', arquivo, linha, '.' + c, 'A classe .' + c + ' não é do Prumo e não está declarada.' + (parece ? ' Ela parece um(a) "' + parece + '": confira a peça pronta do Prumo.' : ''));
    else if (parece && !PROPRIAS[c]) add('peca-reinventada', 'atencao', arquivo, linha, '.' + c, 'A classe .' + c + ' parece um(a) "' + parece + '", que o Prumo já tem.');
  }

  // ---------- 2) HTML (sem navegador) ----------
  for (const f of HTMLS) {
    const html = E.ler(f);
    const linhaDe = i => html.slice(0, i).split('\n').length;
    for (const m of html.matchAll(/\sclass\s*=\s*("([^"]*)"|'([^']*)')/gi)) {
      for (const c of (m[2] || m[3] || '').split(/\s+/).filter(Boolean)) {
        if (CLASSES_PRUMO.has(c) || ESTADO.test(c) || CLASSES_DO_PROJETO.has(c) || declarada(c)) continue;
        if (/[{}$<'"+]/.test(c)) continue; // trecho de modelo (template) ou de código
        add('peca-inventada', 'erro', f, linhaDe(m.index), '.' + c, 'A classe .' + c + ' não existe no Prumo nem no CSS do site.');
      }
    }
    for (const m of html.matchAll(/\sstyle\s*=\s*("([^"]*)"|'([^']*)')/gi)) {
      const v = m[2] || m[3] || '';
      const vs = v.replace(/var\([^)]*\)/g, '');
      if (COR_LITERAL.test(vs)) {
        if (/^\s*background(-image)?\s*:\s*(linear|radial|conic)-gradient\([^;]*\)\s*;?\s*$/i.test(vs)) add('cor-solta', 'atencao', f, linhaDe(m.index), 'style=""', 'Arte em degradê com cor solta (troque por imagem real ou tokens): ' + v.slice(0, 60));
        else add('cor-solta', 'erro', f, linhaDe(m.index), 'style=""', 'Cor solta no atributo style: ' + v.slice(0, 60));
      }
      if (/font-size\s*:\s*\d+px/.test(v)) add('fonte-em-px', 'erro', f, linhaDe(m.index), 'style=""', v.slice(0, 60));
    }
    for (const m of html.matchAll(/\s(data-ds-[a-z-]+)/g)) {
      if (ATRIBUTOS_DS.size && !ATRIBUTOS_DS.has(m[1])) add('atributo-inventado', 'erro', f, linhaDe(m.index), m[1], 'O atributo ' + m[1] + ' não existe no components.js.');
    }
    const vp = html.match(/<meta[^>]+name=["']viewport["'][^>]*>/i);
    if (vp && /user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0)?\b/i.test(vp[0])) add('pagina-basica', 'erro', f, linhaDe(vp.index), 'viewport', 'O zoom está bloqueado na tag viewport.');
    if (!/<meta[^>]+name=["']description["']/i.test(html) && !/http-equiv=["']refresh/i.test(html)) add('pagina-basica', 'atencao', f, null, 'description', 'Falta <meta name="description"> (o texto que aparece no Google e no WhatsApp).');
  }

  return { PROBLEMAS, add, REGRAS, quem, CLASSES_PRUMO, CATALOGO, PROPRIAS, CORES_PROPRIAS, EXCECOES, CSS_PROJETO, HTMLS, ARQS };
}

function cli() {
  const fs = require('fs');
  const path = require('path');
  const http = require('http');

  // ---------- argumentos ----------
  const argv = process.argv.slice(2);
  const flag = n => argv.includes(n);
  const opt = n => { const i = argv.indexOf(n); return i >= 0 ? argv[i + 1] : null; };
  const SITE = path.resolve(argv.find((a, i) => !a.startsWith('--') && argv[i - 1] !== '--ds') || '.');
  const DS = path.resolve(opt('--ds') || __dirname);
  const JSON_OUT = flag('--json');
  const SEM_NAV = flag('--sem-navegador');
  const CICLO = flag('--ciclo') || flag('--novo-ciclo');
  const MAX_TENTATIVAS = 5;
  const LARGURAS = [320, 390, 768, 1280];

  function lerSe(p) { try { return fs.readFileSync(p, 'utf8'); } catch (e) { return null; } }
  function sair(msg) { console.error(msg); process.exit(2); }

  if (!fs.existsSync(SITE) || !fs.statSync(SITE).isDirectory()) sair('Pasta do site não encontrada: ' + SITE);
  const BASE_DS = lerSe(path.join(DS, 'base.css'));
  if (!BASE_DS) sair('Não achei o base.css do Prumo em ' + DS + '. Rode o fiscal de dentro da pasta design-system ou use --ds <pasta>.');
  const TOKENS_DS = lerSe(path.join(DS, 'tokens.css')) || '';
  const CATALOGO = JSON.parse(lerSe(path.join(DS, 'components.json')) || '{"components":[]}');
  const COMPONENTS_JS = lerSe(path.join(DS, 'components.js')) || '';
  const CFG_PATH = path.join(SITE, 'prumo-fiscal.json');
  let CFG = {};
  if (fs.existsSync(CFG_PATH)) { try { CFG = JSON.parse(fs.readFileSync(CFG_PATH, 'utf8')); } catch (e) { sair('prumo-fiscal.json com erro de JSON: ' + e.message); } }

  // ---------- coleta dos arquivos ----------
  function andar(dir, base = dir, lista = []) {
    for (const n of fs.readdirSync(dir)) {
      if (n === 'node_modules' || n === '.git' || n === 'design-system' || n.startsWith('_backup') || n === '.wrangler') continue;
      const p = path.join(dir, n), rel = path.relative(base, p).split(path.sep).join('/');
      const st = fs.statSync(p);
      if (st.isDirectory()) andar(p, base, lista); else lista.push(rel);
    }
    return lista;
  }

  const N = fiscalNucleo({ baseCss: BASE_DS, tokensCss: TOKENS_DS, catalogo: CATALOGO, componentsJs: COMPONENTS_JS, cfg: CFG, arquivos: andar(SITE), ler: f => fs.readFileSync(path.join(SITE, f), 'utf8') });
  const { PROBLEMAS, add, REGRAS, CLASSES_PRUMO, PROPRIAS, CORES_PROPRIAS, EXCECOES, CSS_PROJETO, HTMLS, ARQS } = N;
  if (!HTMLS.length) sair('Nenhuma página .html encontrada em ' + SITE);
  // ---------- 3) navegador ----------
  async function navegador() {
    let chromium, axeSrc;
    try { ({ chromium } = require('playwright')); } catch (e) { return 'Não achei o Playwright. Instale com: npm i -D playwright axe-core  e  npx playwright install chromium'; }
    try { axeSrc = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8'); } catch (e) {
      const local = ARQS.find(f => /axe(\.min)?\.js$/.test(f)); if (local) axeSrc = fs.readFileSync(path.join(SITE, local), 'utf8');
    }
    if (!axeSrc) return 'Não achei o axe-core. Instale com: npm i -D axe-core';
    // servidor local: aceita caminhos "/assets/..." como no site publicado
    const tipos = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.woff2': 'font/woff2', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
    const srv = http.createServer((req, res) => {
      let p = decodeURIComponent(req.url.split('?')[0]);
      let f = path.join(SITE, p);
      if (!f.startsWith(SITE)) { res.writeHead(403); return res.end(); }
      try { if (fs.statSync(f).isDirectory()) f = path.join(f, 'index.html'); } catch (e) { if (fs.existsSync(f + '.html')) f += '.html'; }
      fs.readFile(f, (err, buf) => { if (err) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': tipos[path.extname(f).toLowerCase()] || 'application/octet-stream' }); res.end(buf); });
    });
    await new Promise(r => srv.listen(0, '127.0.0.1', r));
    const BASE = 'http://127.0.0.1:' + srv.address().port + '/';
    const browser = await chromium.launch(process.env.PRUMO_CHROMIUM ? { executablePath: process.env.PRUMO_CHROMIUM } : {});
    const prumoInfo = { classes: [...CLASSES_PRUMO], blocos: [...new Set((CATALOGO.components || []).flatMap(c => (c.classes || []).map(k => k.split(/__|--/)[0])))] };
    try {
      for (const f of HTMLS) {
        for (const largura of LARGURAS) {
          const page = await browser.newPage({ viewport: { width: largura, height: 900 }, reducedMotion: 'reduce' });
          await page.route(u => !String(u).startsWith(BASE), r => r.abort());
          try { await page.goto(BASE + f, { waitUntil: 'load', timeout: 15000 }); } catch (e) { add('pagina-basica', 'erro', f, null, 'abrir', 'A página não abriu: ' + e.message.split('\n')[0]); await page.close(); break; }
          await page.evaluate(() => document.querySelectorAll('[data-ds-reveal]').forEach(e => e.classList.add('is-visible')));
          await page.waitForTimeout(200);
          const rol = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
          if (rol > 0) add('rolagem-lateral', 'erro', f, null, largura + 'px', 'A página passa ' + rol + 'px da largura da tela em ' + largura + 'px.');
          if (largura === LARGURAS[LARGURAS.length - 1]) {
            // estilo quebrado: variável de estilo que não existe na página (sem valor reserva) e texto caindo na fonte padrão do navegador
            const quebra = await page.evaluate(() => {
              const faltam = new Map();
              const ver = (regras) => { for (const r of regras) {
                if (r.cssRules && !r.selectorText) { try { ver(r.cssRules); } catch (e) {} continue; }
                if (!r.selectorText || !r.style) continue;
                const usados = [...r.style.cssText.matchAll(/var\(\s*(--[\w-]+)\s*\)/g)].map(m => m[1]);
                if (!usados.length) continue;
                let el; try { el = document.querySelector(r.selectorText.replace(/::?(before|after|placeholder|marker|selection|hover|focus-visible|focus-within|focus|active|visited)\b/g, '')); } catch (e) { continue; }
                if (!el) continue;
                const cs = getComputedStyle(el);
                for (const v of usados) if (!cs.getPropertyValue(v).trim() && !faltam.has(v)) faltam.set(v, r.selectorText.slice(0, 80));
              } };
              for (const sh of document.styleSheets) { try { ver(sh.cssRules); } catch (e) {} }
              const fontes = [...document.querySelectorAll('h1,h2,p,a,button,nav')].filter(e => e.getBoundingClientRect().width && /^"?(Times New Roman|Times|serif)"?$/i.test(getComputedStyle(e).fontFamily.split(',')[0].trim())).slice(0, 3).map(e => e.tagName.toLowerCase() + (e.className ? '.' + String(e.className).split(' ')[0] : ''));
              return { faltam: [...faltam].slice(0, 8), fontes };
            });
            for (const [v, sel] of quebra.faltam) add('variavel-inexistente', 'erro', f, null, v, 'A regra "' + sel + '" usa ' + v + ', que não existe nesta página. O estilo some (cor, fonte ou espaço caem no padrão do navegador).');
            if (quebra.fontes.length) add('fonte-padrao', 'erro', f, null, 'fonte', 'Texto na fonte padrão do navegador (Times): ' + quebra.fontes.join(', ') + '. Falta carregar a fonte ou a variável dela.');
          }
          const pequenos = await page.evaluate(() => {
            const sel = 'a[href],button,input:not([type=hidden]),select,textarea,summary,[role=button],[role=tab],[role=link],[tabindex]:not([tabindex="-1"])';
            return [...document.querySelectorAll(sel)].filter(e => {
              const cs = getComputedStyle(e); if (cs.visibility === 'hidden' || cs.display === 'none') return false;
              let r = e.getBoundingClientRect(); if (!r.width || !r.height) return false;
              if (e.closest('[aria-hidden="true"],[inert]')) return false;
              const af = getComputedStyle(e, '::after'); // link "esticado": o ::after cobre o cartão
              if (af.position === 'absolute' && af.content !== 'none') { let a = e.parentElement; while (a && getComputedStyle(a).position === 'static') a = a.parentElement; if (a) r = a.getBoundingClientRect(); }
              if (e.tagName === 'INPUT' && /checkbox|radio/.test(e.type) && e.labels && [...e.labels].some(l => { const b = l.getBoundingClientRect(); return b.height >= 44 || l.contains(e); })) return false;
              if (e.tagName === 'A' && e.closest('p,li,td,dd,figcaption,blockquote') && !e.className) return false; // link em texto ou lista simples: exceção da WCAG 2.5.5
              return r.width < 43.5 || r.height < 43.5;
            }).slice(0, 15).map(e => { const r = e.getBoundingClientRect(); return e.tagName.toLowerCase() + (e.className && typeof e.className === 'string' ? '.' + e.className.trim().split(/\s+/)[0] : '') + ' "' + (e.textContent || e.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 30) + '" (' + Math.round(r.width) + '×' + Math.round(r.height) + ')'; });
          });
          for (const p of pequenos) add('alvo-pequeno', 'erro', f, null, largura + 'px', p);
          if (largura === 390 || largura === 1280) {
            await page.addScriptTag({ content: axeSrc });
            const viol = await page.evaluate(async () => (await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag2aaa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] })).violations.map(v => ({ id: v.id, help: v.help, nodes: v.nodes.slice(0, 3).map(n => n.target.join(' ')) })));
            for (const v of viol) add('contraste-e-a11y', 'erro', f, null, v.id, v.help + ' → ' + v.nodes.join(' | '));
            // tema escuro, se a página oferece
            const escuro = await page.evaluate(() => { const t = document.documentElement.getAttribute('data-theme'); return t === 'dark' || t === 'auto'; });
            if (escuro && largura === 390) {
              await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' }); await page.waitForTimeout(100);
              const v2 = await page.evaluate(async () => (await window.axe.run(document, { runOnly: ['wcag2aaa', 'wcag2aa'] })).violations.map(v => ({ id: v.id, help: v.help, nodes: v.nodes.slice(0, 3).map(n => n.target.join(' ')) })));
              for (const v of v2) add('contraste-e-a11y', 'erro', f, null, v.id + ' (escuro)', v.help + ' → ' + v.nodes.join(' | '));
              await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });
            }
          }
          if (largura === 390) {
            // estrutura, uso e básico da página
            const r = await page.evaluate(info => {
              const P = new Set(info.classes), B = new Set(info.blocos), out = [];
              const desc = e => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (e.classList.length ? '.' + [...e.classList].slice(0, 2).join('.') : '');
              for (const e of document.querySelectorAll('[class]')) {
                for (const c of e.classList) {
                  if (!P.has(c)) continue;
                  const el = c.indexOf('__'), md = c.indexOf('--');
                  if (el > 0) { const b = c.slice(0, el); if (B.has(b) && !e.closest('.' + b + ',[class*="' + b + '--"]')) out.push(['peca-mal-montada', desc(e), 'A parte .' + c + ' está fora do bloco .' + b + '.']); }
                  else if (md > 0) { const b = c.slice(0, md); if (B.has(b) && !e.classList.contains(b)) out.push(['peca-mal-montada', desc(e), 'A variante .' + c + ' precisa vir junto de .' + b + ' (class="' + b + ' ' + c + '").']); }
                }
              }
              for (const [cls, nome] of [['btn--primary', 'primary'], ['btn--cta', 'cta']]) {
                const grupos = new Map();
                document.querySelectorAll('.' + cls).forEach(e => { if (!e.getClientRects().length) return; const g = e.closest('section,header,form,dialog,footer,aside,article,[role=tabpanel]') || document.body; grupos.set(g, (grupos.get(g) || 0) + 1); });
                for (const [g, n] of grupos) if (n > 1) out.push(['uso-invalido', desc(g), n + ' botões ' + nome + ' visíveis na mesma seção. Deixe só a ação principal em destaque e as outras como secondary.']);
              }
              if (document.querySelector('[data-ds-nav-toggle],[data-ds-tabs],[data-ds-menu],[data-ds-copy],[data-ds-otp],[data-ds-qty],[data-ds-calendar],[data-ds-cookie],[data-ds-password],[data-ds-range],[data-ds-dropzone],[data-ds-table],[data-ds-suggest],[data-ds-remember],[data-ds-back],[data-ds-open],[data-ds-celebrate],[data-ds-chat],[data-ds-notifs],[data-ds-compare],[data-ds-spotlight],[data-ds-segmented],form[data-ds-validate]') && !window.DS)
                out.push(['falta-components-js', 'página', 'A página usa peças com comportamento (data-ds-*) mas o components.js não carregou.']);
              const h = document.documentElement;
              if (!h.lang) out.push(['pagina-basica', 'html', 'Falta o idioma: <html lang="pt-BR">.']);
              if (!document.title.trim()) out.push(['pagina-basica', 'title', 'Falta o <title>.']);
              const h1 = [...document.querySelectorAll('h1')].filter(x => x.getClientRects().length || x.classList.contains('sr-only'));
              if (h1.length !== 1) out.push(['pagina-basica', 'h1', 'A página tem ' + h1.length + ' h1. Deve ter exatamente um.']);
              if (!document.querySelector('main,[role=main]')) out.push(['pagina-basica', 'main', 'Falta a área principal <main>.']);
              const foco = [...document.querySelectorAll('a[href],button,input,select,textarea,[tabindex]:not([tabindex="-1"])')].find(x => !x.disabled);
              if (document.querySelectorAll('a[href],button').length > 8 && !(foco && foco.tagName === 'A' && /^#/.test(foco.getAttribute('href') || ''))) out.push(['pagina-basica', 'skip-link', 'O primeiro item do Tab deve ser "Pular para o conteúdo" (a.skip-link).']);
              for (const cb of document.querySelectorAll('input[type=checkbox][checked]')) {
                const t = ((cb.labels && cb.labels[0] && cb.labels[0].textContent) || cb.closest('label,div,li')?.textContent || '').toLowerCase();
                if (/newsletter|novidades|ofertas|promo|marketing|e-?mails?|whats|aceito|concordo|parceiros|receber|seguro|garantia/.test(t)) out.push(['dark-pattern', desc(cb), 'Caixa de consentimento já marcada: "' + t.trim().replace(/\s+/g, ' ').slice(0, 60) + '".']);
              }
              const txt = document.body.innerText;
              const urg = txt.match(/(só hoje|últimas? \d+ (unidades|vagas)|restam (apenas )?\d+|oferta (acaba|termina) em|apenas \d+ (em estoque|disponíveis)|\d+ pessoas (estão )?(vendo|olhando))/i);
              if (urg) out.push(['dark-pattern', 'texto', 'Urgência ou escassez: "' + urg[0] + '". Só pode se for verdade e verificável.']);
              if (/não,? (obrigad[oa],? )?(eu )?(prefiro|quero) (pagar mais|perder|continuar sem)/i.test(txt)) out.push(['dark-pattern', 'texto', 'Botão que envergonha quem recusa (confirmshaming).']);
              return out;
            }, prumoInfo);
            for (const [regra, onde, msg] of r) add(regra, regra === 'dark-pattern' && onde === 'texto' ? 'atencao' : 'erro', f, null, onde, msg);
            // foco visível: percorre os primeiros controles com Tab
            await page.evaluate(() => {
              const vis = c => !/rgba\([^)]*,\s*0\)|transparent/.test(c);
              const fundo = e => { let p = e; while (p) { const c = getComputedStyle(p).backgroundColor; if (vis(c)) return c; p = p.parentElement; } return 'rgb(255, 255, 255)'; };
              const sh = (v, e) => v === 'none' ? 'none' : v.split(/,(?![^(]*\))/).filter(x => vis(x) && !/^\s*(rgba?\([^)]*\)\s*)?0px 0px 0px 0px/.test(x) && !(e && x.trim().startsWith(fundo(e.parentElement || e)))).join(',') || 'none';
              const ol = t => t.outlineStyle !== 'none' && parseFloat(t.outlineWidth) > 0 && vis(t.outlineColor) ? t.outlineStyle + t.outlineWidth + t.outlineColor : 'none';
              window.__fiscalSig = e => { document.getAnimations().forEach(a => { try { a.finish(); } catch (x) {} });
                const s = getComputedStyle(e), a = getComputedStyle(e, '::after'), b = getComputedStyle(e, '::before');
                let anc = '', p = e.parentElement, k = 0; while (p && k++ < 3) { const t = getComputedStyle(p); anc += ol(t) + sh(t.boxShadow) + t.backgroundColor + '/'; p = p.parentElement; }
                return [ol(s), sh(s.boxShadow, e), s.backgroundColor, s.borderColor, s.color, s.textDecorationLine, ol(a) + sh(a.boxShadow) + a.backgroundColor + a.borderColor, ol(b) + sh(b.boxShadow) + b.backgroundColor, anc].join('|'); };
            });
            const semFoco = await page.evaluate(async () => {
              const ctrls = [...document.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]):not([type=hidden]),select,textarea,summary,[tabindex="0"]')].filter(e => e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden').slice(0, 40);
              const prop = window.__fiscalSig;
              return ctrls.map(e => ({ e, antes: prop(e) })).map(o => ({ ...o, sel: o.e.tagName.toLowerCase() + (o.e.className && typeof o.e.className === 'string' ? '.' + o.e.className.trim().split(/\s+/)[0] : '') + ' "' + (o.e.textContent || o.e.getAttribute('aria-label') || o.e.name || '').trim().replace(/\s+/g, ' ').slice(0, 30) + '"' })).map(o => { o.e.setAttribute('data-fiscal-foco', ''); return { sel: o.sel, antes: o.antes }; });
            });
            const marcados = await page.$$('[data-fiscal-foco]');
            for (let k = 0; k < marcados.length; k++) {
              await page.keyboard.press('Tab'); // garante modalidade de teclado para :focus-visible
              await marcados[k].focus();
              const depois = await marcados[k].evaluate(e => document.activeElement !== e ? null : window.__fiscalSig(e));
              if (depois !== null && depois === semFoco[k].antes) add('foco-invisivel', 'erro', f, null, semFoco[k].sel, 'Nada muda ao chegar com Tab.');
            }
          }
          if (largura === LARGURAS[LARGURAS.length - 1]) {
            // card que leva a um conteúdo: o card inteiro deve ser clicável (um link só, esticado com ::after), não só o botão
            const cardsMeio = await page.evaluate(() => {
              const out = [];
              document.querySelectorAll('article,li,div').forEach(c => {
                const cls = String(c.className || ''); if (!/(^|\s)[\w-]*card(\s|$)/.test(cls) || c.closest('a')) return;
                const links = [...new Set([...c.querySelectorAll('a[href]')].map(a => a.getAttribute('href')))];
                if (links.length !== 1 || c.querySelector('button,input,select,textarea,form,[role=status],[role=alert]')) return;
                const r = c.getBoundingClientRect(); if (r.width < 120 || r.height < 80 || r.bottom < 0) return;
                c.scrollIntoView({ block: 'center' }); const b = c.getBoundingClientRect();
                const T = Math.max(b.top, 0) + 14, B = Math.min(b.bottom, innerHeight) - 14;
                const pts = [[b.left + 14, T], [b.right - 14, B]];
                const ok = pts.every(([x, y]) => { const e = document.elementFromPoint(x, y); return e && (e.closest('a[href]') || (c.contains(e) === false)); });
                if (!ok) out.push(c.tagName.toLowerCase() + '.' + cls.trim().split(/\s+/)[0]);
              });
              return [...new Set(out)].slice(0, 10);
            });
            for (const sel of cardsMeio) add('card-so-no-botao', 'erro', f, null, sel, 'O card ' + sel + ' leva a um conteúdo, mas só o link/botão é clicável. Deixe o card inteiro clicável (card--link do Prumo: link principal com ::after esticado).');
            // "clica e nada acontece": peças que prometem reagir (menu, abas, alternar, avatar, data-ds-*) precisam mudar algo na página
            const alvos = await page.evaluate(() => {
              const sel = '[aria-expanded],[aria-pressed],[role=tab],summary,.avatar-toy,button[data-ds-password],[data-ds-copy],[data-ds-nav-toggle],.icon-btn[aria-controls]';
              let i = 0; return [...document.querySelectorAll(sel)].filter(e => { const r = e.getBoundingClientRect(); return r.width && r.height && !e.disabled && !e.closest('[aria-hidden="true"],[inert]'); }).slice(0, 40).map(e => { e.setAttribute('data-fiscal-clique', i); return { i: i++, sel: e.tagName.toLowerCase() + (e.className ? '.' + String(e.className).trim().split(/\s+/)[0] : '') + ' "' + (e.getAttribute('aria-label') || e.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 30) + '"' }; });
            });
            for (const a of alvos) {
              const el = await page.$('[data-fiscal-clique="' + a.i + '"]'); if (!el) continue;
              await page.evaluate(() => { window.__fm = 0; window.__fo && window.__fo.disconnect(); window.__fo = new MutationObserver(r => { window.__fm += r.filter(x => !(x.type === 'attributes' && /^data-fiscal/.test(x.attributeName))).length; }); window.__fo.observe(document.documentElement, { subtree: true, childList: true, attributes: true, characterData: true }); });
              const url = page.url();
              try { await el.click({ timeout: 1500 }); } catch (e) { continue; }
              await page.waitForTimeout(250);
              if (page.url() !== url) break;
              const m = await page.evaluate(() => window.__fm).catch(() => 1);
              if (!m) add('clique-sem-reacao', 'erro', f, null, a.sel, 'Clicar em ' + a.sel + ' não muda nada na página. Falta o comportamento (components.js do Prumo ou o script do site).');
              await page.keyboard.press('Escape').catch(() => {});
            }
          }
          await page.close();
        }
      }
    } finally { await browser.close(); srv.close(); }
    return null;
  }

  // ---------- relatório ----------
  const NAO_CHECA = [
    'Se o texto está claro, correto e no tom certo.',
    'Se a peça escolhida é a melhor para aquela tarefa (só se ela está bem montada).',
    'A experiência real com leitor de tela e com teclado no fluxo inteiro (ele confere o foco e a estrutura, não a jornada).',
    'Dark patterns sutis: só pega os óbvios (caixa de consentimento marcada, urgência e escassez escritas, botão que envergonha).',
    'Se fotos e ícones fazem sentido e se o texto alternativo descreve bem a imagem.',
    'Desempenho (velocidade), testes com pessoas reais e os itens de documentação da Definição de pronto.',
  ];
  (async () => {
    let aviso = null;
    if (!SEM_NAV) { try { aviso = await navegador(); } catch (e) { aviso = 'A parte do navegador falhou: ' + e.message.split('\n')[0]; } }
    else aviso = 'Rodado com --sem-navegador: contraste, toque, foco e rolagem não foram conferidos.';
    // ciclo de correção: guarda as tentativas na pasta do site e decide quando parar
    let ciclo = null;
    if (CICLO) {
      const dir = path.join(SITE, '.prumo-fiscal'), hp = path.join(dir, 'ciclo.json');
      const cfgTxt = lerSe(CFG_PATH) || '';
      let h = flag('--novo-ciclo') ? null : (() => { try { return JSON.parse(fs.readFileSync(hp, 'utf8')); } catch (e) { return null; } })();
      if (!h) h = { inicio: new Date().toISOString(), cfg: cfgTxt, tentativas: [] };
      if (h.cfg !== cfgTxt) add('excecao-alterada', 'erro', 'prumo-fiscal.json', null, '', 'O prumo-fiscal.json mudou depois que o ciclo começou. Exceção nova só com OK de uma pessoa.');
      const chaves = PROBLEMAS.filter(p => p.nivel === 'erro').map(p => p.regra + '|' + p.arquivo + '|' + p.msg);
      const ant = h.tentativas[h.tentativas.length - 1];
      h.tentativas.push({ n: h.tentativas.length + 1, quando: new Date().toISOString(), erros: chaves.length, chaves });
      const n = h.tentativas.length, motivos = [];
      if (h.parado && chaves.length) motivos.push('o ciclo já tinha sido parado (' + h.parado + '). Uma pessoa decide e, se quiser continuar, roda com --novo-ciclo');
      else if (chaves.length) {
        if (n >= MAX_TENTATIVAS) motivos.push('chegou a ' + MAX_TENTATIVAS + ' tentativas sem aprovar');
        if (ant && chaves.length >= ant.erros) motivos.push('esta tentativa não reduziu os erros (' + ant.erros + ' → ' + chaves.length + ')');
        const antes = new Set(h.tentativas.slice(0, -2).flatMap(t => t.chaves)), ultima = new Set(ant ? ant.chaves : []);
        const voltaram = chaves.filter(c => antes.has(c) && !ultima.has(c));
        if (voltaram.length) motivos.push(voltaram.length + ' erro(s) que já tinham sido corrigidos voltaram');
      }
      if (motivos.length && !h.parado) h.parado = motivos.join('; ');
      ciclo = { tentativa: n, maximo: MAX_TENTATIVAS, historico: h.tentativas.map(t => t.erros), parar: motivos };
      try { fs.mkdirSync(dir, { recursive: true }); if (!chaves.length && !aviso) fs.rmSync(hp, { force: true }); else fs.writeFileSync(hp, JSON.stringify(h, null, 1)); } catch (e) {}
    }
    const erros = PROBLEMAS.filter(p => p.nivel === 'erro'), atencao = PROBLEMAS.filter(p => p.nivel === 'atencao');
    const errosIa = erros.filter(p => p.quem === 'ia'), errosHumano = erros.filter(p => p.quem === 'humano');
    const status = !erros.length ? (aviso ? 'INCOMPLETO' : 'APROVADO')
      : (!errosIa.length || (ciclo && ciclo.parar.length)) ? 'PRECISA DE HUMANO' : 'REPROVADO';
    const declaradas = { pecasProprias: Object.keys(PROPRIAS).length, coresProprias: Object.keys(CORES_PROPRIAS).length, excecoes: EXCECOES.length };
    const PROXIMO = {
      'APROVADO': 'Pode seguir para a prévia e o OK de quem decide.',
      'REPROVADO': 'IA: corrija cada erro com quem = "ia", sem criar exceção, e rode o fiscal de novo com --ciclo.',
      'PRECISA DE HUMANO': 'IA: pare de tentar. Entregue à pessoa um relatório curto: o que foi corrigido, o que sobrou e por quê, e a decisão que ela precisa tomar.',
      'INCOMPLETO': 'Instale o que falta (veja o aviso) e rode de novo.',
    };
    if (JSON_OUT) {
      console.log(JSON.stringify({ status, proximoPasso: PROXIMO[status], paginas: HTMLS.length, resumo: { erros: erros.length, iaCorrige: errosIa.length, precisaDeHumano: errosHumano.length, atencao: atencao.length }, ciclo, erros: erros.map(({ chave, ...p }) => p), atencao: atencao.map(({ chave, ...p }) => p), aviso, declaradas, naoChecado: NAO_CHECA }, null, 2));
    } else {
      const L = [];
      L.push('', 'Fiscal do Prumo: ' + status, '='.repeat(22 + status.length), '');
      L.push(HTMLS.length + ' página(s), ' + CSS_PROJETO.length + ' CSS do projeto, ' + LARGURAS.join('/') + ' px. ' + erros.length + ' erro(s), ' + atencao.length + ' ponto(s) de atenção.');
      if (aviso) L.push('', '! ' + aviso);
      if (erros.length) L.push('A IA corrige sozinha: ' + errosIa.length + '. Pede decisão de uma pessoa: ' + errosHumano.length + '.');
      if (ciclo) L.push('Ciclo: tentativa ' + ciclo.tentativa + ' de ' + ciclo.maximo + ' (erros por tentativa: ' + ciclo.historico.join(' → ') + ').' + (ciclo.parar.length ? ' PARAR: ' + ciclo.parar.join('; ') + '.' : ''));
      const porRegra = {};
      for (const p of [...erros, ...atencao]) (porRegra[p.regra] = porRegra[p.regra] || []).push(p);
      for (const [regra, lista] of Object.entries(porRegra)) {
        const [titulo, como] = REGRAS[regra] || [regra, ''];
        L.push('', (lista[0].nivel === 'erro' ? '✗ ' : '△ ') + titulo + ' (' + lista.length + ')' + (lista[0].quem === 'humano' ? ' [decisão de uma pessoa]' : ' [a IA corrige]'), '  Como corrigir: ' + como);
        for (const p of lista.slice(0, 25)) L.push('  - ' + (p.nivel !== lista[0].nivel ? '(' + (p.nivel === 'erro' ? 'erro' : 'atenção') + ') ' : '') + p.arquivo + (p.linha ? ':' + p.linha : '') + (p.onde ? ' [' + p.onde + ']' : '') + ': ' + p.msg);
        if (lista.length > 25) L.push('  ... e mais ' + (lista.length - 25) + '.');
      }
      if (declaradas.pecasProprias + declaradas.coresProprias + declaradas.excecoes) {
        L.push('', 'Exceções declaradas em prumo-fiscal.json (confira se fazem sentido):');
        for (const [k, v] of Object.entries(PROPRIAS)) L.push('  - peça própria ' + k + ': ' + v);
        for (const [k, v] of Object.entries(CORES_PROPRIAS)) L.push('  - cor própria ' + k + ': ' + v);
        for (const e of EXCECOES) L.push('  - regra ' + e.regra + (e.arquivo ? ' em ' + e.arquivo : '') + ': ' + (e.motivo || '(sem motivo)'));
      }
      L.push('', 'O fiscal NÃO consegue checar (confira com gente):'); for (const n of NAO_CHECA) L.push('  - ' + n);
      L.push('', 'Próximo passo: ' + PROXIMO[status], '');
      console.log(L.join('\n'));
    }
    // exitCode em vez de exit: deixa o Node terminar de escrever a saída (num pipe, o JSON grande chegava cortado)
    process.exitCode = { 'APROVADO': 0, 'REPROVADO': 1, 'INCOMPLETO': 2, 'PRECISA DE HUMANO': 3 }[status];
  })();

}

if (typeof module !== 'undefined' && typeof require !== 'undefined' && require.main === module) cli();
else if (typeof module !== 'undefined') module.exports = { fiscalNucleo, parseCss };
else if (typeof window !== 'undefined') window.PrumoFiscal = { fiscalNucleo: fiscalNucleo, parseCss: parseCss };
