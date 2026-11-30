"""Testa simular_troca_variaveis.py num site de exemplo. Uso: python testes/testar_simulacao.py  -> deve imprimir TUDO OK"""
import os, sys, tempfile, hashlib
AQUI = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(AQUI))
from simular_troca_variaveis import simular
site = os.path.join(AQUI, 'site-exemplo')
h = lambda: hashlib.sha256(b''.join(open(os.path.join(r, f), 'rb').read() for r, _, fs in sorted(os.walk(site)) for f in sorted(fs))).hexdigest()
antes = h()
with tempfile.TemporaryDirectory() as t:
    for ren in (False, True):
        out = os.path.join(t, 'sim%d' % ren); r = simular(site, out, renomear=ren)
        css = open(os.path.join(out, 'assets', 'css', 'styles.css'), encoding='utf-8').read()
        assert r['mapeadas'] == 13 and r['paginas'] == 2, r
        assert '--primary-hover: var(--color-action-primary-hover); /* era #2f6b4f */' in css
        assert os.path.isfile(os.path.join(out, 'assets', 'css', 'ds-tokens.css'))
        assert 'ds-tokens.css' in open(os.path.join(out, 'ideias', 'index.html'), encoding='utf-8').read()
        assert os.path.isfile(os.path.join(out, 'comparar.html')) and os.path.isfile(os.path.join(out, 'relatorio-troca.md'))
        assert ('var(--color-action-primary-hover)}' in css) == ren
    try: simular(site, os.path.join(site, '_sim')); raise SystemExit('deveria recusar saída dentro do site')
    except AssertionError: pass
assert h() == antes, 'o site de exemplo foi alterado!'
print('TUDO OK')
