/* SPDX-License-Identifier: MIT
   Copyright (c) 2026 Érick Jesus — Prumo, design system aberto e pronto para IA · erickjesus.com/design-system
   components.js — comportamento (teclado, foco, ARIA) dos componentes. Sem dependências.
   Uso: <script src="components.js" defer></script>. Funciona por atributos data-ds-*; não precisa escrever JS.
   Eventos úteis: "ds:command" (paleta), "ds:menu-action" (menu). API: DS.toast(texto, variante), DS.open(dialog). */
(function () {
  'use strict';
  var DS = window.DS = window.DS || {};
  var ICON = {
    success: '<path d="M20 6 9 17l-5-5"/>', info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    warning: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01"/>',
    error: '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/>', x: '<path d="M18 6 6 18M6 6l12 12"/>'
  };
  function svg(p) { return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + p + '</svg>'; }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function norm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function reduced() { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; }

  // ---------- v0.7 onda de toque (Material): sai do ponto tocado; desligada com reduzir movimento ----------
  var RIPPLE = '.btn,.icon-btn,.btn-group button,.tabs__tab,.pagination a,.menu__item,.qty button,.card--link,.pcard,.fab,.bl-chips button,.bk-tile,.bk-pill,.st-btn,[data-ds-ripple]';
  document.addEventListener('pointerdown', function (e) {
    if (e.button > 0 || reduced() || document.documentElement.getAttribute('data-motion') === 'reduce') return;
    var el = e.target.closest && e.target.closest(RIPPLE);
    if (!el || el.disabled || el.getAttribute('aria-disabled') === 'true' || el.closest('.pq')) return;
    var r = el.getBoundingClientRect(), s = Math.ceil(Math.hypot(r.width, r.height) * 2), sp = document.createElement('span');
    sp.className = 'ds-ripple'; sp.setAttribute('aria-hidden', 'true');
    sp.style.width = sp.style.height = s + 'px'; sp.style.left = (e.clientX - r.left - s / 2) + 'px'; sp.style.top = (e.clientY - r.top - s / 2) + 'px';
    el.appendChild(sp); setTimeout(function () { if (sp.parentNode) sp.parentNode.removeChild(sp); }, 600);
  }, { passive: true });

  // ---------- v0.7 prévia de página dentro de card (data-ds-preview): encaixa o iframe de 1280px na largura ----------
  function fitPreviews() { $$('[data-ds-preview]').forEach(function (b) { var f = b.querySelector('iframe'); if (f) f.style.transform = 'scale(' + (b.clientWidth / 1280) + ')'; }); }
  addEventListener('resize', fitPreviews); addEventListener('load', fitPreviews);
  if (document.readyState !== 'loading') fitPreviews(); else document.addEventListener('DOMContentLoaded', fitPreviews);

  // ---------- v0.7 conclusão com confete (data-ds-celebrate) ----------
  // Fim de jornada (compra feita, Pix enviado, filme visto): confete curto + o bloco de conclusão com o próximo passo.
  // Com "reduzir movimento" não há confete; o bloco (título com foco, texto e botão) já diz que terminou.
  // Uso: <section data-ds-celebrate hidden>…</section> dispara quando deixa de estar escondido;
  //      data-ds-celebrate="view" dispara quando aparece na tela; DS.celebrate(elemento) dispara na hora.
  function motionOff() { return reduced() || document.documentElement.getAttribute('data-motion') === 'reduce'; }
  DS.celebrate = function (el) {
    if (el && el.__dsCelebrated) return false;
    if (el) el.__dsCelebrated = 1;
    if (motionOff()) return false;
    var cv = document.createElement('canvas'), ctx = cv.getContext && cv.getContext('2d');
    if (!ctx) return false;
    var dpr = Math.min(window.devicePixelRatio || 1, 2), W = innerWidth, H = innerHeight;
    cv.className = 'ds-confetti'; cv.setAttribute('aria-hidden', 'true'); cv.width = W * dpr; cv.height = H * dpr;
    (el && el.closest('dialog[open]') || document.body).appendChild(cv); ctx.scale(dpr, dpr);
    var cs = getComputedStyle(document.documentElement), pick = function (n, f) { return (cs.getPropertyValue(n) || '').trim() || f; };
    var colors = [pick('--color-action-primary-default', '#17352a'), pick('--color-highlight-sun', '#ffd84d'), pick('--color-tag-mint', '#7de2a6'), pick('--color-tag-sky', '#8ed2ff'), pick('--color-tag-coral', '#ffae94'), pick('--color-tag-lilac', '#c9b3ff')];
    var r = el && el.getBoundingClientRect(), ox = r && r.width ? r.left + r.width / 2 : W / 2, oy = r && r.height ? Math.max(80, Math.min(H * 0.45, r.top + 60)) : H * 0.35;
    var P = [], n = W < 600 ? 90 : 150;
    for (var i = 0; i < n; i++) {
      var a = Math.random() * Math.PI * 2, s = 5 + Math.random() * 9;
      P.push({ x: ox, y: oy, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 6, w: 6 + Math.random() * 6, h: 8 + Math.random() * 8, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4, c: colors[i % colors.length], round: i % 5 === 0 });
    }
    var t0 = performance.now(), DUR = 2200;
    (function frame(t) {
      var k = (t - t0) / DUR; ctx.clearRect(0, 0, W, H);
      if (k >= 1) { cv.remove(); return; }
      ctx.globalAlpha = k > 0.7 ? (1 - k) / 0.3 : 1;
      P.forEach(function (p) {
        p.vx *= 0.985; p.vy = p.vy * 0.985 + 0.35; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c;
        if (p.round) { ctx.beginPath(); ctx.arc(0, 0, p.w / 2, 0, 6.283); ctx.fill(); } else ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.r * 2)) + 2);
        ctx.restore();
      });
      requestAnimationFrame(frame);
    })(t0);
    return true;
  };
  function initCelebrate(el) {
    if (el.getAttribute('data-ds-celebrate') === 'view' && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.disconnect(); DS.celebrate(el); } }); }, { threshold: 0.6 });
      io.observe(el); return;
    }
    if (!el.hidden) return;
    new MutationObserver(function (ms, mo) { if (!el.hidden) { mo.disconnect(); setTimeout(function () { DS.celebrate(el); }, 120); } }).observe(el, { attributes: true, attributeFilter: ['hidden'] });
  }

  // ---------- dialog (modal, drawer, paleta) ----------
  DS.open = function (dlg, opener) {
    if (!dlg) return;
    // quem abriu: guardado antes do showModal, porque o Safari não põe foco no botão ao clicar
    var volta = opener || document.activeElement;
    if (typeof dlg.showModal === 'function') { if (!dlg.open) dlg.showModal(); } else dlg.setAttribute('open', '');
    document.documentElement.style.overflow = 'hidden';
    dlg.addEventListener('close', function () {
      document.documentElement.style.overflow = ''; dlg.style.transform = ''; dlg.style.transition = '';
      var a = document.activeElement;
      if (volta && volta !== document.body && document.contains(volta) && (!a || a === document.body || dlg.contains(a))) volta.focus();
    }, { once: true });
    dlg.dispatchEvent(new CustomEvent('ds:open'));
  };
  document.addEventListener('click', function (e) {
    var o = e.target.closest('[data-ds-open]');
    if (o) { DS.open(document.getElementById(o.getAttribute('data-ds-open')), o); return; }
    var c = e.target.closest('[data-ds-close]');
    if (c) { var d = c.closest('dialog'); if (d) d.close(); return; }
    if (e.target.tagName === 'DIALOG' && e.target.open) e.target.close(); // clique no fundo escurecido
    var dm = e.target.closest('[data-ds-dismiss]');
    if (dm) { var a = dm.closest('.alert'); if (a) a.remove(); }
  });

  // ---------- bottom sheet: arrastar o topo para baixo fecha (alternativas sem arrastar: Fechar, Esc, toque no fundo) ----------
  var SHEET_MQ = '(max-width: 47.99rem)', arrasto = null;
  document.addEventListener('pointerdown', function (e) {
    if (e.button > 0 || !e.target.closest) return;
    var head = e.target.closest('.modal--sheet .modal__head');
    if (!head || e.target.closest('button,a,input,select,textarea,[tabindex]')) return;
    var dlg = head.closest('.modal--sheet');
    if (!dlg.open || !(window.matchMedia && window.matchMedia(SHEET_MQ).matches)) return;
    arrasto = { dlg: dlg, id: e.pointerId, y: e.clientY, t: Date.now(), dy: 0 };
    if (head.setPointerCapture) try { head.setPointerCapture(e.pointerId); } catch (x) {}
    dlg.style.transition = 'none';
  });
  document.addEventListener('pointermove', function (e) {
    if (!arrasto || e.pointerId !== arrasto.id) return;
    arrasto.dy = Math.max(0, e.clientY - arrasto.y);
    arrasto.dlg.style.transform = arrasto.dy ? 'translateY(' + arrasto.dy + 'px)' : '';
  });
  function soltar(e) {
    if (!arrasto || e.pointerId !== arrasto.id) return;
    var a = arrasto; arrasto = null;
    var rapido = a.dy > 40 && a.dy / Math.max(1, Date.now() - a.t) > 0.5;
    if (e.type === 'pointerup' && (a.dy > a.dlg.offsetHeight * 0.3 || rapido)) { a.dlg.style.transform = ''; a.dlg.style.transition = ''; a.dlg.close(); return; }
    a.dlg.style.transition = motionOff() ? 'none' : 'transform var(--duration-fast) var(--ease)';
    a.dlg.style.transform = '';
  }
  document.addEventListener('pointerup', soltar);
  document.addEventListener('pointercancel', soltar);

  // ---------- abas ----------
  function initTabs(root) {
    var tabs = $$('[role="tab"]', root);
    function select(t, focus) {
      tabs.forEach(function (x) {
        var on = x === t; x.setAttribute('aria-selected', on ? 'true' : 'false'); x.tabIndex = on ? 0 : -1;
        var p = document.getElementById(x.getAttribute('aria-controls')); if (p) p.hidden = !on;
      });
      if (focus) t.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(t); });
      t.addEventListener('keydown', function (e) {
        var n = null;
        if (e.key === 'ArrowRight') n = tabs[(i + 1) % tabs.length]; else if (e.key === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
        else if (e.key === 'Home') n = tabs[0]; else if (e.key === 'End') n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); select(n, true); }
      });
    });
  }

  // ---------- seletor segmentado ----------
  function initSegmented(root) {
    root.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !root.contains(b)) return;
      $$('button', root).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      root.dispatchEvent(new CustomEvent('ds:change', { detail: { label: b.textContent.trim() } }));
    });
  }

  // ---------- menu de ações ----------
  function initMenu(root) {
    var btn = root.querySelector('[aria-haspopup]'), list = root.querySelector('[role="menu"]');
    var items = function () { return $$('[role="menuitem"]', list); };
    function open(last) { list.hidden = false; btn.setAttribute('aria-expanded', 'true'); var it = items(); (last ? it[it.length - 1] : it[0]).focus(); }
    function close(focus) { list.hidden = true; btn.setAttribute('aria-expanded', 'false'); if (focus) btn.focus(); }
    btn.addEventListener('click', function () { list.hidden ? open() : close(true); });
    btn.addEventListener('keydown', function (e) { if (e.key === 'ArrowDown') { e.preventDefault(); open(); } else if (e.key === 'ArrowUp') { e.preventDefault(); open(true); } });
    list.addEventListener('keydown', function (e) {
      var it = items(), i = it.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); it[(i + 1) % it.length].focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); it[(i - 1 + it.length) % it.length].focus(); }
      else if (e.key === 'Home') { e.preventDefault(); it[0].focus(); } else if (e.key === 'End') { e.preventDefault(); it[it.length - 1].focus(); }
      else if (e.key === 'Escape') { e.preventDefault(); close(true); } else if (e.key === 'Tab') close(false);
    });
    list.addEventListener('click', function (e) {
      var it = e.target.closest('[role="menuitem"]'); if (!it) return;
      root.dispatchEvent(new CustomEvent('ds:menu-action', { bubbles: true, detail: { label: it.textContent.trim() } })); close(true);
    });
    document.addEventListener('click', function (e) { if (!list.hidden && !root.contains(e.target)) close(false); });
  }

  // ---------- cabeçalho: botão Menu ----------
  function initNav(btn) {
    btn.addEventListener('click', function () { btn.setAttribute('aria-expanded', btn.getAttribute('aria-expanded') === 'true' ? 'false' : 'true'); });
    var nav = btn.closest('nav') || btn.parentNode;
    nav.addEventListener('keydown', function (e) { if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { btn.setAttribute('aria-expanded', 'false'); btn.focus(); } });
  }

  // ---------- faixa deslizante ----------
  function initRange(root) {
    var i = root.querySelector('input'), o = root.querySelector('output');
    function up() { o.textContent = i.value; } i.addEventListener('input', up); up();
  }

  // ---------- copiar ----------
  function copyText(text, done) {
    if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); }); return; }
    var t = document.createElement('textarea'); t.value = text; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(t); t.select();
    var ok = false; try { ok = document.execCommand('copy'); } catch (er) { ok = false; } t.remove(); done(ok);
  }
  DS.copy = copyText;
  function initCopy(btn) {
    btn.addEventListener('click', function () {
      var src = document.querySelector(btn.getAttribute('data-ds-copy')), st = btn.closest('figure,div') && btn.closest('figure,div').querySelector('[data-ds-copy-status]');
      copyText(src.textContent, function (ok) { if (st) { st.textContent = ''; setTimeout(function () { st.textContent = ok ? 'Copiado.' : 'Não foi possível copiar. Selecione o texto e copie.'; }, 30); } DS.toast && ok && !st && DS.toast('Copiado.', 'success'); });
    });
  }

  // ---------- toast ----------
  DS.toast = function (text, variant) {
    variant = ICON[variant] ? variant : 'info';
    var region = document.querySelector('[data-ds-toast-region]');
    if (!region) { region = document.createElement('div'); region.className = 'toast-region'; region.setAttribute('aria-live', 'polite'); region.setAttribute('data-ds-toast-region', ''); document.body.appendChild(region); }
    var t = document.createElement('div'); t.className = 'alert alert--' + variant;
    t.innerHTML = svg(ICON[variant]) + '<div class="alert__body"><p class="alert__text"></p></div><button class="icon-btn alert__close" type="button" aria-label="Fechar notificação" data-ds-dismiss>' + svg(ICON.x) + '</button>';
    t.querySelector('.alert__text').textContent = text; region.appendChild(t); return t;
  };
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-ds-toast]'); if (b) DS.toast(b.getAttribute('data-ds-toast-text') || 'Pronto.', b.getAttribute('data-ds-toast')); });

  // ---------- dica (tooltip): Esc dispensa (WCAG 1.4.13) ----------
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    $$('.tooltip').forEach(function (t) { if (t.matches(':hover') || t.contains(document.activeElement)) t.setAttribute('data-dismissed', ''); });
  });
  document.addEventListener('pointerout', function (e) { var t = e.target.closest && e.target.closest('.tooltip'); if (t && !t.contains(e.relatedTarget)) t.removeAttribute('data-dismissed'); });
  document.addEventListener('focusout', function (e) { var t = e.target.closest && e.target.closest('.tooltip'); if (t) t.removeAttribute('data-dismissed'); });

  // ---------- comparador antes/depois ----------
  function initCompare(root) {
    var i = root.querySelector('input[type="range"]');
    function up() { root.style.setProperty('--pos', i.value + '%'); i.setAttribute('aria-valuetext', 'Antes ' + i.value + '%, depois ' + (100 - i.value) + '%'); }
    i.addEventListener('input', up); up();
  }

  // ---------- brilho que segue o cursor ----------
  function initSpotlight(root) {
    if (reduced() || !window.matchMedia('(hover: hover)').matches) return;
    root.addEventListener('pointermove', function (e) { var r = root.getBoundingClientRect(); root.style.setProperty('--mx', (e.clientX - r.left) + 'px'); root.style.setProperty('--my', (e.clientY - r.top) + 'px'); });
  }

  // ---------- paleta de comandos ----------
  function initCmdk(dlg) {
    var input = dlg.querySelector('input'), list = dlg.querySelector('[role="listbox"]'), status = dlg.querySelector('[data-ds-cmdk-status]');
    var opts = $$('[role="option"]', list), cur = -1;
    function visible() { return opts.filter(function (o) { return !o.hidden; }); }
    function select(i) {
      var v = visible(); if (!v.length) { cur = -1; input.removeAttribute('aria-activedescendant'); return; }
      cur = (i + v.length) % v.length;
      opts.forEach(function (o) { o.setAttribute('aria-selected', 'false'); }); v[cur].setAttribute('aria-selected', 'true'); input.setAttribute('aria-activedescendant', v[cur].id);
      v[cur].scrollIntoView({ block: 'nearest' });
    }
    function filter() {
      var q = norm(input.value.trim());
      opts.forEach(function (o) { o.hidden = q && norm(o.textContent).indexOf(q) === -1; });
      $$('.cmdk__group', list).forEach(function (g) { var n = g.nextElementSibling, any = false; while (n && !n.classList.contains('cmdk__group')) { if (n.getAttribute('role') === 'option' && !n.hidden) any = true; n = n.nextElementSibling; } g.hidden = !any; });
      var n = visible().length; select(0);
      var em = list.querySelector('.cmdk__empty'); if (!n && !em) { em = document.createElement('li'); em.className = 'cmdk__empty'; em.setAttribute('role', 'presentation'); em.textContent = 'Nenhum resultado.'; list.appendChild(em); } else if (n && em) em.remove();
      if (status) status.textContent = n ? n + (n === 1 ? ' resultado' : ' resultados') : 'Nenhum resultado';
    }
    function run(o) {
      if (!o) return;
      var ev = new CustomEvent('ds:command', { cancelable: true, bubbles: true, detail: { id: o.id, label: o.textContent.trim(), href: o.getAttribute('data-href') } });
      dlg.dispatchEvent(ev); dlg.close();
      var h = o.getAttribute('data-href'); if (!ev.defaultPrevented && h) { if (h.charAt(0) === '#') location.hash = h; else location.href = h; }
    }
    input.addEventListener('input', filter);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); select(cur + 1); } else if (e.key === 'ArrowUp') { e.preventDefault(); select(cur - 1); }
      else if (e.key === 'Home') { e.preventDefault(); select(0); } else if (e.key === 'End') { e.preventDefault(); select(-1); }
      else if (e.key === 'Enter') { e.preventDefault(); run(visible()[cur]); }
    });
    list.addEventListener('click', function (e) { var o = e.target.closest('[role="option"]'); if (o) run(o); });
    list.addEventListener('pointermove', function (e) { var o = e.target.closest('[role="option"]'); if (o) { var i = visible().indexOf(o); if (i !== cur) select(i); } });
    dlg.addEventListener('ds:open', function () { input.value = ''; filter(); input.focus(); });
    select(0);
  }
  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { var d = document.querySelector('dialog[data-ds-cmdk]'); if (d) { e.preventDefault(); DS.open(d); } }
  });

  // ---------- senha: mostrar/ocultar ----------
  function initPassword(btn) {
    var input = document.getElementById(btn.getAttribute('data-ds-password'));
    if (!input) return;
    btn.addEventListener('click', function () {
      var show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      btn.setAttribute('aria-pressed', show ? 'true' : 'false');
      btn.textContent = show ? 'Ocultar senha' : 'Mostrar senha';
    });
  }

  // ---------- código de uso único (OTP) ----------
  function initOtp(box) {
    var ins = $$('input', box);
    function fill(from, text) { var d = String(text).replace(/\D/g, '').split(''); for (var i = 0; i < d.length && from + i < ins.length; i++) ins[from + i].value = d[i]; var n = Math.min(from + d.length, ins.length - 1); ins[n].focus(); }
    ins.forEach(function (el, i) {
      el.addEventListener('input', function () { el.value = el.value.replace(/\D/g, '').slice(0, 1); if (el.value && ins[i + 1]) ins[i + 1].focus(); });
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Backspace' && !el.value && ins[i - 1]) { ins[i - 1].focus(); ins[i - 1].value = ''; e.preventDefault(); }
        else if (e.key === 'ArrowLeft' && ins[i - 1]) { ins[i - 1].focus(); e.preventDefault(); }
        else if (e.key === 'ArrowRight' && ins[i + 1]) { ins[i + 1].focus(); e.preventDefault(); }
      });
      el.addEventListener('paste', function (e) { var t = (e.clipboardData || window.clipboardData).getData('text'); e.preventDefault(); fill(i, t); });
      el.addEventListener('focus', function () { el.select(); });
    });
  }

  // ---------- quantidade ----------
  function initQty(box) {
    var input = box.querySelector('input'), btns = box.querySelectorAll('button');
    function clamp(v) { var mn = +input.min || 1, mx = input.max ? +input.max : Infinity; v = isNaN(v) ? mn : v; return Math.max(mn, Math.min(mx, v)); }
    btns[0].addEventListener('click', function () { input.value = clamp((+input.value) - 1); input.dispatchEvent(new Event('change', { bubbles: true })); });
    btns[1].addEventListener('click', function () { input.value = clamp((+input.value) + 1); input.dispatchEvent(new Event('change', { bubbles: true })); });
    input.addEventListener('change', function () { input.value = clamp(+input.value); });
  }

  // ---------- envio de arquivos ----------
  function initDropzone(zone) {
    var input = zone.querySelector('input[type=file]'), root = zone.parentNode, list = root.querySelector('.file-list'), st = root.querySelector('[data-ds-dz-status]');
    var files = [];
    function say(t) { if (st) { st.textContent = ''; setTimeout(function () { st.textContent = t; }, 30); } }
    function size(b) { return b > 1048576 ? (b / 1048576).toFixed(1).replace('.', ',') + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB'; }
    function render() {
      list.innerHTML = '';
      files.forEach(function (f, i) {
        var li = document.createElement('li'), s = document.createElement('span'), b = document.createElement('button');
        s.textContent = f.name + ' (' + size(f.size) + ')'; b.type = 'button'; b.className = 'btn btn--secondary'; b.textContent = 'Remover'; b.setAttribute('aria-label', 'Remover ' + f.name);
        b.addEventListener('click', function () { files.splice(i, 1); render(); say(f.name + ' removido.'); var n = list.querySelector('button'); (n || input).focus(); });
        li.appendChild(s); li.appendChild(b); list.appendChild(li);
      });
    }
    function add(fl) { var n = 0; Array.prototype.forEach.call(fl, function (f) { files.push(f); n++; }); render(); say(n + (n === 1 ? ' arquivo adicionado.' : ' arquivos adicionados.')); zone.dispatchEvent(new CustomEvent('ds:files', { bubbles: true, detail: { files: files.slice() } })); }
    input.addEventListener('change', function () { add(input.files); input.value = ''; });
    ['dragenter', 'dragover'].forEach(function (ev) { zone.addEventListener(ev, function (e) { e.preventDefault(); zone.classList.add('is-over'); }); });
    ['dragleave', 'drop'].forEach(function (ev) { zone.addEventListener(ev, function (e) { e.preventDefault(); zone.classList.remove('is-over'); }); });
    zone.addEventListener('drop', function (e) { if (e.dataTransfer && e.dataTransfer.files.length) add(e.dataTransfer.files); });
  }

  // ---------- calendário ----------
  function initCalendar(box) {
    var title = box.querySelector('[data-cal-title]'), head = box.querySelector('thead tr'), body = box.querySelector('tbody');
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var view = new Date(today.getFullYear(), today.getMonth(), 1), focus = new Date(today), sel = null;
    var fmtM = new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' }), fmtD = new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    var ab = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'], full = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
    head.innerHTML = ab.map(function (a, i) { return '<th scope="col"><abbr title="' + full[i] + '">' + a + '</abbr></th>'; }).join('');
    function same(a, b) { return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate(); }
    function render(moveFocus) {
      var mt = fmtM.format(view); title.textContent = mt.charAt(0).toUpperCase() + mt.slice(1); body.innerHTML = '';
      var first = new Date(view.getFullYear(), view.getMonth(), 1), start = new Date(first); start.setDate(1 - first.getDay());
      for (var w = 0; w < 6; w++) {
        var tr = document.createElement('tr');
        for (var d = 0; d < 7; d++) {
          var day = new Date(start); day.setDate(start.getDate() + w * 7 + d);
          var td = document.createElement('td'), b = document.createElement('button');
          b.type = 'button'; b.textContent = day.getDate(); b.setAttribute('aria-label', fmtD.format(day)); b.__d = new Date(day);
          if (day.getMonth() !== view.getMonth()) b.setAttribute('data-out', '');
          if (same(day, today)) b.setAttribute('aria-current', 'date');
          if (sel && same(day, sel)) b.setAttribute('aria-pressed', 'true'); else b.setAttribute('aria-pressed', 'false');
          b.tabIndex = same(day, focus) ? 0 : -1;
          td.appendChild(b); tr.appendChild(td);
        }
        body.appendChild(tr);
      }
      if (moveFocus) { var f = body.querySelector('button[tabindex="0"]'); if (f) f.focus(); }
    }
    function go(date) { focus = date; if (date.getMonth() !== view.getMonth() || date.getFullYear() !== view.getFullYear()) view = new Date(date.getFullYear(), date.getMonth(), 1); render(true); }
    function shift(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
    function month(d, n) { var x = new Date(d.getFullYear(), d.getMonth() + n, 1), last = new Date(x.getFullYear(), x.getMonth() + 1, 0).getDate(); x.setDate(Math.min(d.getDate(), last)); return x; }
    box.querySelector('[data-cal-prev]').addEventListener('click', function () { view = new Date(view.getFullYear(), view.getMonth() - 1, 1); focus = new Date(view); render(); });
    box.querySelector('[data-cal-next]').addEventListener('click', function () { view = new Date(view.getFullYear(), view.getMonth() + 1, 1); focus = new Date(view); render(); });
    var typed = box.querySelector('[data-cal-input]');
    function two(n) { return ('0' + n).slice(-2); }
    function pick(d, moveFocus) { sel = d; focus = new Date(sel); view = new Date(sel.getFullYear(), sel.getMonth(), 1); render(moveFocus); if (typed) { typed.value = two(sel.getDate()) + '/' + two(sel.getMonth() + 1) + '/' + sel.getFullYear(); typed.removeAttribute('aria-invalid'); var h = document.getElementById(typed.getAttribute('aria-describedby') || ''); if (h && h.__orig) h.textContent = h.__orig; } box.dispatchEvent(new CustomEvent('ds:date', { bubbles: true, detail: { date: sel.getFullYear() + '-' + two(sel.getMonth() + 1) + '-' + two(sel.getDate()) } })); }
    body.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; pick(b.__d, true); });
    // Campo "Ou digite a data": aceita 25/12/2026, 25-12-2026 ou 25.12.2026 e mostra o dia no calendário.
    if (typed) typed.addEventListener('change', function () {
      var m = /^(\d{1,2})\D(\d{1,2})\D(\d{4})$/.exec(typed.value.trim()), d = m && new Date(+m[3], +m[2] - 1, +m[1]);
      var help = document.getElementById(typed.getAttribute('aria-describedby') || ''), ok = d && d.getDate() === +m[1] && d.getMonth() === +m[2] - 1;
      if (help && !help.__orig) help.__orig = help.textContent;
      if (ok || !typed.value.trim()) { typed.removeAttribute('aria-invalid'); if (help) help.textContent = help.__orig; if (ok) pick(d, false); }
      else { typed.setAttribute('aria-invalid', 'true'); if (help) help.textContent = 'Não reconhecemos essa data. Use dia/mês/ano, ex.: 25/12/2026.'; }
    });
    body.addEventListener('keydown', function (e) {
      var k = e.key, n = null;
      if (k === 'ArrowLeft') n = shift(focus, -1); else if (k === 'ArrowRight') n = shift(focus, 1); else if (k === 'ArrowUp') n = shift(focus, -7); else if (k === 'ArrowDown') n = shift(focus, 7);
      else if (k === 'Home') n = shift(focus, -focus.getDay()); else if (k === 'End') n = shift(focus, 6 - focus.getDay());
      else if (k === 'PageUp') n = month(focus, e.shiftKey ? -12 : -1); else if (k === 'PageDown') n = month(focus, e.shiftKey ? 12 : 1);
      if (n) { e.preventDefault(); go(n); }
    });
    render();
  }

  // ---------- validação de formulário (mensagens em português) ----------
  function msgFor(el) {
    var v = el.validity, c = el.getAttribute('data-error');
    if (v.valueMissing) return el.type === 'checkbox' ? 'Marque esta opção para continuar.' : (el.tagName === 'SELECT' ? 'Escolha uma opção.' : 'Preencha este campo.');
    if (c && (v.patternMismatch || v.typeMismatch || v.tooShort || v.rangeUnderflow || v.rangeOverflow)) return c;
    if (v.typeMismatch) return el.type === 'email' ? 'Digite um e-mail válido, como nome@exemplo.com.' : 'Confira o formato deste campo.';
    if (v.patternMismatch) return 'Confira o formato deste campo.';
    if (v.tooShort) return 'Use pelo menos ' + el.minLength + ' caracteres.';
    return el.validationMessage || 'Confira este campo.';
  }
  function clearErr(el) {
    var id = el.id && el.id + '-err', p = id && document.getElementById(id);
    if (p) { var d = (el.getAttribute('aria-describedby') || '').split(' ').filter(function (x) { return x && x !== id; }).join(' '); d ? el.setAttribute('aria-describedby', d) : el.removeAttribute('aria-describedby'); p.remove(); }
    el.removeAttribute('aria-invalid');
  }
  function showErr(el, text) {
    clearErr(el); if (!el.id) return;
    var p = document.createElement('p'); p.className = 'field-error'; p.id = el.id + '-err'; p.setAttribute('role', 'alert'); p.textContent = text;
    var host = el.closest('.choice') || el.closest('.field__row') || el; host.parentNode.insertBefore(p, host.nextSibling);
    el.setAttribute('aria-invalid', 'true'); el.setAttribute('aria-describedby', ((el.getAttribute('aria-describedby') || '') + ' ' + p.id).trim());
  }
  function initValidate(form) {
    form.setAttribute('novalidate', '');
    form.addEventListener('submit', function (e) {
      var bad = null;
      $$('input,select,textarea', form).forEach(function (el) {
        if (el.type === 'button' || el.type === 'submit' || el.disabled) return;
        if (el.checkValidity()) clearErr(el); else { showErr(el, msgFor(el)); bad = bad || el; }
      });
      if (bad) { e.preventDefault(); bad.focus(); if (form.hasAttribute('data-ds-soft')) softFail(form); return; }
      hideSoft(form);
      if (form.hasAttribute('data-ds-demo')) {
        e.preventDefault();
        var ok = form.querySelector('.form-success');
        if (!ok) { ok = document.createElement('p'); ok.className = 'form-success'; ok.setAttribute('role', 'status'); form.appendChild(ok); }
        // Ícone fixo + texto num span: a região anunciada muda só o texto, e o ícone fica alinhado à primeira linha.
        if (!ok.querySelector('svg,.icon')) ok.insertAdjacentHTML('afterbegin', '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M7.5 12.5l3 3 6-6.5"/></svg>');
        var txt = ok.querySelector('.form-success__text');
        if (!txt) { txt = document.createElement('span'); txt.className = 'form-success__text'; Array.prototype.slice.call(ok.childNodes).forEach(function (n) { if (n.nodeType === 3) txt.appendChild(n); }); ok.appendChild(txt); }
        var msg = form.getAttribute('data-ds-success');
        if (msg !== '') { txt.textContent = ''; setTimeout(function () { txt.textContent = msg || 'Tudo certo. Recebemos as suas informações.'; }, 30); }
      }
      // Avisa a página que o formulário passou na validação (os modelos usam para seguir para a próxima etapa).
      form.dispatchEvent(new CustomEvent('ds:valid', { bubbles: true }));
    });
    form.addEventListener('input', function (e) { var el = e.target; if (el.getAttribute && el.getAttribute('aria-invalid') && el.checkValidity()) clearErr(el); });
  }


  // ---------- formulário que não trava (data-ds-soft) e "Preencher com exemplo" (data-ds-fill) ----------
  // Decisão consciente: mostra o erro de cada campo, mas a pessoa sempre pode seguir com dados de exemplo.
  function fillExample(form, onlyInvalid) {
    $$('[data-example]', form).forEach(function (el) {
      var isChoice = el.type === 'radio' || el.type === 'checkbox';
      if (onlyInvalid && el.getAttribute('aria-invalid') !== 'true' && !(isChoice && !form.querySelector('[name="' + el.name + '"]:checked'))) return;
      if (isChoice) el.checked = true; else el.value = el.getAttribute('data-example');
      el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true }));
      clearErr(el);
    });
  }
  function hideSoft(form) { var b = form.querySelector('.form-soft'); if (b) b.hidden = true; }
  function softFail(form) {
    var box = form.querySelector('.form-soft');
    if (!box) {
      box = document.createElement('div'); box.className = 'form-soft'; box.setAttribute('role', 'status');
      box.innerHTML = '<p>Alguns campos precisam de ajuste. Você pode corrigir agora ou seguir com dados de exemplo nesses campos.</p><button type="button" class="btn btn--secondary">Seguir com dados de exemplo</button>';
      var sub = form.querySelector('[type="submit"]');
      if (sub) sub.parentNode.insertBefore(box, sub); else form.appendChild(box);
      box.querySelector('button').addEventListener('click', function () {
        fillExample(form, true); hideSoft(form);
        setTimeout(function () { if (form.requestSubmit) form.requestSubmit(); else form.dispatchEvent(new Event('submit', { cancelable: true })); }, 60);
      });
    }
    box.hidden = false;
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-ds-fill]'); if (!b) return;
    var f = b.closest('form') || document.getElementById(b.getAttribute('data-ds-fill'));
    if (f) { fillExample(f, false); var first = f.querySelector('[data-example]'); if (first) first.focus(); }
  });
  // Formulários com validação própria avisam com o evento ds:invalid e ganham o mesmo "seguir com dados de exemplo".
  document.addEventListener('ds:invalid', function (e) { if (e.target && e.target.tagName === 'FORM') softFail(e.target); });

  // ---------- aviso de cookies ----------
  function initCookie(box) {
    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-ds-consent]'); if (!b) return;
      var choice = b.getAttribute('data-ds-consent');
      box.dispatchEvent(new CustomEvent('ds:consent', { bubbles: true, detail: { choice: choice } }));
      if (choice !== 'custom') { box.hidden = true; }
    });
  }

  // ---------- chat ----------
  function initChat(box) {
    var log = box.querySelector('[role=log]'), form = box.querySelector('form'), input = form.querySelector('input');
    form.addEventListener('submit', function (e) {
      e.preventDefault(); var t = input.value.trim(); if (!t) return;
      var li = document.createElement('div'), m = document.createElement('p'), p = document.createElement('p'), n = new Date();
      li.className = 'msg msg--me'; m.className = 'msg__meta'; m.textContent = 'Você, ' + ('0' + n.getHours()).slice(-2) + ':' + ('0' + n.getMinutes()).slice(-2); p.textContent = t;
      li.appendChild(m); li.appendChild(p); log.appendChild(li); input.value = ''; log.scrollTop = log.scrollHeight; input.focus();
      box.dispatchEvent(new CustomEvent('ds:message', { bubbles: true, detail: { text: t } }));
    });
  }

  // ---------- tabela: ordenar e selecionar ----------
  function initTable(box) {
    var table = box.querySelector('table'), tb = table.tBodies[0], all = box.querySelector('[data-ds-selall]'), cnt = box.querySelector('[data-ds-selcount]');
    function rows() { return Array.prototype.slice.call(tb.rows); }
    function count() {
      var n = $$('[data-ds-sel]:checked', box).length, t = $$('[data-ds-sel]', box).length;
      if (cnt) { cnt.textContent = ''; setTimeout(function () { cnt.textContent = n ? n + (n === 1 ? ' selecionado' : ' selecionados') : 'Nenhum selecionado'; }, 30); }
      if (all) { all.checked = n === t && t > 0; all.indeterminate = n > 0 && n < t; }
    }
    $$('.th-sort', box).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var th = btn.closest('th'), col = th.cellIndex, asc = th.getAttribute('aria-sort') !== 'ascending', num = btn.getAttribute('data-sort') === 'num';
        $$('th[aria-sort]', box).forEach(function (h) { h.setAttribute('aria-sort', 'none'); });
        th.setAttribute('aria-sort', asc ? 'ascending' : 'descending');
        rows().sort(function (a, b) {
          var x = a.cells[col].textContent.trim(), y = b.cells[col].textContent.trim();
          var r = num ? parseFloat(x.replace(/\./g, '').replace(',', '.')) - parseFloat(y.replace(/\./g, '').replace(',', '.')) : x.localeCompare(y, 'pt-BR');
          return asc ? r : -r;
        }).forEach(function (r) { tb.appendChild(r); });
      });
    });
    box.addEventListener('change', function (e) {
      if (e.target === all) { $$('[data-ds-sel]', box).forEach(function (c) { c.checked = all.checked; }); count(); }
      else if (e.target.hasAttribute('data-ds-sel')) count();
    });
  }

  // ---------- notificações: marcar todas como lidas ----------
  function initNotifs(box) {
    var btn = box.querySelector('[data-ds-markread]'), st = box.querySelector('[data-ds-notif-status]');
    btn.addEventListener('click', function () {
      var n = $$('.is-unread', box);
      n.forEach(function (li) { li.classList.remove('is-unread'); var b = li.querySelector('[data-new]'); if (b) b.remove(); });
      if (st) { st.textContent = ''; setTimeout(function () { st.textContent = n.length ? n.length + ' notificações marcadas como lidas.' : 'Não há notificações novas.'; }, 30); }
    });
  }

  // ---------- faixa de logos (v0.4.1) ----------
  // Só anima se couber movimento (sem "reduzir movimento") e se a lista for mais larga que a tela. Sempre com botão de pausa (WCAG 2.2.2).
  function initMarquee(box) {
    var list = box.querySelector('.logo-strip__list'), vp = box.querySelector('.logo-strip__viewport'), btn = box.querySelector('[data-ds-marquee-toggle]');
    if (!list || !vp) return;
    function setup() {
      var clone = vp.querySelector('[data-ds-clone]');
      var precisa = !reduced() && list.scrollWidth > vp.clientWidth * 0.9;
      if (precisa && !clone) {
        clone = list.cloneNode(true); clone.setAttribute('aria-hidden', 'true'); clone.setAttribute('data-ds-clone', '');
        $$('a,button', clone).forEach(function (el) { el.tabIndex = -1; });
        vp.appendChild(clone);
        var segundos = Math.max(20, Math.round(list.scrollWidth / 40));
        box.style.setProperty('--marquee-duration', segundos + 's');
      }
      box.classList.toggle('is-moving', precisa);
      if (btn) btn.hidden = !precisa;
    }
    // mede sem animação: lista em uma linha
    list.style.flexWrap = 'nowrap'; setup(); list.style.flexWrap = '';
    if (btn) btn.addEventListener('click', function () {
      var pausar = btn.getAttribute('aria-pressed') !== 'true';
      btn.setAttribute('aria-pressed', String(pausar));
      btn.textContent = pausar ? (btn.dataset.labelPlay || 'Retomar faixa') : (btn.dataset.labelPause || 'Pausar faixa');
      box.classList.toggle('is-paused', pausar);
    });
  }

  // ---------- entrada ao rolar (v0.4.1) ----------
  // Sem JS ou com "reduzir movimento", tudo aparece direto. O conteúdo nunca fica escondido de vez.
  function initReveal(el) {
    if (reduced() || !('IntersectionObserver' in window)) { el.classList.add('is-visible'); return; }
    document.documentElement.classList.add('ds-reveal-on');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -10% 0px' });
    io.observe(el);
    el.addEventListener('focusin', function () { el.classList.add('is-visible'); });
  }


  // ---------- v0.9: Voltar com histórico (Rulekeeper) ----------
  // Se a pessoa veio de outra página deste site, volta no histórico (mantém rolagem e busca digitada).
  // Se abriu o link direto (ou veio de outro site), segue o href: o destino de reserva.
  // ---------- v0.10: voltar com histórico (sites e apps de página única) ----------
  // Ordem da decisão: 1) função do app (DS.setBackDecider); 2) profundidade marcada por DS.trackHistory();
  // 3) navigation.canGoBack (navegadores com a Navigation API); 4) referrer do mesmo site (sites de várias páginas).
  // Se nada disser que dá para voltar, o link segue o href (destino de reserva).
  var backDecider = null;
  DS.setBackDecider = function (fn) { backDecider = typeof fn === 'function' ? fn : null; };
  function histDepth() { var st = history.state; return st && typeof st === 'object' && typeof st.dsDepth === 'number' ? st.dsDepth : null; }
  DS.canGoBack = function (a) {
    if (backDecider) { try { return !!backDecider(a); } catch (err) { /* segue para as outras regras */ } }
    var d = histDepth(); if (d !== null) return d > 0;
    var nav = window.navigation; if (nav && typeof nav.canGoBack === 'boolean') return nav.canGoBack;
    var ref = document.referrer;
    try { return !!ref && new URL(ref).origin === location.origin && ref !== location.href && history.length > 1; } catch (err) { return false; }
  };
  // Opcional, para apps de página única sem a Navigation API: conta as telas abertas com history.pushState.
  // Só marca estados que são objetos (ou vazios); o estado do app continua igual, só ganha a chave dsDepth.
  DS.trackHistory = function () {
    if (DS.__trackHistory) return; DS.__trackHistory = 1;
    var st0 = history.state;
    if (st0 == null || typeof st0 === 'object') { if (histDepth() === null) history.replaceState(Object.assign({}, st0 || {}, { dsDepth: 0 }), ''); }
    var push = history.pushState;
    history.pushState = function (state, title, url) {
      var d = histDepth();
      if ((state == null || typeof state === 'object') && d !== null) state = Object.assign({}, state || {}, { dsDepth: d + 1 });
      return push.call(history, state, title, url);
    };
  };
  // Um único ouvinte no documento: funciona também para links que o app (Preact, React, Vue) desenha depois.
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[data-ds-back]') : null;
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (DS.canGoBack(a)) { e.preventDefault(); history.back(); }
  });
  // ---------- v0.9: sugestões de busca ----------
  // A lista aparece só com a busca vazia; tocar numa sugestão preenche o campo e (com data-submit) já busca.
  function initSuggest(box) {
    var input = document.getElementById(box.getAttribute('data-ds-suggest')); if (!input) return;
    function sync() { box.hidden = input.value.trim() !== ''; }
    input.addEventListener('input', sync); sync();
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      input.value = b.textContent.trim(); input.dispatchEvent(new Event('input', { bubbles: true })); input.focus();
      if (box.hasAttribute('data-submit') && input.form) { if (input.form.requestSubmit) input.form.requestSubmit(); else input.form.submit(); }
    });
  }
  // ---------- v0.9: lembrar a última escolha ----------
  // Guarda só os campos do bloco, neste navegador. Sempre mostra que lembrou e deixa limpar com um toque.
  // Nunca guarda senha, cartão, código nem campo com data-ds-no-remember. Se o armazenamento falhar, segue sem lembrar.
  function initRemember(root) {
    var key = 'ds-lembrar:' + root.getAttribute('data-ds-remember'), note = root.querySelector('.remember-note');
    var live = root.querySelector('[data-remember-live]');
    function fields() { return $$('input[name],select[name],textarea[name]', root).filter(function (f) { var ac = f.getAttribute('autocomplete') || ''; return f.type !== 'password' && f.type !== 'file' && !/^cc-|one-time-code/.test(ac) && !f.hasAttribute('data-ds-no-remember'); }); }
    function read() { try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { return null; } }
    function save() {
      var d = {};
      fields().forEach(function (f) { if (f.type === 'radio') { if (f.checked) d[f.name] = f.value; } else if (f.type === 'checkbox') { d[f.name] = d[f.name] || []; if (f.checked) d[f.name].push(f.value); } else d[f.name] = f.value; });
      try { localStorage.setItem(key, JSON.stringify(d)); } catch (e) { return; }
    }
    var saved = read(), used = false;
    if (saved) fields().forEach(function (f) {
      if (!(f.name in saved)) return; var v = saved[f.name];
      if (f.type === 'radio') { f.checked = f.value === v; used = true; } else if (f.type === 'checkbox') { f.checked = Array.isArray(v) && v.indexOf(f.value) >= 0; used = true; } else if (v !== '') { f.value = v; used = true; }
    });
    if (note) note.hidden = !used;
    root.addEventListener('change', save);
    var clear = root.querySelector('[data-remember-clear]');
    if (clear) clear.addEventListener('click', function () {
      try { localStorage.removeItem(key); } catch (e) { /* segue */ }
      fields().forEach(function (f) { if (f.type === 'radio' || f.type === 'checkbox') f.checked = f.defaultChecked; else if (f.tagName === 'SELECT') { $$('option', f).forEach(function (o) { o.selected = o.defaultSelected; }); } else f.value = f.defaultValue; });
      if (note) note.hidden = true;
      if (live) live.textContent = 'Escolhas apagadas. Começando do zero.';
      var first = fields()[0]; if (first) first.focus();
    });
  }

  // v0.12: moldura de protótipo escala a tela de 390px para caber na largura disponível
  function initProtoFrame(f) {
    function u() { f.style.setProperty('--ps', (f.clientWidth / 390).toFixed(4)); }
    u(); window.addEventListener('resize', u);
    if (window.ResizeObserver) new ResizeObserver(u).observe(f);
  }
  // v0.12.3: avatar que reage ao toque: troca de rosto (data-avatar-toy-faces="a.svg|b.svg"), balão (data-avatar-toy-say="Oi!|Bora?") e um balanço curto
  function initAvatarToy(btn) {
    var img = btn.querySelector('.avatar-toy__img');
    var faces = (btn.getAttribute('data-avatar-toy-faces') || '').split('|').filter(Boolean);
    var says = (btn.getAttribute('data-avatar-toy-say') || '').split('|').filter(Boolean);
    if (img && faces.length) faces.unshift(img.getAttribute('src'));
    var say = null, i = 0, t;
    if (says.length) { say = document.createElement('span'); say.className = 'avatar-toy__say'; say.setAttribute('aria-live', 'polite'); say.hidden = true; btn.appendChild(say); }
    btn.addEventListener('click', function () {
      i++;
      if (img && faces.length) img.setAttribute('src', faces[i % faces.length]);
      if (say) { say.textContent = says[(i - 1) % says.length]; say.hidden = false; clearTimeout(t); t = setTimeout(function () { say.hidden = true; }, 2600); }
      btn.classList.remove('is-reacting'); void btn.offsetWidth; btn.classList.add('is-reacting');
    });
    btn.addEventListener('animationend', function () { btn.classList.remove('is-reacting'); });
  }
  DS.init = function (root) {
    root = root || document;
    var map = { '[data-ds-reveal]': initReveal, '[data-ds-marquee]': initMarquee, '[data-ds-tabs]': initTabs, '[data-ds-segmented]': initSegmented, '[data-ds-menu]': initMenu, '[data-ds-nav-toggle]': initNav, '[data-ds-range]': initRange, '[data-ds-copy]': initCopy, '[data-ds-compare]': initCompare, '[data-ds-spotlight]': initSpotlight, 'dialog[data-ds-cmdk]': initCmdk, '[data-ds-password]': initPassword, '[data-ds-otp]': initOtp, '[data-ds-qty]': initQty, '[data-ds-dropzone]': initDropzone, '[data-ds-calendar]': initCalendar, 'form[data-ds-validate]': initValidate, '[data-ds-cookie]': initCookie, '[data-ds-chat]': initChat, '[data-ds-table]': initTable, '[data-ds-notifs]': initNotifs, '[data-ds-celebrate]': initCelebrate, '[data-ds-suggest]': initSuggest, '[data-ds-remember]': initRemember, '.prototype-frame': initProtoFrame, '.avatar-toy': initAvatarToy };
    Object.keys(map).forEach(function (sel) { $$(sel, root).forEach(function (el) { if (el.__ds) return; el.__ds = 1; map[sel](el); }); });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { DS.init(); }); else DS.init();
})();
