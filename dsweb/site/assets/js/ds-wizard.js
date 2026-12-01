/* ds-wizard.js: assistente "crie o seu site em 3 passos". Sem dependências, tudo roda no navegador.
   Nada é enviado para servidor: logo e fotos ficam na memória da página até a pessoa baixar o .zip. */
(function () {
  'use strict';
  var A = window.DS_ASSETS, E = window.DSEngine;
  if (!A || !E) return;
  var $ = function (id) { return document.getElementById(id); };
  var FONT_BASE = new URL('assets/fonts/', location.href).href;
  var KEY = 'ds-wizard-v1';
  var state = { name: '', font: 'system', brand: '#17352a', accent: '#c9a227', radius: 8, bg: 'branco', template: 'template-landing', about: '' };
  try { var saved = JSON.parse(sessionStorage.getItem(KEY) || 'null'); if (saved) Object.keys(state).forEach(function (k) { if (saved[k] !== undefined) state[k] = saved[k]; }); } catch (e) { /* sem armazenamento: segue com o padrão */ }
  var logo = null;   // { ext, bytes, url, name }
  var photos = [];   // { name, bytes, url, alt }
  var step = 1, previewW = 390;

  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignora */ } }
  function esc(x) { return String(x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function say(msg) { var t = $('wz-aviso'); t.textContent = ''; setTimeout(function () { t.textContent = msg; }, 30); }
  function slug(s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'meu-site'; }
  function input() { return { name: state.name || 'Seu negócio', brand: state.brand, accent: state.accent, radius: state.radius, font: state.font, bg: state.bg }; }

  // ---------- opções geradas a partir do motor ----------
  var fontBox = $('wz-fontes');
  Object.keys(E.FONTS).forEach(function (k) {
    var f = E.FONTS[k], id = 'wz-f-' + k;
    fontBox.insertAdjacentHTML('beforeend', '<div class="choice"><input type="radio" name="fonte" id="' + id + '" value="' + k + '"' + (state.font === k ? ' checked' : '') + '><label for="' + id + '">' + esc(f.label) + '</label></div>');
  });
  var bgBox = $('wz-fundos');
  Object.keys(E.BGS).forEach(function (k) {
    var id = 'wz-b-' + k;
    bgBox.insertAdjacentHTML('beforeend', '<div class="choice"><input type="radio" name="fundo" id="' + id + '" value="' + k + '"' + (state.bg === k ? ' checked' : '') + '><label for="' + id + '">' + esc(E.BGS[k]) + '</label></div>');
  });
  var tplBox = $('wz-modelos');
  A.templates.filter(function (t) { return (t.group || t.id) === t.id; }).forEach(function (t) {
    var id = 'wz-m-' + t.id;
    tplBox.insertAdjacentHTML('beforeend', '<div class="choice"><input type="radio" name="modelo" id="' + id + '" value="' + t.id + '"' + (state.template === t.id ? ' checked' : '') + '><label for="' + id + '">' + esc(t.title) + '<small>' + esc(t.desc) + '</small></label></div>');
  });
  document.querySelectorAll('input[name="raio"]').forEach(function (r) { r.checked = Number(r.value) === Number(state.radius); });
  $('wz-nome').value = state.name; $('wz-sobre').value = state.about;
  ['cor', 'dest'].forEach(function (k) { var v = k === 'cor' ? state.brand : state.accent; $('wz-' + k).value = v; $('wz-' + k + '-pick').value = v; });

  // ---------- prévia ao vivo ----------
  var frame = $('wz-frame'), box = $('wz-frame-box'), timer = null;
  function previewDoc() {
    var t = A.templates.filter(function (x) { return x.id === state.template; })[0] || A.templates[0];
    var opts = { logo: logo ? { ext: logo.ext } : null, photos: photos.length ? [{ name: photos[0].name, alt: photos[0].alt }] : [] };
    var out = E.exportFiles(input(), A);
    var h = E.sitePage(t, input(), opts, '');
    var css = out.files['tokens.css'].replace(/url\("fonts\//g, 'url("' + FONT_BASE) + A.baseCss;
    h = h.replace(/<link rel="stylesheet" href="tokens\.css"><link rel="stylesheet" href="base\.css">/, '<style>' + css.replace(/<\/style/g, '<\\/style') + '</style>');
    h = h.replace(/<script src="components\.js" defer><\/script>/, '<script>' + A.componentsJs.replace(/<\/script/g, '<\\/script') + '<\/script>' +
      '<script>document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(a&&a.getAttribute("href").charAt(0)!=="#"){e.preventDefault()}},true);document.addEventListener("submit",function(e){e.preventDefault()},true)<\/script>');
    if (logo) h = h.split('src="logo.' + logo.ext + '"').join('src="' + logo.url + '"');
    if (photos.length) h = h.split('src="fotos/' + photos[0].name + '"').join('src="' + photos[0].url + '"');
    return { html: h, derived: out.derived };
  }
  // v0.9: tema da prévia (claro ou escuro), só para ver; o pacote baixado traz os dois.
  var previewTheme = 'light';
  document.querySelectorAll('[data-theme-pick]').forEach(function (b) {
    b.addEventListener('click', function () {
      previewTheme = b.getAttribute('data-theme-pick');
      document.querySelectorAll('[data-theme-pick]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      render();
    });
  });
  function themed(h) { return h.replace(/<html lang="pt-BR"/i, '<html lang="pt-BR" data-theme="' + previewTheme + '"'); }
  function fit() {
    var bw = box.clientWidth, w = previewW, sc = Math.min(1, bw / w);
    frame.style.width = w + 'px'; frame.style.height = (box.clientHeight / sc) + 'px';
    frame.style.transform = 'scale(' + sc + ')';
    frame.style.left = (sc === 1 ? Math.max(0, (bw - w) / 2) : 0) + 'px';
  }
  function render() {
    var p = previewDoc(), d = p.derived;
    // A prévia é vitrine: links e formulários dentro dela não abrem outra página dentro da caixinha.
    var stay = '<script>document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(!a)return;e.preventDefault();var h=a.getAttribute("href")||"";if(h.length>1&&h.charAt(0)==="#"){var t=document.getElementById(h.slice(1));if(t)t.scrollIntoView();}},true);document.addEventListener("submit",function(e){e.preventDefault();},true);<\/script>';
    var ph = themed(p.html); frame.srcdoc = /<\/body>/i.test(ph) ? ph.replace(/<\/body>/i, stay + '</body>') : ph + stay; fit();
    var notes = d.notes.filter(function (n) { return n.level !== 'info'; });
    $('wz-notas').innerHTML = notes.map(function (n) { return '<p>' + esc(n.text) + '</p>'; }).join('');
    var rows = d.report.rows, ok = rows.filter(function (r) { return r.ok; }).length;
    $('wz-contraste').textContent = d.report.allPass ? 'Contraste no nível máximo (AAA): ' + ok + ' de ' + rows.length + ' combinações de cor passam.' : 'Atenção: ' + (rows.length - ok) + ' combinações de cor não passam.';
    pedidoAtual();
  }
  // Gera o pedido na hora (sem esperar a prévia), para copiar nunca levar um texto desatualizado.
  function pedidoAtual() { var t = E.askAi(input(), { template: state.template, about: state.about, photos: photos }); $('wz-pedido').value = t; return t; }
  function soon() { clearTimeout(timer); timer = setTimeout(render, 120); }
  addEventListener('resize', fit);
  document.querySelectorAll('[data-w]').forEach(function (b) {
    b.addEventListener('click', function () {
      previewW = Number(b.getAttribute('data-w'));
      document.querySelectorAll('[data-w]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      fit();
    });
  });

  // ---------- campos ----------
  $('wz-nome').addEventListener('input', function (e) { state.name = e.target.value.trim(); if (state.name) clearErr(); save(); soon(); });
  $('wz-sobre').addEventListener('input', function (e) { state.about = e.target.value; save(); soon(); });
  document.addEventListener('change', function (e) {
    var t = e.target;
    if (t.name === 'fonte') state.font = t.value;
    else if (t.name === 'fundo') state.bg = t.value;
    else if (t.name === 'raio') state.radius = Number(t.value);
    else if (t.name === 'modelo') state.template = t.value;
    else return;
    save(); soon();
  });
  function hex(v) { v = String(v).trim(); if (v.charAt(0) !== '#') v = '#' + v; return /^#[0-9a-fA-F]{6}$/.test(v) ? v.toLowerCase() : (/^#[0-9a-fA-F]{3}$/.test(v) ? ('#' + v[1] + v[1] + v[2] + v[2] + v[3] + v[3]).toLowerCase() : null); }
  [['cor', 'brand'], ['dest', 'accent']].forEach(function (p) {
    var txt = $('wz-' + p[0]), pick = $('wz-' + p[0] + '-pick');
    txt.addEventListener('input', function () {
      var h = hex(txt.value);
      if (h) { txt.removeAttribute('aria-invalid'); pick.value = h; state[p[1]] = h; save(); soon(); }
      else if (txt.value.length >= 4) txt.setAttribute('aria-invalid', 'true');
    });
    txt.addEventListener('blur', function () { if (!hex(txt.value)) { txt.value = state[p[1]]; txt.removeAttribute('aria-invalid'); } });
    pick.addEventListener('input', function () { txt.value = pick.value; txt.removeAttribute('aria-invalid'); state[p[1]] = pick.value; save(); soon(); });
  });

  // ---------- logo e fotos (só na memória) ----------
  var EXT = { 'image/png': 'png', 'image/svg+xml': 'svg', 'image/jpeg': 'jpg', 'image/webp': 'webp' };
  function readFile(f) { return new Promise(function (ok, no) { var r = new FileReader(); r.onload = function () { ok(new Uint8Array(r.result)); }; r.onerror = no; r.readAsArrayBuffer(f); }); }
  $('wz-logo').addEventListener('change', function (e) {
    var f = e.target.files && e.target.files[0]; e.target.value = '';
    if (!f) return;
    if (!EXT[f.type]) return say('Esse formato de logo não funciona aqui. Use PNG, SVG, JPG ou WebP.');
    if (f.size > 2 * 1024 * 1024) return say('O logo tem mais de 2 MB. Use uma versão menor.');
    readFile(f).then(function (bytes) {
      if (logo) URL.revokeObjectURL(logo.url);
      logo = { ext: EXT[f.type], bytes: bytes, url: URL.createObjectURL(f), name: f.name };
      $('wz-logo-nome').textContent = 'Logo: ' + f.name; $('wz-logo-tirar').hidden = false; soon();
    }, function () { say('Não consegui ler o arquivo do logo. Tente de novo.'); });
  });
  $('wz-logo-tirar').addEventListener('click', function () {
    if (logo) URL.revokeObjectURL(logo.url); logo = null;
    $('wz-logo-nome').textContent = 'Nenhum logo escolhido'; this.hidden = true; $('wz-logo').focus(); soon();
  });
  function renderPhotos() {
    $('wz-lista-fotos').innerHTML = photos.map(function (p, i) {
      return '<li><img src="' + p.url + '" alt=""><div class="field"><label for="wz-alt-' + i + '">Descrição da foto ' + (i + 1) + ' (para quem não enxerga)</label><input id="wz-alt-' + i + '" type="text" data-i="' + i + '" value="' + esc(p.alt) + '" placeholder="Ex.: Pães de fermentação natural na vitrine"><button class="btn btn--secondary" type="button" data-rm="' + i + '">Tirar a foto ' + (i + 1) + '</button></div></li>';
    }).join('');
  }
  $('wz-fotos').addEventListener('change', function (e) {
    var fs = Array.prototype.slice.call(e.target.files || []); e.target.value = '';
    var aceitas = fs.filter(function (f) { return /^image\/(jpeg|png|webp)$/.test(f.type) && f.size <= 5 * 1024 * 1024; }).slice(0, Math.max(0, 6 - photos.length));
    if (aceitas.length < fs.length) say('Algumas fotos ficaram de fora: o limite é 6 fotos de até 5 MB, em JPG, PNG ou WebP.');
    Promise.all(aceitas.map(readFile)).then(function (all) {
      all.forEach(function (bytes, i) {
        var f = aceitas[i], n = photos.length + 1;
        photos.push({ name: 'foto-' + n + '.' + (EXT[f.type] || 'jpg'), bytes: bytes, url: URL.createObjectURL(f), alt: '' });
      });
      renderPhotos(); soon();
    });
  });
  $('wz-lista-fotos').addEventListener('input', function (e) { var i = e.target.getAttribute('data-i'); if (i !== null) { photos[i].alt = e.target.value; soon(); } });
  $('wz-lista-fotos').addEventListener('click', function (e) {
    var i = e.target.getAttribute('data-rm'); if (i === null) return;
    URL.revokeObjectURL(photos[i].url); photos.splice(Number(i), 1);
    photos.forEach(function (p, j) { p.name = 'foto-' + (j + 1) + '.' + p.name.split('.').pop(); });
    renderPhotos(); soon(); say('Foto retirada.'); $('wz-fotos').focus();
  });

  // ---------- passos ----------
  function clearErr() { var n = $('wz-nome'); n.removeAttribute('aria-invalid'); n.removeAttribute('aria-describedby'); $('wz-nome-erro').hidden = true; }
  function go(n) {
    if (n > 1 && !state.name) {
      var nm = $('wz-nome'), er = $('wz-nome-erro');
      er.textContent = 'Escreva o nome do negócio para continuar.'; er.hidden = false;
      nm.setAttribute('aria-invalid', 'true'); nm.setAttribute('aria-describedby', 'wz-nome-erro');
      if (step !== 1) show(1); nm.focus(); return;
    }
    show(n);
    var h = document.querySelector('[data-step="' + n + '"] h2'); h.focus();
  }
  function show(n) {
    step = n;
    document.querySelectorAll('[data-step]').forEach(function (s) { s.hidden = Number(s.getAttribute('data-step')) !== n; });
    document.querySelectorAll('[data-step-ind]').forEach(function (li) {
      var i = Number(li.getAttribute('data-step-ind')), st = li.querySelector('[data-step-state]');
      li.removeAttribute('aria-current'); li.removeAttribute('data-done');
      if (i < n) { li.setAttribute('data-done', ''); st.textContent = '(concluído)'; }
      else if (i === n) { li.setAttribute('aria-current', 'step'); st.textContent = '(passo atual)'; }
      else st.textContent = '';
    });
  }
  document.querySelectorAll('[data-go]').forEach(function (b) { b.addEventListener('click', function () { go(Number(b.getAttribute('data-go'))); }); });

  // ---------- baixar e copiar ----------
  $('wz-baixar').addEventListener('click', function () {
    if (!state.name) return go(1);
    var btn = this;
    pedidoAtual();
    var pkg = E.sitePackage(input(), A, { template: state.template, about: state.about, logo: logo ? { ext: logo.ext, bytes: logo.bytes } : null, photos: photos.map(function (p) { return { name: p.name, bytes: p.bytes, alt: p.alt }; }) });
    btn.setAttribute('aria-disabled', 'true'); say('Preparando o seu site…');
    var lista = pkg.fontFiles;
    Promise.all(lista.map(function (f) {
      return fetch('assets/' + f.replace(/^(site|design-system)\//, '')).then(function (r) { if (!r.ok) throw new Error(f); return r.arrayBuffer(); }).then(function (b) { pkg.files[f] = new Uint8Array(b); });
    })).then(function () { entregar(false); }, function () { lista.forEach(function (f) { delete pkg.files[f]; }); entregar(true); });
    function entregar(semFonte) {
      var name = slug(state.name), blob = new Blob([E.zip(pkg.files, name)], { type: 'application/zip' }), url = URL.createObjectURL(blob);
      var a = document.createElement('a'); a.href = url; a.download = name + '.zip'; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
      btn.removeAttribute('aria-disabled');
      $('wz-arquivo').textContent = name + '.zip'; $('wz-feito').hidden = false;
      say('Pronto: ' + name + '.zip baixado. Próximo passo: copie o pedido para a IA.' + (semFonte ? ' As fontes não vieram agora; o site usa a fonte do aparelho até você colocá-las na pasta fonts/.' : ''));
    }
  });
  $('wz-copiar').addEventListener('click', function () {
    var ta = $('wz-pedido'), txt = pedidoAtual();
    function fallback() { ta.focus(); ta.select(); say('Texto selecionado. Agora é só copiar (Ctrl+C ou tocar e segurar).'); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { say('Pedido copiado. Cole na sua IA junto com o .zip.'); }, fallback);
    else fallback();
  });

  show(1); render();
})();
