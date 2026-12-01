"""Envolve toda regra com :hover em @media (hover:hover), sem mudar valores nem a ordem da cascata.
Uso: python3 hover_scope.py arquivo.css [...]   (reescreve no lugar; --check só conta o que falta)
- Regras já dentro de um @media que contém hover:hover ficam como estão.
- Seletor misto (".a:hover,.b:focus-visible{...}") é dividido: a parte com :hover vai para o @media, o resto fica fora, na mesma posição.
- Regras dentro de outro @media ganham um @media (hover:hover) aninhado (CSS Conditional 3).
- @keyframes, @font-face e @property não são tocados.
"""
import re, sys

HOV = re.compile(r'hover\s*:\s*hover')
RAW_AT = ('@keyframes', '@-webkit-keyframes', '@font-face', '@property', '@counter-style', '@page')


def split_top(s, sep=','):
    out, depth, cur, q = [], 0, '', None
    for ch in s:
        if q:
            cur += ch
            if ch == q:
                q = None
            continue
        if ch in '"\'':
            q = ch
        elif ch in '([':
            depth += 1
        elif ch in ')]':
            depth -= 1
        if ch == sep and depth == 0:
            out.append(cur); cur = ''
        else:
            cur += ch
    out.append(cur)
    return out


def parse(css, i=0):
    """Devolve lista de itens: ('comment', txt) | ('raw', txt) | ('rule', sel, body) | ('at', prelude, items) e índice final."""
    items = []
    n = len(css)
    while i < n:
        if css[i].isspace():
            j = i
            while j < n and css[j].isspace():
                j += 1
            items.append(('ws', css[i:j])); i = j; continue
        if css.startswith('/*', i):
            j = css.index('*/', i) + 2
            items.append(('comment', css[i:j])); i = j; continue
        if css[i] == '}':
            return items, i + 1
        # lê até { ou ; no nível 0
        j, q, depth = i, None, 0
        while j < n:
            ch = css[j]
            if q:
                if ch == q: q = None
            elif ch in '"\'':
                q = ch
            elif ch == '(':
                depth += 1
            elif ch == ')':
                depth -= 1
            elif depth == 0 and ch in '{;}':
                break
            j += 1
        prelude = css[i:j]
        if j >= n or css[j] in ';}':  # @import/@charset etc.
            end = j + 1 if j < n and css[j] == ';' else j
            items.append(('raw', css[i:end])); i = end; continue
        p = prelude.strip()
        if p.startswith('@') and not p.startswith(RAW_AT):
            sub, k = parse(css, j + 1)
            items.append(('at', prelude, sub)); i = k; continue
        # bloco simples (regra ou at-rule crua): acha a chave que fecha
        k, depth, q = j + 1, 1, None
        while k < n and depth:
            ch = css[k]
            if q:
                if ch == q: q = None
            elif ch in '"\'':
                q = ch
            elif ch == '{':
                depth += 1
            elif ch == '}':
                depth -= 1
            k += 1
        body = css[j + 1:k - 1]
        if p.startswith('@'):
            items.append(('raw', css[i:k]))
        else:
            items.append(('rule', prelude, body))
        i = k
    return items, i


def has_hover(sel):
    return re.search(r':hover\b', sel) is not None


def transform(items, in_hover=False):
    out = []
    for it in items:
        if it[0] == 'at':
            _, pre, sub = it
            inner = in_hover or (pre.strip().startswith('@media') and HOV.search(pre) is not None)
            out.append(('at', pre, transform(sub, inner)))
        elif it[0] == 'rule' and not in_hover and has_hover(it[1]):
            sels = [s.strip() for s in split_top(it[1])]
            hov = [s for s in sels if has_hover(s)]
            rest = [s for s in sels if not has_hover(s)]
            if rest:
                out.append(('rule', ','.join(rest), it[2]))
            out.append(('hov', ','.join(hov), it[2]))
        else:
            out.append(it)
    # junta 'hov' vizinhos (só espaço/comentário entre eles) num único @media
    res, buf = [], []
    def flush():
        if buf:
            res.append(('at', '@media (hover:hover)', [('rule', s, b) for s, b in buf]))
            buf.clear()
    for it in out:
        if it[0] == 'hov':
            buf.append((it[1], it[2]))
        elif it[0] == 'ws' and buf:
            continue
        else:
            flush(); res.append(it)
    flush()
    return res


def emit(items):
    s = ''
    for it in items:
        if it[0] in ('ws', 'comment', 'raw'):
            s += it[1]
        elif it[0] == 'rule':
            s += it[1] + '{' + it[2] + '}'
        elif it[0] == 'at':
            s += it[1].rstrip() + '{' + emit(it[2]) + '}'
            if it[1].strip() == '@media (hover:hover)':
                s += '\n'
    return s


def unscoped(items, in_hover=False):
    c = 0
    for it in items:
        if it[0] == 'at':
            c += unscoped(it[2], in_hover or (it[1].strip().startswith('@media') and HOV.search(it[1]) is not None))
        elif it[0] == 'rule' and not in_hover and has_hover(it[1]):
            c += 1
    return c


if __name__ == '__main__':
    check = '--check' in sys.argv
    tot = 0
    for f in [a for a in sys.argv[1:] if not a.startswith('--')]:
        css = open(f, encoding='utf-8').read()
        items, _ = parse(css)
        before = unscoped(items)
        if not check and before:
            new = emit(transform(items))
            open(f, 'w', encoding='utf-8').write(new)
            after = unscoped(parse(new)[0])
        else:
            after = before
        tot += after
        print(f'{f}: {before} regra(s) com :hover fora de (hover:hover) -> {after}')
    sys.exit(1 if check and tot else 0)
