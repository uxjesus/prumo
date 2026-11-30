"""Coloca o Prumo dentro do site erickjesus.com (só nos arquivos do PC; não publica nada).

Uso, na pasta do projeto do site (onde fica o wrangler):
    python integrar_prumo.py --dry          -> só mostra o que faria
    python integrar_prumo.py                -> faz backup e aplica
    python integrar_prumo.py <pasta-dos-arquivos-do-site>   (se a pasta não for achada sozinha)

O que faz:
1. Backup completo da pasta pública do site (_backup-site-pre-prumo-<data>).
2. Copia dist/site-prumo/prumo/ para <site>/prumo/ (endereço erickjesus.com/prumo/).
3. Acrescenta em <site>/_redirects: /design-system -> /prumo/ (301).
4. Põe o item "Design System" no menu de todas as páginas do site, logo depois de "Ideias".
5. Põe o card do Prumo na home (antes da faixa de Ideias), se ainda não estiver lá.
Depois, para ver numa prévia SEM mexer no site no ar: npx wrangler versions upload
(gera um link de teste; o site no ar só muda com "wrangler versions deploy", que só roda com o OK do Érick).
"""
import os, re, sys, json, shutil, datetime

DRY = '--dry' in sys.argv
ARGS = [a for a in sys.argv[1:] if not a.startswith('--')]
AQUI = os.path.dirname(os.path.abspath(__file__))
PRUMO = os.path.join(AQUI, 'dist', 'site-prumo', 'prumo')
CARD = os.path.join(AQUI, 'snippet', 'home-card-design-system.html')
ITEM = '<a href="/prumo/">Design System</a>'
REDIR = '/design-system /prumo/ 301\n/design-system.html /prumo/ 301\n'


def achar_site():
    if ARGS:
        return os.path.abspath(ARGS[0])
    cwd = os.getcwd()
    for nome in ('wrangler.jsonc', 'wrangler.json', 'wrangler.toml'):
        fp = os.path.join(cwd, nome)
        if not os.path.exists(fp):
            continue
        txt = open(fp, encoding='utf-8').read()
        m = re.search(r'"directory"\s*:\s*"([^"]+)"', txt) or re.search(r'directory\s*=\s*"([^"]+)"', txt)
        if m:
            return os.path.abspath(os.path.join(cwd, m.group(1)))
    return cwd


def main():
    site = achar_site()
    assert os.path.exists(os.path.join(site, 'index.html')), f'Não achei index.html em {site}. Passe a pasta do site como argumento.'
    assert os.path.exists(os.path.join(site, 'assets', 'css', 'styles.css')), f'Não achei assets/css/styles.css em {site}.'
    assert os.path.isdir(PRUMO), 'Rode antes: python3 montar_prumo.py'
    print('Site:', site)
    stamp = datetime.datetime.now().strftime('%Y%m%d-%H%M%S')
    bk = os.path.join(os.path.dirname(site), f'_backup-site-pre-prumo-{stamp}')
    print('1. Backup em:', bk)
    if not DRY:
        shutil.copytree(site, bk)

    dst = os.path.join(site, 'prumo')
    print('2. Copia o Prumo para', dst)
    if not DRY:
        # sobrescreve sem apagar nada (algumas pastas não permitem exclusão)
        shutil.copytree(PRUMO, dst, dirs_exist_ok=True)

    rp = os.path.join(site, '_redirects')
    atual = open(rp, encoding='utf-8').read() if os.path.exists(rp) else ''
    if '/design-system /prumo/' in atual:
        print('3. _redirects já tem o Prumo')
    else:
        print('3. Acrescenta em _redirects:', REDIR.replace('\n', ' | '))
        if not DRY:
            open(rp, 'w', encoding='utf-8').write(atual + ('' if not atual or atual.endswith('\n') else '\n') + REDIR)

    mudou = 0
    for raiz, pastas, arqs in os.walk(site):
        pastas[:] = [p for p in pastas if p not in ('prumo', 'node_modules') and not p.startswith(('_backup', '.'))]
        for a in arqs:
            if not a.endswith('.html'):
                continue
            fp = os.path.join(raiz, a)
            h = open(fp, encoding='utf-8').read()
            if 'class="nav-links"' not in h or 'href="/prumo/"' in h:
                continue
            novo, n = re.subn(r'(<a href="[^"]*ide(?:ia|a)s/?"[^>]*>(?:Ideias|Ideas)</a>)', r'\1\n        ' + ITEM, h, count=1)
            if n:
                mudou += 1
                if not DRY:
                    open(fp, 'w', encoding='utf-8').write(novo)
            else:
                print('   (sem "Ideias" no menu, não mexi):', os.path.relpath(fp, site))
    print(f'4. Item "Design System" no menu de {mudou} página(s)')

    idx = os.path.join(site, 'index.html')
    h = open(idx, encoding='utf-8').read()
    if 'design-system:card' in h:
        print('5. Card da home já existe')
    else:
        card = open(CARD, encoding='utf-8').read().replace('href="design-system.html"', 'href="/prumo/"')
        mark = '<!-- ideias:faixa -->'
        if mark not in h:
            print('5. Não achei o ponto de inserção do card na home; card não inserido')
        else:
            h = h.replace(mark, card + '    ' + mark, 1)
            css = '<link rel="stylesheet" href="assets/css/motion.css" />'
            if css in h:
                h = h.replace(css, css + '\n  <link rel="stylesheet" href="/prumo/assets/css/design-system.css" />', 1)
            print('5. Card do Prumo inserido na home')
            if not DRY:
                open(idx, 'w', encoding='utf-8').write(h)

    # 6) sitemap.xml: páginas do Prumo
    sm = os.path.join(site, 'sitemap.xml')
    if os.path.exists(sm):
        x = open(sm, encoding='utf-8').read()
        if 'https://erickjesus.com/prumo/' in x:
            print('6. sitemap.xml já tem o Prumo')
        else:
            hoje = datetime.date.today().isoformat()
            urls = ''.join(f'  <url><loc>https://erickjesus.com/prumo/{u}</loc><lastmod>{hoje}</lastmod></url>\n' for u in ('', 'criar-site.html', 'modelos.html', 'conceitos-ux.html', 'auditor.html'))
            x = x.replace('</urlset>', '  <!-- prumo -->\n' + urls + '</urlset>', 1)
            print('6. Páginas do Prumo no sitemap.xml')
            if not DRY:
                open(sm, 'w', encoding='utf-8').write(x)
    # 7) llms.txt do site: seção do Prumo
    lt = os.path.join(site, 'llms.txt')
    if os.path.exists(lt):
        t = open(lt, encoding='utf-8').read()
        if '## Design System' in t:
            print('7. llms.txt já tem o Prumo')
        else:
            sec = ('## Design System\n- [Prumo](https://erickjesus.com/prumo/): design system gratuito e aberto, criado por Érick Jesus para a IA seguir. '
                   'Tokens DTCG, 97 componentes com schema, regras para IA, servidor MCP e acessibilidade WCAG 2.2 AAA. Detalhes para IAs: https://erickjesus.com/prumo/llms.txt\n\n')
            t = t.replace('## Sobre / About', sec + '## Sobre / About', 1) if '## Sobre / About' in t else t + '\n' + sec
            print('7. Seção do Prumo no llms.txt')
            if not DRY:
                open(lt, 'w', encoding='utf-8').write(t)
    print('PRONTO (nada foi publicado).' if not DRY else 'SIMULAÇÃO: nada foi alterado.')


if __name__ == '__main__':
    main()
