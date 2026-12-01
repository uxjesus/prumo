# -*- coding: utf-8 -*-
# SPDX-License-Identifier: MIT
"""Paginas completas (templates) montadas SO com componentes do catalogo. {{marca}} e trocada no export."""
import re
import components_data as CD
import organisms_data  # registra os componentes
from components_data import IC
D = {n['name']: n['example'] for n in CD.N}
def ex(i): return D[i]
def brand(h): return h.replace('Estúdio Aurora', '{{marca}}').replace('Aurora', '{{marca}}')
def header(items=('Início','Cases','Sobre','Contato')):
    h = brand(ex('site-header'))
    lis = ''.join(f'<li><a href="#"{" aria-current=\"page\"" if i == 0 else ""}>{t}</a></li>' for i, t in enumerate(items))
    return re.sub(r'(<ul class="site-nav__list"[^>]*>).*?(</ul>)', lambda m: m.group(1) + lis + m.group(2), h, flags=re.S)
def footer(a=('Cases','Sobre'), b=('E-mail','LinkedIn'), t1='Navegação', t2='Contato'):
    h = brand(ex('site-footer')).replace('Navegação', t1).replace('>Contato<', '>' + t2 + '<')
    h = h.replace('<li><a href="#">Cases</a></li><li><a href="#">Sobre</a></li>', ''.join(f'<li><a href="#">{x}</a></li>' for x in a))
    return h.replace('<li><a href="#">E-mail</a></li><li><a href="#">LinkedIn</a></li>', ''.join(f'<li><a href="#">{x}</a></li>' for x in b))
def features(title, sub, items):
    ic = {'bolt': IC['bolt'], 'shield': IC['shield'], 'layers': IC['layers'], 'check': IC['check'], 'lock': IC['lock'], 'user': IC['user']}
    cards = ''.join(f'<article class="feature">{ic[i]}<h3>{h}</h3><p>{t}</p></article>' for i, h, t in items)
    return f'<section class="section"><div class="container"><div class="section__head"><h2>{title}</h2><p>{sub}</p></div><div class="grid">{cards}</div></div></section>'
def testimonials(title, items):
    c = ''.join(f'<figure class="testimonial"><blockquote class="testimonial__quote">{q}</blockquote><figcaption class="testimonial__author">{a}</figcaption></figure>' for q, a in items)
    return f'<section class="section"><div class="container"><div class="section__head"><h2>{title}</h2></div><div class="grid">{c}</div></div></section>'
def wrap(h): return f'<div class="container">{h}</div>'
def sect(h, label=None): return f'<section class="section"><div class="container">{h}</div></section>'
def shell(body): return f'<a class="skip-link" href="#main">Pular para o conteúdo</a>{body}'
def main(h): return f'<main id="main">{h}</main>'
def noid(h): return h
def sidebar(): return brand(ex('sidebar-nav')).replace(' style="display:flex;max-width:16rem"', '')
def tabbar(): return ex('tab-bar').replace(' style="display:flex"', '')
def min_header(): return '<header class="site-header"><div class="container site-header__bar"><a class="site-header__brand" href="#">{{marca}}</a><a href="#">Voltar para o site</a></div></header>'
def min_footer(): return '<footer class="site-footer"><div class="container"><p class="site-footer__legal" style="margin:0">© 2026 {{marca}}. <a href="#">Termos</a> · <a href="#">Privacidade</a></p></div></footer>'
def center(h): return f'<main id="main" class="page-bg" style="min-height:70vh;display:grid;place-items:center;padding:var(--space-6) var(--space-4)">{h}</main>'

P = {}
def page(id, title, desc, body, kind='site'): P[id] = dict(id=id, title=title, desc=desc, body=body)

from illustrations import illo
def _i(path): return f'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">{path}</svg>'
I_SEARCH = _i('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>')
I_CART = _i('<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.6 12.4a1 1 0 0 0 1 .8h8.8a1 1 0 0 0 1-.8L20 8H6"/>')
I_USER = _i('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>')
I_PIN = _i('<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>')
I_TRUCK = _i('<path d="M2 6h11v10H2zM13 10h5l3 3v3h-8z"/><circle cx="7" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/>')
I_BACK = _i('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>')
I_PIX = _i('<path d="m12 3 9 9-9 9-9-9z"/><path d="m8.5 12 3.5-3.5 3.5 3.5-3.5 3.5z"/>')
import json
LISTA, PROD = 'template-ecommerce-lista.html', 'template-ecommerce-produto.html'
DEPTS = {'moveis':'Móveis','tv':'TV e vídeo','eletro':'Eletrodomésticos','celulares':'Celulares','audio':'Áudio'}
def brl(v): return 'R$ ' + f'{v:,.2f}'.replace(',', 'X').replace('.', ',').replace('X', '.')
_P = [
 ('sofa-retratil','Sofá retrátil 3 lugares','moveis','sofa','sun',1899,1599,10,'Assento retrátil e encosto reclinável, em tecido que não risca com facilidade. Ideal para salas de até 20 m².',[('Largura','2,10 m'),('Profundidade','0,95 m'),('Lugares','3'),('Garantia','12 meses')]),
 ('sofa-cama','Sofá-cama 2 lugares','moveis','sofa','sky',1299,1099,10,'Vira cama de casal em um movimento, sem ferramentas. Estrutura de madeira tratada.',[('Largura','1,60 m'),('Cama aberta','1,60 × 1,90 m'),('Lugares','2'),('Garantia','12 meses')]),
 ('tv-50','Smart TV 50" 4K','tv','tv','sky',2499,2199,10,'Imagem 4K com aplicativos de streaming instalados e controle por voz.',[('Tela','50 polegadas'),('Resolução','4K (3840 × 2160)'),('Entradas HDMI','3'),('Garantia','12 meses')]),
 ('tv-43','Smart TV 43" Full HD','tv','tv','mint',1799,1499,10,'Compacta para quarto e cozinha, com Wi-Fi e aplicativos de streaming.',[('Tela','43 polegadas'),('Resolução','Full HD'),('Entradas HDMI','2'),('Garantia','12 meses')]),
 ('geladeira-400','Geladeira frost free 400 L','eletro','fridge','mint',3299,2899,10,'Não precisa descongelar. Prateleiras reguláveis e gaveta para legumes com controle de umidade.',[('Capacidade','400 litros'),('Consumo','A (eficiente)'),('Tensão','Bivolt'),('Garantia','12 meses')]),
 ('airfryer-12','Air fryer digital 12 L','eletro','airfryer','aqua',599,449,6,'Fritura sem óleo, com painel digital e oito programas prontos.',[('Capacidade','12 litros'),('Potência','1800 W'),('Programas','8'),('Garantia','12 meses')]),
 ('airfryer-5','Air fryer 5 L','eletro','airfryer','peach',349,279,5,'Tamanho certo para uma a três pessoas, cesto antiaderente fácil de lavar.',[('Capacidade','5 litros'),('Potência','1400 W'),('Programas','4'),('Garantia','12 meses')]),
 ('celular-128','Smartphone 128 GB','celulares','phone','peach',1899,1599,10,'Tela de 6,5 polegadas, câmera dupla e bateria para o dia todo.',[('Memória','128 GB'),('Tela','6,5 polegadas'),('Câmeras','Dupla'),('Garantia','12 meses')]),
 ('celular-256','Smartphone 256 GB','celulares','phone','lemon',2399,2099,10,'Mais espaço para fotos e aplicativos, com carregamento rápido.',[('Memória','256 GB'),('Tela','6,5 polegadas'),('Câmeras','Tripla'),('Garantia','12 meses')]),
 ('fone-anc','Fone Bluetooth com cancelamento de ruído','audio','headphones','lemon',349,249,5,'Cancelamento de ruído ativo e até 30 horas de bateria.',[('Conexão','Bluetooth 5.3'),('Bateria','30 horas'),('Cancelamento de ruído','Ativo'),('Garantia','12 meses')]),
 ('fone-sem-fio','Fone de ouvido sem fio','audio','headphones','sky',199,149,3,'Leve e dobrável, com microfone para chamadas.',[('Conexão','Bluetooth 5.0'),('Bateria','20 horas'),('Peso','180 g'),('Garantia','12 meses')]),
]
PRODS = []
for i,(pid,name,d,ill,tone,old,price,n,desc,specs) in enumerate(_P):
    PRODS.append(dict(id=pid,name=name,dept=d,ill=ill,tone=tone,old=brl(old),price=brl(price),priceNum=price,inst=f'{n}x de {brl(price/n)} sem juros',pix=brl(round(price*0.95,2)),desc=desc,specs=specs,rank=i))
def pcard(p, h='h3'):
    return (f'<li class="pcard" data-dept="{p["dept"]}" data-price="{p["priceNum"]}" data-rank="{p["rank"]}"><div class="pcard__media pcard__media--{p["tone"]}">{illo(p["ill"])}</div>'
            f'<{h} class="pcard__name"><a href="{PROD}?p={p["id"]}">{p["name"]}</a></{h}>'
            f'<p class="pcard__old"><s><span class="sr-only">De </span>{p["old"]}</s></p><p class="pcard__price"><span class="sr-only">Por </span>{p["price"]}</p><p class="pcard__inst">{p["inst"]}</p></li>')
def cat(name, ill, tone, d): return f'<li><a class="cat" href="{LISTA}?d={d}"><span class="cat__media cat__media--{tone}">{illo(ill)}</span><span class="cat__name">{name}</span></a></li>'
HOME = 'template-ecommerce.html'
def store_bar(current=None):
    items = [('Ofertas', HOME, None)] + [(v, f'{LISTA}?d={k}', k) for k, v in DEPTS.items()]
    lis = ''.join(f'<li><a href="{h}"' + (' aria-current="page"' if k == current else '') + f'>{t}</a></li>' for t, h, k in items)
    return ('<header><div class="store-bar"><div class="container store-bar__in"><a class="store-bar__brand" href="' + HOME + '">{{marca}}</a>'
      '<form class="store-search" role="search" action="' + LISTA + '"><label class="sr-only" for="q">Buscar produtos</label><input id="q" name="q" type="search" placeholder="Busque por produto, marca ou departamento" autocomplete="off"><button class="store-search__btn" type="submit" aria-label="Buscar">' + I_SEARCH + '</button></form>'
      '<nav class="store-actions" aria-label="Conta e carrinho"><a href="#" aria-label="Entrar na conta">' + I_USER + '<span>Entrar</span></a><a href="#" id="cart-link" aria-label="Carrinho, 2 itens">' + I_CART + '<span>Carrinho <span class="store-actions__n" id="cart-n">2</span></span></a></nav></div></div>'
      '<nav class="store-nav" aria-label="Departamentos"><div class="container"><ul>' + lis + '</ul></div></nav></header>')
def store_footer(): return footer(('Departamentos','Ofertas'),('Atendimento','Troca e devolução'),'Loja','Ajuda').replace('<footer class="site-footer"','<footer class="site-footer site-footer--brand"')
CART_JS = ("function cart(n){try{var v=sessionStorage.getItem('cart-n');if(v===null)v=2;v=Number(v)+(n||0);sessionStorage.setItem('cart-n',v);return v}catch(e){return 2+(n||0)}}"
 "function showCart(){var v=cart(0),a=document.getElementById('cart-n'),l=document.getElementById('cart-link');if(a)a.textContent=v;if(l)l.setAttribute('aria-label','Carrinho, '+v+(v==1?' item':' itens'))}showCart();")
def crumbs(*parts):
    lis=''.join(f'<li>{x}</li>' for x in parts)
    return f'<nav class="breadcrumb crumbs" aria-label="Trilha"><ol>{lis}</ol></nav>'
ECOM = (store_bar('home') + '<main id="main">'
  '<section class="promo"><div class="container promo__in"><div class="promo__text"><h1>A casa que você quer, em até 10x sem juros.</h1><p>Entrega para todo o Brasil e retirada na loja em 2 horas.</p><div class="promo__actions"><a class="btn btn--cta" href="#ofertas">Ver ofertas</a></div></div><div class="promo__art">' + illo('room') + '</div></div></section>'
  '<section class="section"><div class="container"><h2 class="section-title">Departamentos</h2><ul class="cats">' + cat('Sofás','sofa','sun','moveis') + cat('TVs','tv','sky','tv') + cat('Geladeiras','fridge','mint','eletro') + cat('Celulares','phone','peach','celulares') + cat('Áudio','headphones','lemon','audio') + cat('Cozinha','airfryer','aqua','eletro') + '</ul></div></section>'
  '<section class="section section--band" id="ofertas"><div class="container"><div class="row-head"><h2 class="section-title">Ofertas do dia</h2><a class="text-link" href="' + LISTA + '">Ver todas<span class="sr-only"> as ofertas</span></a></div><ul class="pgrid pgrid--fit">'
  + ''.join(pcard(p) for p in [PRODS[i] for i in (0,2,4,9,5)])
  + '</ul></div></section>'
  '<section class="container perks-wrap"><ul class="perks"><li>' + I_PIN + '<span><strong>Retire na loja</strong> em até 2 horas</span></li><li>' + I_TRUCK + '<span><strong>Entrega</strong> para todo o Brasil</span></li><li>' + I_BACK + '<span><strong>Troca</strong> em até 30 dias</span></li><li>' + I_PIX + '<span><strong>Pix</strong> com confirmação na hora</span></li></ul></section>'
  '</main>' + store_footer() + '<script>' + CART_JS + '</script>')
page('template-ecommerce', 'Loja virtual', 'Varejo de grande porte: busca, departamentos, ofertas e formas de entrega.', shell(ECOM))

LIST_JS = ("(function(){var D=" + json.dumps(DEPTS, ensure_ascii=False) + ";var q=new URLSearchParams(location.search),d=q.get('d'),t=(q.get('q')||'').trim().toLowerCase();"
 "var ul=document.getElementById('plist'),items=[].slice.call(ul.children),sel=document.getElementById('sort');"
 "function render(){var n=0;items.forEach(function(li){var ok=(!d||li.dataset.dept===d)&&(!t||li.textContent.toLowerCase().indexOf(t)>-1);li.hidden=!ok;if(ok)n++});"
 "var m=sel.value;items.slice().sort(function(a,b){return m==='asc'?a.dataset.price-b.dataset.price:m==='desc'?b.dataset.price-a.dataset.price:a.dataset.rank-b.dataset.rank}).forEach(function(li){ul.appendChild(li)});"
 "document.getElementById('list-count').textContent=n===0?'Nenhum produto encontrado':n+(n===1?' produto':' produtos');document.getElementById('list-empty').hidden=n!==0}"
 "var name=d&&D[d]?D[d]:(t?'Resultados para “'+q.get('q').trim()+'”':'Todas as ofertas');document.getElementById('list-title').textContent=name;document.getElementById('bc-now').textContent=name;document.title=name+' - '+document.title.split(' - ').pop();"
 "[].forEach.call(document.querySelectorAll('.store-nav a'),function(a){if(d&&a.getAttribute('href').indexOf('d='+d)>-1)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});"
 "sel.addEventListener('change',render);render();" + CART_JS + "})();")
LISTA_BODY = (store_bar() + '<main id="main"><div class="container list-page">' + crumbs(f'<a href="{HOME}">Início</a>', '<span aria-current="page" id="bc-now">Todas as ofertas</span>') +
  '<div class="list-head"><div><h1 id="list-title">Todas as ofertas</h1><p id="list-count" role="status">' + f'{len(PRODS)} produtos' + '</p></div>'
  '<div class="field list-sort"><label for="sort">Ordenar por</label><div class="select-wrap"><select id="sort"><option value="rel">Mais relevantes</option><option value="asc">Menor preço</option><option value="desc">Maior preço</option></select></div></div></div>'
  '<ul class="pgrid" id="plist">' + ''.join(pcard(p,'h2') for p in PRODS) + '</ul>'
  '<p class="list-empty" id="list-empty" hidden>Não encontramos produtos aqui. <a href="' + LISTA + '">Ver todas as ofertas</a></p></div></main>' + store_footer() + '<script>' + LIST_JS + '</script>')
page('template-ecommerce-lista', 'Lista de produtos', 'Departamento com contagem, ordenação e grade de produtos.', shell(LISTA_BODY))

CAT = {p['id']: dict(name=p['name'], dept=p['dept'], tone=p['tone'], old=p['old'], price=p['price'], inst=p['inst'], pix=p['pix'], desc=p['desc'], specs=p['specs'], svg=illo(p['ill'])) for p in PRODS}
PROD_JS = ("(function(){var C=" + json.dumps(CAT, ensure_ascii=False) + ",D=" + json.dumps(DEPTS, ensure_ascii=False) + ";var id=new URLSearchParams(location.search).get('p');if(!C[id])id='" + PRODS[0]['id'] + "';var p=C[id];"
 "function $(i){return document.getElementById(i)}"
 "document.title=p.name+' - '+document.title.split(' - ').pop();$('pdp-name').textContent=p.name;$('bc-name').textContent=p.name;var bd=$('bc-dept');bd.textContent=D[p.dept];bd.href='" + LISTA + "?d='+p.dept;"
 "var m=$('pdp-media');m.className='pdp__media pcard__media--'+p.tone;m.innerHTML=p.svg;$('pdp-old').textContent=p.old;$('pdp-price').textContent=p.price;$('pdp-inst').textContent=p.inst;$('pdp-pix').textContent='ou '+p.pix+' no Pix (5% de desconto)';"
 "$('desc').textContent=p.desc;$('specs').innerHTML=p.specs.map(function(s){return '<dt>'+s[0]+'</dt><dd>'+s[1]+'</dd>'}).join('');"
 "[].forEach.call(document.querySelectorAll('.store-nav a'),function(a){if(a.getAttribute('href').indexOf('d='+p.dept)>-1)a.setAttribute('aria-current','page')});"
 "$('more').innerHTML=Object.keys(C).filter(function(k){return k!==id}).sort(function(a,b){return (C[b].dept===p.dept)-(C[a].dept===p.dept)}).slice(0,5).map(function(k){var c=C[k];return '<li class=\"pcard\"><div class=\"pcard__media pcard__media--'+c.tone+'\">'+c.svg+'</div><h3 class=\"pcard__name\"><a href=\"" + PROD + "?p='+k+'\">'+c.name+'</a></h3><p class=\"pcard__old\"><s><span class=\"sr-only\">De </span>'+c.old+'</s></p><p class=\"pcard__price\"><span class=\"sr-only\">Por </span>'+c.price+'</p><p class=\"pcard__inst\">'+c.inst+'</p></li>'}).join('');"
 "var q=$('qty');function setQ(v){v=Math.max(1,Math.min(9,Number(v)||1));q.value=v}"
 "[].forEach.call(document.querySelectorAll('[data-q]'),function(b){b.addEventListener('click',function(){setQ(Number(q.value)+Number(b.dataset.q))})});q.addEventListener('change',function(){setQ(q.value)});"
 "$('buy').addEventListener('submit',function(e){e.preventDefault();setQ(q.value);var n=Number(q.value);cart(n);showCart();$('buy-status').textContent=n+(n===1?' item adicionado':' itens adicionados')+' ao carrinho.'});"
 "$('cep-form').addEventListener('submit',function(e){e.preventDefault();var v=$('cep').value.replace(/\\D/g,''),o=$('cep-out');if(v.length!==8){o.textContent='Digite um CEP com 8 números, por exemplo 01310-100.';return}o.textContent='Entrega em até 5 dias úteis por R$ 19,90, ou retire na loja em até 2 horas sem custo.'});"
 + CART_JS + "})();")
PROD_BODY = (store_bar() + '<main id="main"><div class="container pdp-page">' + crumbs(f'<a href="{HOME}">Início</a>', f'<a id="bc-dept" href="{LISTA}">Móveis</a>', '<span aria-current="page" id="bc-name">' + PRODS[0]['name'] + '</span>') +
  '<div class="pdp"><div class="pdp__media pcard__media--sun" id="pdp-media">' + illo(PRODS[0]['ill']) + '</div><div class="pdp__info"><h1 id="pdp-name">' + PRODS[0]['name'] + '</h1>'
  '<div class="price-block"><p class="pcard__old"><s id="pdp-old">' + PRODS[0]['old'] + '</s></p><p class="price-block__now" id="pdp-price">' + PRODS[0]['price'] + '</p><p class="price-block__note" id="pdp-inst">' + PRODS[0]['inst'] + '</p><p class="price-block__note" id="pdp-pix">ou ' + PRODS[0]['pix'] + ' no Pix (5% de desconto)</p></div>'
  '<form class="buy" id="buy"><div class="buy__row"><div class="field"><label for="qty">Quantidade</label><div class="qty"><button type="button" data-q="-1" aria-label="Diminuir quantidade">−</button><input id="qty" type="number" min="1" max="9" value="1" inputmode="numeric"><button type="button" data-q="1" aria-label="Aumentar quantidade">+</button></div></div><button class="btn btn--cta" type="submit">Adicionar ao carrinho</button></div><p class="buy__status" id="buy-status" role="status"></p></form>'
  '<section class="ship" aria-labelledby="ship-t"><h2 id="ship-t">Calcule a entrega</h2><form class="cep" id="cep-form" novalidate><div class="field"><label for="cep">CEP</label><input id="cep" inputmode="numeric" autocomplete="postal-code" maxlength="9" placeholder="00000-000"></div><button class="btn btn--secondary" type="submit">Calcular</button></form><p class="ship__out" id="cep-out" role="status"></p></section>'
  '</div></div>'
  '<div class="tabs pdp-tabs" data-ds-tabs><div class="tabs__list" role="tablist" aria-label="Detalhes do produto"><button class="tabs__tab" role="tab" id="pd-t1" aria-controls="pd-p1" aria-selected="true" type="button">Descrição</button><button class="tabs__tab" role="tab" id="pd-t2" aria-controls="pd-p2" aria-selected="false" tabindex="-1" type="button">Especificações</button><button class="tabs__tab" role="tab" id="pd-t3" aria-controls="pd-p3" aria-selected="false" tabindex="-1" type="button">Entrega</button></div>'
  '<div class="tabs__panel" role="tabpanel" id="pd-p1" aria-labelledby="pd-t1" tabindex="0"><p id="desc">' + PRODS[0]['desc'] + '</p></div>'
  '<div class="tabs__panel" role="tabpanel" id="pd-p2" aria-labelledby="pd-t2" tabindex="0" hidden><dl class="specs" id="specs">' + ''.join(f'<dt>{a}</dt><dd>{b}</dd>' for a,b in PRODS[0]['specs']) + '</dl></div>'
  '<div class="tabs__panel" role="tabpanel" id="pd-p3" aria-labelledby="pd-t3" tabindex="0" hidden><p>Entrega para todo o Brasil ou retirada na loja em até 2 horas. Troca em até 30 dias, com o produto na embalagem original.</p></div></div>'
  '<section class="more" aria-labelledby="more-t"><h2 id="more-t">Quem viu também gostou</h2><ul class="pgrid pgrid--fit" id="more">' + ''.join(pcard(p) for p in PRODS[1:6]) + '</ul></section></div></main>' + store_footer() + '<script>' + PROD_JS + '</script>')
page('template-ecommerce-produto', 'Página de produto', 'Produto com preço, quantidade, cálculo de entrega, abas de detalhes e sugestões.', shell(PROD_BODY))


# ---------------- v0.4.2: os outros seis modelos com o acabamento da loja ----------------
# Regra: cabeçalho e rodapé na mesma família de cor (marca), ilustração onde haveria imagem, conteúdo do próprio ramo,
# nada de preço, prazo ou "compre agora" fora da loja e do checkout.
def bhead(items, current=0):
    return header(items).replace('class="site-header"', 'class="site-header site-header--brand"', 1)
def bfoot(*a, **k):
    return footer(*a, **k).replace('<footer class="site-footer"', '<footer class="site-footer site-footer--brand"', 1)
def bmin_header(right='<a href="#">Voltar para o site</a>'):
    return '<header class="site-header site-header--brand"><div class="container site-header__bar"><a class="site-header__brand" href="#">{{marca}}</a>' + right + '</div></header>'
def bmin_footer():
    return min_footer().replace('<footer class="site-footer"', '<footer class="site-footer site-footer--brand"', 1)
def promo(h1, lead, actions, art, kicker='', code=''):
    k = f'<p class="promo__kicker">{kicker}</p>' if kicker else ''
    c = f'<p class="promo__code" aria-hidden="true">{code}</p>' if code else ''
    return f'<section class="promo"><div class="container promo__in"><div class="promo__text">{c}{k}<h1>{h1}</h1><p>{lead}</p>' + (f'<div class="promo__actions cluster">{actions}</div>' if actions else '') + f'</div><div class="promo__art">{illo(art)}</div></div></section>'
def tiles(items, cols=4, h='h3'):
    lis = ''.join(f'<li><article class="tile"><div class="tile__media tile__media--{tone}">{illo(ill)}</div>' + (f'<p class="tile__eyebrow">{eb}</p>' if eb else '') +
                  f'<{h} class="tile__title">' + (f'<a href="#">{t}</a>' if link else t) + f'</{h}><p class="tile__text">{tx}</p></article></li>'
                  for ill, tone, eb, t, tx, link in items)
    return f'<ul class="tiles tiles--{cols}">{lis}</ul>'
def howto(items):
    return '<ol class="howto">' + ''.join(f'<li><h3>{t}</h3><p>{x}</p></li>' for t, x in items) + '</ol>'
def faq(name, items):
    return ('<div class="accordion">' + ''.join(f'<details class="accordion__item" name="{name}"' + (' open' if i == 0 else '') + f'><summary>{q}</summary><div class="accordion__body"><p>{r}</p></div></details>' for i, (q, r) in enumerate(items)) + '</div>')
def sec(title, body, band=False, head_extra=''):
    return f'<section class="section' + (' section--band' if band else '') + f'"><div class="container"><div class="row-head"><h2 class="section-title">{title}</h2>{head_extra}</div>{body}</div></section>'
CHECK = IC['check']
I_NO = _i('<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>')

# Landing (seguros): proposta clara, sem preço. A pessoa entende antes de contratar.
page('template-landing', 'Landing page', 'Apresentação de um serviço: proposta, o que cobre, como funciona, dúvidas e contato. Sem preço.',
 shell(bhead(('Início','Coberturas','Como funciona','Dúvidas')) + main(
  promo('Seguro da casa sem letra miúda.', 'Você escolhe o que proteger e entende cada cobertura antes de contratar.',
        '<a class="btn btn--cta" href="#simular">Simular meu seguro</a><a class="btn btn--secondary" href="#coberturas">Ver coberturas</a>', 'umbrella_home', kicker='Seguro residencial')
  + '<div id="coberturas">' + sec('O que dá para proteger', tiles([
      ('house','sun','','Casa','Incêndio, vazamento, roubo e danos elétricos, com assistência 24 horas.',True),
      ('car','sky','','Carro','Colisão, roubo e guincho, com carro reserva quando você precisar.',True),
      ('heart','peach','','Vida','Apoio financeiro para a família em momentos difíceis.',True),
      ('plane','mint','','Viagem','Despesas médicas e bagagem extraviada, no Brasil e fora dele.',True)])) + '</div>'
  + sec('Como funciona', howto([('Conte sobre a sua casa','Endereço, tamanho e o que tem dentro. Leva poucos minutos.'),
      ('Escolha as coberturas','Cada uma vem explicada em uma frase, com o que entra e o que não entra.'),
      ('Revise e decida','Você vê tudo antes de assinar. Pode desistir sem custo em até 7 dias.')]), band=True)
  + sec('O que não está coberto', '<p style="margin:0 0 var(--space-5);max-width:60ch">Dizer o que fica de fora também é proteção. Assim você não descobre na hora do problema.</p><ul class="perks">' + ''.join(f'<li>{I_NO}<span>{t}</span></li>' for t in ('Desgaste natural da casa, como infiltração antiga','Objetos de valor sem nota fiscal','Danos causados de propósito','Obras sem licença da prefeitura')) + '</ul>')
  + sec('Dúvidas frequentes', faq('faq-seguro', [('Moro de aluguel. Posso contratar?','Pode. O seguro protege os seus bens e a sua responsabilidade como morador.'),
      ('Tem carência?','Não para a maior parte das coberturas. Quando houver, ela aparece antes de você assinar.'),
      ('Como aciono a assistência?','Pelo aplicativo, pelo site ou por telefone, a qualquer hora.')]))
  + '<div class="container" style="padding-block:var(--space-8)" id="simular"><section class="cta-banner" aria-labelledby="lp-cta"><h2 id="lp-cta">Ficou com dúvida? Fale com uma pessoa.</h2><p>Um corretor explica as coberturas com calma, sem compromisso.</p><div class="cluster"><a class="btn btn--cta" href="#">Conversar com um corretor</a></div></section></div>')
  + bfoot(('Coberturas','Como funciona'), ('Central de ajuda','Ouvidoria'), 'Seguros', 'Atendimento')))

# Login (fintech): formulário primeiro no celular; painel da marca com ilustração no computador.
_LOGIN = ex('login').replace('<h2>Entrar</h2>', '<h1>Entrar</h1>')
page('template-auth', 'Entrar e criar conta', 'Login com alternativas sem senha e painel da marca ao lado, sem distrações.',
 shell(bmin_header() + '<main id="main" class="auth-split"><div class="auth-split__form">' + _LOGIN + '</div>'
  + '<aside class="auth-split__panel" aria-labelledby="au-p"><h2 id="au-p">Seu dinheiro, no seu controle.</h2><p>Entre do jeito que for mais fácil para você: senha, passkey ou link no e-mail.</p>'
  + '<ul class="auth-split__list">' + ''.join(f'<li>{CHECK}<span>{t}</span></li>' for t in ('Sem teste de memória: você pode mostrar a senha','Avisamos por e-mail a cada novo acesso','Atendimento por pessoas, todos os dias')) + '</ul>'
  + illo('phone_lock') + '</aside></main>' + bmin_footer()))

# Painel (finanças): menu da marca, destaque com ilustração, indicadores e movimentações.
_KPI = (ex('kpi-dashboard').replace('Últimos 30 dias','Este mês').replace('3,4%','12,4 mil').replace('>Conversão<','>Saldo em reais<').replace('Subiu 0,6 ponto','Subiu 8%')
        .replace('>344<','>7,9 mil<').replace('>Chamados<','>Entradas em reais<').replace('Caiu 18%','Subiu 3%')
        .replace('R$ 48 mil','5,1 mil').replace('>Receita<','>Saídas em reais<').replace('Subiu 12%','Caiu 6%')
        .replace('>4,8<','>2,8 mil<').replace('>Nota média<','>Guardado em reais<').replace('Sem mudança','Meta: 70%'))
_TAB = (ex('data-table').replace('aria-label="Clientes"','aria-label="Últimas movimentações"').replace('<caption>Clientes</caption>','<caption>Últimas movimentações</caption>')
        .replace('>Nome<','>Descrição<').replace('>Pedidos<','>Valor (R$)<')
        .replace('Ana Lima','Salário').replace('>12<','>7.900,00<').replace('Bruno Reis','Conta de luz').replace('>3<','>−186,40<').replace('Carla Dias','Mercado').replace('>27<','>−412,75<')
        .replace('✓</span> Ativa','✓</span> Confirmada').replace('!</span> Pendente','!</span> Agendada'))
_SIDE = sidebar().replace('class="sidebar"', 'class="sidebar sidebar--brand"', 1).replace('>Relatórios<','>Extrato<').replace('>Clientes<','>Investimentos<')
page('template-dashboard', 'Painel do aplicativo', 'Menu lateral na cor da marca, destaque com ilustração, indicadores e movimentações.',
 shell('<div class="app-shell">' + _SIDE + '<div class="app-shell__main">' + ex('app-header').replace('>Painel<','>Olá, Maria<') + '<main id="main" style="display:grid;grid-template-columns:minmax(0,1fr);gap:var(--space-6);padding:var(--space-5) var(--space-4)">'
  + '<section class="insight" aria-labelledby="in-t">' + illo('growth') + '<div><h2 id="in-t">Você guardou mais que no mês passado</h2><p>Faltam R$ 1,2 mil para a meta da reserva de emergência.</p></div><a class="btn btn--primary" href="#">Ver minha meta</a></section>'
  + _KPI + _TAB + '</main></div></div>' + tabbar().replace('>Relatórios<','>Extrato<').replace('>Clientes<','>Investimentos<')))

# Checkout (mesma loja): barra da marca, itens com ilustração no resumo.
_SUM = ex('order-summary').replace('<dl class="summary">', '<ul class="summary-items">'
  '<li><span class="summary-items__media">' + illo('airfryer') + '</span><div><p>Air fryer 5 L</p><p class="summary-items__qty">Quantidade: 1</p></div><p class="price">R$ 279,00</p></li>'
  '<li><span class="summary-items__media summary-items__media--sky">' + illo('headphones') + '</span><div><p>Fone de ouvido sem fio</p><p class="summary-items__qty">Quantidade: 1</p></div><p class="price">R$ 149,00</p></li></ul><dl class="summary">').replace('R$ 289,90','R$ 428,00').replace('R$ 289,80','R$ 427,90')
_LOCK = '<span style="display:inline-flex;align-items:center;gap:var(--space-2);font-weight:700">' + IC['lock'] + 'Compra segura</span>'
page('template-checkout', 'Finalizar compra', 'Endereço, pagamento e resumo do pedido com os itens, com poucas distrações.',
 shell(bmin_header(_LOCK) + '<main id="main" class="container" style="padding-block:var(--space-6);display:grid;grid-template-columns:minmax(0,1fr);gap:var(--space-5)">' + '<h1 style="margin:0">Finalizar compra</h1>' + ex('steps').replace('Etapas do cadastro', 'Etapas da compra') + '<div class="grid grid--2" style="align-items:start"><div style="display:grid;grid-template-columns:minmax(0,1fr);min-width:0;gap:var(--space-5)">' + ex('address-form') + ex('payment').replace('1x de R$ 289,80','1x de R$ 427,90').replace('2x de R$ 144,90','2x de R$ 213,95').replace('3x de R$ 96,60','5x de R$ 85,58').replace('Pagar R$ 289,80','Pagar R$ 427,90') + '</div>' + _SUM + '</div></main>' + bmin_footer()))

# Artigo (saúde): capa ilustrada, leitura confortável, autoria, relacionados.
page('template-article', 'Artigo', 'Leitura longa com capa ilustrada, autoria, conteúdo, relacionados, comentários e newsletter.',
 shell(bhead(('Início','Artigos','Sobre','Contato'), 1) + '<main id="main">'
  + '<section class="promo"><div class="container promo__in"><div class="promo__text"><p class="promo__kicker">Cuidado no dia a dia · 5 min de leitura</p><h1>Como se preparar para uma consulta</h1><p>Um roteiro simples para aproveitar melhor o tempo com quem cuida de você.</p>'
  + '<div class="byline"><span class="avatar avatar--sun" aria-hidden="true">EC</span><p>Por Equipe de Conteúdo · <time datetime="2026-11-17">17 de novembro de 2026</time></p></div></div><div class="promo__art">' + illo('clinic') + '</div></div></section>'
  + '<div class="container article-wrap">' + ex('breadcrumb').replace('Cases','Artigos').replace('Tele Sena','Preparar a consulta')
  + '<article class="article-body"><p>Consultas costumam ser curtas. Chegar com as informações organizadas ajuda você a lembrar do que importa e a sair com as dúvidas respondidas.</p>'
  + '<h2>Antes de sair de casa</h2><ul><li>Anote o que está sentindo, desde quando e o que melhora ou piora.</li><li>Leve a lista dos remédios que você usa, com as doses.</li><li>Separe exames recentes, mesmo os que parecem não ter relação.</li></ul>'
  + '<h2>Durante a consulta</h2><p>Comece pelo que mais preocupa você. Se não entender uma palavra, peça para explicar de outro jeito. Anotar ou pedir as orientações por escrito também vale.</p>'
  + '<div class="alert alert--info" role="note"><div class="alert__body"><p class="alert__title">Este texto não substitui uma consulta</p><p class="alert__text">Ele ajuda a organizar a conversa. Em caso de urgência, procure atendimento imediato.</p></div></div>'
  + '<h2>Depois</h2><p>Releia as orientações no mesmo dia e marque os retornos na agenda. Se surgir uma dúvida, anote para a próxima vez.</p></article>'
  + '<section aria-labelledby="rel-t"><div class="row-head"><h2 class="section-title" id="rel-t">Leia também</h2></div>' + tiles([
      ('sleep','lilac','Sono','Pequenos hábitos para dormir melhor','O que costuma ajudar e o que atrapalha o descanso.',True),
      ('water','sky','Hidratação','Água no calor, sem exagero','Sinais de que o corpo está pedindo água.',True),
      ('clipboard','mint','Exames','Check-up: o que perguntar','Perguntas que ajudam a entender os resultados.',True)], cols=3) + '</section>'
  + '<div class="article-body">' + ex('comments').replace('Ótimo artigo, usei a ideia de tokens por intenção.','Fiz a lista de remédios antes da consulta e ajudou muito.').replace('Funcionou muito bem para o nosso time também.','Vou levar os exames antigos da próxima vez.') + ex('newsletter').replace('Casos reais de design e IA.','Textos sobre cuidado no dia a dia.') + '</div></div></main>'
  + bfoot(('Artigos','Sobre'), ('Fale conosco','Política editorial'), 'Conteúdo', 'Contato')))

# Erro (streaming): a marca continua presente e a pessoa tem para onde ir.
page('template-error', 'Página não encontrada', 'Erro 404 com a marca presente, saídas claras e sugestões para continuar.',
 shell(bhead(('Início','Séries','Filmes','Minha lista')) + '<main id="main">'
  + promo('Esta página saiu de cartaz.', 'O endereço pode ter mudado ou nunca ter existido. Erro 404.',
          '<a class="btn btn--cta" href="#">Ir para o início</a><a class="btn btn--secondary" href="#">Buscar um título</a>', 'screen_off', code='404')
  + sec('Que tal assistir a algo daqui?', tiles([
      ('poster_mountain','sun','Série · Aventura','Serra Alta','Quatro amigos e uma trilha que muda de rumo.',True),
      ('poster_planet','peach','Filme · Ficção científica','Órbita','Uma estação espacial e um sinal que ninguém esperava.',True),
      ('poster_wave','sky','Documentário','Maré','A vida de quem depende do mar para viver.',True)], cols=3))
  + '</main>' + bfoot(('Séries','Filmes'), ('Central de ajuda','Planos e conta'), 'Navegar', 'Ajuda')))

import os as _os
exec(open(_os.path.join(_os.path.dirname(_os.path.abspath(__file__)), 'templates_v5.py'), encoding='utf-8').read())
if 'ORDER' not in globals(): ORDER = ['template-landing','template-ecommerce','template-ecommerce-lista','template-ecommerce-produto','template-auth','template-dashboard','template-checkout','template-article','template-error']
TEMPLATES = [P[i] for i in ORDER]
