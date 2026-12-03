/* SPDX-License-Identifier: MIT
   Copyright (c) 2026 Érick Jesus — Prumo, design system aberto e pronto para IA · erickjesus.com/design-system */
/* ds-engine.js — motor do editor do Design System (sem dependencias, roda no navegador e no Node).
   Entrada: poucas escolhas (cor da marca, destaque, raio, fonte). Saida: tokens que SEMPRE passam em AAA
   (texto 7:1, controles 3:1) + pacote para IA. Se a escolha falha, ajusta para o valor mais proximo que passa e avisa. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.DSEngine = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var WHITE = '#ffffff', BLACK = '#000000';

  // ---------- cor ----------
  function norm(h) {
    h = String(h || '').trim().toLowerCase();
    if (/^#[0-9a-f]{3}$/.test(h)) h = '#' + h[1] + h[1] + h[2] + h[2] + h[3] + h[3];
    return /^#[0-9a-f]{6}$/.test(h) ? h : null;
  }
  function rgb(h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
  function hex(c) { return '#' + c.map(function (v) { v = Math.max(0, Math.min(255, Math.round(v))); return (v < 16 ? '0' : '') + v.toString(16); }).join(''); }
  function mix(a, b, t) { var x = rgb(a), y = rgb(b); return hex([0, 1, 2].map(function (i) { return x[i] + (y[i] - x[i]) * t; })); }
  function lum(h) {
    var c = rgb(h).map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  function contrast(a, b) { var x = lum(a), y = lum(b); if (x < y) { var t = x; x = y; y = t; } return (x + 0.05) / (y + 0.05); }
  function hsl2hex(h, s, l) {
    h = ((h % 360) + 360) % 360; var c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = l - c / 2, r, g, b;
    if (h < 60) { r = c; g = x; b = 0; } else if (h < 120) { r = x; g = c; b = 0; } else if (h < 180) { r = 0; g = c; b = x; }
    else if (h < 240) { r = 0; g = x; b = c; } else if (h < 300) { r = x; g = 0; b = c; } else { r = c; g = 0; b = x; }
    return hex([(r + m) * 255, (g + m) * 255, (b + m) * 255]);
  }
  function hex2hsl(h) {
    var c = rgb(h).map(function (v) { return v / 255; }), mx = Math.max.apply(null, c), mn = Math.min.apply(null, c), l = (mx + mn) / 2, s = 0, hh = 0, d = mx - mn;
    if (d) { s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); hh = mx === c[0] ? (c[1] - c[2]) / d + (c[1] < c[2] ? 6 : 0) : mx === c[1] ? (c[2] - c[0]) / d + 2 : (c[0] - c[1]) / d + 4; hh *= 60; }
    return [hh, s, l];
  }
  // tom suave "analogo" (como o site de referencia): mesma familia de cor, saturacao reduzida, luminosidade alvo
  function tint(base, dh, sf, l) { var x = hex2hsl(base); return hsl2hex(x[0] + dh, Math.min(1, x[1] * sf), l); }
  // maior t em [0,1] tal que pred(mix(a,b,t)) continua verdadeiro (pred monotona: verdadeira em t=0)
  function maxT(a, b, pred) {
    if (!pred(a)) return -1;
    var lo = 0, hi = 1;
    if (pred(b)) return 1;
    for (var i = 0; i < 24; i++) { var mid = (lo + hi) / 2; if (pred(mix(a, b, mid))) lo = mid; else hi = mid; }
    return lo;
  }

  // ---------- fixos (ja medidos no sistema de referencia) ----------
  var TAGS = { sun: '#ffd84d', lilac: '#c9b3ff', mint: '#7de2a6', sky: '#8ed2ff', amber: '#ffc24d', lime: '#c6f26b', peach: '#ffb870', lemon: '#f5e663', aqua: '#9ee7f2', coral: '#ffae94', rose: '#ffb3d1', teal: '#8fe3d0' };
  var FONTS = {
    system: { label: 'Sistema (mais rápida, sem download)', stack: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif', link: null },
    archivo: { label: 'Archivo', stack: '"Archivo", system-ui, sans-serif', link: 'https://fonts.google.com/specimen/Archivo' , files: [['Archivo', 'archivo-latin-wght-normal.woff2', '100 900', 'archivo']] },
    inter: { label: 'Inter (a mais comum em sites de IA)', stack: '"Inter", system-ui, sans-serif', link: 'https://fonts.google.com/specimen/Inter' , files: [['Inter', 'inter-latin-wght-normal.woff2', '100 900', 'inter']] },
    editorial: { label: 'Editorial (títulos com serifa, sem download)', stack: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif', display: '"Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif', link: null },
    atkinson: { label: 'Atkinson Hyperlegible (feita para baixa visão)', stack: '"Atkinson Hyperlegible", system-ui, sans-serif', link: 'https://fonts.google.com/specimen/Atkinson+Hyperlegible' , files: [['Atkinson Hyperlegible', 'atkinson-hyperlegible-latin-400-normal.woff2', '400', 'atkinson-hyperlegible'], ['Atkinson Hyperlegible', 'atkinson-hyperlegible-latin-700-normal.woff2', '700', 'atkinson-hyperlegible']] },
    leitura: { label: 'Leitura (Atkinson Hyperlegible no texto, Archivo nos títulos)', stack: '"Atkinson Hyperlegible", system-ui, sans-serif', display: '"Archivo", system-ui, sans-serif', displayWeight: 800, link: 'https://fonts.google.com/specimen/Atkinson+Hyperlegible e https://fonts.google.com/specimen/Archivo', files: [['Atkinson Hyperlegible', 'atkinson-hyperlegible-latin-400-normal.woff2', '400', 'atkinson-hyperlegible'], ['Atkinson Hyperlegible', 'atkinson-hyperlegible-latin-700-normal.woff2', '700', 'atkinson-hyperlegible'], ['Archivo', 'archivo-latin-wght-normal.woff2', '100 900', 'archivo']] },
    portfolio: { label: 'Portfólio (Archivo no texto, Bricolage Grotesque nos títulos)', stack: '"Archivo", system-ui, sans-serif', display: '"Bricolage Grotesque", "Archivo", system-ui, sans-serif', displayWeight: 800, link: 'https://fonts.google.com/specimen/Archivo e https://fonts.google.com/specimen/Bricolage+Grotesque' , files: [['Archivo', 'archivo-latin-wght-normal.woff2', '100 900', 'archivo'], ['Bricolage Grotesque', 'bricolage-grotesque-latin-wght-normal.woff2', '200 800', 'bricolage-grotesque']] }
  };
  var FEEDBACK = { success: 145, info: 212, warning: 32, error: 2 };
  // v0.7: elevação no padrão do Material 3 (sombra-chave + sombra-ambiente), com alfa levemente menor
  var SHADOWS = { sm: '0 1px 2px rgb(0 0 0 / 0.28), 0 1px 3px 1px rgb(0 0 0 / 0.14)', md: '0 1px 3px rgb(0 0 0 / 0.28), 0 4px 8px 3px rgb(0 0 0 / 0.14)', lg: '0 4px 4px rgb(0 0 0 / 0.28), 0 8px 12px 6px rgb(0 0 0 / 0.14)' };
  var ELEVATION = { 'elevation-0': 'none', 'elevation-1': SHADOWS.sm, 'elevation-2': '0 1px 2px rgb(0 0 0 / 0.28), 0 2px 6px 2px rgb(0 0 0 / 0.14)', 'elevation-3': SHADOWS.md, 'elevation-4': '0 2px 3px rgb(0 0 0 / 0.28), 0 6px 10px 4px rgb(0 0 0 / 0.14)', 'elevation-5': SHADOWS.lg };
  // v0.7: camadas de estado (opacidade do véu na cor do conteúdo) e molas do Material 3 Expressive
  var STATE = { 'state-hover': '0.08', 'state-focus': '0.1', 'state-press': '0.1', 'state-drag': '0.16' };
  var SPRING = { 'spring-fast': 'linear(0, 0.2 4%, 0.6 12%, 0.9 22%, 1.04 33%, 1.05 41%, 1.02 55%, 1 72%, 1)', 'spring-default': 'linear(0, 0.12 5%, 0.45 14%, 0.78 25%, 0.97 37%, 1.03 47%, 1.03 58%, 1.01 72%, 1)', 'duration-spring-fast': '350ms', 'duration-spring': '500ms', 'ease-emphasized': 'cubic-bezier(0.3, 0, 0, 1)' };
  // v0.4.1: movimento do site de referencia. pressionar 80ms, soltar 160ms, entrada 480ms, elevacao 4px, curva de saida (.2,.7,.2,1)
  var MOTION = { 'duration-press': '80ms', 'duration-fast': '0.15s', 'duration-release': '160ms', 'duration-base': '0.25s', 'duration-enter': '480ms', ease: 'cubic-bezier(0.2, 0, 0, 1)', 'ease-out': 'cubic-bezier(0.2, 0.7, 0.2, 1)', lift: '-4px', 'enter-distance': '16px' };
  var DEFAULTS = { name: 'Meu design system', brand: '#17352a', accent: '#c9a227', radius: 8, font: 'system', bg: 'branco' };
  // v0.4.3: fundo da página. Cartões e campos continuam brancos por cima.
  var BGS = { branco: 'Branco', suave: 'Creme suave (puxado do destaque)', marca: 'Tom claro da marca' };


  // ---------- v0.8: modo escuro (mesmos nomes de token, só valores) ----------
  // Inspirado no tema escuro do app Rulekeeper (feito com o Prumo v0.5). Tudo é recalculado a partir da marca
  // e só sai se passar: texto 7:1 em todas as superfícies, borda de controle e foco 3:1.
  function deriveDark(primary, accent, onHi) {
    var ph = hex2hsl(primary), H = ph[0], S = ph[1], ah = hex2hsl(accent);
    function surf(l) { return hsl2hex(H, Math.min(S, 0.5) * 0.9, l); }
    var page = surf(0.07), dflt = surf(0.105), subtle = surf(0.14), muted = surf(0.19);
    var accentSubtle = hsl2hex(ah[0], Math.min(ah[1], 0.6) * 0.75, 0.15);
    var SURF = [page, dflt, subtle, muted, accentSubtle];
    function okAll(c, min, list) { return (list || SURF).every(function (x) { return contrast(c, x) >= min; }); }
    // sobe a luminosidade (mantendo matiz) até passar em todas as superfícies
    function lift(h, s, from, min, list) { for (var l = from; l <= 0.99; l += 0.005) { var c = hsl2hex(h, s, l); if (okAll(c, min, list)) return c; } return '#ffffff'; }
    var ink = lift(H, Math.min(S, 0.6) * 0.45, 0.93, 7.05);
    // texto de apoio: o mais escuro (menos brilho) que ainda passa 7:1 em todas as superfícies
    var textMuted = lift(H, Math.min(S, 0.5) * 0.35, 0.70, 7.05);
    // ação: tom claro da marca; o texto sobre ela é o tom escuro da marca (7:1 nos dois sentidos)
    var onAction = hsl2hex(H, Math.min(1, S), 0.10);
    var action = null, hover = null, l;
    for (l = 0.72; l <= 0.97; l += 0.005) { var c1 = hsl2hex(H, Math.max(0.55, S), l); if (okAll(c1, 7.05) && contrast(onAction, c1) >= 7.05) { action = c1; break; } }
    if (!action) { action = lift(H, 0.3, 0.8, 7.05); onAction = '#000000'; }
    var al = hex2hsl(action)[2];
    for (l = al + 0.06; l <= 0.985; l += 0.005) { var c2 = hsl2hex(H + 4, Math.max(0.55, S), l); if (okAll(c2, 7.05) && contrast(onAction, c2) >= 7.05 && c2 !== action) { hover = c2; break; } }
    if (!hover) hover = mix(action, WHITE, 0.35);
    var error = lift(4, 1, 0.80, 7.05);
    var borderDecor = hsl2hex(H, Math.min(S, 0.5) * 0.45, 0.24);
    // borda de controle: a mais escura que ainda dá 3:1 em todas as superfícies
    var borderControl = lift(H, Math.min(S, 0.5) * 0.25, 0.40, 3.05);
    // destaque: só decoração, clareado até 3:1 nas superfícies (para ser visto)
    var accentDeco = lift(ah[0], Math.min(ah[1], 0.75), Math.max(ah[2], 0.5), 3.05);
    var t = {
      'text.default': ink, 'text.on-highlight': onHi, 'text.on-tint': ink, 'text.muted': textMuted, 'text.on-dark': onAction, 'text.error': error, 'text.link-hover': hover,
      'surface.default': dflt, 'surface.subtle': subtle, 'surface.muted': muted, 'surface.accent-subtle': accentSubtle,
      'action.primary.default': action, 'action.primary.hover': hover,
      'border.decorative': borderDecor, 'border.control': borderControl, 'accent.decoration': accentDeco, 'highlight.sun': TAGS.sun
    };
    Object.keys(FEEDBACK).forEach(function (k) {
      var h = FEEDBACK[k], fs = hsl2hex(h, 0.45, 0.15);
      var list = [fs, dflt, page];
      t['feedback.' + k + '.text'] = lift(h, 0.85, 0.72, 7.05, list.concat([subtle, muted]));
      t['feedback.' + k + '.surface'] = fs;
      t['feedback.' + k + '.border'] = lift(h, 0.6, 0.35, 3.05, list);
    });
    t['surface.page'] = page;
    // faixa da marca no escuro: tom escuro e saturado da marca, com o texto claro 7:1 e o destaque amarelo 3:1
    var bS = Math.min(Math.max(S, 0.35), 0.7), brandS = null, brandH = null;
    for (l = 0.24; l >= 0.08; l -= 0.005) { var b1 = hsl2hex(H, bS, l); if (contrast(ink, b1) >= 7.05 && contrast(TAGS.sun, b1) >= 3.05 && contrast(borderControl, b1) >= 1) { brandS = b1; break; } }
    if (!brandS) brandS = surf(0.12);
    var bl0 = hex2hsl(brandS)[2];
    for (l = bl0 + 0.05; l > bl0; l -= 0.005) { var b2 = hsl2hex(H, bS, l); if (contrast(ink, b2) >= 7.05) { brandH = b2; break; } }
    t['surface.brand'] = brandS; t['surface.brand-hover'] = brandH || brandS; t['text.on-brand'] = ink;
    return t;
  }

  // ---------- derivacao ----------
  function derive(input) {
    var inp = Object.assign({}, DEFAULTS, input || {}), notes = [];
    var brand = norm(inp.brand), accent = norm(inp.accent);
    if (!brand) { notes.push({ level: 'erro', text: 'Cor da marca invalida; usei a padrão.' }); brand = DEFAULTS.brand; }
    if (!accent) { notes.push({ level: 'erro', text: 'Cor de destaque invalida; usei a padrão.' }); accent = DEFAULTS.accent; }
    var radius = Math.max(0, Math.min(24, Math.round(Number(inp.radius))));
    if (isNaN(radius)) radius = DEFAULTS.radius;
    var font = FONTS[inp.font] ? inp.font : 'system';

    // 1) marca precisa sustentar texto branco (7:1) e texto dela sobre branco
    var primary = brand;
    if (contrast(primary, WHITE) < 7.4) {
            var fixed = mix(primary, BLACK, Math.min(1, (function () { var lo = 0, hi = 1; for (var i = 0; i < 24; i++) { var m = (lo + hi) / 2; if (contrast(mix(primary, BLACK, m), WHITE) >= 7.4) hi = m; else lo = m; } return hi; })()));
      notes.push({ level: 'ajuste', text: 'A cor da marca ' + brand + ' tinha ' + contrast(brand, WHITE).toFixed(2) + ':1 com texto branco (meta 7:1, mais margem para as superfícies). Escureci para ' + fixed + '.' });
      primary = fixed;
    }
    // 2) hover: mais claro se der (mantendo 7:1 com branco), senao mais escuro
    // v0.4.1: clareia mantendo matiz e saturacao (fica "vivo" como #2b6248 no site, em vez de acinzentado), ate o limite de 7.1:1 com branco
    var ph = hex2hsl(primary), hover = null;
    for (var hl = Math.min(0.9, ph[2] + 0.2); hl > ph[2] + 0.04; hl -= 0.0025) { var hc = hsl2hex(ph[0] - 6, ph[1], hl); if (contrast(hc, WHITE) >= 7.1) { hover = hc; break; } }
    if (!hover) hover = mix(primary, BLACK, 0.22);
    // 3) superficies e texto de apoio (v0.4.1: tons analogos calibrados no site: muted #e8efea, creme #f7f3ea, destaque suave #f0e4be)
    var muted = tint(primary, -21, 0.45, 0.924), subtle = tint(accent, -4, 0.66, 0.943), accentSubtle = tint(accent, 0, 0.93, 0.843);
    [['muted', function () { return muted; }, function (v) { muted = v; }], ['subtle', function () { return subtle; }, function (v) { subtle = v; }], ['accentSubtle', function () { return accentSubtle; }, function (v) { accentSubtle = v; }]].forEach(function (s) {
      var guard = 0; while (contrast(primary, s[1]()) < 7.02 && guard++ < 80) s[2](mix(s[1](), WHITE, 0.2));
    });
    // texto neutro: quase preto com um toque da marca (a cor da marca fica para ações e destaques, nao para parágrafos)
    var ink = contrast(primary, WHITE) >= 12 ? primary : mix(primary, BLACK, 0.8);
    var textMuted = (function () {
      var surfaces = [WHITE, subtle, muted];
      var t2 = maxT(ink, WHITE, function (c) { return surfaces.every(function (s) { return contrast(c, s) >= 7.05; }); });
      return mix(ink, WHITE, Math.max(0, Math.min(t2, 0.32)));
    })();
    // 3b) texto sobre tags e destaque: escurece a marca ate dar 7:1 em TODAS as cores de tag
    var tagBgs = Object.keys(TAGS).map(function (k) { return TAGS[k]; });
    var onHi = primary;
    if (!tagBgs.every(function (b) { return contrast(onHi, b) >= 7.05; })) {
      var lo = 0, hi = 1; for (var q = 0; q < 24; q++) { var md = (lo + hi) / 2; if (tagBgs.every(function (b) { return contrast(mix(primary, BLACK, md), b) >= 7.05; })) hi = md; else lo = md; }
      onHi = mix(primary, BLACK, hi);
    }
    // 4) bordas
    // v0.4.1: bordas na mesma familia do site (#dce3dd decorativa, #829b86 controle); controle = o mais claro que ainda da 3:1
    var borderDecor = tint(primary, -29, 0.28, 0.876), borderControl = null;
    for (var bl = 0.75; bl > 0.05; bl -= 0.0025) { var bc = tint(primary, -29, 0.28, bl); if (contrast(bc, WHITE) >= 3.0 && contrast(bc, muted) >= 3.0 && contrast(bc, subtle) >= 3.0) { borderControl = bc; break; } }
    if (!borderControl) borderControl = mix(primary, WHITE, Math.max(0, maxT(primary, WHITE, function (c) { return contrast(c, WHITE) >= 3.05; })));
    // 5) erro: vermelho com 7:1 em branco e nas superficies
    var error = null;
    for (var l = 0.5; l >= 0.12; l -= 0.01) {
      var c = hsl2hex(2, 0.72, l);
      if ([WHITE, subtle, muted].every(function (s) { return contrast(c, s) >= 7.1; })) { error = c; break; }
    }
    // 5b) feedback (sucesso, info, aviso, erro): texto 7:1 na superficie e no branco; borda 3:1
    var fb = {};
    Object.keys(FEEDBACK).forEach(function (k) {
      var h = FEEDBACK[k], surf = hsl2hex(h, 0.65, 0.95), tx = null, bd = null, ll, cc;
      for (ll = 0.40; ll >= 0.08; ll -= 0.01) { cc = hsl2hex(h, 0.8, ll); if (contrast(cc, WHITE) >= 7.1 && contrast(cc, surf) >= 7.1) { tx = cc; break; } }
      for (ll = 0.6; ll >= 0.1; ll -= 0.01) { cc = hsl2hex(h, 0.65, ll); if (contrast(cc, WHITE) >= 3.1 && contrast(cc, surf) >= 3.1) { bd = cc; break; } }
      fb['feedback.' + k + '.text'] = tx; fb['feedback.' + k + '.surface'] = surf; fb['feedback.' + k + '.border'] = bd;
    });
    // 6) destaque e decoracao (nunca texto)
    var tokens = {
      'text.default': ink, 'text.on-highlight': onHi, 'text.on-tint': onHi, 'text.muted': textMuted, 'text.on-dark': WHITE, 'text.error': error, 'text.link-hover': hover,
      'surface.default': WHITE, 'surface.subtle': subtle, 'surface.muted': muted, 'surface.accent-subtle': accentSubtle,
      'action.primary.default': primary, 'action.primary.hover': hover,
      'border.decorative': borderDecor, 'border.control': borderControl, 'accent.decoration': accent, 'highlight.sun': TAGS.sun
    };
    Object.keys(fb).forEach(function (k) { tokens[k] = fb[k]; });
    // 7) fundo da página (v0.4.3): clareia até todo texto e borda de controle passarem por cima dele
    var bg = BGS[inp.bg] ? inp.bg : 'branco', page = { branco: WHITE, suave: subtle, marca: muted }[bg], pg = 0;
    function pageOk(c) { return contrast(ink, c) >= 7.05 && contrast(textMuted, c) >= 7.05 && contrast(error, c) >= 7.05 && contrast(primary, c) >= 7.05 && contrast(borderControl, c) >= 3.0; }
    while (!pageOk(page) && pg++ < 40) page = mix(page, WHITE, 0.15);
    if (!pageOk(page)) page = WHITE;
    tokens['surface.page'] = page;
    // o hover (texto de link ao passar o mouse) também precisa de 7:1 sobre esse fundo: escurece só o necessário
    if (contrast(hover, page) < 7.05) {
      var h2 = null;
      for (var hl2 = hex2hsl(hover)[2]; hl2 > 0.02; hl2 -= 0.0025) { var hc2 = hsl2hex(ph[0] - 6, ph[1], hl2); if (contrast(hc2, WHITE) >= 7.1 && contrast(hc2, page) >= 7.05) { h2 = hc2; break; } }
      hover = h2 || mix(hover, BLACK, 0.2); tokens['action.primary.hover'] = hover; tokens['text.link-hover'] = hover;
    }
    // v0.8: faixa da marca (cabeçalho, rodapé, capa, banner). No claro é a própria ação; no escuro vira um tom escuro da marca.
    tokens['surface.brand'] = tokens['action.primary.default']; tokens['surface.brand-hover'] = tokens['action.primary.hover']; tokens['text.on-brand'] = WHITE;
    if (contrast(accent, WHITE) < 4.5) notes.push({ level: 'info', text: 'A cor de destaque ' + accent + ' tem ' + contrast(accent, WHITE).toFixed(2) + ':1 sobre branco. Tudo bem: ela é só decoração, nunca texto nem fundo de texto.' });
    var out = { input: { name: String(inp.name || DEFAULTS.name).slice(0, 60), brand: brand, accent: accent, radius: radius, font: font, bg: bg }, tokens: tokens, notes: notes,
      radius: { sm: Math.max(0, Math.round(radius / 2)), md: radius, lg: Math.round(radius * 1.625), xl: Math.min(34, Math.round(radius * 2.625)), '2xl': Math.min(40, Math.round(radius * 3.25)), pill: 999 },
      button: radius === 0 ? 0 : (radius <= 4 ? radius : 999) }; // v0.6: raios em proporção Fibonacci (8, 13, 21 no padrão)
    out.dark = deriveDark(primary, accent, onHi);
    out.report = report(out);
    out.reportDark = report({ tokens: out.dark }, true);
    return out;
  }

  // ---------- validacao: pares texto/fundo ----------
  var RULES = [
    ['text.default', 'surface.default', 7], ['text.default', 'surface.subtle', 7], ['text.default', 'surface.muted', 7], ['text.default', 'surface.accent-subtle', 7],
    ['text.muted', 'surface.default', 7], ['text.muted', 'surface.subtle', 7], ['text.muted', 'surface.muted', 7],
    ['text.on-dark', 'action.primary.default', 7], ['text.on-dark', 'action.primary.hover', 7], ['text.link-hover', 'surface.default', 7],
    ['text.error', 'surface.default', 7], ['text.error', 'surface.subtle', 7], ['text.error', 'surface.muted', 7],
    ['text.default', 'surface.page', 7], ['text.muted', 'surface.page', 7], ['text.error', 'surface.page', 7], ['action.primary.default', 'surface.page', 7], ['text.link-hover', 'surface.page', 7], ['border.control', 'surface.page', 3],
    ['border.control', 'surface.default', 3], ['highlight.sun', 'action.primary.default', 3], ['text.on-highlight', 'highlight.sun', 7],
    ['text.on-brand', 'surface.brand', 7], ['text.on-brand', 'surface.brand-hover', 7], ['highlight.sun', 'surface.brand', 3], ['text.on-tint', 'surface.muted', 7], ['text.on-tint', 'surface.accent-subtle', 7], ['action.primary.default', 'surface.default', 7], ['text.default', 'surface.page', 7]
  ];
  Object.keys(FEEDBACK).forEach(function (k) {
    var p = 'feedback.' + k + '.';
    RULES.push([p + 'text', 'surface.default', 7], [p + 'text', p + 'surface', 7], [p + 'border', 'surface.default', 3], [p + 'border', p + 'surface', 3]);
  });
  // No escuro a ação é clara, então o destaque amarelo ao lado dela não tem 3:1 (os dois são claros).
  // O botão de destaque continua identificado pelo texto (7:1 sobre ele), o que a WCAG 1.4.11 aceita; mede-se então o destaque contra a superfície.
  function report(d, dark) {
    var rules = dark ? RULES.map(function (r) { return r[0] === 'highlight.sun' && r[1] === 'action.primary.default' ? ['highlight.sun', 'surface.default', 3] : r; }) : RULES;
    var rows = rules.map(function (r) {
      var ratio = contrast(d.tokens[r[0]], d.tokens[r[1]]);
      return { fg: r[0], bg: r[1], ratio: Math.round(ratio * 100) / 100, min: r[2], ok: ratio >= r[2] };
    });
    Object.keys(TAGS).forEach(function (k) {
      var ratio = contrast(d.tokens['text.on-highlight'], TAGS[k]);
      rows.push({ fg: 'text.on-highlight', bg: 'tag.' + k, ratio: Math.round(ratio * 100) / 100, min: 7, ok: ratio >= 7 });
    });
    return { rows: rows, failures: rows.filter(function (r) { return !r.ok; }), allPass: rows.every(function (r) { return r.ok; }) };
  }

  // ---------- saidas ----------
  function colorToken(h) { var c = rgb(h).map(function (v) { return Math.round(v / 255 * 10000) / 10000; }); return { colorSpace: 'srgb', components: c, hex: h }; }
  function tokensJson(d, A) {
    var tree = { $description: d.input.name + ' - tokens no formato DTCG 2025.10. Use color.intent.* e color.tag.*; nunca valores soltos.' };
    var intent = {}, desc = A.intentDescriptions;
    Object.keys(d.tokens).forEach(function (k) {
      var parts = k.split('.'), node = intent;
      for (var i = 0; i < parts.length - 1; i++) node = node[parts[i]] = node[parts[i]] || {};
      var ratios = {}; RULES.forEach(function (r) { if (r[0] === k) ratios[r[1]] = Math.round(contrast(d.tokens[k], d.tokens[r[1]]) * 100) / 100; });
      var t = { $type: 'color', $value: colorToken(d.tokens[k]), $description: desc[k] };
      if (Object.keys(ratios).length) t.$extensions = { 'com.dsedit.contrast': ratios };
      if (d.dark && d.dark[k]) { t.$extensions = t.$extensions || {}; t.$extensions['com.prumo.modes'] = { dark: colorToken(d.dark[k]) }; }
      node[parts[parts.length - 1]] = t;
    });
    var tag = {}; Object.keys(TAGS).forEach(function (k) { tag[k] = { $type: 'color', $value: colorToken(TAGS[k]), $description: 'Fundo de rótulo. Texto sempre text.on-highlight (7:1 ou mais).' }; });
    tree.color = { intent: intent, tag: tag };
    tree.space = {}; [4, 8, 12, 16, 24, 32, 48, 64, 96, 128].forEach(function (v, i) { tree.space[i + 1] = { $type: 'dimension', $value: { value: v, unit: 'px' } }; });
    tree.radius = {}; Object.keys(d.radius).forEach(function (k) { tree.radius[k] = { $type: 'dimension', $value: { value: d.radius[k], unit: 'px' } }; });
    tree.shadow = { sm: { $type: 'shadow', $value: { color: { colorSpace: 'srgb', components: [0, 0, 0], alpha: 0.12 }, offsetX: { value: 0, unit: 'px' }, offsetY: { value: 1, unit: 'px' }, blur: { value: 2, unit: 'px' }, spread: { value: 0, unit: 'px' } } },
      md: { $type: 'shadow', $value: { color: { colorSpace: 'srgb', components: [0, 0, 0], alpha: 0.16 }, offsetX: { value: 0, unit: 'px' }, offsetY: { value: 6, unit: 'px' }, blur: { value: 16, unit: 'px' }, spread: { value: 0, unit: 'px' } } },
      lg: { $type: 'shadow', $value: { color: { colorSpace: 'srgb', components: [0, 0, 0], alpha: 0.22 }, offsetX: { value: 0, unit: 'px' }, offsetY: { value: 16, unit: 'px' }, blur: { value: 40, unit: 'px' }, spread: { value: 0, unit: 'px' } } } };
    tree.duration = { press: { $type: 'duration', $value: { value: 80, unit: 'ms' }, $description: 'Pressionar (botão, card).' }, fast: { $type: 'duration', $value: { value: 150, unit: 'ms' } }, release: { $type: 'duration', $value: { value: 160, unit: 'ms' }, $description: 'Soltar depois de pressionar.' }, base: { $type: 'duration', $value: { value: 250, unit: 'ms' } }, enter: { $type: 'duration', $value: { value: 480, unit: 'ms' }, $description: 'Entrada de seção ao rolar. Desligada com prefers-reduced-motion.' } };
    tree.easing = { standard: { $type: 'cubicBezier', $value: [0.2, 0, 0, 1] }, out: { $type: 'cubicBezier', $value: [0.2, 0.7, 0.2, 1], $description: 'Saída suave: soltar, elevar, entrar.' } };
    tree.motion = { lift: { $type: 'dimension', $value: { value: -4, unit: 'px' }, $description: 'Elevação de card em hover.' }, 'enter-distance': { $type: 'dimension', $value: { value: 16, unit: 'px' } } };
    tree.font = { family: { base: { $type: 'fontFamily', $value: FONTS[d.input.font].stack.replace(/"/g, '').split(/,\s*/) }, display: { $type: 'fontFamily', $value: (FONTS[d.input.font].display || FONTS[d.input.font].stack).replace(/"/g, '').split(/,\s*/) } } };
    return JSON.stringify(tree, null, 2) + '\n';
  }
  // v0.4.2: arquivos de fonte que vão no pacote (woff2 + licença OFL de cada família)
  function fontInfo(d) { var f = FONTS[(d.input && d.input.font) || 'system'] || FONTS.system; return f.files || []; }
  function fontFiles(d) {
    var out = [], seen = {};
    fontInfo(d).forEach(function (f) { out.push('fonts/' + f[1]); if (!seen[f[3]]) { seen[f[3]] = 1; out.push('fonts/OFL-' + f[3] + '.txt'); } });
    return out;
  }
  function fontFaceCss(d) {
    return fontInfo(d).map(function (f) { return '@font-face{font-family:"' + f[0] + '";src:url("fonts/' + f[1] + '") format("woff2");font-weight:' + f[2] + ';font-style:normal;font-display:swap}'; }).join('\n');
  }
  function tokensCss(d) {
    var ff = fontFaceCss(d), l = ff ? ['/* Fontes incluídas no pacote (pasta fonts/, licença SIL OFL 1.1) */', ff, ':root{'] : [':root{'];
    Object.keys(d.tokens).forEach(function (k) { l.push('  --color-' + k.replace(/\./g, '-') + ': ' + d.tokens[k] + ';'); });
    Object.keys(TAGS).forEach(function (k) { l.push('  --color-tag-' + k + ': ' + TAGS[k] + ';'); });
    [4, 8, 12, 16, 24, 32, 48, 64, 96, 128].forEach(function (v, i) { l.push('  --space-' + (i + 1) + ': ' + v / 16 + 'rem;'); });
    Object.keys(d.radius).forEach(function (k) { l.push('  --radius-' + k + ': ' + (k === 'pill' ? '999px' : d.radius[k] / 16 + 'rem') + ';'); });
    Object.keys(SHADOWS).forEach(function (k) { l.push('  --shadow-' + k + ': ' + SHADOWS[k] + ';'); });
    l.push('  --overlay-backdrop: rgb(0 0 0 / 0.6);');
    Object.keys(MOTION).forEach(function (k) { l.push('  --' + k + ': ' + MOTION[k] + ';'); });
    [ELEVATION, STATE, SPRING].forEach(function (o) { Object.keys(o).forEach(function (k) { l.push('  --' + k + ': ' + o[k] + ';'); }); });
    l.push('  --radius-button: ' + (d.button === 999 ? '999px' : d.button / 16 + 'rem') + ';');
    l.push('  --font-base: ' + FONTS[d.input.font].stack + ';', '  --font-display: ' + (FONTS[d.input.font].display || FONTS[d.input.font].stack) + ';', '  --font-display-weight: ' + (FONTS[d.input.font].displayWeight || 700) + ';', '  color-scheme: light;', '}');
    l.push(darkCss(d));
    return l.join('\n') + '\n';
  }
  // v0.8: modo escuro. Mesmos nomes de token, só os valores mudam. Opcional: o padrão continua claro.
  // data-theme="dark" liga sempre; data-theme="auto" segue o aparelho; data-theme="light" (ou nada) fica claro.
  function darkVars(d, ind) { return Object.keys(d.dark).map(function (k) { return ind + '--color-' + k.replace(/\./g, '-') + ': ' + d.dark[k] + ';'; }).concat([ind + '--overlay-backdrop: rgb(0 0 0 / 0.72);', ind + 'color-scheme: dark;']).join('\n'); }
  function darkCss(d) {
    return ['/* Modo escuro (opcional). Ligue com <html data-theme="dark"> ou siga o aparelho com <html data-theme="auto">. Mesmos tokens, só valores; contraste AAA recalculado. */',
      '[data-theme="dark"]{', darkVars(d, '  '), '}',
      '/* Trecho claro dentro de página escura (ex.: <div data-theme="light">). */',
      '[data-theme="light"]{', Object.keys(d.tokens).map(function (k) { return '  --color-' + k.replace(/\./g, '-') + ': ' + d.tokens[k] + ';'; }).join('\n'), '  --overlay-backdrop: rgb(0 0 0 / 0.6);', '  color-scheme: light;', '}',
      '@media (prefers-color-scheme: dark){', '  [data-theme="auto"]{', darkVars(d, '    '), '  }', '}'].join('\n');
  }
  function contrastMd(d) {
    var l = ['# Relatório de contraste - ' + d.input.name, '', 'Meta: texto 7:1 (WCAG AAA), controles 3:1. Todos os pares abaixo foram medidos.', '', '| Texto/elemento | Fundo | Razao | Meta | Status |', '|---|---|---|---|---|'];
    d.report.rows.forEach(function (r) { l.push('| ' + r.fg + ' | ' + r.bg + ' | ' + r.ratio.toFixed(2) + ':1 | ' + r.min + ':1 | ' + (r.ok ? 'OK' : 'FALHA') + ' |'); });
    if (d.reportDark) {
      l.push('', '## Modo escuro', '', 'Mesmos pares, com os valores do modo escuro. No escuro o destaque amarelo é medido contra a superfície (a ação também é clara; o botão de destaque é identificado pelo texto, 7:1).', '', '| Texto/elemento | Fundo | Razao | Meta | Status |', '|---|---|---|---|---|');
      d.reportDark.rows.forEach(function (r) { l.push('| ' + r.fg + ' | ' + r.bg + ' | ' + r.ratio.toFixed(2) + ':1 | ' + r.min + ':1 | ' + (r.ok ? 'OK' : 'FALHA') + ' |'); });
    }
    return l.join('\n') + '\n';
  }
  function guardrailsBlock(d, A) {
    var tk = Object.keys(d.tokens).map(function (k) { return '- `--color-' + k.replace(/\./g, '-') + '` = ' + d.tokens[k] + ' - ' + A.intentDescriptions[k]; }).join('\n');
    var cats = A.catalog.categories || {}, comps = Object.keys(cats).map(function (ck) {
      var rows = A.catalog.components.filter(function (c) { return c.category === ck; });
      if (!rows.length) return '';
      return '### ' + cats[ck] + '\n' + rows.map(function (c) { return '- **' + c.name + '** (`' + c.classes.slice(0, 2).join('`, `') + '`): ' + c.purpose + ' Não use: ' + c.whenNotToUse.join('; ') + '. Exemplo: `' + c.example + '`' + (c.usesJs ? ' (usa components.js)' : ''); }).join('\n');
    }).filter(Boolean).join('\n\n');
    var gr = A.guardrails.map(function (g, i) { return (i + 1) + '. ' + g; }).join('\n');
    var rules = A.aiRules.map(function (g, i) { return (i + 1) + '. ' + g; }).join('\n');
    var a11y = A.aiA11y.map(function (g) { return '### ' + g.title + '\n' + g.rule + '\n\nCerto:\n```html\n' + g.good + '\n```\nErrado:\n```html\n' + g.bad + '\n```'; }).join('\n\n');
    return ['# ' + d.input.name + ' - regras para IA', '', 'Você está construindo interface com o design system "' + d.input.name + '". Leia tudo antes de gerar qualquer código. Alvo: WCAG 2.2 AAA, mobile-first, 100% responsivo.', '',
      '## Como trabalhar (obrigatório)', rules, '', '## Guardrails do sistema', gr, '', '## Tokens (única fonte de cor, espaço, raio e fonte)', tk, '- Espaço: `--space-1` a `--space-10` (escala de 8pt). Raio: `--radius-sm|md|lg|xl|pill`. Fonte: `--font-base`, `--font-display` (títulos; se não existir, use `var(--font-display, var(--font-base))`), `--font-display-weight`. Modo escuro: os mesmos tokens com outros valores, ligado por `data-theme="dark"` (sempre) ou `data-theme="auto"` (segue o aparelho) no `<html>`; sem atributo fica claro. Sombra: `--shadow-sm|md|lg`. Movimento: `--duration-press|fast|release|base|enter`, `--ease`, `--ease-out`, `--lift`, `--enter-distance` (todo controle clicável tem estado pressionado; entrada só com `data-ds-reveal`). Fundo de camada: `--overlay-backdrop`.', '', '## Catálogo de componentes (só existem estes)', comps, '', 'HTML pronto de cada peça: `components/<nome>.html` e `galeria.html` (abra no navegador). Detalhes e schema: `components.json` e `schemas/`. Estilos: `base.css`. Comportamento (teclado, foco, ARIA): `components.js`.', '', '## Como fazer sem estragar a acessibilidade', a11y, '', '## Checklist final (responda antes de entregar)', A.aiChecklist.map(function (c) { return '- [ ] ' + c; }).join('\n'), '',
      'Lista completa de critérios de acessibilidade: `ACCESSIBILITY.md` e `a11y.json`.'].join('\n') + '\n';
  }
  function a11yMd(d, A) {
    var groups = {}; A.a11y.forEach(function (i) { (groups[i.category] = groups[i.category] || []).push(i); });
    var who = { ds: 'O sistema garante', builder: 'Quem monta precisa fazer', content: 'Conteúdo e midia', manual: 'Teste manual' };
    var l = ['# Acessibilidade - ' + d.input.name, '', 'Alvo: WCAG 2.2 nível AAA onde aplicavel. "O sistema garante" = tokens e CSS já cuidam. "Quem monta precisa fazer" = depende do HTML, do ARIA e do conteúdo; o motivo e a IA ou a pessoa não pode estragar. Automatizado pega só parte dos problemas: sempre teste com teclado e leitor de tela.', ''];
    Object.keys(groups).forEach(function (g) {
      l.push('## ' + g, '');
      groups[g].forEach(function (i) {
        l.push('### ' + i.id + ' - ' + i.name + ' (WCAG ' + i.wcag + ', ' + i.level + ')', '- Responsavel: ' + who[i.who], '- O sistema faz: ' + i.dsDoes, '- Quem monta deve: ' + i.builderMust, '- Não faca: ' + i.dont, '- Como testar: ' + i.howToTest, '');
      });
    });
    return l.join('\n');
  }
  function templatePage(t, d, root) {
    var nm = esc(d.input.name), r = root == null ? '../' : root;
    var body = t.body.split('{{marca}}').join(nm);
    return '<!doctype html>\n<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><script>if("scrollRestoration" in history){history.scrollRestoration="manual"}if(!location.hash){scrollTo(0,0)}</script><title>' + esc(t.title) + ' - ' + nm + '</title>\n<link rel="stylesheet" href="' + r + 'tokens.css"><link rel="stylesheet" href="' + r + 'base.css"></head>\n<body>' + body + '<script src="' + r + 'components.js" defer></script></body></html>\n';
  }
  function templatesIndex(d, A) {
    var cards = A.templates.map(function (t) { return '<li><a class="tp-card" href="' + t.id + '.html"><span class="tp-thumb" aria-hidden="true"><iframe src="' + t.id + '.html" tabindex="-1" loading="lazy" title=""></iframe></span><span class="tp-title">' + esc(t.title) + '</span><span class="tp-desc">' + esc(t.desc) + '</span></a></li>'; }).join('');
    return '<!doctype html>\n<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Templates - ' + esc(d.input.name) + '</title>\n<link rel="stylesheet" href="../tokens.css"><link rel="stylesheet" href="../base.css">\n<style>.tp-wrap{padding-block:var(--space-6)}.tp-list{display:grid;gap:var(--space-5);grid-template-columns:repeat(auto-fill,minmax(min(100%,18rem),1fr));margin:var(--space-5) 0 0;padding:0;list-style:none}.tp-list li{max-width:none}.tp-card{display:grid;gap:var(--space-2);padding:var(--space-3);border:2px solid var(--color-border-decorative);border-radius:var(--radius-lg);background:var(--color-surface-default);color:var(--color-text-default);text-decoration:none}@media (hover:hover){.tp-card:hover{border-color:var(--color-border-control)}}.tp-thumb{display:block;aspect-ratio:8/5;overflow:hidden;border:2px solid var(--color-border-decorative);border-radius:var(--radius-md);background:var(--color-surface-default)}.tp-thumb iframe{width:1280px;height:800px;border:0;pointer-events:none;transform-origin:0 0}.tp-title{font-weight:800;font-size:1.125rem}.tp-desc{color:var(--color-text-muted)}@media (hover:hover){.tp-card:hover .tp-title{text-decoration:underline}}</style></head>\n<body><a class="skip-link" href="#main">Pular para o conteúdo</a><main id="main" class="container tp-wrap"><h1>Templates de página</h1><p>Páginas completas montadas só com componentes do sistema, já com as cores de <strong>' + esc(d.input.name) + '</strong>. Abra uma, copie o HTML e troque os textos.</p><ul class="tp-list">' + cards + '</ul></main>\n<script>(function(){function fit(){document.querySelectorAll(".tp-thumb").forEach(function(b){var f=b.querySelector("iframe");f.style.transform="scale("+(b.clientWidth/1280)+")"})}fit();addEventListener("resize",fit)})();<\/script></body></html>\n';
  }
  function antiMd(d) {
    return ['# Como não parecer feito por IA - ' + d.input.name, '',
      'Quase todo site gerado por IA parece o mesmo, porque o modelo repete o "meio" do que viu no treino. Quem visita percebe, e isso derruba a confiança. Este guia lista os sinais e o que fazer no lugar. Vale para pessoas e para assistentes de IA que usem este pacote.', '',
      '## Os sinais mais comuns (e o que fazemos no lugar)', '',
      '| Sinal | Por que denuncia | No lugar |', '|---|---|---|',
      '| Fonte Inter, Roboto ou Arial em tudo | É a escolha padrão de todo gerador | Título com personalidade (token `--font-display`), texto legível |',
      '| Degradê roxo/azul no topo | É o "clichê" mais repetido | Cor da marca chapada; degradê só se tiver motivo |',
      '| Três cartões iguais em fila | O ritmo "topo, 3 benefícios, chamada, rodapé" é o mesmo em todo lugar | Lista, tabela ou uma peça grande; varie a composição |',
      '| Ícone num quadradinho acima de todo título | Parece molde | Sem ícone, ou ícone só quando explica algo |',
      '| Etiqueta pequena acima do título e selos de status inventados | Enfeite sem informação | Só use selo com dado real (ex.: horário de verdade) |',
      '| Tudo centralizado, cantos redondos e sombra em tudo | Nada tem hierarquia | Alinhe à esquerda, use poucas sombras, deixe espaço respirar |',
      '| Cartão com borda colorida só de um lado | Assinatura de IA | Separador fino ou nada |',
      '| Cinza claro sobre fundo colorido | Parece "suave", mas não se lê | Texto escuro, contraste AAA |',
      '| Texto genérico ("soluções inovadoras") | Qualquer empresa diria | Fale do seu negócio, com nome, número e lugar |',
      '| Fotos de banco ou espaço vazio | Parece vitrine sem dono | Foto real da sua loja, mesmo simples |', '',
      '## A regra que mais pesa', 'Banir fonte ou cor ajuda pouco. O que tira o ar de "feito por IA" é **decidir de propósito**: quem é o cliente, que foto real mostrar, que frase só o dono diria. Se você não consegue explicar por que escolheu algo, provavelmente foi o padrão.', '',
      '## Checklist antes de publicar', '- [ ] Existe pelo menos uma foto real ou um texto que só este negócio poderia ter?',
      '- [ ] A página usa alguma composição diferente de "três cartões em fila"?', '- [ ] Nenhum selo, etiqueta ou número é inventado?', '- [ ] O título usa `--font-display` e a cor da marca é usada com parcimônia?', '- [ ] Cada seção tem uma razão para existir?', '',
      '## Para assistentes de IA', 'Antes de montar qualquer página, liste os padrões genéricos que você usaria e troque cada um conforme a tabela acima. Não invente dados (avaliações, números, selos). Mantenha acessibilidade AAA: nada aqui autoriza reduzir contraste ou área de toque.', '',
      '## Fontes desta pesquisa', '- Anthropic, skill frontend-design (evitar estética genérica): https://www.mintlify.com/anthropics/skills/reference/frontend-design',
      '- Nielsen Norman Group sobre UI gerada ("boa de longe, longe de boa"), citada em: https://uxcel.com/lessons/directing-taste-011',
      '- Os sinais do "visual de IA": https://rottoways.com/blog/ai-generated-website-looks-generic e https://www.925studios.co/blog/ai-slop-design-tells', ''].join('\n');
  }
  function evolveMd(d, A) {
    var n = A.catalog.components.length;
    return ['# Como evoluir o ' + d.input.name, '',
      'Este sistema foi feito para você mudar. Há 3 níveis de mudança, do mais fácil ao mais profundo. Em todos, rode a checagem final.', '',
      '## Níveis (Atomic Design)', '- **Átomo**: peça única (botão, rótulo).', '- **Molécula**: poucas peças juntas (campo com rótulo, senha, quantidade).', '- **Organismo**: bloco completo (login, pagamento, cabeçalho, carrinho).', '- **Template**: esqueleto de página com espaços marcados (`.slot`). Cada espaço indica qual organismo entra ali.', '',
      'Hoje são **' + n + '** componentes. Veja `components.json` (campo `level`) e `galeria.html`.', '',
      '## Nível 1 - Mudar a aparência (sem tocar em código)', 'Abra o editor em erickjesus.com/design-system, troque cor da marca, cor de destaque, arredondamento e fonte, e baixe o pacote de novo. O contraste AAA é recalculado sozinho. Todos os ' + n + ' componentes herdam a mudança porque só usam tokens.', '',
      '## Nível 2 - Mudar um componente que já existe', '1. Abra `components/<nome>.html`, copie e troque só o texto e os links.', '2. Precisa de outra variação? Use a classe de variante do `components.json` (ex.: `btn--secondary`).', '3. Precisa de um espaçamento diferente? Use `--space-*`. Nunca escreva valor solto (px, #hex).', '',
      '## Nível 3 - Criar um componente novo', '1. **Reaproveite primeiro.** Procure em `components.json` se já existe algo parecido. Combine peças (organismo = moléculas + átomos).', '2. Copie `components/_template.html` e preencha. Dê um `id` único com prefixo (ex.: `ex-meu-bloco`).', '3. Use SOMENTE tokens `--color-*`, `--space-*`, `--radius-*`, `--font-base`.', '4. Garanta: nome acessível em todo controle, foco visível, alvo de toque de 44px ou mais, texto com contraste 7:1, nada que dependa só de cor.', '5. Se precisar de comportamento, use atributos `data-ds-*` e documente no HTML. Não crie JS solto por página.', '6. Registre no `components.json`: `name`, `title`, `level`, `category`, `purpose`, `whenToUse`, `whenNotToUse`, `a11y`, `classes`, `tokens`. Crie `schemas/<nome>.schema.json` com as props.', '7. Teste: teclado (Tab, Enter, Esc, setas), 320px de largura, zoom 400%, `prefers-reduced-motion`, e um leitor de tela.', '8. Confira no claro e no escuro (`data-theme="dark"`) e passe pelo crivo por componente do `DEFINICAO-DE-PRONTO.md` (seção 9).', '9. Anote a mudança em `CHANGELOG.md`.', '',
      '## Hover sempre dentro de @media (hover: hover)', 'Toda regra com `:hover` fica dentro de `@media (hover: hover) { ... }`. Em tela de toque o navegador "prende" o hover depois do toque e o item parece selecionado até o próximo toque. `:focus-visible` e `:active` (pressionado) ficam fora do @media e valem em todo aparelho. O `build_web.py` falha se encontrar `:hover` solto.', '', '## Checklist final (marque tudo)', '- [ ] Só tokens, nenhum valor solto', '- [ ] `:hover` só dentro de `@media (hover: hover)`', '- [ ] Funciona só com teclado', '- [ ] Contraste 7:1 em texto, 3:1 em bordas de controle', '- [ ] Funciona de 320px a 1440px sem rolagem lateral', '- [ ] Nenhum dark pattern (urgência falsa, botão de recusar escondido, caixa pré-marcada)', '- [ ] Dados sensíveis (cartão, senha) NUNCA passam pelo seu servidor: use o formulário seguro do provedor', '- [ ] Registrado em `components.json`, schema e `CHANGELOG.md`', '',
      '## Peça para a IA ajudar', 'Cole no seu assistente: "Leia AGENTS.md e COMO-EVOLUIR.md. Crie o componente X reaproveitando o que já existe e siga o checklist final."', ''].join('\n');
  }
  function changelogMd(d, A) {
    var cab = ['# Histórico de mudanças', '', 'Formato: versão, data, o que mudou. Mantenha a mais nova no topo.', ''];
    var hist = [
      '## 0.12.0 - 2026-12-01',
      '- 8 componentes novos vindos do portfólio do Érick (106 no total): Abertura de case (case-hero), Etapas do case (case-narrative), Vídeo incorporado (video-embed), Fechamento do case (case-summary), Próximo case (next-case), Moldura de protótipo (prototype-frame), Perfil (profile-bio) e Avatar que reage (avatar-toy).',
      '- Cores por marca sem mexer na peça: a peça lê variáveis (ex.: --next-case-bg), e o seu escopo troca só elas. O fiscal aceita, porque nenhuma regra muda a peça por fora.',
      '- O portfólio erickjesus.com passou a ser feito com o Prumo e é aprovado pelo fiscal.', '',
      '## 0.11.0 - 2026-12-01',
      '- Fiscal do Prumo (fiscal.cjs e FISCAL.md): um comando que aprova ou reprova o site. Confere peças inventadas ou mal montadas, tokens soltos, contraste AAA, toque de 44 px, foco, hover só com mouse, básico da página e dark patterns óbvios, em 4 larguras.',
      '- Ciclo de correção: com --ciclo o fiscal guarda as tentativas e manda a IA parar (PRECISA DE HUMANO) quando não há progresso, depois de 5 tentativas ou quando um erro volta. Cada erro diz se a IA corrige ou se é decisão de uma pessoa.',
      '- Exceções só em prumo-fiscal.json, com motivo, sempre visíveis no relatório.',
      '- Botão cta: agora é a ação de conversão em destaque (comprar, pagar), no máximo um por seção.', '',
      '## 0.10.0 - 2026-12-01',
      '- Retorno do app Rulekeeper, depois de usar a v0.9 de verdade.',
      '- Voltar com histórico funciona em app de página única: decide pela função do app (DS.setBackDecider), por DS.trackHistory(), pela Navigation API ou pela página anterior do mesmo site. Um único ouvinte cobre links desenhados depois.',
      '- Novo componente Lista de opções (option-list): escolher uma entre várias com título e descrição, com radio de verdade (98 no total).',
      '- Lista ranqueada aceita mais de um link por item (automático, ou com .rank--multi-link).',
      '- Busca ganha a classe sem conflito .ds-search (e .ds-search--lg).',
      '- COMO-USAR: seção para app de página única (voltar, lembrar escolha, nomes de classe, tema).', '',
      '## 0.9.0 - 2026-11-30',
      '- 5 componentes novos vindos do app Rulekeeper (97 no total): Voltar com histórico (back-link, com variante sobre imagem), Anterior e próximo (seq-nav), Busca com sugestões (search-suggest, com busca grande), Lista ranqueada com o motivo (rank-list) e Lembrar a última escolha (remember-choice, sempre visível e com botão para limpar).',
      '- Troca de tema (claro, escuro, do aparelho) no editor e no assistente.', '',
      '## 0.8.0 - 2026-11-30',
      '- Modo escuro oficial: mesmos nomes de token, só valores, calculados a partir da marca. Liga com data-theme="dark" ou segue o aparelho com data-theme="auto". Contraste AAA recalculado (texto 7:1, borda e foco 3:1) e medido no contrast-report.md.',
      '- Token novo text.on-tint: texto de tag neutra, avatar e mídia sem foto (no escuro vira texto claro).',
      '- Fonte de título com reserva: var(--font-display, var(--font-base)). Nova combinação "Leitura" (Atkinson Hyperlegible no texto, Archivo nos títulos).',
      '- DEFINICAO-DE-PRONTO.md no pacote: crivo profissional para o projeto e para cada componente novo.',
      '- Aprendizados vindos do app Rulekeeper, feito com o Prumo v0.5.', '',
      '## 0.5 a 0.7 - 2026-11-24 a 2026-11-27',
      '- Nome Prumo, camada Material (botões em pílula, camadas de estado, cards elevados), confete de conclusão, hover só com mouse e Atomic Design explícito.', '',
      '## 0.4.3 - 2026-11-21',
      '- Assistente em 3 passos para quem não programa (criar-site.html): marca, logo, fonte, cores, cantos, fundo, modelo com prévia ao vivo, fotos e download do site pronto.',
      '- Pacote "site pronto": pasta site/ para publicar, guia COMO-PUBLICAR.md e PEDIDO-PARA-IA.md para entregar à sua IA.',
      '- Novo token surface.page (fundo da página: branco, creme ou gelo), sempre com contraste AAA para o texto por cima.',
      '- Guia de conceitos de UX em linguagem simples (CONCEITOS-DE-UX.md) e auditor de acessibilidade no navegador (auditor.html).',
      '- Servidor MCP local (mcp/servidor.cjs): a IA consulta peças, tokens, contraste e regras sob demanda, sem internet.',
      '- Correções: [hidden] sempre esconde, botões de rádio e caixas de seleção no tamanho certo dentro de campos.', '',
      '## 0.4.2 - 2026-11-21',
      '- Os sete modelos de página com o mesmo acabamento: cabeçalho e rodapé na cor da marca, ilustrações originais que mudam com a paleta e conteúdo próprio de cada ramo. A landing não mostra mais preço.',
      '- As fontes escolhidas vêm dentro do pacote (pasta fonts/, licença SIL OFL 1.1) e já ficam ligadas no tokens.css.',
      '- Novos blocos de página: cartões com ilustração, passo a passo, login em duas colunas, menu lateral na cor da marca, destaque do painel e itens no resumo do pedido.', '',
      '## 0.4.1 - 2026-11-21',
      '- Fonte "portfólio" (texto em Archivo, títulos em Bricolage Grotesque 800), raio grande de 24px e tokens de movimento (pressionar, soltar, entrar, elevar).',
      '- Novos componentes: faixa de logos com pausa, card de ideia, selo de acessibilidade e troca de idioma (92 no total).', '',
      '## 0.4.0 - 2026-11-17', '- Novos organismos: login, cadastro, recuperar senha, verificação em duas etapas, configurações, perfil, pagamento (cartão, Pix e boleto, só interface), carrinho, resumo, endereço com CEP, pedido confirmado, vitrine, busca, rastreio, cabeçalho do app, menu lateral, barra de abas, notificações, painel de indicadores, tabela com ordenação, onboarding, página de erro, aviso de cookies, chat, comentários, hero, benefícios, números, depoimentos, planos, FAQ, contato, newsletter.', '- Novas moléculas: campo de senha, código OTP, quantidade, envio de arquivos, calendário.', '- 6 templates de página (landing, autenticação, dashboard, checkout, artigo, erro).', '- Validação de formulário em português (`data-ds-validate`) e campo `level` em todos os componentes.', '',
      '## 0.3.0', '- 43 componentes, tokens de feedback, sombra e movimento, licença MIT + CC BY 4.0.', ''];
    // a lista de verdade vem do MUDANCAS.md do repositório (A.changelogMd); o histórico antigo (0.9 para trás) continua daqui
    if (A.changelogMd) return cab.concat([A.changelogMd.trim(), ''], hist.slice(hist.indexOf('## 0.9.0 - 2026-11-30'))).join('\n') + '\n';
    return cab.concat(hist).join('\n');
  }
  var TEMPLATE_HTML = '<!-- Template de componente novo. Troque os textos entre [colchetes]. Use SOMENTE tokens. -->\n<section class="card" aria-labelledby="ex-novo-t">\n  <h2 id="ex-novo-t">[Título]</h2>\n  <p>[Texto curto e direto]</p>\n  <!-- Todo controle precisa de nome acessível, foco visível e alvo de 44px. -->\n  <a class="btn btn--primary" href="#">[Ação clara]</a>\n</section>\n';
  function usageMd(d, A) {
    return ['# Como usar este pacote - ' + d.input.name, '', '## 0. O fiscal confere tudo', 'Seja qual for a IA, peça para ela rodar o fiscal no fim: `node design-system/fiscal.cjs <pasta-do-site> --ciclo`. Ele aprova ou reprova, e a IA corrige até passar ou até precisar de você. Veja `FISCAL.md`.', '', '## 1. Claude (app ou Projetos)', 'Crie um Projeto, cole o conteúdo de `CLAUDE.md` nas instruções do projeto e anexe `tokens.json`, `components.json`, `base.css`, `components.js` e a pasta `components/` nos arquivos do projeto.', '', '## 2. ChatGPT', 'Cole o conteúdo de `AGENTS.md` nas instruções personalizadas (ou em um GPT/Projeto) e anexe os mesmos arquivos.', '', '## 3. Cursor, Claude Code, Codex e outros agentes de código', 'Coloque `AGENTS.md` (ou `CLAUDE.md` / `.cursorrules`, conforme a ferramenta) na raiz do projeto, junto de `tokens.css`, `base.css`, `components.json` e `schemas/`.', '', '## 4. Prompt de partida (copie)', '```', 'Use o design system anexado. Antes de gerar, liste quais componentes do catálogo você vai usar. Se faltar uma peça, pare e me avise em vez de inventar. Entregue HTML semântico, usando apenas as classes de base.css e as variáveis de tokens.css, e termine com o checklist de acessibilidade.', '```', '', '## 5. Pediu algo fora do sistema?', 'Boa IA responde: "Não existe componente X no sistema. Posso montar com A + B, ou você quer adicionar X ao catálogo?" Se ela inventar uma peça, mande reler as regras.', '', '## 6. Modo escuro', 'Já vem pronto e com contraste AAA. Coloque `data-theme="dark"` no `<html>` para ficar sempre escuro, ou `data-theme="auto"` para seguir o aparelho da pessoa. Sem o atributo, fica claro. Os nomes dos tokens não mudam, só os valores.', '', '## 7. Antes de dizer que está pronto', 'Passe pelo `DEFINICAO-DE-PRONTO.md` e marque cada item como feito, não se aplica ou sem verificar.', '', '## 8. Em app de página única (React, Preact, Vue)', '- Voltar com histórico: o `components.js` já cuida de links desenhados depois pelo app. Se o app sabe melhor quando dá para voltar, avise: `DS.setBackDecider(function () { return profundidade > 0; })`. Sem isso, o Prumo usa a Navigation API do navegador ou, se você chamar `DS.trackHistory()` uma vez no início, conta as telas abertas com `history.pushState`.', '- Lembrar a última escolha (`data-ds-remember`) é para formulário simples que está na página. Estado do app (nível, filtros, unidades) fica no estado do próprio app.', '- Nomes de classe: o Prumo usa nomes curtos (`.btn`, `.field`, `.tag`, `.card`, `.search`). Se o seu projeto já tem uma classe com o mesmo nome, ela mistura com a do Prumo. Para a busca existe a versão sem conflito `.ds-search` (e `.ds-search--lg`); nos outros casos, renomeie a classe do app.', '- `data-theme="light"` (ou `dark`) troca só as peças do Prumo. O CSS próprio do app precisa usar os tokens (`var(--color-...)`) para acompanhar o tema.', '', '## Arquivos', '- `tokens.css` / `tokens.json`: cores, espaço, raio e fonte (use só estes)', '- `base.css`: estilos prontos dos componentes, com foco, pressed e preferencias de acessibilidade', '- `components.js`: teclado, foco e ARIA de abas, menu, modal, paleta etc. (inclua com `<script src="components.js" defer>`)', '- `galeria.html`: abra no navegador para ver todos os componentes com as suas cores', '- `components/<nome>.html`: HTML pronto de cada componente (a IA copia daqui)', '- `LICENSE`, `LICENSE-DOCS.txt`, `NOTICE.md`: licenças (MIT para código, CC BY 4.0 para documentação) e atribuição', '- `components.json` + `schemas/`: catálogo, quando usar e formato de cada peça', '- `AGENTS.md` / `CLAUDE.md` / `.cursorrules`: regras para a IA (mesmo conteúdo)', '- `AI_CONTEXT.md` e `llms.txt`: contexto em texto', '- `ACCESSIBILITY.md` / `a11y.json`: todos os critérios de acessibilidade', '- `contrast-report.md`: contraste medido de cada par (claro e escuro)', '- `DEFINICAO-DE-PRONTO.md`: crivo mínimo profissional (projeto e componente)', FONTS[d.input.font].link ? '' : '', FONTS[d.input.font].link ? 'Fonte escolhida: ' + FONTS[d.input.font].label + ' - baixe em ' + FONTS[d.input.font].link + ' (hospede você mesmo, com font-display: swap).' : 'Fonte do sistema: nenhum download necessario.', ''].join('\n');
  }

  function esc(x) { return String(x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function noticeMd(d) {
    return ['# Licenças e atribuição - ' + d.input.name, '', 'Este pacote usa o **Prumo**, design system aberto de **Érick Jesus** (https://erickjesus.com/design-system). Resumo em linguagem simples (não é aconselhamento jurídico):', '',
      '## O que você pode fazer', 'Usar, copiar, modificar e vender produtos feitos com ele, inclusive para clientes, sem pagar nada. Pode virar open source seu ou ficar fechado.', '',
      '## O que você precisa manter', '- **Código** (`base.css`, `components.js`, `components/*.html`, `galeria.html`, `schemas/`): licença **MIT**. Mantenha o aviso "Copyright (c) 2026 Érick Jesus" e o arquivo `LICENSE` ao redistribuir o código. Em um site publicado basta manter o cabeçalho dos arquivos.',
      '- **Documentação e regras para IA** (`AGENTS.md`, `CLAUDE.md`, `.cursorrules`, `AI_CONTEXT.md`, `ACCESSIBILITY.md`, `a11y.json`, `COMO-USAR.md`, `components.json`, `llms.txt`): licença **CC BY 4.0** (texto em `LICENSE-DOCS.txt`). Ao republicar ou adaptar, dê crédito: "Baseado no Prumo de Érick Jesus — erickjesus.com/design-system".', '',
      '## O que é seu', 'As escolhas que você fez no editor (nome, cores, raio, fonte) e tudo o que você construir com o sistema são seus. Os arquivos `tokens.css` e `tokens.json` guardam os SEUS valores; só a estrutura de nomes segue o sistema.', '',
      '## Fontes', 'As fontes sugeridas (Archivo, Inter, Atkinson Hyperlegible) têm licença própria (SIL OFL). Confira antes de hospedar.', '',
      '## Sem garantia', 'Fornecido "como está". Os testes de contraste e acessibilidade ajudam, mas não substituem auditoria com pessoas e leitores de tela. Para contrato com cliente, peça revisão jurídica.', ''].join('\n');
  }
  function licenseMd(A) {
    return A.licenseMit + '\n\n---\nAviso de atribuição: ao redistribuir o código deste pacote, mantenha o aviso de copyright acima e este arquivo.\nProjeto: Prumo de Érick Jesus — https://erickjesus.com/design-system\n';
  }
  // v0.8: troca de tema na galeria (claro, escuro, do aparelho). Usa o grupo de botões do catálogo.
  var THEME_SWITCH = '<div class="g-theme"><p id="g-theme-l"><strong>Tema</strong></p><div class="btn-group" role="group" aria-labelledby="g-theme-l" data-g-theme><button type="button" aria-pressed="true" data-v="light">Claro</button><button type="button" aria-pressed="false" data-v="dark">Escuro</button><button type="button" aria-pressed="false" data-v="auto">Do aparelho</button></div></div>' +
    '<script>(function(){var h=document.documentElement,g=document.querySelector("[data-g-theme]"),v="light";try{v=localStorage.getItem("prumo-tema")||"light"}catch(e){}function set(x){h.setAttribute("data-theme",x);g.querySelectorAll("button").forEach(function(b){b.setAttribute("aria-pressed",String(b.dataset.v===x))});try{localStorage.setItem("prumo-tema",x)}catch(e){}}set(v);g.addEventListener("click",function(e){var b=e.target.closest("button");if(b)set(b.dataset.v)})})();<\/script>';
  function galleryHtml(d, A) {
    var cats = A.categories, secs = Object.keys(cats).map(function (ck) {
      var rows = A.examples.filter(function (e) { return e.category === ck; });
      if (!rows.length) return '';
      return '<section aria-labelledby="cat-' + ck + '"><h2 id="cat-' + ck + '">' + esc(cats[ck]) + '</h2>' + rows.map(function (e) {
        return '<article class="g-item" id="c-' + e.id + '" aria-labelledby="h-' + e.id + '"><h3 id="h-' + e.id + '">' + esc(e.title) + ' <small><code>' + e.id + '</code> · ' + ({atomo:'átomo',molecula:'molécula',organismo:'organismo',template:'template'}[e.level] || '') + '</small></h3><p class="g-purpose">' + esc(e.purpose) + '</p><div class="g-demo">' + e.example.replace(/<(\/?)h1(?=[\s>])/g, '<$1h2') + '</div></article>';
      }).join('') + '</section>';
    }).join('');
    var toc = Object.keys(cats).map(function (ck) { return '<li><a href="#cat-' + ck + '">' + esc(cats[ck]) + '</a></li>'; }).join('');
    // Atomic Design (Brad Frost): quantas peças há em cada nível, com exemplo em linguagem simples
    var LV = [['atomo', 'Átomos', 'A menor peça, que não dá para dividir.', 'botão, rótulo, selo, avatar'],
      ['molecula', 'Moléculas', 'Poucos átomos juntos com uma função.', 'campo com rótulo, abas, paginação'],
      ['organismo', 'Organismos', 'Uma seção inteira da tela, feita de moléculas.', 'cabeçalho, login, carrinho, rodapé'],
      ['template', 'Templates', 'O esqueleto de uma página, ainda sem o conteúdo final.', 'landing, checkout, painel']];
    var atomic = '<section class="g-atomic" aria-labelledby="g-atomic-t"><h2 id="g-atomic-t">Como as peças se organizam (Atomic Design)</h2>' +
      '<p>O sistema segue o Atomic Design de Brad Frost: peças pequenas se juntam para formar peças maiores. Abaixo dos átomos estão os <strong>tokens</strong> (cor, fonte, espaço, raio), que você escolhe no editor. Acima dos templates estão as <strong>páginas</strong>, que são os templates com o seu conteúdo.</p>' +
      '<ol class="g-levels">' + LV.map(function (l) {
        var n = A.examples.filter(function (e) { return e.level === l[0]; }).length;
        return '<li><h3>' + l[1] + ' <small>(' + n + ')</small></h3><p>' + l[2] + '</p><p class="g-purpose">Exemplos: ' + l[3] + '.</p></li>';
      }).join('') + '</ol><p>Cada componente abaixo mostra o seu nível ao lado do nome.</p></section>';
    return '<!doctype html>\n<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Galeria de componentes - ' + esc(d.input.name) + '</title>\n<link rel="stylesheet" href="tokens.css"><link rel="stylesheet" href="base.css">\n<style>.g-wrap{padding-block:var(--space-6)}.g-wrap h1{margin:0 0 var(--space-2)}.g-toc{display:flex;flex-wrap:wrap;gap:var(--space-2);margin:var(--space-4) 0 var(--space-6);padding:0;list-style:none}.g-toc a{display:inline-flex;align-items:center;min-height:44px;padding:0 var(--space-4);border:2px solid var(--color-border-control);border-radius:var(--radius-pill);font-weight:600;text-decoration:none}section+section{margin-top:var(--space-8)}.g-item{margin-top:var(--space-6)}.g-item h3{margin:0 0 var(--space-1)}.g-purpose{margin:0 0 var(--space-3);color:var(--color-text-muted)}.g-demo{padding:var(--space-5);border:2px solid var(--color-border-decorative);border-radius:var(--radius-lg);min-height:5rem;overflow-x:auto}.g-demo{--cookie-position:static}.g-demo .toast-region{position:static;margin-top:var(--space-3);width:auto}.g-atomic{margin:var(--space-6) 0}.g-theme{display:flex;flex-wrap:wrap;align-items:center;gap:var(--space-3);margin:var(--space-4) 0}.g-theme p{margin:0}.g-levels{display:grid;gap:var(--space-3);margin:var(--space-4) 0;padding:0;list-style:none}@media (min-width:768px){.g-levels{grid-template-columns:repeat(2,minmax(0,1fr))}}.g-levels li{padding:var(--space-4) var(--space-5);border-radius:var(--radius-lg);background:var(--color-surface-muted)}.g-levels h3{margin:0 0 var(--space-1)}.g-levels p{margin:0}</style></head>\n<body><a class="skip-link" href="#main">Pular para o conteúdo</a><main id="main" class="container g-wrap"><h1>Galeria de componentes</h1><p>Todos os componentes de <strong>' + esc(d.input.name) + '</strong> com as suas cores. Copie o HTML de <code>components/&lt;nome&gt;.html</code>.</p><p><a href="templates/index.html">Ver os templates de página completos</a></p>' + THEME_SWITCH + atomic + '<nav aria-label="Categorias"><ul class="g-toc">' + toc + '</ul></nav>' + secs + '</main><script src="components.js" defer></script></body></html>\n';
  }
  function exportFiles(input, A) {
    var d = derive(input), files = {};
    var rules = guardrailsBlock(d, A);
    files['tokens.json'] = tokensJson(d, A);
    files['tokens.css'] = tokensCss(d);
    files['base.css'] = A.baseCss;
    files['components.js'] = A.componentsJs;
    files['galeria.html'] = galleryHtml(d, A);
    A.examples.forEach(function (e) { files['components/' + e.id + '.html'] = '<!-- ' + e.title + ' (' + e.id + '). ' + (e.behavior ? 'Usa components.js. ' : '') + 'Copie e troque só o conteúdo. -->\n' + e.example + '\n'; });
    files['LICENSE'] = licenseMd(A); files['LICENSE-DOCS.txt'] = A.licenseCc + '\n'; files['NOTICE.md'] = noticeMd(d);
    files['components.json'] = JSON.stringify(A.catalog, null, 2) + '\n';
    Object.keys(A.schemas).forEach(function (k) { files['schemas/' + k + '.schema.json'] = JSON.stringify(A.schemas[k], null, 2) + '\n'; });
    files['AGENTS.md'] = rules; files['CLAUDE.md'] = rules; files['.cursorrules'] = rules; files['AI_CONTEXT.md'] = rules;
    files['llms.txt'] = '# ' + d.input.name + '\n\n> Design system AI-ready (WCAG AAA), com modo claro e escuro (mesmos tokens; escuro com data-theme="dark" ou "auto"). Leia AGENTS.md primeiro.\n\n- [AGENTS.md](AGENTS.md): regras\n- [tokens.json](tokens.json): tokens (valores do escuro em $extensions.com.prumo.modes)\n- [components.json](components.json): catálogo\n- [ACCESSIBILITY.md](ACCESSIBILITY.md): acessibilidade\n- [DEFINICAO-DE-PRONTO.md](DEFINICAO-DE-PRONTO.md): crivo antes de dizer que está pronto\n';
    files['ACCESSIBILITY.md'] = a11yMd(d, A);
    files['a11y.json'] = JSON.stringify({ target: 'WCAG 2.2 AAA', items: A.a11y }, null, 2) + '\n';
    files['contrast-report.md'] = contrastMd(d);
    files['COMO-USAR.md'] = usageMd(d, A);
    if (A.templates) { A.templates.forEach(function (t) { files['templates/' + t.id + '.html'] = templatePage(t, d); }); files['templates/index.html'] = templatesIndex(d, A); }
    files['COMO-EVOLUIR.md'] = evolveMd(d, A); files['ANTI-GENERICO.md'] = antiMd(d); files['CHANGELOG.md'] = changelogMd(d, A); files['components/_template.html'] = TEMPLATE_HTML;
    if (A.conceptsMd) files['CONCEITOS-DE-UX.md'] = A.conceptsMd;
    if (A.dodMd) files['DEFINICAO-DE-PRONTO.md'] = A.dodMd;
    if (A.fiscalJs) {
      files['fiscal.cjs'] = A.fiscalJs;
      files['FISCAL.md'] = A.fiscalMd || '';
      files['prumo-fiscal.exemplo.json'] = JSON.stringify({ '_leia': 'Copie para a pasta do site como prumo-fiscal.json SÓ se uma pessoa aprovar uma exceção. Toda exceção precisa de motivo e aparece no relatório.', pecasProprias: { 'meu-mapa': 'Mapa da loja: o Prumo não tem peça de mapa' }, coresProprias: { '--cor-parceiro': 'Cor da marca parceira no selo de parceria' }, excecoes: [], ignorarArquivos: ['rascunhos/**'] }, null, 2) + '\n';
    }
    if (A.mcpServer) {
      files['mcp/servidor.cjs'] = A.mcpServer;
      files['mcp/LEIA-ME.md'] = ['# Servidor MCP (opcional, para quem usa Claude Desktop, Claude Code, Cursor ou VS Code)', '',
        'MCP é o jeito padrão de uma IA consultar uma ferramenta. Com este servidor, a sua IA pergunta ao design system só o que precisa (uma peça, um token, uma regra), em vez de ler o pacote inteiro. Gasta menos e inventa menos.', '',
        'Precisa do Node.js 18 ou mais novo (nodejs.org). Não usa internet e não envia nada: só lê esta pasta.', '',
        '## Claude Desktop', 'Em Configurações > Desenvolvedor > Editar configuração, coloque (trocando o caminho pelo da sua pasta):', '```json',
        '{ "mcpServers": { "design-system": { "command": "node", "args": ["C:/caminho/da/pasta/design-system/mcp/servidor.cjs"] } } }', '```', '',
        '## Claude Code', '```', 'claude mcp add design-system -- node ./design-system/mcp/servidor.cjs', '```', '',
        '## Cursor e VS Code', 'Use o mesmo bloco do Claude Desktop no arquivo de MCP da ferramenta (`.cursor/mcp.json` ou `.vscode/mcp.json`; no VS Code a chave é `servers` em vez de `mcpServers`).', '',
        '## O que a IA ganha', '- `listar_componentes` e `buscar_componente`: acha a peça certa para o pedido.', '- `obter_componente`: quando usar, quando não usar, acessibilidade e o HTML pronto.', '- `listar_tokens`: as cores e medidas da sua marca.', '- `verificar_contraste`: confere se uma combinação passa no AAA.', '- `listar_modelos` e `obter_regras`: modelos de página e as regras do sistema.', '',
        'Teste rápido: peça à IA "Liste os componentes do design system" e veja se ela usa a ferramenta.'].join('\n') + '\n';
    }
    var ffl = fontFiles(d);
    if (ffl.length) files['fonts/LEIA-ME.md'] = '# Fontes\n\nEstas fontes vêm junto para o site funcionar igual em qualquer computador, sem depender de serviço externo.\n\n' + ffl.map(function (x) { return '- `' + x.replace('fonts/', '') + '`'; }).join('\n') + '\n\nTodas usam a licença SIL Open Font License 1.1 (arquivos OFL-*.txt): pode usar, inclusive em projeto comercial, desde que não venda a fonte sozinha. Elas já estão ligadas no `tokens.css`.\n';
    return { files: files, derived: d, fontFiles: ffl };
  }


  // ---------- v0.4.3: site pronto (assistente para leigos) ----------
  // opts: { template: id, logo: {ext, bytes}, photos: [{name, bytes, alt}], about: texto }
  // Devolve { files, fontFiles }: fontFiles são caminhos (dentro do zip) que quem chama precisa preencher com os bytes.
  var LOGO_RE = /(class="(?:site-header__brand|store-bar__brand|sidebar__brand)"[^>]*>)([^<]*)(<\/a>|<\/span>)/g;
  // Cada modelo é um site de várias páginas (t.group aponta para a página inicial do grupo).
  function siteGroup(id, A) { var g = A.templates.filter(function (t) { return (t.group || t.id) === id; }).map(function (t) { return t.id; }); return g.length ? g : [id]; }
  var IMG_NOTE = 'As fotos deste modelo são de exemplo (banco de imagens gratuito Unsplash) e são carregadas da internet. Troque todas por fotos suas ou com licença para o seu negócio antes de publicar. Os desenhos podem ficar.';
  function sitePage(t, d, opts, root) {
    var h = templatePage(t, d, root);
    if (opts && opts.logo) h = h.replace(LOGO_RE, function (m, a, nm, z) { return a + '<img class="brand-logo" src="' + root + 'logo.' + opts.logo.ext + '" alt="' + nm + '">' + z; });
    if (opts && opts.photos && opts.photos.length) {
      var ph = opts.photos[0];
      h = h.replace(/<div class="promo__art">[\s\S]*?<\/svg><\/div>/, '<div class="promo__art"><img class="promo__photo" src="' + root + 'fotos/' + ph.name + '" alt="' + esc(ph.alt || '') + '"></div>');
    }
    return h;
  }
  function askAi(d, opts) {
    var about = (opts && opts.about && String(opts.about).trim()) || '[conte em uma frase o que é o seu negócio]';
    var t = A_TPL_TITLE[(opts && opts.template) || 'template-landing'] || 'página';
    return ['Olá! Quero colocar no ar o site do meu negócio e preciso da sua ajuda.', '',
      'Meu negócio: ' + about, 'Nome: ' + d.input.name, 'Modelo que escolhi: ' + t, '',
      'Anexei o arquivo .zip que baixei. Dentro dele:', '- site/: o site pronto para publicar (abra site/index.html para ver).', '- design-system/: as regras, cores, fontes e peças do meu site.', '',
      'Antes de mexer em qualquer coisa:', '1. Leia design-system/AGENTS.md inteiro e siga as regras dele.', '2. Use só as peças e as cores que já estão no pacote. Não invente cor, fonte ou componente novo.', '3. Mantenha a acessibilidade: contraste alto, textos claros, botões grandes, tudo funcionando no teclado e no celular.', '',
      'O que eu quero agora:', '- Trocar os textos de exemplo pelos do meu negócio. Me faça perguntas curtas, uma de cada vez, para descobrir o que escrever (por exemplo: o que eu vendo, horário, endereço, formas de pagamento, como me encontrar).', (opts && opts.photos && opts.photos.length ? '- Usar as minhas fotos (pasta site/fotos/) onde fizer sentido, sempre com uma descrição curta para quem não enxerga.' : '- Onde houver ilustração, manter até eu mandar fotos minhas.'), '- No fim, me devolver os arquivos alterados prontos para publicar e me dizer, em passos simples, o que mudou.', '',
      'Antes de me entregar: se você consegue rodar comandos, rode o fiscal (design-system/FISCAL.md) e corrija até passar. Se travar ou precisar de uma decisão minha, pare e me explique em poucas linhas. Se você não consegue rodar comandos, me diga isso e me ensine a rodar o fiscal.', 'Se algo que eu pedir não existir no pacote, me avise em vez de inventar.'].join('\n');
  }
  var A_TPL_TITLE = { 'template-landing': 'seguradora (apresentação e cotação)', 'template-ecommerce': 'loja virtual (com checkout)', 'template-dashboard': 'banco digital (app)', 'template-article-blog': 'blog', 'template-streaming': 'streaming de vídeo' };
  function publishMd(d, extra) {
    extra = extra || {};
    var tem = ['páginas', 'cores'].concat(extra.fontes ? ['fontes'] : [], extra.logo ? ['o seu logo'] : [], extra.fotos ? ['as suas fotos'] : []);
    var lista = tem.slice(0, -1).join(', ') + ' e ' + tem[tem.length - 1];
    return ['# Como colocar o seu site no ar', '', 'Você vai publicar só a pasta `site/`. Ela já tem tudo: ' + lista + '. O caminho recomendado é a Cloudflare Pages: grátis, sem limite de visitas no plano gratuito e rápida no Brasil.', '',
      '## Recomendado: Cloudflare Pages (grátis, arrastar e soltar)', '1. Crie uma conta grátis em cloudflare.com.', '2. No painel, abra "Workers e Pages" e escolha criar um projeto do tipo Pages com envio de arquivos (upload).', '3. Dê um nome ao projeto (ele vira o endereço, algo como nome.pages.dev).', '4. Arraste a pasta `site/` para a área indicada e confirme.', '5. Em um minuto o site está no ar. Para usar um domínio seu (ex.: www.suapadaria.com.br), use a opção de domínios personalizados do projeto.', '',
      '## Alternativa: Netlify Drop', 'Serve para um teste rápido (abra app.netlify.com/drop e arraste a pasta `site/`), mas o plano grátis tem limite mensal de uso. Para o site de verdade, prefira a Cloudflare Pages.', '',
      '## Antes de publicar, confira', '- Abra `site/index.html` no navegador e veja se está tudo como você quer.', '- Troque os textos de exemplo (a sua IA ajuda: veja PEDIDO-PARA-IA.md).', '- Formulários e carrinho são só a parte visual. Para receber mensagens ou pagamentos de verdade, você vai precisar de um serviço (a sua IA pode indicar e configurar).', '',
      '## Para atualizar depois', 'Altere os arquivos e envie a pasta `site/` de novo, do mesmo jeito. O endereço continua o mesmo.', '',
      'Os nomes dos menus das plataformas mudam com o tempo. Se não achar uma opção, procure por "upload" ou "deploy manual" na ajuda delas.'].join('\n') + '\n';
  }
  function sitePackage(input, A, opts) {
    opts = opts || {};
    var ex = exportFiles(input, A), d = ex.derived, files = {}, ff = [];
    var tid = opts.template && A.templates.some(function (t) { return t.id === opts.template; }) ? opts.template : 'template-landing';
    var head = A.templates.filter(function (t) { return t.id === tid; })[0]; if (head && head.group && head.group !== tid) tid = head.group;
    var group = siteGroup(tid, A), fotosExemplo = false;
    A.templates.filter(function (t) { return group.indexOf(t.id) >= 0; }).forEach(function (t) {
      var h = sitePage(t, d, opts, '');
      if (h.indexOf('images.unsplash.com') > -1) fotosExemplo = true;
      files['site/' + t.id + '.html'] = h;
      if (t.id === group[0]) files['site/index.html'] = h;
    });
    files['site/tokens.css'] = ex.files['tokens.css']; files['site/base.css'] = A.baseCss; files['site/components.js'] = A.componentsJs;
    ex.fontFiles.forEach(function (f) { ff.push('site/' + f); ff.push('design-system/' + f); });
    if (opts.logo && opts.logo.bytes) files['site/logo.' + opts.logo.ext] = opts.logo.bytes;
    (opts.photos || []).forEach(function (p) { files['site/fotos/' + p.name] = p.bytes; });
    Object.keys(ex.files).forEach(function (k) { files['design-system/' + k] = ex.files[k]; });
    files['PEDIDO-PARA-IA.md'] = askAi(d, Object.assign({}, opts, { template: tid })) + (fotosExemplo ? '\n\nImportante: ' + IMG_NOTE + ' Me ajude a trocar cada uma, com uma descrição curta para quem não enxerga.' : '') + '\n';
    files['COMO-PUBLICAR.md'] = publishMd(d, { fontes: ex.fontFiles.length > 0, logo: !!(opts.logo && opts.logo.bytes), fotos: (opts.photos || []).length > 0 });
    files['LEIA-ME.md'] = ['# ' + d.input.name + ': o seu site', '', '1. Abra `site/index.html` para ver o site.', '2. Para ajustar os textos, abra a sua IA (Claude, ChatGPT ou outra), anexe este .zip e cole o conteúdo de `PEDIDO-PARA-IA.md`.', '3. Antes de publicar, peça à IA para rodar o fiscal (`design-system/FISCAL.md`): ele reprova o que saiu do manual e ela corrige até passar.', '4. Para colocar no ar, siga `COMO-PUBLICAR.md`.', '', 'A pasta `design-system/` guarda as regras do seu site. Ela não precisa ser publicada.', '', 'Quer entender por que o site foi feito assim? Leia `design-system/CONCEITOS-DE-UX.md`: são 14 ideias simples que fazem um site vender mais e atender todo mundo.'].concat(fotosExemplo ? ['', '## Antes de publicar: troque as fotos', '', IMG_NOTE] : []).join('\n') + '\n';
    return { files: files, fontFiles: ff, derived: d, template: tid };
  }

  // ---------- zip (store, sem compressao; sem dependencias) ----------
  var CRC = (function () { var t = [], c, n, k; for (n = 0; n < 256; n++) { c = n; for (k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crc32(b) { var c = 0xFFFFFFFF; for (var i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  function utf8(s) { if (typeof TextEncoder !== 'undefined') return new TextEncoder().encode(s); return Uint8Array.from(Buffer.from(s, 'utf8')); }
  function zip(files, folder) {
    var parts = [], central = [], offset = 0, names = Object.keys(files), dosTime = 0, dosDate = (46 << 9) | (1 << 5) | 1;
    names.forEach(function (n) {
      var name = utf8((folder ? folder + '/' : '') + n), data = files[n] instanceof Uint8Array ? files[n] : utf8(files[n]), crc = crc32(data);
      var h = new DataView(new ArrayBuffer(30)); h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(8, 0, true);
      h.setUint16(10, dosTime, true); h.setUint16(12, dosDate, true); h.setUint32(14, crc, true); h.setUint32(18, data.length, true); h.setUint32(22, data.length, true); h.setUint16(26, name.length, true); h.setUint16(28, 0, true);
      parts.push(new Uint8Array(h.buffer), name, data);
      var c = new DataView(new ArrayBuffer(46)); c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(10, 0, true);
      c.setUint16(12, dosTime, true); c.setUint16(14, dosDate, true); c.setUint32(16, crc, true); c.setUint32(20, data.length, true); c.setUint32(24, data.length, true); c.setUint16(28, name.length, true); c.setUint32(42, offset, true);
      central.push(new Uint8Array(c.buffer), name);
      offset += 30 + name.length + data.length;
    });
    var csize = central.reduce(function (s, p) { return s + p.length; }, 0);
    var e = new DataView(new ArrayBuffer(22)); e.setUint32(0, 0x06054b50, true); e.setUint16(8, names.length, true); e.setUint16(10, names.length, true); e.setUint32(12, csize, true); e.setUint32(16, offset, true);
    var all = parts.concat(central, [new Uint8Array(e.buffer)]), total = all.reduce(function (s, p) { return s + p.length; }, 0), out = new Uint8Array(total), pos = 0;
    all.forEach(function (p) { out.set(p, pos); pos += p.length; });
    return out;
  }

  return { derive: derive, exportFiles: exportFiles, sitePackage: sitePackage, askAi: function (inp, o) { return askAi(derive(inp), o); }, sitePage: function (t, inp, o, r) { return sitePage(t, derive(inp), o, r || ''); }, fontFiles: fontFiles, zip: zip, contrast: contrast, norm: norm, TAGS: TAGS, FONTS: FONTS, BGS: BGS, DEFAULTS: DEFAULTS, RULES: RULES };
});
