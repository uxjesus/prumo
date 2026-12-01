/* ds-page.js — editor da página /design-system. Sem dependências; tudo roda no navegador. */
(function () {
  'use strict';
  // Prévias são vitrines: links e envios de formulário dentro delas não navegam
  // (senão a página inteira abre dentro da caixinha). Âncoras (#) continuam funcionando.
  var STAY = '<script>document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(!a)return;e.preventDefault();var h=a.getAttribute("href")||"";if(h.length>1&&h.charAt(0)==="#"){var t=document.getElementById(h.slice(1));if(t)t.scrollIntoView();}},true);document.addEventListener("submit",function(e){e.preventDefault();},true);(function(){var n=document.createElement("p");n.setAttribute("role","status");n.style.cssText="position:fixed;left:8px;right:8px;bottom:8px;margin:0;padding:8px 12px;border-radius:8px;background:#17352a;color:#fff;font:500 13px/1.4 system-ui,sans-serif;z-index:99;text-align:center";n.hidden=true;document.body.appendChild(n);var t;document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("button,[role=button]");if(!b||b.disabled)return;var m=0,o=new MutationObserver(function(r){m+=r.length;});o.observe(document.body,{subtree:true,childList:true,attributes:true,characterData:true});setTimeout(function(){o.disconnect();if(m)return;n.textContent="Exemplo: no seu site, este botão faz a ação dele.";n.hidden=false;clearTimeout(t);t=setTimeout(function(){n.hidden=true;},2200);},180);});})();<\/script>';
  var A = window.DS_ASSETS, E = window.DSEngine;
  var root = document.getElementById('ds-editor');
  if (!A || !E || !root) return;
  root.hidden = false;

  var $ = function (id) { return document.getElementById(id); };
  var state = Object.assign({}, E.DEFAULTS, { name: 'Meu design system' });
  var els = { name: $('f-name'), brand: $('f-brand'), brandC: $('f-brand-c'), accent: $('f-accent'), accentC: $('f-accent-c'), radius: $('f-radius'), radiusO: $('f-radius-o'), font: $('f-font'), status: $('ds-status'), frame: $('ds-frame'), toast: $('ds-toast') };

  Object.keys(E.FONTS).forEach(function (k) { var o = document.createElement('option'); o.value = k; o.textContent = E.FONTS[k].label; els.font.appendChild(o); });

  function setControls() {
    els.name.value = state.name; els.brand.value = state.brand; els.brandC.value = state.brand;
    els.accent.value = state.accent; els.accentC.value = state.accent; els.radius.value = state.radius;
    els.radiusO.textContent = state.radius + ' px'; els.font.value = state.font;
  }

  function sampleHtml() {
    return '<main class="container" style="padding-block:var(--space-5)">' +
      '<h1 style="margin:0 0 var(--space-2);font-size:1.75rem">' + esc(state.name) + '</h1>' +
      '<p style="margin:0 0 var(--space-4);color:var(--color-text-muted)">Prévia ao vivo com as suas escolhas.</p>' +
      '<p style="display:flex;flex-wrap:wrap;gap:var(--space-3);margin:0 0 var(--space-4)"><button class="btn btn--primary" type="button">Primário</button><button class="btn btn--secondary" type="button">Secundário</button></p>' +
      '<ul style="display:flex;flex-wrap:wrap;gap:var(--space-2);margin:0 0 var(--space-5);padding:0;list-style:none">' +
      ['mint:Concluído', 'sun:Em revisão', 'lilac:Mobile', 'sky:Saúde', 'coral:Urgente', 'outline:Rascunho'].map(function (t) { var p = t.split(':'); return '<li><span class="tag tag--' + p[0] + '">' + p[1] + '</span></li>'; }).join('') + '</ul>' +
      '<div class="field" style="margin-bottom:var(--space-5)"><label for="p-email">E-mail (obrigatório)</label><input id="p-email" type="email" autocomplete="email" value="nome@" aria-invalid="true" aria-describedby="p-help p-err"><p class="field-help" id="p-help">Usado só para responder.</p><p class="field-error" id="p-err" role="alert">Falta o domínio. Exemplo: nome@site.com</p></div>' +
      '<div style="display:grid;gap:var(--space-4);grid-template-columns:repeat(auto-fit,minmax(200px,1fr));margin-bottom:var(--space-5)">' +
      '<div class="metric-card"><p class="metric-card__value">18%</p><p class="metric-card__label">menos chamados</p></div>' +
      '<div class="metric-card metric-card--mint"><p class="metric-card__value">3 meses</p><p class="metric-card__label">do kickoff à loja</p></div></div>' +
      '<article class="work-card" style="margin-bottom:var(--space-5)"><p class="work-card__eyebrow">Case · Saúde · 2019</p><p class="work-card__metric">3 meses</p><p class="work-card__desc">Liderei o design de um app de educação continuada, do primeiro workshop ao envio à loja.</p><ul class="work-card__tags"><li class="tag tag--teal">Saúde</li><li class="tag tag--lilac">Mobile</li></ul><p style="margin:0"><a class="btn btn--cta work-card__link" href="#">Ver o case</a></p></article>' +
      '<figure class="testimonial"><blockquote class="testimonial__quote" style="margin:0 0 var(--space-3)">Aprende rápido, é dedicado e mantém a conexão com a liderança.</blockquote><figcaption class="testimonial__author">Nome Sobrenome, Cargo · ex-gestor</figcaption></figure>' +
      '</main>';
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  // v0.9: tema da prévia (claro ou escuro), só para ver; o pacote baixado traz os dois.
  var previewTheme = 'light';
  document.querySelectorAll('[data-theme-pick]').forEach(function (b) {
    b.addEventListener('click', function () {
      previewTheme = b.getAttribute('data-theme-pick');
      document.querySelectorAll('[data-theme-pick]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      render(); if (typeof refreshFrames === 'function') refreshFrames();
    });
  });
  function themed(h) { return h.replace(/<html lang="pt-BR"/i, '<html lang="pt-BR" data-theme="' + previewTheme + '"'); }
  var lastDerived = null;
  function render(announce) {
    var out = E.exportFiles(state, A), d = out.derived; lastDerived = out;
    var total = d.report.rows.length, okN = d.report.rows.filter(function (r) { return r.ok; }).length;
    var html = '<strong>' + (d.report.allPass ? 'Contraste AAA: ' + okN + ' de ' + total + ' pares passam.' : 'Atenção: ' + (total - okN) + ' pares falham.') + '</strong>';
    if (d.notes.length) html += '<ul>' + d.notes.map(function (n) { return '<li>' + esc(n.text) + '</li>'; }).join('') + '</ul>';
    if (d.reportDark) { var okD = d.reportDark.rows.filter(function (r) { return r.ok; }).length; html += '<br>' + (d.reportDark.allPass ? 'Modo escuro: ' + okD + ' de ' + d.reportDark.rows.length + ' pares passam.' : 'Modo escuro: ' + (d.reportDark.rows.length - okD) + ' pares falham.'); }
    els.status.innerHTML = html;
    var css = out.files['tokens.css'].replace(/url\("fonts\//g, 'url("' + FONT_BASE) + A.baseCss;
    if (typeof refreshFrames === 'function' && compFrames && (compFrames.length || (liveFrames && liveFrames.length))) refreshFrames();
    els.frame.srcdoc = themed('<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Prévia dos componentes</title><style>' + css + '</style></head><body>' + sampleHtml() + STAY + '</body></html>');
  }
  els.frame.addEventListener('load', function () {
    try { var h = els.frame.contentDocument.documentElement.scrollHeight; els.frame.style.height = Math.max(520, h + 8) + 'px'; } catch (e) { /* mesma origem; ignora */ }
  });

  var timer;
  function schedule() { clearTimeout(timer); timer = setTimeout(render, 350); }
  function hexInput(textEl, colorEl, key) {
    textEl.addEventListener('input', function () { var v = E.norm(textEl.value); if (v) { state[key] = v; colorEl.value = v; textEl.removeAttribute('aria-invalid'); schedule(); } else textEl.setAttribute('aria-invalid', 'true'); });
    textEl.addEventListener('blur', function () { if (!E.norm(textEl.value)) { textEl.value = state[key]; textEl.removeAttribute('aria-invalid'); } else textEl.value = state[key]; });
    colorEl.addEventListener('input', function () { state[key] = colorEl.value; textEl.value = colorEl.value; textEl.removeAttribute('aria-invalid'); schedule(); });
  }
  hexInput(els.brand, els.brandC, 'brand'); hexInput(els.accent, els.accentC, 'accent');
  els.name.addEventListener('input', function () { state.name = els.name.value || 'Meu design system'; schedule(); });
  els.radius.addEventListener('input', function () { state.radius = Number(els.radius.value); els.radiusO.textContent = state.radius + ' px'; schedule(); });
  els.font.addEventListener('change', function () { state.font = els.font.value; schedule(); });
  $('ds-form').addEventListener('submit', function (e) { e.preventDefault(); });

  var FONT_BASE = new URL('assets/fonts/', location.href).href;
  function say(el, msg) { el.textContent = ''; setTimeout(function () { el.textContent = msg; }, 30); }
  function slug(s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'design-system'; }

  // v0.4.2: as fontes escolhidas vão dentro do pacote (woff2 + licença OFL), buscadas em assets/fonts/
  $('ds-download').addEventListener('click', function () {
    var out = E.exportFiles(state, A), name = slug(out.derived.input.name), btn = this;
    function entregar(faltou) {
      var blob = new Blob([E.zip(out.files, name)], { type: 'application/zip' }), url = URL.createObjectURL(blob);
      var a = document.createElement('a'); a.href = url; a.download = name + '.zip'; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
      btn.removeAttribute('aria-disabled');
      say(els.toast, 'Pacote “' + name + '.zip” baixado.' + (faltou ? ' Não consegui incluir as fontes agora; o site usa a fonte do sistema até você colocá-las na pasta fonts/.' : ''));
    }
    var lista = out.fontFiles || [];
    if (!lista.length || typeof fetch !== 'function') return entregar(lista.length > 0);
    btn.setAttribute('aria-disabled', 'true'); say(els.toast, 'Preparando o pacote com as fontes…');
    Promise.all(lista.map(function (f) {
      return fetch('assets/' + f).then(function (r) { if (!r.ok) throw new Error(f); return r.arrayBuffer(); }).then(function (b) { out.files[f] = new Uint8Array(b); });
    })).then(function () { entregar(false); }, function () { lista.forEach(function (f) { delete out.files[f]; }); entregar(true); });
  });
  function copyText(text, done) {
    if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); }); return; }
    var t = document.createElement('textarea'); t.value = text; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t); t.select();
    var ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; } t.remove(); done(ok);
  }
  $('ds-copy-rules').addEventListener('click', function () {
    copyText(E.exportFiles(state, A).files['AGENTS.md'], function (ok) { say(els.toast, ok ? 'Regras para IA copiadas.' : 'Não consegui copiar. Baixe o pacote e abra o AGENTS.md.'); });
  });
  $('ds-reset').addEventListener('click', function () { state = Object.assign({}, E.DEFAULTS, { name: 'Meu design system' }); setControls(); render(); say(els.toast, 'Valores padrão restaurados.'); });
  Array.prototype.forEach.call(document.querySelectorAll('[data-copy]'), function (b) {
    b.addEventListener('click', function () {
      var src = document.querySelector(b.getAttribute('data-copy')); var t = $('ds-toast-prompt');
      copyText(src.textContent.trim(), function (ok) { say(t, ok ? 'Prompt copiado.' : 'Não consegui copiar. Selecione o texto e copie manualmente.'); });
    });
  });

  // ---------- lista de acessibilidade ----------
  var WHO = { all: 'Tudo', ds: 'O sistema garante', builder: 'Quem monta faz', content: 'Conteúdo e mídia', manual: 'Teste manual' };
  var filter = 'all', query = '';
  var chips = $('ds-filters');
  Object.keys(WHO).forEach(function (k) {
    var li = document.createElement('li'), b = document.createElement('button');
    b.type = 'button'; b.className = 'ds-chip'; b.textContent = WHO[k]; b.setAttribute('aria-pressed', k === 'all' ? 'true' : 'false'); b.dataset.k = k;
    b.addEventListener('click', function () { filter = k; Array.prototype.forEach.call(chips.querySelectorAll('button'), function (x) { x.setAttribute('aria-pressed', x.dataset.k === k ? 'true' : 'false'); }); renderA11y(); });
    li.appendChild(b); chips.appendChild(li);
  });
  $('ds-q').addEventListener('input', function (e) { query = e.target.value.trim().toLowerCase(); renderA11y(); });

  function renderA11y() {
    var list = $('ds-a11y-list'), n = 0; list.innerHTML = '';
    A.a11y.forEach(function (i) {
      if (filter !== 'all' && i.who !== filter) return;
      var hay = (i.id + ' ' + i.name + ' ' + i.wcag + ' ' + i.dsDoes + ' ' + i.builderMust + ' ' + i.dont + ' ' + i.howToTest + ' ' + i.category).toLowerCase();
      if (query && hay.indexOf(query) === -1) return;
      n++;
      var li = document.createElement('li'), det = document.createElement('details'); det.className = 'ds-item';
      det.innerHTML = '<summary><span class="ds-id">' + esc(i.id) + '</span><span>' + esc(i.name) + '</span><span class="ds-badge">WCAG ' + esc(i.wcag) + ' · ' + esc(i.level) + '</span><span class="ds-badge ds-badge--' + i.who + '">' + WHO[i.who] + '</span></summary>' +
        '<dl><div><dt>O sistema faz</dt><dd>' + esc(i.dsDoes) + '</dd></div><div><dt>Quem monta deve</dt><dd>' + esc(i.builderMust) + '</dd></div><div><dt>Não faça</dt><dd>' + esc(i.dont) + '</dd></div><div><dt>Como testar</dt><dd>' + esc(i.howToTest) + '</dd></div></dl>';
      li.appendChild(det); list.appendChild(li);
    });
    $('ds-count').textContent = n + ' de ' + A.a11y.length + ' critérios' + (query || filter !== 'all' ? ' encontrados' : '');
  }


  // ---------- galeria de componentes (iframes isolados, com as cores do editor) ----------
  var CAT = A.categories, cat = 'all', cq = '';
  var MINH = { modal: 560, drawer: 560, 'command-palette': 560, 'dropdown-menu': 260, toast: 340, tooltip: 170, 'site-header': 260, 'date-picker': 420, 'cookie-banner': 300, 'sidebar-nav': 260, 'tab-bar': 120 };
  var catsEl = $('ds-cats'), listEl = $('ds-comp-list');
  var catKeys = ['all'].concat(Object.keys(CAT)), catLabel = Object.assign({ all: 'Todos' }, CAT);
  catKeys.forEach(function (k) {
    var li = document.createElement('li'), b = document.createElement('button');
    b.type = 'button'; b.className = 'ds-chip'; b.textContent = catLabel[k]; b.dataset.k = k; b.setAttribute('aria-pressed', k === 'all' ? 'true' : 'false');
    b.addEventListener('click', function () { cat = k; Array.prototype.forEach.call(catsEl.querySelectorAll('button'), function (x) { x.setAttribute('aria-pressed', x.dataset.k === k ? 'true' : 'false'); }); renderComps(); });
    li.appendChild(b); catsEl.appendChild(li);
  });
  $('ds-cq').addEventListener('input', function (e) { cq = e.target.value.trim().toLowerCase(); renderComps(); });
  function frameDoc(ex) {
    var out = lastDerived || E.exportFiles(state, A);
    var js = (ex.behavior || /data-ds-|class="(avatar-toy|prototype-frame)/.test(ex.example)) ? '<script>' + A.componentsJs.replace(/<\/script/g, '<\\/script') + '<\/script>' : '';
    return themed('<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + esc(ex.title) + '</title><style>' + out.files['tokens.css'].replace(/url\("fonts\//g, 'url("' + FONT_BASE) + A.baseCss + 'body{padding:var(--space-5);--cookie-position:static}.toast-region{position:fixed}</style></head><body>' + ex.example + js + STAY + '</body></html>');
  }
  /* Exemplos com animação sem fim (carregando, esqueleto, faixa de logos) só animam quando estão na tela.
     Fora dela, pausam: a página não fica redesenhando o tempo todo e o resto (como o prumo) não engasga. */
  var offIO = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { e.target.__on = e.isIntersecting; setOff(e.target); });
  }, { rootMargin: '100px' }) : null;
  function setOff(f) {
    try { var d = f.contentDocument; if (!d || !d.documentElement) return;
      if (!d.getElementById('ds-off-css')) { var st = d.createElement('style'); st.id = 'ds-off-css'; st.textContent = 'html.ds-off *,html.ds-off *::before,html.ds-off *::after{animation-play-state:paused!important}'; (d.head || d.documentElement).appendChild(st); }
      d.documentElement.classList.toggle('ds-off', !f.__on);
    } catch (e) {}
  }
  function fit(f, id) {
    if (offIO) { f.__on = false; offIO.observe(f); f.addEventListener('load', function () { setOff(f); }); }
    f.addEventListener('load', function () { try { var h = f.contentDocument.documentElement.scrollHeight; f.style.height = Math.max(MINH[id] || 0, h + 4) + 'px'; } catch (e) { f.style.height = (MINH[id] || 320) + 'px'; } });
  }
  var compFrames = [];
  function renderComps() {
    listEl.innerHTML = ''; compFrames = []; var n = 0;
    A.examples.forEach(function (ex) {
      if (cat !== 'all' && ex.category !== cat) return;
      var meta = A.catalog.components.filter(function (c) { return c.name === ex.id; })[0];
      var hay = (ex.id + ' ' + ex.title + ' ' + ex.purpose + ' ' + CAT[ex.category]).toLowerCase();
      if (cq && hay.indexOf(cq) === -1) return;
      n++;
      var li = document.createElement('li'); li.className = 'ds-comp';
      var hid = 'ds-c-' + ex.id;
      li.innerHTML = '<h3 id="' + hid + '">' + esc(ex.title) + '<code>' + esc(ex.id) + '</code></h3><p>' + esc(ex.purpose) + '</p>';
      var f = document.createElement('iframe'); f.title = 'Exemplo: ' + ex.title; f.setAttribute('loading', 'lazy'); f.style.height = (MINH[ex.id] || 160) + 'px';
      fit(f, ex.id); f.srcdoc = frameDoc(ex); li.appendChild(f); compFrames.push([f, ex]);
      var det = document.createElement('details');
      det.innerHTML = '<summary>Quando usar, quando não usar e acessibilidade</summary><dl class="ds-rules"><div><dt>Quando usar</dt><dd>' + meta.whenToUse.map(esc).join('; ') + '</dd></div><div><dt>Quando não usar</dt><dd>' + meta.whenNotToUse.map(esc).join('; ') + '</dd></div><div><dt>Acessibilidade embutida</dt><dd>' + esc(meta.a11y) + '</dd></div></dl>';
      li.appendChild(det);
      var row = document.createElement('div'); row.className = 'ds-btnrow';
      var cb = document.createElement('button'); cb.type = 'button'; cb.className = 'btn btn--secondary'; cb.textContent = 'Copiar HTML de ' + ex.title;
      cb.addEventListener('click', function () { copyText(ex.example, function (ok) { say($('ds-toast-comp'), ok ? 'HTML de “' + ex.title + '” copiado.' : 'Não consegui copiar. Baixe o pacote e abra components/' + ex.id + '.html.'); }); });
      row.appendChild(cb); li.appendChild(row); listEl.appendChild(li);
    });
    $('ds-ccount').textContent = n + ' de ' + A.examples.length + ' componentes' + (cq || cat !== 'all' ? ' encontrados' : '');
  }
  var ctimer; function refreshFrames() { clearTimeout(ctimer); ctimer = setTimeout(function () { compFrames.concat(liveFrames).forEach(function (p) { p[0].srcdoc = frameDoc(p[1]); }); }, 500); }
  // Vitrine "ao vivo" no topo da página: as mesmas peças do catálogo, com as cores do editor.
  var liveFrames = [];
  (function renderLive() {
    var ul = $('ds-live'); if (!ul) return;
    ul.getAttribute('data-ids').split(',').forEach(function (id) {
      var ex = A.examples.filter(function (e) { return e.id === id; })[0]; if (!ex) return;
      var li = document.createElement('li');
      li.innerHTML = '<h3>' + esc(ex.title) + '<code>' + esc(ex.id) + '</code></h3>';
      var f = document.createElement('iframe'); f.title = 'Componente ao vivo: ' + ex.title; f.setAttribute('loading', 'lazy'); f.style.height = (MINH[id] || 180) + 'px';
      fit(f, id); f.srcdoc = frameDoc(ex); li.appendChild(f); ul.appendChild(li); liveFrames.push([f, ex]);
    });
  })();
  setControls(); render(); renderA11y(); renderComps();
})();

/* Prumo que balança (hub). Brincadeira opcional: cada toque empurra o prumo no sentido em que ele já vai,
   então tocar seguido faz balançar mais e mais (com teto). Para sozinho em poucos segundos.
   Leve: o balanço é calculado uma vez por toque e entregue ao navegador como uma animação de transform
   (Web Animations). Quem anima é o compositor; não há laço em JS nem mudança de estilo a cada quadro.
   "Reduzir movimento": não gira; o peso só acende por um instante. */
(function () {
  var b = document.querySelector('[data-plumb]');
  if (!b) return;
  var reduce = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var K = 15.4, A = 0.5, WD = Math.sqrt(K - A * A), MAX = 38, STEP = 1 / 30;
  var anim = null, t0 = 0, th0 = 0, om0 = 0, streak = 0, lastTap = 0;
  /* posição (graus) e velocidade no instante t de um pêndulo amortecido que partiu de th0/om0 */
  function at(t) {
    var e = Math.exp(-A * t), c = Math.cos(WD * t), s = Math.sin(WD * t), B = (om0 + A * th0) / WD;
    var th = e * (th0 * c + B * s);
    var om = e * ((-th0 * WD + B * (-A)) * s + (B * WD - A * th0) * c);
    return [th, om];
  }
  b.addEventListener('click', function () {
    if (reduce.matches) {
      b.classList.add('is-lit');
      setTimeout(function () { b.classList.remove('is-lit'); }, 700);
      return;
    }
    var now = performance.now();
    streak = now - lastTap < 1500 ? Math.min(streak + 1, 6) : 0; lastTap = now;
    var cur = anim && anim.playState === 'running' ? at((now - t0) / 1000) : [0, 0];
    var th = cur[0], om = cur[1];
    var dir = Math.abs(om) > 1 ? (om > 0 ? 1 : -1) : (th > 0 ? -1 : 1);
    om += dir * (70 + streak * 20);
    var amp = Math.sqrt(th * th + om * om / K);
    if (amp > MAX) { th *= MAX / amp; om *= MAX / amp; amp = MAX; }
    th0 = th; om0 = om; t0 = now;
    var dur = Math.max(0.5, Math.log(amp / 0.3) / A), frames = [], n = Math.ceil(dur / STEP);
    for (var i = 0; i <= n; i++) frames.push({ transform: 'rotate(' + at(i * STEP)[0].toFixed(2) + 'deg)' });
    frames[n] = { transform: 'rotate(0deg)' };
    if (anim) anim.cancel();
    anim = b.animate(frames, { duration: dur * 1000, easing: 'linear' });
  });
})();
