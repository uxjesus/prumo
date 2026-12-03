"""Gera os assets estaticos do editor: dist/ds-assets.js (navegador) e dist/ds-assets.json (testes)."""
import json, sys, os, shutil
AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(AQUI, 'src'))
from a11y_data import I as A11Y
import components_data as CD
import organisms_data, templates_pages, concepts_data

SRC = os.path.join(AQUI, 'src'); OUT = os.path.join(AQUI, 'dist'); os.makedirs(OUT, exist_ok=True)
txt = {"type": "string", "minLength": 1}
def S(props, req, extra=None):
    s = {"$schema": "https://json-schema.org/draft/2020-12/schema", "type": "object", "properties": props, "required": req, "additionalProperties": False}
    if extra: s.update(extra)
    return s
TAGS = ['sun', 'lilac', 'mint', 'sky', 'amber', 'lime', 'peach', 'lemon', 'aqua', 'coral', 'rose', 'teal', 'outline']
comps = [
 dict(name='button', purpose='Ação clicável ou link com aparencia de botão.', whenToUse=['Chamada principal (primary)', 'Ação de apoio (secondary)', 'Ação de conversão em destaque, como comprar ou pagar, ou sobre fundo escuro (cta, amarelo)'],
  whenNotToUse=['Mais de um primary na mesma seção', 'Mais de um cta na mesma seção (o destaque perde a força)', 'Navegar entre secoes (use link de texto)'], variants=['primary', 'secondary', 'cta'], states=['default', 'hover', 'focus-visible', 'pressed'],
  classes=['btn', 'btn--primary', 'btn--secondary', 'btn--cta'], tokens=['action.primary.default', 'action.primary.hover', 'text.on-dark', 'highlight.sun'],
  a11y='48px mínimo, foco visível, rótulo em sentenca, icone com aria-hidden. Use <button> para ação e <a> para navegação.',
  schema=S({"variant": {"enum": ["primary", "secondary", "cta"]}, "label": {**txt, "maxLength": 32}, "href": {"type": "string"}, "action": {"enum": ["submit", "button"]}}, ["variant", "label"],
    {"oneOf": [{"required": ["href"]}, {"required": ["action"]}]})),
 dict(name='tag', purpose='Rótulo curto de contexto (área, plataforma, lei de UX).', whenToUse=['Nomear área ou plataforma', 'Categorizar'], whenNotToUse=['Ação clicável', 'Mais de 3 palavras'],
  variants=TAGS, states=['default'], classes=['tag'] + ['tag--' + t for t in TAGS], tokens=['color.tag.*', 'text.on-highlight'],
  a11y='Texto text.on-highlight sobre toda cor de tag tem 7:1 ou mais. Nunca troque a cor do texto.', schema=S({"color": {"enum": TAGS}, "label": {**txt, "maxLength": 24}}, ["color", "label"])),
 dict(name='form-field', purpose='Campo com rótulo, ajuda e erro.', whenToUse=['Coletar dados'], whenNotToUse=['Placeholder como único rótulo'], variants=['input', 'textarea'], states=['default', 'foco', 'erro'],
  classes=['field', 'field-help', 'field-error', 'form-success'], tokens=['border.control', 'text.error', 'text.muted'],
  a11y='label ligado por for/id; ajuda e erro com aria-describedby; erro com role="alert"; aria-invalid="true" no campo com erro; autocomplete correto.',
  schema=S({"id": {"type": "string", "pattern": "^[a-z][a-z0-9-]*$"}, "label": txt, "type": {"enum": ["text", "email", "tel", "textarea"]}, "required": {"type": "boolean"}, "help": txt, "autocomplete": txt}, ["id", "label", "type", "autocomplete"])),
 dict(name='metric-card', purpose='Número de resultado com legenda.', whenToUse=['Mostrar resultado mensurável'], whenNotToUse=['Número sem contexto ou fonte'], variants=['default', 'sun', 'mint', 'sky'], states=['default'],
  classes=['metric-card', 'metric-card--sun', 'metric-card--mint', 'metric-card--sky', 'metric-card__value', 'metric-card__label'], tokens=['text.on-highlight', 'color.tag.*'],
  a11y='Número e legenda em texto real, nunca só em imagem.', schema=S({"variant": {"enum": ["default", "sun", "mint", "sky"]}, "value": {**txt, "pattern": "\\d"}, "label": txt}, ["value", "label"])),
 dict(name='work-card', purpose='Card escuro de destaque: resultado, descrição, tags e chamada.', whenToUse=['Apresentar um case com número de resultado'], whenNotToUse=['Conteúdo sem resultado mensurável'], variants=['default'], states=['default'],
  classes=['work-card', 'work-card__eyebrow', 'work-card__metric', 'work-card__desc', 'work-card__tags'], tokens=['action.primary.default', 'text.on-dark', 'highlight.sun'],
  a11y='Título como heading, botão cta com texto que diz o destino, texto 7:1 sobre o fundo escuro.',
  schema=S({"eyebrow": txt, "metric": {**txt, "pattern": "\\d"}, "description": {**txt, "maxLength": 220}, "tags": {"type": "array", "minItems": 1, "maxItems": 3, "items": S({"color": {"enum": TAGS}, "label": txt}, ["color", "label"])}, "cta": S({"label": txt, "href": txt}, ["label", "href"])}, ["eyebrow", "metric", "description", "tags", "cta"])),
 dict(name='testimonial', purpose='Depoimento real com autoria.', whenToUse=['Recomendacao verificável'], whenNotToUse=['Depoimento sem autor, cargo e relacao'], variants=['default'], states=['default'],
  classes=['testimonial', 'testimonial__quote', 'testimonial__author'], tokens=['surface.subtle', 'text.muted'], a11y='Use <figure><blockquote> e <figcaption>; autor com cargo.',
  schema=S({"quote": {**txt, "minLength": 40}, "author": txt, "role": txt, "relation": txt}, ["quote", "author", "role", "relation"])),
]

OLD_EX = {
 'button': '<div class="cluster"><button class="btn btn--primary" type="button">Enviar mensagem</button><a class="btn btn--secondary" href="#">Ver os cases</a></div>',
 'tag': '<ul class="cluster" style="margin:0;padding:0;list-style:none"><li><span class="tag tag--mint">Concluído</span></li><li><span class="tag tag--sun">Em revisão</span></li><li><span class="tag tag--lilac">Mobile</span></li><li><span class="tag tag--sky">Saúde</span></li><li><span class="tag tag--outline">Rascunho</span></li></ul>',
 'form-field': '<div class="field"><label for="ex-email">E-mail (obrigatório)</label><input id="ex-email" type="email" autocomplete="email" aria-describedby="ex-email-h"><p class="field-help" id="ex-email-h">Só para responder a sua mensagem.</p></div>',
 'metric-card': '<div class="cluster" style="align-items:stretch"><div class="metric-card" style="flex:1;min-width:12rem"><p class="metric-card__value">18%</p><p class="metric-card__label">menos chamados</p></div><div class="metric-card metric-card--mint" style="flex:1;min-width:12rem"><p class="metric-card__value">3 meses</p><p class="metric-card__label">do kickoff à loja</p></div></div>',
 'work-card': '<article class="work-card"><p class="work-card__eyebrow">Case · Saúde · 2019</p><p class="work-card__metric">3 meses</p><p class="work-card__desc">Liderei o design de um app de educação continuada, do kickoff à publicação nas lojas.</p><ul class="work-card__tags"><li><span class="tag tag--mint">Mobile</span></li><li><span class="tag tag--sky">Saúde</span></li></ul><a class="btn btn--cta work-card__link" href="#">Ver o case de saúde</a></article>',
 'testimonial': '<figure class="testimonial"><blockquote class="testimonial__quote">Aprende rápido, é dedicado e mantém a conexão com a liderança o tempo todo.</blockquote><figcaption class="testimonial__author">Nome Sobrenome, Gerente de Produto — trabalhamos juntos por 2 anos</figcaption></figure>'}
OLD_CAT = {'button':'acao','tag':'conteudo','form-field':'formulario','metric-card':'conteudo','work-card':'marketing','testimonial':'marketing'}
for c in comps:
    c['category'] = OLD_CAT[c['name']]; c['example'] = OLD_EX[c['name']]; c['title'] = {'button':'Botão','tag':'Rótulo (tag)','form-field':'Campo de texto','metric-card':'Card de métrica','work-card':'Card de case','testimonial':'Depoimento'}[c['name']]
    c['behavior'] = None; c['level'] = 'atomo' if c['name'] in ('button','tag') else 'molecula'
comps = comps + CD.N
# Atomic Design (Brad Frost): nível de cada peça. Átomo = não dá para dividir; molécula = poucos átomos com uma função;
# organismo = seção completa da interface; template = esqueleto de página. Tokens são o nível abaixo do átomo; páginas, o acima do template.
ATOMOS = {'button', 'tag', 'badge', 'avatar', 'divider', 'spinner', 'skeleton', 'progress', 'icon-button', 'wcag-badge'}
ORGANISMOS_EXTRA = {'site-header', 'site-footer', 'modal', 'drawer', 'bottom-sheet', 'command-palette', 'table', 'cta-banner'}
for c in comps:
    if c['name'] in ATOMOS: c['level'] = 'atomo'
    elif c['name'] in ORGANISMOS_EXTRA: c['level'] = 'organismo'

schemas = {c['name']: c['schema'] for c in comps}
def _versao_prumo():
    v = os.environ.get("PRUMO_VERSAO")
    if v: return v
    try:
        return json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "prumo.json"), encoding="utf-8"))["versao"]
    except Exception:
        return "0.0.0"
PRUMO_VERSAO = _versao_prumo()

def _changelog_md():
    """CHANGELOG.md do pacote: sai do MUDANCAS.md do repositório (a fonte real). No lançamento
    (PRUMO_VERSAO definido), as notas ainda em mudancas/ entram no topo como a versão nova."""
    raiz = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
    try:
        mud = open(os.path.join(raiz, 'MUDANCAS.md'), encoding='utf-8').read().replace('\r\n', '\n')
    except Exception:
        return None
    i = mud.find('\n## ')
    corpo = mud[i + 1:].strip() + '\n' if i >= 0 else ''
    if os.environ.get('PRUMO_VERSAO'):
        import re, datetime
        pasta, notas = os.path.join(raiz, 'mudancas'), []
        for nome in sorted(os.listdir(pasta)) if os.path.isdir(pasta) else []:
            if not nome.endswith('.md') or nome.lower() == 'readme.md': continue
            txt = open(os.path.join(pasta, nome), encoding='utf-8').read().replace('\r\n', '\n')
            m = re.match(r'^---\n([\s\S]*?)\n---\n?([\s\S]*)$', txt)
            if not m: continue
            tipo = (re.search(r'^tipo:\s*([a-z]+)', m.group(1), re.M) or [None, ''])[1]
            itens = [re.sub(r'^\s*-\s+', '', l).strip() for l in m.group(2).split('\n') if re.match(r'^\s*-\s+\S', l)]
            notas.append((tipo, itens))
        itens = [('**QUEBRA**: ' + i) for t, its in notas if t == 'quebra' for i in its] + [i for t in ('novo', 'ajuste') for tt, its in notas if tt == t for i in its]
        if itens and f'## {PRUMO_VERSAO} (' not in corpo:
            corpo = f'## {PRUMO_VERSAO} ({datetime.date.today().isoformat()})\n' + '\n'.join('- ' + i for i in itens) + '\n\n' + corpo
    return corpo
catalog = {"name": "Catálogo de componentes", "version": PRUMO_VERSAO, "categories": CD.CAT, "components": [{k: v for k, v in c.items() if k not in ('schema','example','behavior')} | {"schema": f"schemas/{c['name']}.schema.json", "example": f"components/{c['name']}.html", "usesJs": bool(c.get('behavior'))} for c in comps]}

guardrails = [
 'Templates (template-*) são esqueletos: cada .slot diz qual organismo entra; troque o slot pelo HTML de components/<nome>.html.',
 'Cookies: Recusar e Aceitar têm o mesmo peso visual; nunca pré-marque consentimento.',
 'Use somente tokens (--color-*, --space-*, --radius-*, --font-base); nunca valor solto.',
 'Nunca coloque texto sobre accent.decoration; ela é só decoração.',
 'Texto sobre tag, cta e metric-card colorido usa sempre text.on-highlight.',
 'Nunca reduza ênfase de texto com opacity; use text.muted (opacity derruba o contraste).',
 'No máximo 1 botão primary por vista; cta só dentro de work-card ou cta-banner.',
 'Todo controle clicável tem 44px ou mais, foco visível e estado pressed.',
 'Erro de campo: texto + aria-describedby + role="alert" + aria-invalid, nunca só cor.',
 'Animação respeita prefers-reduced-motion.',
 'Case sem número de resultado não entra como work-card.',
 'Cor nunca é a única forma de informar estado ou categoria.',
 'Sem dark patterns: nada de urgencia falsa, culpa ou obstaculo para sair.',
 'Mensagem passageira (toast) nunca some sozinha e nunca é o único lugar de uma informação importante.',
 'Janela, painel e paleta usam <dialog> nativo; nunca div com z-index fingindo modal.',
 'Não reescreva componente do zero: copie o HTML de components/<nome>.html e troque só o conteúdo.']
ai_rules = [
 'PESQUISE ANTES DE DECIDIR. Para toda decisão que o pacote não resolve (padrão de interação, acessibilidade, código, texto), procure como o mercado faz HOJE, na data em que você está trabalhando, e não só o que você lembra do treino. Prefira documentação oficial: WCAG (versão mais recente), WAI-ARIA APG, Material Design 3, shadcn/ui, IBM Carbon, Shopify Polaris, GOV.UK Design System. Cite as fontes (link + o que tirou delas) na entrega.',
 'QUALIDADE MÁXIMA POR PADRÃO, sem precisar pedir: acessibilidade AAA, mobile-first e 100% responsivo, teclado, leitor de tela, movimento reduzido e desempenho. Discorde do pedido quando ele piorar usabilidade ou acessibilidade, com a fonte e uma alternativa. Não diga "pronto" sem passar pela DEFINICAO-DE-PRONTO.md; o que não conferiu, marque como "sem verificar".',
 'O FISCAL É OBRIGATÓRIO. Antes de entregar, rode `node design-system/fiscal.cjs <pasta-do-site> --ciclo --json` (primeira vez: `npm i -D playwright axe-core` e `npx playwright install chromium`). Ciclo: corrija TODO erro com "quem": "ia" e rode de novo. Pare quando o status for APROVADO, ou PRECISA DE HUMANO (código 3), ou depois de 5 tentativas, ou se uma tentativa não reduzir os erros, ou se um erro corrigido voltar: o próprio fiscal avisa. Ao parar sem aprovar, entregue um relatório curto: o que corrigiu, o que sobrou, por quê e qual decisão a pessoa precisa tomar. Nunca crie nem edite prumo-fiscal.json para fazer passar: exceção é decisão de uma pessoa. Nunca diga que está pronto sem o APROVADO.',
 'Antes de montar qualquer página, leia ANTI-GENERICO.md: liste os padrões genéricos de IA (fonte Inter, degradê roxo, três cartões iguais, selos inventados) e troque cada um. Nunca invente avaliações, números ou selos.',
 'Para criar ou mudar componente, siga COMO-EVOLUIR.md: reaproveite o que existe, use só tokens e passe no checklist final.',
 'Nunca peça, guarde ou envie dados de cartão ao servidor do projeto: o componente payment é só interface; em produção use os campos seguros do provedor de pagamento.',
 'Antes de gerar, liste quais componentes do catálogo você vai usar.',
 'Para cada componente, abra components/<nome>.html (ou galeria.html), copie o HTML e troque só o conteúdo. Componentes com comportamento (abas, menu, modal, paleta) exigem <script src="components.js" defer>; não escreva JS próprio para eles.',
 'Use somente classes de base.css e variáveis de tokens.css. Não escreva cor, px, raio ou fonte soltos.',
 'Não existe peça no catálogo? PARE e avise. Proponha compor com peças existentes. Só crie algo novo se eu aprovar, marcado como "NOVO (fora do sistema)" e usando tokens.',
 'Nunca invente tokens, variantes, propriedades ou classes. Se não está em components.json, não existe.',
 'Não "melhore" valores do sistema (raio, espaço, cor). Replique exato.',
 'Precisa de nova combinação de cor? Use um par já medido em contrast-report.md; não calcule de cabeça.',
 'Valide o conteúdo de cada peça contra seu schema (campos obrigatórios, limites de tamanho).',
 'Entregue HTML semântico, mobile-first e responsivo (teste mental em 320px).',
 'Se estética e acessibilidade conflitarem, a acessibilidade vence; avise o conflito.',
 'Todo :hover novo fica dentro de @media (hover: hover) { ... }. :focus-visible e :active ficam fora e valem em todo aparelho.',
 'Termine sempre com o checklist final preenchido, apontando o que ficou sem verificar.']
ai_a11y = [
 dict(title='Botão x link', rule='Ação usa <button>; navegação usa <a href>. Nunca div/span clicavel.', good='<button class="btn btn--primary" type="submit">Enviar mensagem</button>\n<a class="btn btn--secondary" href="/cases">Ver os cases</a>', bad='<div class="btn btn--primary" onclick="send()">Enviar</div>'),
 dict(title='Campo de formulario', rule='Todo campo tem label ligado, ajuda e erro por aria-describedby; erro com role="alert" e aria-invalid.', good='<div class="field">\n  <label for="email">E-mail (obrigatório)</label>\n  <input id="email" type="email" autocomplete="email" required aria-describedby="email-help email-err" aria-invalid="true">\n  <p class="field-help" id="email-help">Usado só para responder.</p>\n  <p class="field-error" id="email-err" role="alert">Falta o @. Exemplo: nome@site.com</p>\n</div>', bad='<input placeholder="E-mail">\n<span style="color:red">erro</span>'),
 dict(title='Títulos', rule='Um h1 por página e nenhum nível pulado. O tamanho visual vem de CSS, não do nível.', good='<h1>Portfolio</h1>\n<h2>Cases</h2>\n<h3>Tele Sena</h3>', bad='<h1>Portfolio</h1>\n<h4>Cases</h4>'),
 dict(title='Links com destino claro', rule='O texto do link diz para onde vai. Nada de "clique aqui" ou varios "saiba mais".', good='<a href="tele-sena.html">Ver o case Tele Sena</a>', bad='<a href="tele-sena.html">Clique aqui</a>'),
 dict(title='Imagens', rule='Informativa: alt descreve o que comunica. Decorativa: alt vazio.', good='<img src="tela.webp" alt="Tela de pagamento com o resumo do pedido e o botão Pagar" width="390" height="844">\n<img src="enfeite.svg" alt="">', bad='<img src="tela.webp" alt="imagem">'),
 dict(title='Estrutura da página', rule='Skip-link primeiro, landmarks (header, nav, main, footer) e lang no html.', good='<html lang="pt-BR">\n<body>\n  <a class="skip-link" href="#conteúdo">Pular para o conteúdo</a>\n  <header>...</header>\n  <nav aria-label="Principal">...</nav>\n  <main id="conteúdo">...</main>\n  <footer>...</footer>', bad='<div class="header">...</div>\n<div class="main">...</div>'),
 dict(title='Menu que abre e fecha', rule='Botão com aria-expanded e aria-controls; Esc fecha e devolve o foco.', good='<button class="btn btn--secondary" aria-expanded="false" aria-controls="menu">Menu</button>\n<ul id="menu" hidden>...</ul>', bad='<div class="hamburger" onclick="toggle()"></div>'),
 dict(title='Foco', rule='Nunca remova o outline. Para mudar o foco, ajuste a variável do token; não use outline:none.', good=':focus-visible { /* já definido em base.css */ }', bad='*:focus { outline: none; }'),
 dict(title='Tamanho de toque', rule='Controle clicável tem pelo menos 44x44px; icone sozinho ganha área com padding e nome acessivel.', good='<button class="btn btn--secondary" aria-label="Fechar"><svg aria-hidden="true">...</svg></button>', bad='<a href="#"><svg width="20" height="20"></svg></a>'),
 dict(title='Cor nunca sozinha', rule='Estado e categoria sempre tem texto ou icone com nome, além da cor.', good='<span class="tag tag--mint">Concluido</span>', bad='<span style="color:green">●</span>'),
 dict(title='Mensagens que aparecem sozinhas', rule='Sucesso em role="status"; erro urgente em role="alert".', good='<p class="form-success" role="status">Mensagem enviada. Respondo em até 2 dias uteis.</p>', bad='<p class="form-success">Enviado</p> <!-- injetado sem aviso ao leitor de tela -->'),
 dict(title='Hover só com mouse', rule='Toda regra :hover vai dentro de @media (hover: hover). No toque o hover fica preso e o item parece selecionado. :focus-visible e :active ficam fora e valem em todo aparelho.', good='@media (hover: hover) {\n  .minha-peca:hover { background: var(--color-surface-muted); }\n}\n.minha-peca:active { /* pressionado: vale no toque também */ }', bad='.minha-peca:hover { background: var(--color-surface-muted); }'),
 dict(title='Modo escuro', rule='O modo escuro é só troca de valores: os nomes dos tokens são os mesmos. Ligue com <html data-theme="dark"> ou siga o aparelho com data-theme="auto". Nunca escreva cor solta para o escuro nem crie token novo só para ele; se usar só tokens, a peça já funciona nos dois.', good='<html lang="pt-BR" data-theme="auto">\n.minha-peca { background: var(--color-surface-default); color: var(--color-text-default); }', bad='@media (prefers-color-scheme: dark) { .minha-peca { background: #111; color: #eee; } }'),
 dict(title='App de página única', rule='Em React, Preact ou Vue: estado do app fica no estado do app (não use data-ds-remember para isso). Para o Voltar, chame DS.setBackDecider ou DS.trackHistory() uma vez. Se o projeto já tem uma classe com nome igual ao do Prumo (.search, .card, .tag), não misture: use .ds-search na busca e renomeie a classe do app nos outros casos.', good='<form class="ds-search" role="search">', bad='<form class="search"> num app que já tem .search própria'),
 dict(title='Fonte de título', rule='Títulos usam var(--font-display, var(--font-base)): se a marca não definir uma fonte de título, cai na fonte do texto. Use no máximo duas famílias.', good='h2 { font-family: var(--font-display, var(--font-base)); }', bad='h2 { font-family: "Minha Fonte"; }'),
 dict(title='Movimento', rule='Animação nova respeita prefers-reduced-motion e nunca e a única forma de entender algo.', good='@media (prefers-reduced-motion: reduce) { .minha-animação { animation: none; } }', bad='.minha-animação { animation: pulo 1s infinite; }')]
ai_check = ['O fiscal (fiscal.cjs) deu APROVADO? Cole o resumo. Se não, entregue o relatório do que sobrou.', 'Usei só componentes do catálogo? Liste quais.', 'Nenhuma cor, px ou fonte solta? Só tokens.', 'Um h1, títulos em ordem, landmarks e lang?', 'Todo campo com label, ajuda e erro ligados?', 'Todo controle com 44px+, foco visível e funciona só com teclado?',
 'Imagens com alt certo? Links com destino claro?', 'Cor nunca é a única informação?', 'Funciona em 320px e com zoom de 200%?', 'Movimento respeita prefers-reduced-motion?', 'Ficou legível também com data-theme="dark"?', 'Passa na Definição de pronto (DEFINICAO-DE-PRONTO.md)? Marque cada item como feito, não se aplica ou sem verificar.', 'O que ficou sem verificar? Liste.']
intent_desc = {
 'text.default': 'Texto padrão e títulos sobre superfícies claras.', 'text.on-highlight': 'Texto sobre tags, metric-card colorido e botão cta (fundos coloridos). Sempre 7:1 ou mais.', 'text.on-tint': 'Texto sobre fundos tingidos da própria marca (tag neutra, avatar, mídia sem foto). No claro é igual a text.on-highlight; no escuro vira o texto claro.', 'text.muted': 'Texto de apoio (ajuda, notas); nunca para informação critica.', 'text.on-dark': 'Texto sobre o fundo da ação (primary). Nome histórico: no modo escuro a ação fica clara e este texto fica escuro.',
 'text.error': 'Mensagem de erro de campo; sempre com texto e role=alert.', 'text.link-hover': 'Cor de link em hover; muda também o estado.',
 'surface.brand': 'Faixa na cor da marca (cabeçalho e rodapé da marca, capa, banner, painel de login). No claro é igual à ação; no escuro é um tom escuro da marca.', 'surface.brand-hover': 'Hover dentro da faixa da marca.', 'text.on-brand': 'Texto sobre surface.brand (7:1).', 'surface.default': 'Fundo de cartões, campos e áreas de conteúdo.', 'surface.page': 'Fundo da página (atrás dos cartões). Pode ser branco ou um tom claro; todo texto passa 7:1 sobre ele.', 'surface.subtle': 'Fundo de secoes alternadas.', 'surface.muted': 'Fundo de chips e blocos de apoio.', 'surface.accent-subtle': 'Destaque suave; único fundo de destaque permitido para texto.',
 'action.primary.default': 'Fundo do botão primario e de work-card. Máximo 1 botão primario por vista.', 'action.primary.hover': 'Fundo do botão primario em hover.',
 'border.decorative': 'Divisor e contorno decorativo. Não usar em campos nem controles.', 'border.control': 'Contorno de campos e controles; contraste mínimo 3:1.',
 'accent.decoration': 'Somente decoração. NUNCA texto nem fundo de texto.', **{f'feedback.{k}.{p}': d for k, nm in [('success','sucesso'),('info','informação'),('warning','aviso'),('error','erro')] for p, d in [('text', f'Texto de {nm} (alerta, selo, toast). 7:1 na superfície e no branco.'), ('surface', f'Fundo de {nm}. Só com o texto feedback.{k}.text.'), ('border', f'Borda de {nm}; 3:1 contra branco e contra a superfície.')]},
 'highlight.sun': 'Amarelo de destaque: fundo do botão cta (3:1 contra o fundo escuro como controle).'}
MIT = open(f'{SRC}/licencas/MIT.txt', encoding='utf-8').read().replace('<year> <copyright holders>', '2026 Érick Jesus').strip()
CC = open(f'{SRC}/licencas/CC-BY-4.0.txt', encoding='utf-8').read().strip()
# v0.7: hover só com mouse. Falha se algum :hover estiver fora de @media (hover: hover)
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'src'))
import hover_scope as _hs
for _f in (f'{SRC}/base.css', f'{SRC}/pecas-portfolio.css', f'{SRC}/pecas-cases.css', f'{SRC}/pecas-site.css', f'{SRC}/modelos.css', f'{SRC}/material.css', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'site', 'assets', 'css', 'prumo-a.css')):
    _n = _hs.unscoped(_hs.parse(open(_f, encoding='utf-8').read())[0])
    if _n: raise SystemExit(f'{_f}: {_n} regra(s) com :hover fora de @media (hover: hover). Rode: python3 src/hover_scope.py {_f}')
BASE = open(f'{SRC}/base.css', encoding='utf-8').read() + open(f'{SRC}/pecas-portfolio.css', encoding='utf-8').read() + open(f'{SRC}/pecas-cases.css', encoding='utf-8').read() + open(f'{SRC}/pecas-site.css', encoding='utf-8').read() + open(f'{SRC}/modelos.css', encoding='utf-8').read() + open(f'{SRC}/material.css', encoding='utf-8').read(); JS = open(f'{SRC}/ds-components.js', encoding='utf-8').read()
assets = dict(dodMd=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'src','definicao-de-pronto.md'),encoding='utf-8').read(), mcpServer=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'src','mcp-servidor.cjs'),encoding='utf-8').read(), fiscalJs=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'src','fiscal.cjs'),encoding='utf-8').read(), fiscalMd=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'src','fiscal.md'),encoding='utf-8').read(), conceptsMd=concepts_data.to_markdown(), templates=[dict({k: t[k] for k in ('id','title','desc','body')}, group=t.get('group', t['id'])) for t in templates_pages.TEMPLATES], lang='pt', componentsJs=JS, licenseMit=MIT, licenseCc=CC, categories=CD.CAT, changelogMd=_changelog_md(), examples=[{"id": c['name'], "title": c['title'], "category": c['category'], "example": c['example'], "behavior": c.get('behavior'), "level": c.get('level'), "purpose": c['purpose']} for c in comps], baseCss=BASE, catalog=catalog, schemas=schemas, guardrails=guardrails, aiRules=ai_rules, aiA11y=ai_a11y, aiChecklist=ai_check, intentDescriptions=intent_desc, a11y=A11Y)
json.dump(assets, open(f'{OUT}/ds-assets.json', 'w', encoding='utf-8'), ensure_ascii=False)
open(f'{OUT}/ds-assets.js', 'w', encoding='utf-8').write('window.DS_ASSETS=' + json.dumps(assets, ensure_ascii=False) + ';\n')
print('assets ok | a11y itens:', len(A11Y), '| componentes:', len(comps))
# v0.4.1: a página do editor no site usa cópias do motor e dos assets; sincroniza sempre (antes ficavam desatualizadas)
import shutil
SITE_JS = os.path.join(AQUI, 'site', 'assets', 'js')
shutil.copyfile(f'{SRC}/ds-engine.js', os.path.join(SITE_JS, 'ds-engine.js'))
shutil.copyfile(f'{SRC}/ds-components.js', os.path.join(SITE_JS, 'ds-components.js'))  # menu do cabeçalho nas páginas de ferramentas
shutil.copyfile(f'{OUT}/ds-assets.js', os.path.join(SITE_JS, 'ds-assets.js'))
print('site/assets/js sincronizado com src e dist')
import subprocess
subprocess.run(['node', os.path.join(AQUI, 'gerar_tokens_portfolio.js')], check=True)
# v0.4.2: fontes do pacote ficam em site/assets/fonts (o editor busca na hora do download)
_fd = os.path.join(AQUI, 'site', 'assets', 'fonts'); os.makedirs(_fd, exist_ok=True)
for _f in os.listdir(os.path.join(AQUI, 'src', 'fonts')): shutil.copy(os.path.join(AQUI, 'src', 'fonts', _f), _fd)
print('site/assets/fonts sincronizado')
# v0.4.3: a página do assistente (criar-site.html) usa o próprio design system com a marca do portfólio
open(os.path.join(AQUI, 'site', 'assets', 'css', 'ds-base.css'), 'w', encoding='utf-8').write(open(os.path.join(AQUI, 'src', 'base.css'), encoding='utf-8').read() + open(os.path.join(AQUI, 'src', 'pecas-portfolio.css'), encoding='utf-8').read() + open(os.path.join(AQUI, 'src', 'pecas-cases.css'), encoding='utf-8').read() + open(os.path.join(AQUI, 'src', 'pecas-site.css'), encoding='utf-8').read() + open(os.path.join(AQUI, 'src', 'material.css'), encoding='utf-8').read())  # v0.7: inclui a camada Material
open(os.path.join(AQUI, 'site', 'assets', 'css', 'ds-fonts.css'), 'w', encoding='utf-8').write(
    '/* Fontes da página do assistente (self-hosted, licença SIL OFL 1.1). Gerado por build_web.py. */\n'
    '@font-face{font-family:"Archivo";src:url("../fonts/archivo-latin-wght-normal.woff2") format("woff2");font-weight:100 900;font-style:normal;font-display:swap}\n'
    '@font-face{font-family:"Bricolage Grotesque";src:url("../fonts/bricolage-grotesque-latin-wght-normal.woff2") format("woff2");font-weight:200 800;font-style:normal;font-display:swap}\n')
print('site/assets/css/ds-base.css e ds-fonts.css gerados')

# v0.4.3: página do guia de conceitos de UX (mesma fonte do CONCEITOS-DE-UX.md do pacote)
import html as _h
def _conceito(c):
    return (f'<article class="ux-card" id="{c["id"]}"><h3>{_h.escape(c["title"])}</h3><p>{_h.escape(c["what"])}</p>'
            f'<dl class="ux-dl"><div><dt>Por que importa</dt><dd>{_h.escape(c["why"])}</dd></div><div><dt>O que o design system já faz</dt><dd>{_h.escape(c["ds"])}</dd></div>'
            f'<div><dt>Como pedir para a IA</dt><dd>{_h.escape(c["ask"])}</dd></div></dl><p class="ux-base"><strong>Base:</strong> {_h.escape(c["base"])}.</p></article>')
_idx = ''.join(f'<li><a href="#g-{g}">{_h.escape(n)}</a></li>' for g, n in concepts_data.GROUPS)
_secs = ''.join(f'<section class="ux-group" aria-labelledby="g-{g}"><h2 id="g-{g}">{_h.escape(n)}</h2><div class="ux-grid">' + ''.join(_conceito(c) for c in concepts_data.CONCEPTS if c['group'] == g) + '</div></section>' for g, n in concepts_data.GROUPS)
_page = open(os.path.join(AQUI, 'src', 'conceitos-ux.tpl.html'), encoding='utf-8').read().replace('{{INDICE}}', _idx).replace('{{SECOES}}', _secs).replace('{{N}}', str(len(concepts_data.CONCEPTS)))
open(os.path.join(AQUI, 'site', 'conceitos-ux.html'), 'w', encoding='utf-8').write(_page)
print('site/conceitos-ux.html gerado')
# v0.4.3: auditor de acessibilidade usa o axe-core (MPL 2.0) hospedado junto, sem CDN
for _f in ('axe.min.js', 'axe-pt_BR.js', 'LICENSE-axe-core-MPL-2.0.txt'):
    shutil.copy(os.path.join(AQUI, 'src', 'vendor', _f), os.path.join(AQUI, 'site', 'assets', 'js', _f))
print('axe-core copiado para site/assets/js')
# v0.11: o fiscal também roda no navegador, na página do Auditor (mesmo arquivo do pacote)
shutil.copy(os.path.join(AQUI, 'src', 'fiscal.cjs'), os.path.join(AQUI, 'site', 'assets', 'js', 'ds-fiscal.js'))
print('fiscal copiado para site/assets/js/ds-fiscal.js')
