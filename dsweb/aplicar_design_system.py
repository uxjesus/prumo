"""Integra a pagina /design-system e o card da home ao site, com backup. Uso (na pasta erickjesus-site):
   python aplicar_design_system.py        -> aplica  |  python aplicar_design_system.py --dry  -> so mostra o que faria"""
import os, shutil, sys, datetime
DRY = '--dry' in sys.argv
base = os.path.dirname(os.path.abspath(__file__)); site = os.path.join(base, '..', 'site'); site = os.path.abspath(site)
work = base
copies = [('site/design-system.html', 'design-system.html'), ('site/assets/css/design-system.css', 'assets/css/design-system.css'),
          ('site/assets/js/ds-engine.js', 'assets/js/ds-engine.js'), ('site/assets/js/ds-assets.js', 'assets/js/ds-assets.js'), ('site/assets/js/ds-page.js', 'assets/js/ds-page.js')]
stamp = datetime.datetime.now().strftime('%d-%m-%H%M%S'); bk = os.path.abspath(os.path.join(site, '..', f'_backup-site-pre-ds-{stamp}'))
print('Site:', site); print('Backup em:', bk)
if not DRY: shutil.copytree(site, bk)
for src, dst in copies:
    print('copia', src, '->', dst)
    if not DRY:
        d = os.path.join(site, dst); os.makedirs(os.path.dirname(d), exist_ok=True); shutil.copy(os.path.join(work, src), d)
idx = os.path.join(site, 'index.html'); h = open(idx, encoding='utf-8').read()
if 'design-system:card' in h: print('card da home ja existe; nada a fazer')
else:
    card = open(os.path.join(work, 'snippet', 'home-card-design-system.html'), encoding='utf-8').read()
    mark = '<!-- ideias:faixa -->'
    assert mark in h, 'marca de insercao nao encontrada'
    h = h.replace(mark, card + '    ' + mark, 1)
    css = '<link rel="stylesheet" href="assets/css/motion.css" />'
    assert css in h; h = h.replace(css, css + '\n  <link rel="stylesheet" href="assets/css/design-system.css" />', 1)
    print('card inserido antes da faixa de Ideias e CSS ligado na home')
    if not DRY: open(idx, 'w', encoding='utf-8').write(h)
print('FEITO (nada foi publicado: rode o deploy quando quiser)' if not DRY else 'DRY-RUN')
