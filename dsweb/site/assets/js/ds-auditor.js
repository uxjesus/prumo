/* ds-auditor.js: auditor de acessibilidade no navegador (WCAG AAA + regras do design system).
   Lê os arquivos do site localmente, monta a página num iframe e roda o axe-core dentro dele em 390 e 1280 px,
   mais duas regras próprias: alvo de toque de 44 px e nada de rolagem lateral em 320 px. Nada é enviado. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var AXE_URL = new URL('assets/js/axe.min.js', location.href).href;
  var src = 'pasta', files = {}, htmlPages = [], lastIssues = [];

  // Textos em português claro para as regras mais comuns. As demais usam a tradução oficial do axe.
  var PLAIN = {
    'color-contrast-enhanced': ['Texto com pouco contraste', 'Alguns textos estão claros demais em relação ao fundo. A meta AAA é 7 para 1 (4,5 para 1 em textos grandes).', 'Escureça o texto ou clareie o fundo. No design system, use só as cores do tokens.css: elas já passam.'],
    'color-contrast': ['Texto com contraste muito baixo', 'Este texto não passa nem no nível mínimo (AA). Quase ninguém consegue ler no sol ou com a vista cansada.', 'Use as cores de texto do tokens.css.'],
    'image-alt': ['Imagem sem descrição', 'Quem usa leitor de tela não sabe o que a imagem mostra.', 'Coloque um alt curto e útil (ex.: alt="Pães na vitrine"). Se a imagem for só enfeite, use alt="".'],
    'svg-img-alt': ['Ilustração sem nome', 'Uma imagem SVG marcada como imagem não tem descrição.', 'Dê um nome com aria-label ou <title>, ou esconda com aria-hidden="true" se for decorativa.'],
    'role-img-alt': ['Imagem sem nome', 'Um elemento marcado como imagem não tem descrição.', 'Adicione aria-label com uma descrição curta.'],
    'label': ['Campo sem rótulo', 'O leitor de tela não diz o que deve ser digitado no campo.', 'Ligue um <label for="id"> visível a cada campo.'],
    'select-name': ['Lista de opções sem rótulo', 'A lista de seleção não tem nome.', 'Ligue um <label for="id"> à lista.'],
    'button-name': ['Botão sem nome', 'O leitor de tela fala só "botão", sem dizer o que ele faz.', 'Escreva um texto no botão. Se for só ícone, use aria-label (ex.: aria-label="Abrir menu").'],
    'link-name': ['Link sem nome', 'O link não tem texto que diga para onde ele leva.', 'Escreva um texto no link ou use aria-label.'],
    'html-has-lang': ['Página sem idioma', 'O leitor de tela não sabe em que idioma ler e pode pronunciar tudo errado.', 'Use <html lang="pt-BR">.'],
    'document-title': ['Página sem título', 'A aba do navegador e o leitor de tela não dizem que página é esta.', 'Coloque um <title> com o nome da página e do negócio.'],
    'page-has-heading-one': ['Página sem título principal', 'Falta um h1, o título que diz do que a página trata.', 'Use um único <h1> no topo do conteúdo.'],
    'heading-order': ['Títulos fora de ordem', 'Os títulos pulam níveis (ex.: de h2 para h4), o que confunde quem navega por títulos.', 'Siga a ordem h1, h2, h3, sem pular.'],
    'empty-heading': ['Título vazio', 'Há um título sem texto.', 'Escreva o texto ou remova o título.'],
    'landmark-one-main': ['Falta a área principal', 'Sem <main>, quem usa leitor de tela não consegue pular direto para o conteúdo.', 'Envolva o conteúdo principal em <main id="conteudo">.'],
    'region': ['Conteúdo fora das áreas da página', 'Parte do conteúdo não está dentro de cabeçalho, área principal ou rodapé.', 'Coloque tudo dentro de <header>, <main> ou <footer>.'],
    'duplicate-id-aria': ['Identificador repetido', 'Dois elementos usam o mesmo id, e rótulos podem apontar para o elemento errado.', 'Cada id deve ser único na página.'],
    'duplicate-id': ['Identificador repetido', 'Dois elementos usam o mesmo id.', 'Cada id deve ser único na página.'],
    'list': ['Lista montada errado', 'Uma lista tem itens que não são <li>.', 'Dentro de <ul> ou <ol>, use só <li>.'],
    'listitem': ['Item de lista solto', 'Um <li> está fora de uma lista.', 'Coloque o <li> dentro de <ul> ou <ol>.'],
    'meta-viewport': ['Zoom bloqueado', 'A página impede a pessoa de aumentar o texto no celular.', 'Remova user-scalable=no e maximum-scale da tag viewport.'],
    'frame-title': ['Quadro sem título', 'Um iframe não tem título.', 'Adicione title="..." ao iframe.'],
    'nested-interactive': ['Controle dentro de controle', 'Há um botão ou link dentro de outro, o que confunde teclado e leitor de tela.', 'Separe os controles.'],
    'scrollable-region-focusable': ['Área com rolagem fora do teclado', 'Uma área com rolagem não pode ser rolada pelo teclado.', 'Adicione tabindex="0" e um nome (aria-label) à área.'],
    'identical-links-same-purpose': ['Links iguais levando a lugares diferentes', 'Dois links com o mesmo texto vão para endereços diferentes.', 'Deixe o texto de cada link único (ex.: "Ver detalhes do pão de queijo").'],
    'link-in-text-block': ['Link que só se diferencia pela cor', 'No meio do texto, o link precisa de outro sinal além da cor.', 'Mantenha o sublinhado dos links no texto.'],
    'target-size': ['Alvo de toque pequeno demais', 'Botão ou link menor que 24 pixels.', 'Use as peças do design system: elas têm 44 pixels.'],
    'autocomplete-valid': ['Preenchimento automático errado', 'O atributo autocomplete do campo não é válido.', 'Use valores padrão, como autocomplete="email" ou "name".'],
    'tabindex': ['Ordem do teclado alterada', 'Um tabindex maior que zero bagunça a ordem do Tab.', 'Use tabindex="0" ou remova.'],
    'ds-alvo': ['Alvo de toque menor que 44 pixels', 'O nível AAA pede botões e links de pelo menos 44 por 44 pixels, para ninguém errar o toque.', 'Aumente a área do botão ou link (padding) ou use as peças do design system.'],
    'ds-rolagem': ['Página rola para os lados no celular', 'Em uma tela de 320 pixels (celular pequeno), a página fica mais larga que a tela.', 'Procure imagens, tabelas ou textos com largura fixa e deixe-os se ajustarem (max-width: 100%).']
  };
  var IMPACT = { critical: 'Grave', serious: 'Sério', moderate: 'Moderado', minor: 'Leve' };
  var ORDER = { critical: 0, serious: 1, moderate: 2, minor: 3 };

  function esc(x) { return String(x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function status(msg) { var s = $('au-status'); s.textContent = ''; setTimeout(function () { s.textContent = msg; }, 30); }

  // ---------- escolher a fonte ----------
  document.querySelectorAll('[data-src]').forEach(function (b) {
    b.addEventListener('click', function () {
      src = b.getAttribute('data-src');
      document.querySelectorAll('[data-src]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      document.querySelectorAll('[data-panel]').forEach(function (p) { p.hidden = p.getAttribute('data-panel') !== src; });
    });
  });

  // ---------- pasta: lê e cria endereços locais (blob) ----------
  function norm(path) {
    var out = [];
    path.split('/').forEach(function (seg) { if (seg === '..') out.pop(); else if (seg && seg !== '.') out.push(seg); });
    return out.join('/');
  }
  function resolve(base, ref) {
    if (!ref || /^(https?:|data:|blob:|#|mailto:|tel:|javascript:)/i.test(ref)) return null;
    var clean = ref.split('#')[0].split('?')[0];
    if (!clean) return null;
    var dir = base.split('/').slice(0, -1).join('/');
    var p = clean.charAt(0) === '/' ? norm(clean) : norm((dir ? dir + '/' : '') + clean);
    return files[p] ? p : (files[p + 'index.html'] ? p + 'index.html' : null);
  }
  var urls = {};
  function blobFor(path) {
    if (urls[path]) return urls[path];
    var f = files[path];
    if (/\.css$/i.test(path)) {
      // a URL só fica pronta depois de reescrever o CSS (ver prepare)
      return urls[path];
    }
    urls[path] = URL.createObjectURL(f.file); return urls[path];
  }
  function prepare() {
    // CSS primeiro: reescreve url() e @import para os arquivos locais
    var css = Object.keys(files).filter(function (p) { return /\.css$/i.test(p); });
    return Promise.all(css.map(function (p) { return files[p].file.text().then(function (t) { files[p].text = t; }); })).then(function () {
      // dois passes para @import entre arquivos CSS
      for (var pass = 0; pass < 2; pass++) css.forEach(function (p) {
        var t = files[p].text.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g, function (m, q, ref) { var r = resolve(p, ref); return r && (urls[r] || !/\.css$/i.test(r)) ? 'url("' + (urls[r] || blobFor(r)) + '")' : m; })
          .replace(/@import\s+(['"])([^'"]+)\1/g, function (m, q, ref) { var r = resolve(p, ref); return r && urls[r] ? '@import "' + urls[r] + '"' : m; });
        if (urls[p]) URL.revokeObjectURL(urls[p]);
        urls[p] = URL.createObjectURL(new Blob([t], { type: 'text/css' }));
      });
    });
  }
  $('au-pasta').addEventListener('change', function (e) {
    Object.keys(urls).forEach(function (k) { URL.revokeObjectURL(urls[k]); }); urls = {}; files = {};
    var list = Array.prototype.slice.call(e.target.files || []);
    if (!list.length) return;
    var root = (list[0].webkitRelativePath || list[0].name).split('/')[0];
    list.forEach(function (f) { var rel = (f.webkitRelativePath || f.name); rel = rel.indexOf('/') >= 0 ? rel.split('/').slice(1).join('/') : rel; files[rel] = { file: f }; });
    htmlPages = Object.keys(files).filter(function (p) { return /\.html?$/i.test(p) && !/^design-system\//.test(p); }).sort(function (a, b) { return (a === 'index.html' ? -1 : 0) - (b === 'index.html' ? -1 : 0) || a.localeCompare(b); });
    $('au-pasta-nome').textContent = htmlPages.length ? 'Pasta "' + root + '": ' + htmlPages.length + (htmlPages.length === 1 ? ' página' : ' páginas') : 'Não achei nenhuma página .html nessa pasta.';
    var sel = $('au-pagina'); sel.innerHTML = htmlPages.map(function (p) { return '<option>' + esc(p) + '</option>'; }).join('');
    $('au-pagina-box').hidden = htmlPages.length < 2;
  });

  // ---------- página de exemplo (com problemas de propósito) ----------
  var EXEMPLO = '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1"><style>body{font-family:system-ui;margin:0}header{background:#0a7;color:#fff;padding:12px}.claro{color:#9a9a9a}.mini{font-size:12px;padding:2px 4px}.largo{width:480px;background:#eee}</style></head><body>' +
    '<header><b>Padaria Exemplo</b> <a href="#" class="mini">Menu</a></header><div><h3>Pães do dia</h3><img src="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22100%22%3E%3Crect width=%22200%22 height=%22100%22 fill=%22%23d9a066%22/%3E%3C/svg%3E" width="200" height="100">' +
    '<p class="claro">Pão de fermentação natural, assado todo dia às 6h.</p><div class="largo">Tabela de preços com largura fixa</div><input type="email" placeholder="Seu e-mail"> <button><svg width="16" height="16"><circle cx="8" cy="8" r="6"/></svg></button></div></body></html>';

  // ---------- v0.11: fiscal do Prumo (regras do design system nos arquivos da pasta) ----------
  var lastVerdict = null;
  function loadScript(u) { return new Promise(function (ok, no) { var x = document.createElement('script'); x.src = u; x.onload = ok; x.onerror = no; document.head.appendChild(x); }); }
  function runFiscal() {
    if (src !== 'pasta' || !Object.keys(files).length) return Promise.resolve(null);
    var need = [];
    if (!window.DS_ASSETS) need.push(loadScript(new URL('assets/js/ds-assets.js', location.href).href));
    if (!window.PrumoFiscal) need.push(loadScript(new URL('assets/js/ds-fiscal.js', location.href).href));
    var texts = {};
    var paths = Object.keys(files).filter(function (p) { return /\.(html?|css|json)$/i.test(p) && !/^design-system\//.test(p); });
    return Promise.all(need.concat(paths.map(function (p) { return files[p].file.text().then(function (t) { texts[p] = t; }); }))).then(function () {
      var cfg = {}; try { if (texts['prumo-fiscal.json']) cfg = JSON.parse(texts['prumo-fiscal.json']); } catch (e) {}
      var tok = Object.keys(texts).find(function (p) { return /token/.test(p) && /\.css$/.test(p); });
      var A = window.DS_ASSETS;
      var N = window.PrumoFiscal.fiscalNucleo({ baseCss: A.baseCss, tokensCss: tok ? texts[tok] : '', catalogo: A.catalog, componentsJs: A.componentsJs, cfg: cfg,
        arquivos: paths.filter(function (p) { return !/\.json$/i.test(p); }), ler: function (p) { return texts[p]; } });
      var groups = {};
      N.PROBLEMAS.forEach(function (pr) {
        var id = 'fiscal-' + pr.regra, g = groups[id];
        if (!g) { var r = N.REGRAS[pr.regra] || [pr.regra, '']; PLAIN[id] = [r[0] + ' (regra do Prumo)', pr.quem === 'humano' ? 'Pede decisão de uma pessoa: a IA não deve resolver sozinha.' : 'A IA consegue corrigir sozinha.', r[1]];
          g = groups[id] = { id: id, impact: pr.nivel === 'erro' ? 'serious' : 'moderate', count: 0, widths: [], nodes: [], erro: pr.nivel === 'erro' }; }
        g.count++; g.nodes.push({ key: pr.arquivo + (pr.linha ? ':' + pr.linha : '') + (pr.onde ? ' [' + pr.onde + ']' : '') + ': ' + pr.msg });
      });
      return Object.keys(groups).map(function (k) { return groups[k]; });
    }).catch(function () { return null; });
  }

  // ---------- montar a página no iframe ----------
  var frame = $('au-frame');
  function loadInFrame(html, width) {
    return new Promise(function (ok) {
      frame.style.width = width + 'px';
      frame.onload = function () { setTimeout(ok, 250); };
      frame.srcdoc = html;
    });
  }
  function pageHtml() {
    if (src === 'exemplo') return Promise.resolve(EXEMPLO);
    if (src === 'codigo') { var c = $('au-codigo').value.trim(); return Promise.resolve(c || null); }
    var page = htmlPages.length > 1 ? $('au-pagina').value : htmlPages[0];
    if (!page) return Promise.resolve(null);
    return prepare().then(function () { return files[page].file.text(); }).then(function (h) {
      return h.replace(/(\s(?:href|src)\s*=\s*)(["'])([^"']+)\2/gi, function (m, a, q, ref) { var r = resolve(page, ref); return r ? a + q + (urls[r] || blobFor(r)) + q : m; })
              .replace(/(<a\b[^>]*\shref=)/gi, '$1');
    });
  }
  function injectAxe() {
    return new Promise(function (ok, no) {
      var d = frame.contentDocument, s = d.createElement('script');
      s.src = AXE_URL; s.onload = ok; s.onerror = function () { no(new Error('axe')); };
      (d.head || d.documentElement).appendChild(s);
    });
  }
  function ownChecks(width) {
    var w = frame.contentWindow, d = frame.contentDocument, out = [];
    if (width === 320) {
      var extra = d.documentElement.scrollWidth - w.innerWidth;
      if (extra > 1) out.push({ id: 'ds-rolagem', impact: 'serious', nodes: [{ target: ['página inteira'], html: 'Sobram ' + extra + ' pixels para o lado em 320 px' }] });
      return out;
    }
    var small = Array.prototype.filter.call(d.querySelectorAll('a,button,input,select,textarea,summary,[role=button],[role=tab]'), function (e) {
      var r = e.getBoundingClientRect(), cs = w.getComputedStyle(e);
      if (!r.width || !r.height || cs.visibility === 'hidden') return false;
      if (e.tagName === 'A' && e.closest('p,li,dd,td') && w.getComputedStyle(e).display === 'inline') return false; // link no meio do texto: exceção da WCAG
      if (/^(radio|checkbox)$/.test(e.type) && e.labels && e.labels[0] && e.labels[0].getBoundingClientRect().height >= 24) return false;
      if (e.type === 'hidden' || e.closest('[aria-hidden="true"]')) return false;
      return r.width < 44 || r.height < 44;
    });
    if (small.length) out.push({ id: 'ds-alvo', impact: 'serious', nodes: small.slice(0, 20).map(function (e) { var r = e.getBoundingClientRect(); return { target: [e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (e.className && typeof e.className === 'string' ? '.' + e.className.trim().split(/\s+/).join('.') : '')], html: Math.round(r.width) + ' × ' + Math.round(r.height) + ' px: ' + e.outerHTML.slice(0, 120) }; }), count: small.length });
    return out;
  }
  function runAt(html, width) {
    return loadInFrame(html, width).then(function () {
      var own = ownChecks(width);
      if (width === 320) return own;
      return injectAxe().then(function () {
        var axe = frame.contentWindow.axe;
        if (window.AXE_PT_BR) axe.configure({ locale: window.AXE_PT_BR });
        return axe.run(frame.contentDocument, { runOnly: ['wcag2a', 'wcag2aa', 'wcag2aaa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'], resultTypes: ['violations'] });
      }).then(function (r) { return r.violations.concat(own); });
    });
  }

  // ---------- relatório ----------
  function merge(byWidth) {
    var map = {};
    byWidth.forEach(function (bw) {
      bw.list.forEach(function (v) {
        var it = map[v.id] || (map[v.id] = { id: v.id, impact: v.impact || 'moderate', help: v.help, description: v.description, nodes: [], widths: [], count: 0 });
        if (it.widths.indexOf(bw.w) < 0) it.widths.push(bw.w);
        it.count = Math.max(it.count, v.count || v.nodes.length);
        v.nodes.forEach(function (n) { var key = n.target.join(' '); if (!it.nodes.some(function (x) { return x.key === key; })) it.nodes.push({ key: key, html: n.html }); });
      });
    });
    return Object.keys(map).map(function (k) { return map[k]; }).sort(function (a, b) { return ORDER[a.impact] - ORDER[b.impact] || b.count - a.count; });
  }
  function render(issues) {
    lastIssues = issues;
    var box = $('au-relatorio'); box.hidden = false;
    var total = issues.reduce(function (s, i) { return s + i.count; }, 0);
    $('au-resumo').textContent = issues.length ? total + (total === 1 ? ' ocorrência' : ' ocorrências') + ' em ' + issues.length + (issues.length === 1 ? ' tipo de problema' : ' tipos de problema') + ', em ordem de gravidade. Verificado em 320, 390 e 1280 pixels.'
      : 'Nenhum problema encontrado pelo auditor em 320, 390 e 1280 pixels. Ótimo sinal. Ainda vale testar com leitor de tela e com pessoas reais.';
    if (lastVerdict) $('au-resumo').textContent = 'Fiscal do Prumo: ' + lastVerdict + '. ' + $('au-resumo').textContent + ' As regras do Prumo valem para todos os arquivos da pasta; a acessibilidade, para a página escolhida. Para o ciclo completo com a sua IA, use o fiscal.cjs do pacote (FISCAL.md).';
    $('au-lista').innerHTML = issues.map(function (i, n) {
      var p = PLAIN[i.id], title = p ? p[0] : (i.help || i.id), what = p ? p[1] : (i.description || ''), fix = p ? p[2] : 'Veja a regra "' + i.id + '" na documentação do axe-core.';
      var where = i.nodes.slice(0, 3).map(function (x) { return '<li><code>' + esc(x.key) + '</code>' + (x.html ? '<pre>' + esc(x.html) + '</pre>' : '') + '</li>'; }).join('');
      return '<li><details class="au-item au-item--' + i.impact + '"' + (n < 3 ? ' open' : '') + '><summary><span class="au-badge">' + IMPACT[i.impact] + '</span> ' + esc(title) + ' <span class="au-count">(' + i.count + ')</span></summary>' +
        '<div class="au-body"><p>' + esc(what) + '</p><p><strong>Como corrigir:</strong> ' + esc(fix) + '</p><p class="au-muted">Aparece em: ' + (i.widths.length ? i.widths.sort(function (a, b) { return a - b; }).map(function (w) { return w + ' px'; }).join(', ') : 'arquivos do site (HTML e CSS)') + '</p>' +
        '<p class="au-where-t">Onde' + (i.nodes.length > 3 ? ' (3 primeiros de ' + i.nodes.length + ')' : '') + ':</p><ul class="au-where">' + where + '</ul></div></details></li>';
    }).join('');
    $('au-ia').hidden = !issues.length;
    $('au-pedido').value = issues.length ? ['Verifiquei o meu site e apareceram estes problemas. Corrija todos os que você consegue, usando só as peças e as cores do design system (leia design-system/AGENTS.md antes). Os marcados como "pede decisão de uma pessoa", me pergunte antes. Se você consegue rodar comandos, rode o fiscal (design-system/FISCAL.md) até passar.', '']
      .concat(issues.map(function (i, n) { var p = PLAIN[i.id]; return (n + 1) + '. ' + (p ? p[0] : i.help) + ' (' + i.count + 'x). ' + (p ? 'Como corrigir: ' + p[2] : '') + ' Exemplos: ' + i.nodes.slice(0, 3).map(function (x) { return x.key; }).join(' | '); }))
      .concat(['', 'Depois, me diga em passos simples o que você mudou.']).join('\n') : '';
    $('au-t2').focus();
  }

  $('au-verificar').addEventListener('click', function () {
    var btn = this;
    pageHtml().then(function (html) {
      if (!html) { status(src === 'codigo' ? 'Cole o código HTML da página antes de verificar.' : 'Escolha a pasta do site antes de verificar.'); return; }
      btn.setAttribute('aria-disabled', 'true'); status('Verificando em 3 tamanhos de tela…');
      var res = [];
      return runAt(html, 320).then(function (l) { res.push({ w: 320, list: l }); return runAt(html, 390); })
        .then(function (l) { res.push({ w: 390, list: l }); return runAt(html, 1280); })
        .then(function (l) { res.push({ w: 1280, list: l }); var issues = merge(res);
          return runFiscal().then(function (fx) {
            lastVerdict = fx ? (issues.concat(fx).some(function (i) { return i.impact === 'critical' || i.impact === 'serious'; }) ? 'REPROVADO' : 'APROVADO') : null;
            if (fx) issues = issues.concat(fx).sort(function (a, b) { return ORDER[a.impact] - ORDER[b.impact] || b.count - a.count; });
            status('Verificação concluída.'); render(issues);
          }); })
        .catch(function () { status('Não consegui verificar esta página. Se abriu o arquivo direto do computador, tente pelo site publicado ou por um servidor local.'); })
        .then(function () { btn.removeAttribute('aria-disabled'); });
    });
  });
  $('au-copiar').addEventListener('click', function () {
    var ta = $('au-pedido');
    function fb() { ta.focus(); ta.select(); status('Texto selecionado. Agora é só copiar.'); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(ta.value).then(function () { status('Pedido copiado.'); }, fb); else fb();
  });
})();
