"""Simula a troca das variaveis do site (--primary, --foreground...) pelos tokens do Design System.
NUNCA mexe no site: tudo vai para uma copia ao lado, em _simulacao-troca-<data>/.

Uso (na pasta erickjesus-site\\dsweb, depois de rodar build_web.py):
   python simular_troca_variaveis.py              -> modo apelido (recomendado): o site continua usando --primary,
                                                     mas --primary passa a valer var(--color-action-primary-default)
   python simular_troca_variaveis.py --renomear   -> troca cada var(--primary) do CSS pelo nome do DS
   python simular_troca_variaveis.py --site CAMINHO --saida CAMINHO   (opcional)

Gera na copia: relatorio-troca.md (o que muda, cor por cor, com contraste) e comparar.html
(original e simulacao lado a lado, abre direto no navegador)."""
import os, re, sys, shutil, datetime, html, json

AQUI = os.path.dirname(os.path.abspath(__file__))

# variavel do site -> token do DS. So cores com papel claro; o resto fica como esta e aparece no relatorio.
MAPA = {
    '--primary': '--color-action-primary-default',
    '--primary-hover': '--color-action-primary-hover',
    '--foreground': '--color-text-default',
    '--foreground-muted': '--color-text-muted',
    '--background': '--color-surface-default',
    '--surface': '--color-surface-default',
    '--background-subtle': '--color-surface-subtle',
    '--surface-muted': '--color-surface-muted',
    '--accent': '--color-accent-decoration',
    '--accent-subtle': '--color-surface-accent-subtle',
    '--border': '--color-border-decorative',
    '--border-control': '--color-border-control',
    '--input-border': '--color-border-control',
    '--error': '--color-text-error',
    '--primary-foreground': '--color-text-on-dark',
}


def arg(nome, padrao):
    return sys.argv[sys.argv.index(nome) + 1] if nome in sys.argv else padrao


def lum(hx):
    hx = hx.lstrip('#')
    if len(hx) == 3: hx = ''.join(c * 2 for c in hx)
    r, g, b = (int(hx[i:i + 2], 16) / 255 for i in (0, 2, 4))
    f = lambda c: c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)


def contraste(a, b):
    la, lb = sorted((lum(a), lum(b)), reverse=True)
    return (la + 0.05) / (lb + 0.05)


def _equiv(a, b):
    def px(v):
        m = re.fullmatch(r'([\d.]+)(px|rem)', v.strip())
        return None if not m else float(m.group(1)) * (16 if m.group(2) == 'rem' else 1)
    return px(a) is not None and px(a) == px(b)


def eh_cor(v):
    return bool(re.fullmatch(r'#[0-9a-fA-F]{3}([0-9a-fA-F]{3})?', v.strip()))


def vars_root(css):
    """Le as declaracoes --x: valor dos blocos :root (sem tocar no resto)."""
    out = {}
    for bloco in re.finditer(r':root\s*\{([^}]*)\}', css):
        for m in re.finditer(r'(--[\w-]+)\s*:\s*([^;]+);', bloco.group(1)):
            out.setdefault(m.group(1), m.group(2).strip())
    return out


def simular(site, saida, renomear=False, tokens_css=None):
    site, saida = os.path.abspath(site), os.path.abspath(saida)
    assert os.path.isdir(site), f'pasta do site nao encontrada: {site}'
    assert not saida.startswith(site + os.sep) and saida != site, 'a simulacao nao pode ficar dentro do site (iria junto no deploy)'
    tokens_css = tokens_css or os.path.join(AQUI, 'site', 'assets', 'css', 'ds-tokens.css')
    assert os.path.isfile(tokens_css), 'rode build_web.py antes (falta site/assets/css/ds-tokens.css)'
    if os.path.exists(saida): shutil.rmtree(saida)
    shutil.copytree(site, saida, ignore=shutil.ignore_patterns('_backup*', '_simulacao*', 'node_modules', '.git', '.wrangler'))

    css_path = next((os.path.join(r, f) for r, _, fs in os.walk(saida) for f in fs if f == 'styles.css'), None)
    assert css_path, 'styles.css nao encontrado no site'
    css = open(css_path, encoding='utf-8').read()
    antes = css
    tok_txt = open(tokens_css, encoding='utf-8').read()
    ds = dict(re.findall(r'(--[\w-]+)\s*:\s*([^;]+);', tok_txt))
    site_vars = vars_root(css)

    linhas, sem_par, trocas_uso = [], [], 0
    for nome, valor in site_vars.items():
        alvo = MAPA.get(nome) or (nome if nome in ds else None)
        usos = len(re.findall(r'var\(\s*' + re.escape(nome) + r'\s*[,)]', css))
        if not alvo or alvo not in ds:
            sem_par.append((nome, valor, usos)); continue
        novo = ds[alvo].strip()
        if alvo == nome:  # mesmo nome nos dois (ex.: raios): so compara
            linhas.append((nome, alvo, valor, novo, usos, 'mesmo nome nos dois; o site continua mandando (styles.css carrega depois)' + ('' if valor.replace(' ', '') == novo.replace(' ', '') or _equiv(valor, novo) else '. ATENÇÃO: valores diferentes; peças do DS usadas no site herdariam o valor do site'))); continue
        nota = ''
        if eh_cor(valor) and eh_cor(novo):
            cv, cn = contraste(valor, '#ffffff'), contraste(novo, '#ffffff')
            nota = 'igual' if valor.lower() == novo.lower() else f'contraste no branco {cv:.2f}:1 -> {cn:.2f}:1'
        elif valor == novo:
            nota = 'igual'
        linhas.append((nome, alvo, valor, novo, usos, nota))
        if renomear:
            css, n = re.subn(r'var\(\s*' + re.escape(nome) + r'(\s*[,)])', 'var(' + alvo + r'\1', css); trocas_uso += n
        # a declaracao vira apelido (no modo renomear ela fica so como rede de seguranca para HTML/JS que leiam a variavel)
        css = re.sub(r'(:root\s*\{[^}]*?)(' + re.escape(nome) + r'\s*:\s*)([^;]+);',
                     lambda m: f'{m.group(1)}{m.group(2)}var({alvo}); /* era {m.group(3).strip()} */', css, count=1)

    css = '/* SIMULACAO da troca para os tokens do Design System. Nao publicar sem o OK do Erick. */\n' + css
    open(css_path, 'w', encoding='utf-8').write(css)
    shutil.copy(tokens_css, os.path.join(os.path.dirname(css_path), 'ds-tokens.css'))

    # liga ds-tokens.css antes do styles.css em cada pagina
    paginas = []
    for r, _, fs in os.walk(saida):
        for f in fs:
            if not f.endswith('.html'): continue
            p = os.path.join(r, f); h = open(p, encoding='utf-8').read()
            novo_h, n = re.subn(r'(<link[^>]+href=")([^"]*?)styles\.css("[^>]*>)',
                                lambda m: f'{m.group(1)}{m.group(2)}ds-tokens.css{m.group(3)}\n  {m.group(0)}', h, count=1)
            if n and 'ds-tokens.css' not in h:
                open(p, 'w', encoding='utf-8').write(novo_h)
                paginas.append(os.path.relpath(p, saida).replace(os.sep, '/'))

    # relatorio
    iguais = sum(1 for l in linhas if l[5] == 'igual')
    rel = [f'# Simulação da troca de variáveis ({datetime.datetime.now():%d/%m/%Y %H:%M})', '',
           'Nada foi alterado no site. Esta pasta é uma cópia para conferir.', '',
           f'- Modo: **{"renomear (var(--primary) vira o nome do DS)" if renomear else "apelido (o site segue com os nomes dele, apontando para o DS)"}**',
           f'- Variáveis do site com par no DS: **{len(linhas)}** ({iguais} com valor idêntico)',
           f'- Variáveis sem par (ficam como estão): **{len(sem_par)}**',
           f'- Páginas ligadas ao ds-tokens.css: **{len(paginas)}**' + (f'\n- Usos renomeados no CSS: **{trocas_uso}**' if renomear else ''), '',
           '## O que muda', '', '| Variável do site | Token do DS | Valor no site | Valor no DS | Usos no CSS | Observação |', '|---|---|---|---|---|---|']
    rel += [f'| `{a}` | `{b}` | `{c}` | `{d}` | {e} | {f} |' for a, b, c, d, e, f in linhas]
    rel += ['', '## Sem par no DS (não mudam)', '', '| Variável | Valor | Usos |', '|---|---|---|']
    rel += [f'| `{a}` | `{b}` | {c} |' for a, b, c in sem_par] or ['| (nenhuma) | | |']
    rel += ['', '## Como conferir', '', '1. Abra `comparar.html` desta pasta no navegador: original à esquerda, simulação à direita.',
            '2. Olhe principalmente botões no hover, bordas de campos e textos secundários (são os que mudam de valor).',
            '3. Se estiver tudo certo, a troca de verdade é: copiar `assets/css/ds-tokens.css` e o `styles.css` desta pasta para o site, com backup. Isso só depois do OK.']
    open(os.path.join(saida, 'relatorio-troca.md'), 'w', encoding='utf-8').write('\n'.join(rel) + '\n')

    rel_site = os.path.relpath(site, saida).replace(os.sep, '/')
    blocos = ''.join(
        f'<section><h2>{html.escape(p)}</h2><div class="par"><figure><figcaption>Original</figcaption><iframe src="{rel_site}/{p}" title="Original: {html.escape(p)}"></iframe></figure>'
        f'<figure><figcaption>Simulação</figcaption><iframe src="{p}" title="Simulação: {html.escape(p)}"></iframe></figure></div></section>'
        for p in sorted(paginas))
    open(os.path.join(saida, 'comparar.html'), 'w', encoding='utf-8').write(f'''<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Comparar troca de variáveis</title><style>body{{margin:0;padding:1rem;font:1rem/1.5 system-ui,sans-serif;color:#17352a;background:#fff}}h1{{font-size:1.5rem}}h2{{font-size:1.125rem;margin:2rem 0 .5rem}}
.par{{display:grid;gap:1rem}}@media(min-width:900px){{.par{{grid-template-columns:1fr 1fr}}}}figure{{margin:0}}figcaption{{font-weight:600;margin-bottom:.25rem}}iframe{{width:100%;height:70vh;border:2px solid #3a544a;border-radius:8px}}</style></head>
<body><h1>Original × simulação</h1><p>Role cada par. Nada aqui está publicado.</p>{blocos}</body></html>''')
    return dict(saida=saida, mapeadas=len(linhas), iguais=iguais, sem_par=len(sem_par), paginas=len(paginas), renomeados=trocas_uso,
                css_mudou=css != antes)


if __name__ == '__main__':
    site = arg('--site', os.path.join(AQUI, '..', 'site'))
    stamp = datetime.datetime.now().strftime('%d-%m-%H%M%S')
    saida = arg('--saida', os.path.join(os.path.abspath(site), '..', f'_simulacao-troca-{stamp}'))
    r = simular(site, saida, renomear='--renomear' in sys.argv)
    print(json.dumps(r, ensure_ascii=False, indent=1))
    print('SIMULACAO PRONTA. O site nao foi alterado. Abra comparar.html e relatorio-troca.md na pasta acima.')
