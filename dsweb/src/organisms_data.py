# -*- coding: utf-8 -*-
# SPDX-License-Identifier: MIT
"""Organismos, moleculas novas e templates (Atomic Design). Reaproveita `add` de components_data."""
import components_data as CD
from components_data import add, IC, obj, TXT, BOOL, ARR, ENUM, Sx, svg

IC.update({
 'home': svg('<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>'),
 'bell': svg('<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>'),
 'user': svg('<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>'),
 'chart': svg('<path d="M3 3v18h18"/><path d="M18 17V9M13 17V5M8 17v-3"/>'),
 'gear': svg('<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>'),
 'left': svg('<path d="m15 18-6-6 6-6"/>'), 'right': svg('<path d="m9 18 6-6-6-6"/>'),
 'upload': svg('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>'),
 'lock': svg('<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>'),
 'send': svg('<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>'),
 'bolt': svg('<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>'),
 'shield': svg('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>'),
 'layers': svg('<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>'),
})
_new = {'conta':'Acesso e conta','compra':'Compra e pagamento','app':'Estrutura do app e dados','paginas':'Seções de página','templates':'Templates de página'}
_dest = CD.CAT.pop('destaque'); CD.CAT.update(_new); CD.CAT['destaque'] = _dest
O = 'organismo'; M = 'molecula'
FORM = 'data-ds-validate data-ds-demo novalidate'

def field(id, label, type='text', ac=None, req=True, extra='', help=None):
    h = f'<p class="field-help" id="{id}-h">{help}</p>' if help else ''
    d = f' aria-describedby="{id}-h"' if help else ''
    a = f' autocomplete="{ac}"' if ac else ''
    r = ' required' if req else ''
    t = ' (obrigatório)' if req else ''
    return f'<div class="field"><label for="{id}">{label}{t}</label><input id="{id}" name="{id}" type="{type}"{a}{r}{d} {extra}>{h}</div>'

def pw(id, label, ac, help=None):
    h = f'<p class="field-help" id="{id}-h">{help}</p>' if help else ''
    d = f' aria-describedby="{id}-h"' if help else ''
    return (f'<div class="field"><label for="{id}">{label} (obrigatório)</label><div class="field__row">'
            f'<input id="{id}" name="{id}" type="password" autocomplete="{ac}" required{d}>'
            f'<button class="btn btn--secondary" type="button" data-ds-password="{id}" aria-pressed="false">Mostrar senha</button></div>{h}</div>')

def otp(required=False):
    r = ' required' if required else ''
    return ''.join(f'<input type="text" inputmode="numeric" pattern="[0-9]" maxlength="1"{r} aria-label="Dígito {i} de 6"{" autocomplete=\"one-time-code\"" if i==1 else ""}>' for i in range(1, 7))

def slot(name): return f'<div class="slot"><span><strong>{name}</strong></span></div>'

# ---------------- moleculas ----------------
add('password-field','Campo de senha','formulario','Senha com botão Mostrar/Ocultar.',['Login, cadastro, trocar senha'],['Código de uso único (use otp-input)'],
 'Botão de texto com aria-pressed; autocomplete correto (current-password / new-password); permite colar (nunca bloqueie); regras da senha escritas ANTES do campo (WCAG 3.3.8).',
 ['field','field__row','field-help','btn','btn--secondary'],['border.control'],
 {"id":TXT,"label":TXT,"autocomplete":ENUM("current-password","new-password"),"help":TXT},["id","label","autocomplete"],
 pw('ex-senha','Senha','new-password','Use 12 ou mais caracteres. Pode colar de um gerenciador de senhas.'),js='password',level=M)
add('otp-input','Código de verificação','formulario','Campo para código de 6 dígitos (e-mail, SMS, app).',['Verificação em duas etapas','Confirmar e-mail ou telefone'],['Senha (use password-field)'],
 'Cada dígito tem aria-label "Dígito n de 6"; autocomplete="one-time-code" no primeiro (preenche sozinho no celular); aceita colar o código inteiro; Backspace volta; avise a validade.',
 ['otp','field','field-help'],['border.control'],
 {"id":TXT,"length":{"type":"integer","minimum":4,"maximum":8}},["id"],
 f'<fieldset class="field"><legend>Código de 6 dígitos</legend><div class="otp" data-ds-otp>{otp()}</div><p class="field-help">Enviamos para m***@exemplo.com. O código vale por 10 minutos.</p></fieldset>',js='otp',level=M)
add('quantity-stepper','Seletor de quantidade','formulario','Aumentar/diminuir uma quantidade inteira.',['Carrinho, ingressos, itens'],['Valores grandes (use campo numérico)'],
 'Botões com aria-label; input number editável por teclado; mínimo 1; alvo de 44px.',['qty'],['border.control'],
 {"id":TXT,"label":TXT,"min":{"type":"integer"},"max":{"type":"integer"},"value":{"type":"integer"}},["id","label"],
 '<div class="qty" data-ds-qty role="group" aria-label="Quantidade de Camiseta preta"><button type="button" aria-label="Diminuir quantidade">−</button><input type="number" inputmode="numeric" min="1" max="10" value="2" aria-label="Quantidade"><button type="button" aria-label="Aumentar quantidade">+</button></div>',js='qty',level=M)
add('dropzone','Envio de arquivos','formulario','Área para escolher ou arrastar arquivos, com lista e remoção.',['Anexos, documentos, imagens'],['Quando o arquivo não é necessário'],
 'input file nativo cobre a área toda (teclado e leitor de tela funcionam); anuncia arquivos adicionados/removidos; limites de tipo e tamanho escritos antes; remover tem nome acessível.',
 ['dropzone','dropzone__title','dropzone__hint','file-list','btn','btn--secondary','icon','field'],['border.control','surface.muted'],
 {"label":TXT,"accept":Sx(),"maxMb":{"type":"number"},"multiple":BOOL},["label"],
 f'<div class="field"><div class="dropzone" data-ds-dropzone>{IC["upload"]}<input type="file" id="ex-dz" multiple accept=".pdf,.png,.jpg" aria-describedby="ex-dz-h"><label class="dropzone__title" for="ex-dz">Escolha arquivos ou arraste até aqui</label><p class="dropzone__hint" id="ex-dz-h">PDF, PNG ou JPG, até 10 MB cada.</p></div><ul class="file-list" aria-label="Arquivos escolhidos"></ul><p class="sr-only" role="status" data-ds-dz-status></p></div>',js='dropzone',level=M)
add('date-picker','Calendário','formulario','Escolher uma data em um mês.',['Agendamento, reserva, filtro por data'],['Data de nascimento (campo de texto é mais rápido)'],
 'Tabela com botões; setas movem o dia, PageUp/PageDown o mês, Home/End a semana; selecionado e hoje com marcas além da cor; mês anunciado em aria-live; o campo "Ou digite a data" já vem junto e é a alternativa para quem prefere digitar (também é ele que garante a área de toque no celular, pela exceção de alvo equivalente da WCAG 2.5.5).',
 ['calendar','calendar__bar','calendar__title','calendar__typed','icon-btn','icon','field'],['action.primary.default','border.control'],
 {"value":Sx(pattern="^\\d{4}-\\d{2}-\\d{2}$"),"min":Sx(),"max":Sx()},[],
 f'<div class="calendar" data-ds-calendar role="group" aria-label="Escolha uma data"><div class="calendar__bar"><button class="icon-btn" type="button" aria-label="Mês anterior" data-cal-prev>{IC["left"]}</button><h3 class="calendar__title" aria-live="polite" data-cal-title>mês</h3><button class="icon-btn" type="button" aria-label="Próximo mês" data-cal-next>{IC["right"]}</button></div><table role="grid"><thead><tr></tr></thead><tbody></tbody></table><div class="field calendar__typed"><label for="ex-cal-data">Ou digite a data</label><p class="field-help" id="ex-cal-data-h">Dia, mês e ano. Ex.: 25/12/2026</p><input id="ex-cal-data" type="text" inputmode="numeric" autocomplete="off" maxlength="10" aria-describedby="ex-cal-data-h" data-cal-input></div></div>',js='calendar',level=O)

# ---------------- acesso e conta ----------------
add('login','Login','conta','Entrar com e-mail e senha, com alternativas sem senha.',['Entrada em qualquer produto'],['Cadastro (use signup)'],
 'WCAG 3.3.8/3.3.9: sem captcha de memória; permite colar e usar gerenciador de senhas; mostrar senha; erros em texto com foco no 1º campo inválido; "Esqueci a senha" antes do botão.',
 ['auth__card','card','field','btn','btn--primary','btn--secondary','divider--label','auth__alt','stack'],['action.primary.default','border.control'],
 {"title":TXT,"providers":ARR(TXT,0,3),"passkey":BOOL},["title"],
 f'<div class="card auth__card"><h2>Entrar</h2><form class="stack" {FORM}>{field("lg-email","E-mail","email","username")}{pw("lg-senha","Senha","current-password")}<p style="margin:0"><a href="#">Esqueci minha senha</a></p><button class="btn btn--primary" type="submit">Entrar</button></form><p class="divider--label">ou</p><div class="stack"><button class="btn btn--secondary" type="button">Entrar com passkey</button><button class="btn btn--secondary" type="button">Receber link por e-mail</button></div><p class="auth__alt">Não tem conta? <a href="#">Criar conta</a></p></div>',level=O)
add('signup','Cadastro','conta','Criar conta pedindo só o necessário.',['Primeiro acesso'],['Coletar dados que você não vai usar'],
 'Peça o mínimo; regras da senha antes do campo; termos em checkbox NÃO pré-marcado e separado de marketing; erros com texto; autocomplete name/email/new-password.',
 ['auth__card','card','field','choice','btn','btn--primary','stack','auth__alt'],['action.primary.default'],
 {"fields":ARR(TXT,2,6),"terms":BOOL},["fields"],
 f'<div class="card auth__card"><h2>Criar conta</h2><form class="stack" {FORM}>{field("su-nome","Nome","text","name")}{field("su-email","E-mail","email","email")}{pw("su-senha","Senha","new-password","Use 12 ou mais caracteres.")}<div class="choice"><input type="checkbox" id="su-termos" required><label for="su-termos">Li e aceito os <a href="#">Termos de uso</a> e a <a href="#">Política de privacidade</a></label></div><div class="choice"><input type="checkbox" id="su-news"><label for="su-news">Quero receber novidades por e-mail (opcional)</label></div><button class="btn btn--primary" type="submit">Criar conta</button></form><p class="auth__alt">Já tem conta? <a href="#">Entrar</a></p></div>',level=O)
add('password-reset','Recuperar senha','conta','Pede o e-mail e confirma o envio sem revelar se a conta existe.',['Esqueci minha senha'],['Trocar senha logado (use configurações)'],
 'Mensagem de sucesso igual exista ou não a conta (segurança); role="status"; link para voltar ao login.',
 ['auth__card','card','field','btn','btn--primary','alert','alert--success','alert__body','alert__text','icon','stack','auth__alt'],['action.primary.default','feedback.success.*'],
 {"title":TXT},["title"],
 f'<div class="card auth__card"><h2>Recuperar senha</h2><p style="margin:0">Digite seu e-mail e enviaremos um link para criar uma nova senha.</p><form class="stack" {FORM}>{field("pr-email","E-mail","email","email")}<button class="btn btn--primary" type="submit">Enviar link</button></form><div class="alert alert--success" role="status">{IC["check"]}<div class="alert__body"><p class="alert__text">Se este e-mail tiver conta, o link chega em instantes. Confira o spam.</p></div></div><p class="auth__alt"><a href="#">Voltar para o login</a></p></div>',level=O)
add('otp-verify','Verificação em duas etapas','conta','Tela completa para digitar o código recebido.',['2FA, confirmar e-mail ou telefone'],['Login simples'],
 'Reenviar código disponível sem punição; erro explica o que fazer; permite colar o código inteiro.',
 ['auth__card','card','otp','field','btn','btn--primary','btn--secondary','stack','auth__alt'],['action.primary.default'],
 {"channel":ENUM("email","sms","app")},["channel"],
 f'<div class="card auth__card"><h2>Confirme que é você</h2><form class="stack" {FORM}><fieldset class="field"><legend>Código de 6 dígitos</legend><div class="otp" data-ds-otp>{otp(True)}</div><p class="field-help">Enviamos para m***@exemplo.com. Vale por 10 minutos.</p></fieldset><button class="btn btn--primary" type="submit">Confirmar</button></form><p class="auth__alt">Não chegou? <button class="btn btn--secondary" type="button">Reenviar código</button></p></div>',js='otp',level=O)
add('account-settings','Configurações da conta','conta','Dados pessoais, preferências e zona de perigo.',['Área "Minha conta"'],['Preferências sem efeito real'],
 'Cada bloco com h3; switches com efeito imediato avisam em aria-live; ações destrutivas separadas, em texto claro, com confirmação (modal).',
 ['settings','settings__block','settings__danger','field','switch','form-grid','btn','btn--primary','btn--secondary','stack'],['feedback.error.*','border.decorative'],
 {"sections":ARR(TXT,2,6)},["sections"],
 f'<div class="settings"><section class="settings__block" aria-labelledby="st-perfil"><h3 id="st-perfil">Perfil</h3><form class="stack" {FORM}><div class="form-grid">{field("st-nome","Nome","text","name")}{field("st-tel","Celular","tel","tel",False,"inputmode=\"tel\"")}</div><button class="btn btn--primary" type="submit" style="align-self:flex-start">Salvar alterações</button></form></section><section class="settings__block" aria-labelledby="st-notif"><h3 id="st-notif">Notificações</h3><div class="switch"><input type="checkbox" role="switch" id="st-n1" checked><label for="st-n1">Avisos de pedido por e-mail</label></div><div class="switch"><input type="checkbox" role="switch" id="st-n2"><label for="st-n2">Novidades e ofertas</label></div></section><section class="settings__danger" aria-labelledby="st-perigo"><h3 id="st-perigo" style="margin:0 0 var(--space-2)">Excluir conta</h3><p style="margin:0 0 var(--space-3)">Apaga seus dados e pedidos. Não dá para desfazer.</p><button class="btn btn--secondary" type="button">Excluir minha conta</button></section></div>',level=O)
add('profile-card','Perfil público','conta','Apresenta uma pessoa: foto, nome, papel, números e links.',['Página de autor, equipe, perfil'],['Dados privados'],
 'Avatar com nome em texto; números com rótulo; links com destino claro.',
 ['card','profile','profile__name','profile__stats','avatar','avatar--lg','avatar--mint','btn','btn--secondary','tag','tag--sky','tag--lilac','cluster'],['surface.default'],
 {"name":TXT,"role":TXT,"stats":ARR(obj({"value":TXT,"label":TXT},["value","label"]),1,4)},["name","role"],
 '<article class="card profile" aria-labelledby="pf-n"><span class="avatar avatar--lg avatar--mint" aria-hidden="true">MS</span><h3 class="profile__name" id="pf-n">Maria Souza</h3><p style="margin:0">Designer de produto em São Paulo</p><ul class="profile__stats"><li><strong>42</strong>projetos</li><li><strong>8</strong>anos</li><li><strong>3</strong>livros</li></ul><div class="cluster"><span class="tag tag--sky">UX</span><span class="tag tag--lilac">Pesquisa</span></div><a class="btn btn--secondary" data-card-main href="#">Ver perfil de Maria Souza</a></article>',level=O)

# ---------------- compra ----------------
_card_panel = (f'<form class="stack" {FORM}><div class="alert alert--info" role="note">{IC["lock"]}<div class="alert__body"><p class="alert__text">Em produção, estes campos vêm do formulário seguro do seu provedor de pagamento. Nunca envie dados de cartão ao seu servidor.</p></div></div>'
  + field("pg-nome","Nome no cartão","text","cc-name")
  + field("pg-num","Número do cartão","text","cc-number",True,'inputmode="numeric" pattern="[0-9 ]{13,23}" data-error="Digite de 13 a 19 números."')
  + '<div class="form-grid">'
  + field("pg-val","Validade (MM/AA)","text","cc-exp",True,'inputmode="numeric" pattern="(0[1-9]|1[0-2])/?[0-9]{2}" data-error="Use o formato MM/AA."')
  + field("pg-cvv","Código de segurança","text","cc-csc",True,'inputmode="numeric" pattern="[0-9]{3,4}" data-error="Digite 3 ou 4 números."')
  + '</div><div class="field"><label for="pg-parc">Parcelas</label><div class="select-wrap"><select id="pg-parc"><option>1x de R$ 289,80</option><option>2x de R$ 144,90</option><option>3x de R$ 96,60</option></select></div><p class="field-help">Sem juros em todas as parcelas.</p></div><button class="btn btn--primary" type="submit">Pagar R$ 289,80</button></form>')
add('payment','Pagamento','compra','Escolha de forma de pagamento: cartão, Pix e boleto (somente interface).',['Checkout no Brasil'],['Guardar ou processar dados de cartão no seu próprio servidor'],
 'SEGURANÇA: em produção os campos de cartão vêm do formulário seguro do provedor (Mercado Pago, Stripe, Pagar.me...); NUNCA envie número/CVV ao seu servidor. autocomplete cc-*; abas acessíveis; total sempre visível; sem urgência falsa.',
 ['card','tabs','tabs__list','tabs__tab','tabs__panel','field','form-grid','select-wrap','btn','btn--primary','code','code__bar','icon-btn','alert','alert--info','alert__body','alert__text','stack','spinner','cluster','icon'],['border.control','action.primary.default'],
 {"methods":ARR(ENUM("card","pix","boleto"),1,3),"total":TXT},["methods","total"],
 '<section class="card" aria-labelledby="pg-t"><h2 id="pg-t" style="margin:0">Pagamento</h2><div class="tabs" data-ds-tabs><div class="tabs__list" role="tablist" aria-label="Forma de pagamento"><button class="tabs__tab" role="tab" id="pg-t1" aria-controls="pg-p1" aria-selected="true" type="button">Cartão</button><button class="tabs__tab" role="tab" id="pg-t2" aria-controls="pg-p2" aria-selected="false" tabindex="-1" type="button">Pix</button><button class="tabs__tab" role="tab" id="pg-t3" aria-controls="pg-p3" aria-selected="false" tabindex="-1" type="button">Boleto</button></div>'
 f'<div class="tabs__panel" role="tabpanel" id="pg-p1" aria-labelledby="pg-t1" tabindex="0">{_card_panel}</div>'
 f'<div class="tabs__panel" role="tabpanel" id="pg-p2" aria-labelledby="pg-t2" tabindex="0" hidden><div class="stack"><ol><li>Abra o app do seu banco e escolha Pix copia e cola.</li><li>Cole o código abaixo e confirme.</li></ol><figure class="code"><figcaption class="code__bar"><span>Pix copia e cola</span><button class="icon-btn" type="button" aria-label="Copiar código Pix" data-ds-copy="#pg-pix">{IC["copy"]}</button></figcaption><pre tabindex="0"><code id="pg-pix">00020126580014br.gov.bcb.pix0136exemplo-chave-aleatoria5204000053039865406289.905802BR</code></pre><p class="sr-only" role="status" data-ds-copy-status></p></figure><p class="cluster" role="status"><span class="spinner" aria-hidden="true"></span><span>Aguardando o pagamento…</span></p></div></div>'
 '<div class="tabs__panel" role="tabpanel" id="pg-p3" aria-labelledby="pg-t3" tabindex="0" hidden><div class="stack"><p style="margin:0">O boleto vence em 3 dias úteis. A compra é confirmada até 2 dias úteis depois do pagamento.</p><button class="btn btn--primary" type="button">Gerar boleto de R$ 289,90</button></div></div></div></section>',js='tabs',level=O)

def _qty(name, v):
    return f'<div class="qty" data-ds-qty role="group" aria-label="Quantidade de {name}"><button type="button" aria-label="Diminuir quantidade">−</button><input type="number" inputmode="numeric" min="1" max="10" value="{v}" aria-label="Quantidade"><button type="button" aria-label="Aumentar quantidade">+</button></div>'
def _item(name, meta, q, price):
    return (f'<li class="cart-item"><div class="media" aria-hidden="true">Foto</div><div><h3 class="cart-item__title">{name}</h3><p style="margin:0;color:var(--color-text-muted)">{meta}</p>'
            f'<div class="cart-item__meta">{_qty(name,q)}<span class="price">{price}</span><button class="btn btn--secondary" type="button">Remover {name}</button></div></div></li>')
add('cart','Carrinho','compra','Lista de itens com quantidade, preço e remoção.',['Antes do checkout'],['Pedido já finalizado (use order-summary)'],
 'Cada linha: nome, opções, quantidade acessível, preço e botão Remover com o nome do item; total claro; avise quando um preço mudar.',
 ['card','cart-list','cart-item','cart-item__title','cart-item__meta','media','qty','price','btn','btn--primary','btn--secondary','summary','summary__row','summary__total'],['surface.default','border.decorative'],
 {"items":ARR(obj({"name":TXT,"price":TXT,"qty":{"type":"integer"}},["name","price","qty"]),1,50)},["items"],
 f'<section class="card" aria-labelledby="ct-t"><h2 id="ct-t" style="margin:0">Seu carrinho (2 itens)</h2><ul class="cart-list">{_item("Camiseta preta","Tamanho M",2,"R$ 179,80")}{_item("Boné cinza","Tamanho único",1,"R$ 110,10")}</ul><dl class="summary" style="margin:var(--space-4) 0 0"><div class="summary__row summary__total"><dt>Total</dt><dd class="price">R$ 289,90</dd></div></dl><a class="btn btn--primary" href="#" style="margin-top:var(--space-4)">Ir para o pagamento</a></section>',js='qty',level=O)
add('order-summary','Resumo do pedido','compra','Valores do pedido: itens, frete, desconto e total.',['Checkout e confirmação'],['Lista editável (use cart)'],
 'dl com pares rótulo/valor; total em destaque por tamanho e peso (não só cor); desconto mostra o valor real, sem "de/por" inventado.',
 ['card','summary','summary__row','summary__total','price','badge','badge--success'],['surface.default'],
 {"rows":ARR(obj({"label":TXT,"value":TXT},["label","value"]),2,8),"total":TXT},["rows","total"],
 '<section class="card" aria-labelledby="rs-t"><h2 id="rs-t" style="margin:0">Resumo do pedido</h2><dl class="summary"><div class="summary__row"><dt>Subtotal (2 itens)</dt><dd class="price">R$ 289,90</dd></div><div class="summary__row"><dt>Frete (Correios, 4 dias úteis)</dt><dd class="price">R$ 19,90</dd></div><div class="summary__row"><dt>Cupom BEMVINDO <span class="badge badge--success"><span aria-hidden="true">✓</span> aplicado</span></dt><dd class="price">− R$ 20,00</dd></div><div class="summary__row summary__total"><dt>Total</dt><dd class="price">R$ 289,80</dd></div></dl></section>',level=O)
add('address-form','Endereço de entrega','compra','Formulário de endereço brasileiro com CEP.',['Checkout, cadastro de endereço'],['Serviço digital sem entrega física'],
 'autocomplete postal-code/street-address/address-level1-3; CEP com inputmode numérico; complemento opcional marcado; estado em select; erros em texto.',
 ['card','field','form-grid','span-all','select-wrap','btn','btn--primary'],['border.control'],
 {"fields":ARR(TXT,4,10)},["fields"],
 f'<form class="card" {FORM}><h2 style="margin:0">Endereço de entrega</h2><div class="form-grid">{field("ad-cep","CEP","text","postal-code",True,"inputmode=\"numeric\" pattern=\"[0-9]{5}-?[0-9]{3}\" data-error=\"Digite o CEP com 8 números.\"")}<div class="span-all">{field("ad-rua","Rua e número","text","street-address")}</div>{field("ad-comp","Complemento","text","address-line2",False)}{field("ad-bairro","Bairro","text","address-level3")}{field("ad-cidade","Cidade","text","address-level2")}<div class="field"><label for="ad-uf">Estado (obrigatório)</label><div class="select-wrap"><select id="ad-uf" name="ad-uf" autocomplete="address-level1" required><option value="">Escolha</option><option>SP</option><option>RJ</option><option>MG</option></select></div></div></div><button class="btn btn--primary" type="submit">Salvar endereço</button></form>',level=O)
add('order-confirmation','Pedido confirmado','compra','Confirma a compra e diz o que acontece depois.',['Depois do pagamento'],['Pedido pendente (explique o estado)'],
 'Foco vai ao título ao abrir; número do pedido em texto; próximos passos em lista; contato de suporte visível; nada de oferta empurrada.',
 ['card','alert','alert--success','alert__body','alert__title','alert__text','icon','steps','steps__marker','steps__title','steps__text','btn','btn--primary','btn--secondary','cluster'],['feedback.success.*'],
 {"orderId":TXT,"email":TXT},["orderId"],
 f'<section class="card" aria-labelledby="oc-t"><div class="alert alert--success" role="status">{IC["check"]}<div class="alert__body"><h2 class="alert__title" id="oc-t" tabindex="-1">Pedido confirmado!</h2><p class="alert__text">Número <strong>#48213</strong>. Enviamos o recibo para m***@exemplo.com.</p></div></div><h3 style="margin:0">O que acontece agora</h3><ol class="steps" aria-label="Próximos passos"><li data-done><span class="steps__marker" aria-hidden="true">1</span><div><p class="steps__title">Pagamento aprovado <span class="sr-only">(concluída)</span></p></div></li><li aria-current="step"><span class="steps__marker" aria-hidden="true">2</span><div><p class="steps__title">Separando o pedido <span class="sr-only">(etapa atual)</span></p><p class="steps__text">Até 1 dia útil</p></div></li><li><span class="steps__marker" aria-hidden="true">3</span><div><p class="steps__title">Enviado</p><p class="steps__text">Você recebe o código de rastreio</p></div></li></ol><div class="cluster"><a class="btn btn--primary" href="#">Acompanhar pedido</a><a class="btn btn--secondary" href="#">Falar com o suporte</a></div></section>',level=O)
add('product-grid','Vitrine de produtos','compra','Grade de produtos com ordenação.',['Loja, catálogo'],['Poucos produtos (mostre todos sem filtro)'],
 'Contagem de resultados em aria-live; cada card tem UM link no título (alvo grande); preço em texto; imagem com texto alternativo.',
 ['grid','card','card--link','card__link','card__title','media','price','badge','badge--success','toolbar','field','select-wrap','stack'],['border.decorative'],
 {"items":ARR(obj({"name":TXT,"price":TXT,"href":TXT},["name","price"]),1,48)},["items"],
 '<div class="stack"><div class="toolbar"><p style="margin:0" role="status">3 produtos</p><div class="field"><label for="pgr-ord">Ordenar por</label><div class="select-wrap"><select id="pgr-ord"><option>Mais vendidos</option><option>Menor preço</option><option>Maior preço</option></select></div></div></div><div class="grid"><article class="card card--link"><div class="media" role="img" aria-label="Foto da camiseta preta">Foto</div><h3 class="card__title"><a class="card__link" href="#">Camiseta preta</a></h3><p class="price" style="margin:0">R$ 89,90</p></article><article class="card card--link"><div class="media" role="img" aria-label="Foto do boné cinza">Foto</div><h3 class="card__title"><a class="card__link" href="#">Boné cinza</a></h3><p class="price" style="margin:0">R$ 110,10</p><span class="badge badge--success"><span aria-hidden="true">✓</span> Em estoque</span></article><article class="card card--link"><div class="media" role="img" aria-label="Foto da mochila">Foto</div><h3 class="card__title"><a class="card__link" href="#">Mochila urbana</a></h3><p class="price" style="margin:0">R$ 249,00</p></article></div></div>',level=O)
add('search-results','Resultados de busca','compra','Lista de resultados com filtros laterais.',['Busca em site, documentação ou catálogo'],['Poucos itens'],
 'Contagem em aria-live; termo buscado repetido no título; filtros em fieldset; "sem resultado" usa empty-state com sugestão.',
 ['grid','grid--2','filters','field','choice','result','result__url'],['border.decorative'],
 {"query":TXT,"results":ARR(obj({"title":TXT,"url":TXT,"snippet":TXT},["title","url"]),0,50)},["query"],
 '<div class="grid grid--2"><form class="filters" aria-label="Filtros" onsubmit="return false"><fieldset class="field"><legend>Tipo</legend><div class="choice"><input type="checkbox" id="sr-1" checked><label for="sr-1">Cases</label></div><div class="choice"><input type="checkbox" id="sr-2"><label for="sr-2">Artigos</label></div></fieldset></form><div><h2 style="margin:0 0 var(--space-2)">Resultados para “design system”</h2><p role="status" style="margin:0">2 resultados</p><div class="result"><h3><a href="#">Case: sistema de design para web e app</a></h3><span class="result__url">/cases/design-system</span><p>Biblioteca única que reduziu 30% do retrabalho.</p></div><div class="result"><h3><a href="#">Artigo: tokens por intenção</a></h3><span class="result__url">/artigos/tokens</span><p>Por que nomear cor pelo uso e não pelo valor.</p></div></div></div>',level=O)
add('order-tracking','Rastreio de pedido','compra','Linha do tempo do envio com status em texto.',['Acompanhar entrega'],['Pedido digital'],
 'Status atual em texto e badge; datas em <time>; a ordem está na lista (ol).',
 ['card','timeline','timeline__date','timeline__title','timeline__text','badge','badge--info'],['border.decorative'],
 {"steps":ARR(obj({"date":TXT,"title":TXT},["date","title"]),2,10)},["steps"],
 '<section class="card" aria-labelledby="tr-t"><h2 id="tr-t" style="margin:0">Pedido #48213 <span class="badge badge--info"><span aria-hidden="true">i</span> A caminho</span></h2><ol class="timeline" aria-label="Histórico de envio"><li><p class="timeline__date"><time datetime="2026-11-17T09:10">Hoje, 09:10</time></p><p class="timeline__title">Saiu para entrega</p><p class="timeline__text">São Paulo, SP</p></li><li><p class="timeline__date"><time datetime="2026-11-16T18:40">Ontem, 18:40</time></p><p class="timeline__title">Chegou ao centro de distribuição</p></li><li><p class="timeline__date"><time datetime="2026-11-15T10:00">15 nov, 10:00</time></p><p class="timeline__title">Pedido enviado</p></li></ol></section>',level=O)

# ---------------- estrutura do app ----------------
add('app-header','Cabeçalho do app','app','Barra superior do aplicativo: título, busca, notificações e conta.',['Topo de áreas logadas'],['Site institucional (use site-header)'],
 'Landmark header; busca com label; botões de ícone com nome acessível e contador em texto ("3 novas").',
 ['app-header','app-header__title','search','field','icon-btn','icon','avatar','avatar--mint'],['border.decorative'],
 {"title":TXT},["title"],
 f'<header class="app-header"><h1 class="app-header__title">Painel</h1><form class="search" role="search" aria-label="Buscar no painel" onsubmit="return false"><div class="field"><label class="sr-only" for="ah-q">Buscar</label><input id="ah-q" type="search" placeholder="Buscar" autocomplete="off"></div></form><button class="icon-btn" type="button" aria-label="Notificações: 3 novas">{IC["bell"]}</button><span class="avatar avatar--mint" role="img" aria-label="Conta de Maria Souza">MS</span></header>',level=O)
add('sidebar-nav','Menu lateral','app','Navegação principal de aplicativos no desktop.',['Apps com 4 a 10 áreas'],['Poucas áreas (use abas)','Celular (use tab-bar)'],
 'nav com aria-label; página atual com aria-current="page" + barra lateral (não só cor); ícone sempre com texto.',
 ['sidebar','sidebar__brand','sidebar__list','icon'],['surface.subtle','action.primary.default'],
 {"items":ARR(obj({"label":TXT,"href":TXT,"icon":TXT,"current":BOOL},["label","href"]),3,10)},["items"],
 f'<nav class="sidebar" style="display:flex;max-width:16rem" aria-label="Menu do aplicativo"><span class="sidebar__brand">Aurora</span><ul class="sidebar__list"><li><a href="#" aria-current="page">{IC["home"]}Início</a></li><li><a href="#">{IC["chart"]}Relatórios</a></li><li><a href="#">{IC["user"]}Clientes</a></li><li><a href="#">{IC["gear"]}Configurações</a></li></ul></nav>',level=O)
add('tab-bar','Barra de abas (celular)','app','Navegação inferior para 3 a 5 áreas no celular.',['App mobile com 3 a 5 áreas'],['Mais de 5 áreas','Desktop'],
 'nav com aria-label; item atual com aria-current e marca superior; ícone SEMPRE com texto; 56px de altura.',
 ['tabbar','icon'],['surface.default','action.primary.default'],
 {"items":ARR(obj({"label":TXT,"href":TXT,"icon":TXT},["label","href"]),3,5)},["items"],
 f'<nav aria-label="Menu inferior"><ul class="tabbar" style="display:flex"><li><a href="#" aria-current="page">{IC["home"]}Início</a></li><li><a href="#">{IC["chart"]}Relatórios</a></li><li><a href="#">{IC["bell"]}Avisos</a></li><li><a href="#">{IC["user"]}Conta</a></li></ul></nav>',level=O)
add('notification-center','Central de notificações','app','Lista de avisos com estado lido/não lido.',['Avisos do sistema'],['Mensagem passageira (use toast)'],
 'Não lida tem texto "Nova" + fundo (não só cor); "Marcar todas como lidas" anuncia o resultado; datas em <time>.',
 ['notif-list','notif__body','notif__title','notif__text','notif__time','badge','badge--info','btn','btn--secondary','toolbar'],['surface.muted'],
 {"items":ARR(obj({"title":TXT,"text":TXT,"read":BOOL},["title"]),1,50)},["items"],
 '<div data-ds-notifs><div class="toolbar"><h2 style="margin:0;font-size:1.25rem">Notificações</h2><button class="btn btn--secondary" type="button" data-ds-markread>Marcar todas como lidas</button></div><ul class="notif-list"><li class="is-unread"><div class="notif__body"><p class="notif__title"><span class="badge badge--info" data-new>Nova</span> Pagamento aprovado</p><p class="notif__text">O pedido #48213 foi pago.</p><p class="notif__time"><time datetime="2026-11-17T09:00">Hoje, 09:00</time></p></div></li><li class="is-unread"><div class="notif__body"><p class="notif__title"><span class="badge badge--info" data-new>Nova</span> Novo comentário</p><p class="notif__text">Ana respondeu ao seu relatório.</p><p class="notif__time"><time datetime="2026-11-16T17:20">Ontem, 17:20</time></p></div></li><li><div class="notif__body"><p class="notif__title">Fatura disponível</p><p class="notif__text">Fatura de outubro pronta para baixar.</p><p class="notif__time"><time datetime="2026-11-02T08:00">2 nov</time></p></div></li></ul><p class="sr-only" role="status" data-ds-notif-status></p></div>',js='notifs',level=O)
add('kpi-dashboard','Painel de indicadores','app','Grade de números-chave com variação.',['Visão geral de produto ou negócio'],['Dado sem contexto ou período'],
 'Cada número tem rótulo, período e variação em TEXTO ("subiu 12%"), nunca só seta/cor; gráfico precisa de tabela ou resumo equivalente.',
 ['grid','grid--4','metric-card','metric-card--mint','metric-card--sky','metric-card--sun','metric-card__value','metric-card__label','metric-card__trend'],['text.on-highlight'],
 {"items":ARR(obj({"value":TXT,"label":TXT,"trend":TXT},["value","label"]),2,8),"period":TXT},["items"],
 '<section aria-labelledby="kp-t"><h2 id="kp-t" style="margin:0 0 var(--space-4)">Últimos 30 dias</h2><div class="grid grid--4"><div class="metric-card"><p class="metric-card__value">3,4%</p><p class="metric-card__label">Conversão</p><p class="metric-card__trend">Subiu 0,6 ponto</p></div><div class="metric-card metric-card--mint"><p class="metric-card__value">344</p><p class="metric-card__label">Chamados</p><p class="metric-card__trend">Caiu 18%</p></div><div class="metric-card metric-card--sky"><p class="metric-card__value">R$ 48 mil</p><p class="metric-card__label">Receita</p><p class="metric-card__trend">Subiu 12%</p></div><div class="metric-card metric-card--sun"><p class="metric-card__value">4,8</p><p class="metric-card__label">Nota média</p><p class="metric-card__trend">Sem mudança</p></div></div></section>',level=O)
_rows = [('Ana Lima','12','success','✓','Ativa'),('Bruno Reis','3','warning','!','Pendente'),('Carla Dias','27','success','✓','Ativa')]
_trs = ''.join(f'<tr><td><div class="choice"><input type="checkbox" aria-label="Selecionar {n}" data-ds-sel></div></td><th scope="row">{n}</th><td class="num">{q}</td><td><span class="badge badge--{k}"><span aria-hidden="true">{i}</span> {t}</span></td></tr>' for n,q,k,i,t in _rows)
add('data-table','Tabela com ordenação e seleção','app','Tabela de dados com ordenação por coluna e seleção de linhas.',['Listas administrativas com muitos itens'],['Poucos dados (use table simples)'],
 'Cabeçalho ordenável é BOTÃO dentro do th com aria-sort; seleção em checkbox com nome da linha; contagem de selecionados em aria-live; caption e rolagem por teclado.',
 ['table-wrap','table','num','th-sort','toolbar','choice','btn','btn--secondary','badge','badge--success','badge--warning'],['surface.muted','border.control'],
 {"columns":ARR(TXT,2,8),"rows":ARR(ARR(TXT,2,8),1,200),"sortable":BOOL,"selectable":BOOL},["columns","rows"],
 f'<div data-ds-table><div class="toolbar"><p style="margin:0" role="status" data-ds-selcount>Nenhum selecionado</p><button class="btn btn--secondary" type="button">Exportar selecionados</button></div><div class="table-wrap" role="region" aria-label="Clientes" tabindex="0"><table class="table"><caption>Clientes</caption><thead><tr><th scope="col"><div class="choice"><input type="checkbox" aria-label="Selecionar todos" data-ds-selall></div></th><th scope="col" aria-sort="none"><button class="th-sort" type="button" data-sort="text">Nome</button></th><th scope="col" aria-sort="none" class="num"><button class="th-sort" type="button" data-sort="num">Pedidos</button></th><th scope="col">Status</th></tr></thead><tbody>{_trs}</tbody></table></div></div>',js='table',level=O)
add('onboarding','Onboarding em etapas','app','Guia de primeiros passos com progresso.',['Primeiro uso de um produto'],['Produto simples que se entende sozinho'],
 'Etapa atual com texto "Passo 2 de 3"; botão Pular sempre disponível (sem culpa); foco vai ao título da nova etapa; dá para voltar.',
 ['card','eyebrow','progress','progress-label','btn','btn--primary','btn--secondary','cluster'],['action.primary.default'],
 {"steps":ARR(obj({"title":TXT,"text":TXT},["title"]),2,6)},["steps"],
 '<section class="card" aria-labelledby="ob-t"><p class="eyebrow">Passo 2 de 3</p><h2 id="ob-t" style="margin:0" tabindex="-1">Convide sua equipe</h2><div class="progress-label"><span>Progresso</span><span>66%</span></div><progress class="progress" value="66" max="100" aria-label="Progresso do onboarding">66%</progress><p style="margin:0">Adicione e-mails separados por vírgula. Você pode fazer isso depois.</p><div class="cluster"><button class="btn btn--secondary" type="button">Voltar</button><button class="btn btn--primary" type="button">Continuar</button><button class="btn btn--secondary" type="button">Pular por agora</button></div></section>',level=O)
add('error-page','Página de erro','app','Explica 404/500 e dá um caminho.',['Página não encontrada, erro do servidor'],['Erro de campo (use field-error)'],
 'h1 claro com o que aconteceu; código em texto; ações para sair do beco (voltar, buscar, falar); sem humor que culpe a pessoa.',
 ['error-page','error-page__code','btn','btn--primary','btn--secondary','cluster'],['text.default'],
 {"code":ENUM("404","500","403"),"title":TXT},["code","title"],
 '<div class="error-page"><p class="error-page__code" aria-hidden="true">404</p><h1>Página não encontrada</h1><p>O endereço pode ter mudado ou nunca ter existido. Erro 404.</p><div class="cluster"><a class="btn btn--primary" href="#">Ir para o início</a><a class="btn btn--secondary" href="#">Buscar no site</a></div></div>',level=O)
add('cookie-banner','Aviso de cookies (LGPD)','app','Pede consentimento de cookies de forma justa.',['Sites com cookies não essenciais'],['Site sem cookies de medição ou marketing'],
 'ÉTICA/LGPD: "Recusar" e "Aceitar" com o MESMO peso visual; nada pré-marcado; fechar sem escolher = só essenciais; texto direto; link para detalhes; role="dialog" não modal; não cobre o conteúdo no zoom 400%.',
 ['cookie','cookie__actions','btn','btn--secondary'],['border.control','shadow.lg'],
 {"text":TXT},["text"],
 '<section class="cookie" role="dialog" aria-labelledby="ck-t" aria-modal="false" data-ds-cookie><h2 id="ck-t">Sua privacidade</h2><p>Usamos cookies essenciais para o site funcionar e, se você permitir, cookies de medição para melhorá-lo. <a href="#">Saiba mais</a></p><div class="cookie__actions"><button class="btn btn--secondary" type="button" data-ds-consent="reject">Recusar não essenciais</button><button class="btn btn--secondary" type="button" data-ds-consent="custom">Escolher</button><button class="btn btn--secondary" type="button" data-ds-consent="accept">Aceitar todos</button></div></section>',js='cookie',level=O)
add('chat','Chat / mensagens','app','Conversa com histórico e campo de envio.',['Suporte, mensagens em tempo real'],['Mensagem única (use formulário)'],
 'Lista com role="log" (anuncia mensagens novas); cada mensagem diz quem enviou em texto; campo com label; histórico rolável por teclado.',
 ['chat','chat__log','chat__form','msg','msg--me','msg--them','msg__meta','field','btn','btn--primary','icon'],['action.primary.default','surface.muted'],
 {"messages":ARR(obj({"from":ENUM("me","them"),"text":TXT},["from","text"]),0,200)},[],
 f'<section class="chat" aria-label="Conversa com o suporte" data-ds-chat><div class="chat__log" role="log" aria-label="Mensagens" tabindex="0"><div class="msg msg--them"><p class="msg__meta">Suporte, 09:01</p><p>Oi! Como posso ajudar?</p></div><div class="msg msg--me"><p class="msg__meta">Você, 09:02</p><p>Quero trocar o tamanho da camiseta.</p></div></div><form class="chat__form" onsubmit="return false"><div class="field"><label class="sr-only" for="ch-msg">Mensagem</label><input id="ch-msg" type="text" autocomplete="off" placeholder="Escreva sua mensagem"></div><button class="btn btn--primary" type="submit">{IC["send"]}Enviar</button></form></section>',js='chat',level=O)
add('comments','Comentários','app','Lista de comentários com respostas.',['Artigos, posts, tarefas'],['Conversa em tempo real (use chat)'],
 'Cada comentário é article com autor e <time>; respostas em lista aninhada; botão Responder diz a quem.',
 ['comments','comment','comment__head','comment__author','comment__text','avatar','avatar--sun','avatar--sky','btn','btn--secondary'],['border.decorative'],
 {"items":ARR(obj({"author":TXT,"text":TXT,"date":TXT},["author","text"]),0,100)},[],
 '<section aria-labelledby="cm-t"><h2 id="cm-t" style="margin:0 0 var(--space-4)">2 comentários</h2><ul class="comments"><li><article class="comment"><span class="avatar avatar--sun" aria-hidden="true">JL</span><div><div class="comment__head"><p class="comment__author">João Lima</p><time datetime="2026-11-16">ontem</time></div><p class="comment__text">Ótimo artigo, usei a ideia de tokens por intenção.</p><button class="btn btn--secondary" type="button">Responder a João Lima</button></div></article><ul class="comments"><li><article class="comment"><span class="avatar avatar--sky" aria-hidden="true">AR</span><div><div class="comment__head"><p class="comment__author">Ana Reis</p><time datetime="2026-11-17">hoje</time></div><p class="comment__text">Funcionou muito bem para o nosso time também.</p></div></article></li></ul></li></ul></section>',level=O)

# ---------------- secoes de pagina ----------------
add('hero','Hero','paginas','Primeira dobra: promessa, apoio e chamada.',['Topo da landing page ou home'],['Páginas internas'],
 'Um único h1; promessa em uma frase; no máximo 1 botão primário + 1 secundário; texto 7:1; sem carrossel automático.',
 ['hero','hero__title','hero__lead','hero__actions','btn','btn--primary','btn--secondary','container','eyebrow'],['text.default','text.muted'],
 {"title":Sx(maxLength=80),"lead":Sx(maxLength=200),"cta":TXT,"secondary":TXT},["title","cta"],
 '<section class="hero"><div class="container"><p class="eyebrow">Design de produto</p><h1 class="hero__title">Interfaces que as pessoas conseguem usar.</h1><p class="hero__lead">Ajudo equipes a transformar problemas confusos em produtos claros, acessíveis e mensuráveis.</p><div class="hero__actions"><a class="btn btn--primary" href="#">Falar comigo</a><a class="btn btn--secondary" href="#">Ver os cases</a></div></div></section>',level=O)
add('feature-grid','Seção de benefícios','paginas','Três a seis benefícios com ícone, título e texto.',['Explicar o que o produto faz'],['Mais de 6 itens'],
 'Ícones decorativos com aria-hidden; cada item é h3 + parágrafo; sem depender do ícone para entender.',
 ['section','section__head','grid','feature','icon','container'],['surface.subtle'],
 {"title":TXT,"items":ARR(obj({"icon":TXT,"title":TXT,"text":TXT},["title","text"]),3,6)},["title","items"],
 f'<section class="section"><div class="container"><div class="section__head"><h2>Por que funciona</h2><p>Três decisões que mudam o resultado.</p></div><div class="grid"><article class="feature">{IC["bolt"]}<h3>Rápido</h3><p>Páginas leves que carregam em menos de 2 segundos no celular.</p></article><article class="feature">{IC["shield"]}<h3>Acessível</h3><p>Pensado para WCAG AAA desde a primeira decisão.</p></article><article class="feature">{IC["layers"]}<h3>Consistente</h3><p>Um sistema único, sem peças soltas.</p></article></div></div></section>',level=O)
add('stats-band','Faixa de números','paginas','Resultados em números grandes.',['Prova de resultado'],['Números sem fonte ou período'],
 'dl com termo e valor; número sempre com contexto; texto 7:1 no fundo escuro.',
 ['stats-band'],['action.primary.default','text.on-dark'],
 {"items":ARR(obj({"value":TXT,"label":TXT},["value","label"]),2,4)},["items"],
 '<dl class="stats-band"><div><dt>menos chamados</dt><dd>18%</dd></div><div><dt>do kickoff à loja</dt><dd>3 meses</dd></div><div><dt>nota nas lojas</dt><dd>4,8</dd></div></dl>',level=O)
add('testimonial-section','Seção de depoimentos','paginas','Grade de depoimentos reais.',['Prova social'],['Depoimentos sem autor ou inventados'],
 'Cada um com autor, cargo e relação; só depoimentos verdadeiros e autorizados; sem carrossel automático.',
 ['section','section__head','grid','testimonial','testimonial__quote','testimonial__author','container'],['surface.subtle'],
 {"items":ARR(obj({"quote":TXT,"author":TXT},["quote","author"]),2,6)},["items"],
 '<section class="section"><div class="container"><div class="section__head"><h2>Quem trabalhou comigo</h2></div><div class="grid"><figure class="testimonial"><blockquote class="testimonial__quote">Aprende rápido e mantém a conexão com a liderança o tempo todo.</blockquote><figcaption class="testimonial__author">Nome Sobrenome, Gerente de Produto</figcaption></figure><figure class="testimonial"><blockquote class="testimonial__quote">Entregou o sistema de design antes do prazo e com documentação clara.</blockquote><figcaption class="testimonial__author">Outro Nome, Diretor de Tecnologia</figcaption></figure></div></div></section>',level=O)
add('pricing-section','Seção de planos','paginas','Planos lado a lado com destaque honesto.',['Página de preços'],['Preço sob consulta sem explicação'],
 'Preços reais em texto; sem desconto falso nem urgência inventada; diferenças em lista; botão com nome do plano.',
 ['section','section__head','grid','pricing','pricing--featured','pricing__name','pricing__price','pricing__list','badge','badge--info','btn','btn--primary','btn--secondary','icon','container'],['action.primary.default'],
 {"plans":ARR(obj({"name":TXT,"price":TXT},["name","price"]),2,4)},["plans"],
 f'<section class="section"><div class="container"><div class="section__head"><h2>Planos</h2><p>Cancele quando quiser.</p></div><div class="grid"><article class="pricing"><h3 class="pricing__name">Essencial</h3><p class="pricing__price">R$ 90 <small>por mês</small></p><ul class="pricing__list"><li>{IC["check"]}<span>1 projeto</span></li><li>{IC["check"]}<span>Suporte por e-mail</span></li></ul><a class="btn btn--secondary" href="#">Escolher Essencial</a></article><article class="pricing pricing--featured"><span class="badge badge--info">Mais escolhido</span><h3 class="pricing__name">Profissional</h3><p class="pricing__price">R$ 190 <small>por mês</small></p><ul class="pricing__list"><li>{IC["check"]}<span>5 projetos</span></li><li>{IC["check"]}<span>Suporte em 1 dia útil</span></li></ul><a class="btn btn--primary" href="#">Escolher Profissional</a></article></div></div></section>',level=O)
add('faq-section','Seção de perguntas frequentes','paginas','Título + acordeão de perguntas.',['Fim de landing, página de ajuda'],['Perguntas que ninguém faz'],
 'Acordeão nativo (details/summary); perguntas em frase real; respostas curtas com link para detalhes.',
 ['section','section__head','accordion','accordion__item','accordion__body','container'],['border.control'],
 {"items":ARR(obj({"question":TXT,"answer":TXT},["question","answer"]),3,12)},["items"],
 '<section class="section"><div class="container"><div class="section__head"><h2>Perguntas frequentes</h2></div><div class="accordion"><details class="accordion__item" name="faq-s" open><summary>Posso usar em projetos de clientes?</summary><div class="accordion__body"><p>Sim. A licença MIT permite uso comercial; só mantenha o aviso de autoria.</p></div></details><details class="accordion__item" name="faq-s"><summary>Funciona com ChatGPT e Claude?</summary><div class="accordion__body"><p>Sim. O pacote traz as regras para qualquer IA.</p></div></details></div></div></section>',level=O)
add('contact-form','Formulário de contato','paginas','Contato com mensagem e retorno claro.',['Página de contato'],['Pedir dados que não usa'],
 'Campos mínimos; label ligado; erro em texto; sucesso em role="status" com prazo real; alternativa de contato (e-mail) visível.',
 ['section','grid','grid--2','card','field','btn','btn--primary','container'],['border.control'],
 {"fields":ARR(TXT,2,6)},["fields"],
 f'<section class="section"><div class="container grid grid--2"><div><h2 style="margin:0 0 var(--space-3)">Vamos conversar</h2><p style="margin:0">Respondo em até 2 dias úteis. Prefere e-mail? <a href="#">contato@exemplo.com</a></p></div><form class="card" {FORM}>{field("ct-nome","Nome","text","name")}{field("ct-email","E-mail","email","email")}<div class="field"><label for="ct-msg">Mensagem (obrigatório)</label><textarea id="ct-msg" name="ct-msg" required rows="4"></textarea></div><button class="btn btn--primary" type="submit">Enviar mensagem</button></form></div></section>',level=O)
add('newsletter','Assinatura de newsletter','paginas','Captura de e-mail com consentimento claro.',['Blog, conteúdo recorrente'],['Pop-up que bloqueia a leitura'],
 'Consentimento explícito e não pré-marcado; diga a frequência e como sair; sem pop-up surpresa; sucesso em role="status".',
 ['newsletter','field','field__row','choice','btn','btn--primary','stack'],['surface.muted'],
 {"title":TXT,"frequency":TXT},["title"],
 f'<section class="newsletter"><h2>Um e-mail por mês, sem spam</h2><p>Casos reais de design e IA. Cancele quando quiser.</p><form class="stack" {FORM}><div class="field"><label for="nl-email">E-mail (obrigatório)</label><div class="field__row"><input id="nl-email" name="nl-email" type="email" autocomplete="email" required><button class="btn btn--primary" type="submit">Assinar</button></div></div><div class="choice"><input type="checkbox" id="nl-ok" required><label for="nl-ok">Aceito receber a newsletter por e-mail</label></div></form></section>',level=O)

# ---------------- templates ----------------
def tpl(id, name, purpose, use, avoid, a11y, body, props, req, extra=''):
    add(id, name, 'templates', purpose, use, avoid, a11y, ['tpl','slot'] + (['tpl--split'] if 'tpl--split' in body else []), ['surface.default'], props, req,
        f'<div class="tpl{extra}">{body}</div>', level='template')
tpl('template-landing','Template: landing page','Landing de serviço: cabeçalho e rodapé na cor da marca, abertura com ilustração, o que o serviço cobre, como funciona, depoimentos, dúvidas e contato. Sem preço.',['Página de venda ou de apresentação'],['App logado'],
 'Ordem de leitura = ordem visual; um h1 no hero; skip-link; landmarks header/main/footer.',
 ''.join(slot(s) for s in ['site-header--brand','promo (com ilustração)','tiles (o que cobre)','howto (como funciona)','testimonial-section','faq-section','cta-banner','site-footer--brand']),{"sections":ARR(TXT,3,10)},["sections"])
tpl('template-auth','Template: autenticação','Esqueleto de telas de login, cadastro e recuperação.',['Entrada no produto'],['Páginas de conteúdo'],
 'Um único card centralizado; foco inicial no primeiro campo; sem distrações; link de volta ao site.',
 slot('site-header (mínimo: só a marca)')+slot('login · signup · password-reset · otp-verify')+slot('site-footer (links legais)'),{"form":ENUM("login","signup","password-reset","otp-verify")},["form"])
tpl('template-dashboard','Template: dashboard','Esqueleto de app com menu lateral (desktop) e barra de abas (celular).',['Áreas logadas'],['Site público'],
 'Menu lateral no desktop e tab-bar no celular (nunca os dois); landmark main; título da página em h1.',
 '<div class="tpl tpl--split">'+slot('sidebar-nav (desktop) / tab-bar (celular)')+'<div class="tpl">'+slot('app-header')+slot('kpi-dashboard')+slot('data-table')+'</div></div>',{"areas":ARR(TXT,3,10)},["areas"])
tpl('template-checkout','Template: checkout','Esqueleto de compra: endereço, pagamento e resumo lado a lado.',['Finalizar compra'],['Navegação livre'],
 'Poucas distrações (sem menu completo); resumo sempre visível; etapas com steps; voltar sem perder dados.',
 slot('site-header (mínimo)')+slot('steps')+'<div class="tpl tpl--split">'+slot('address-form → payment')+slot('order-summary')+'</div>',{"steps":ARR(TXT,2,5)},["steps"])
tpl('template-article','Template: artigo','Esqueleto de leitura longa com trilha, conteúdo e comentários.',['Blog, documentação, case'],['App'],
 'Largura de texto até 70 caracteres; hierarquia de títulos; sumário opcional; comentários depois do conteúdo.',
 ''.join(slot(s) for s in ['site-header','breadcrumb','conteúdo do artigo (h1, parágrafos, imagens com alt)','comments','newsletter','site-footer']),{"sections":ARR(TXT,2,8)},["sections"])
tpl('template-error','Template: erro','Esqueleto da página de erro, com saída para o usuário.',['404, 500, manutenção'],['Erros de formulário'],
 'Mantém o cabeçalho para a pessoa conseguir navegar; main com h1 claro.',
 ''.join(slot(s) for s in ['site-header','error-page','site-footer']),{"code":ENUM("404","500","403")},["code"])

# ---- templates extras (e-commerce) ----
tpl('template-ecommerce','Template: loja virtual','Loja em três telas (início, lista e produto): barra da marca com busca e carrinho, departamentos, ofertas, vantagens e rodapé na cor da marca.',['Loja online, catálogo de produtos'],['Site institucional'],
 'Um h1 por página; vitrine com contagem em aria-live; carrinho sempre acessível por teclado; frete e troca explicados antes do pagamento.',
 ''.join(slot(s) for s in ['store-bar (marca, busca, conta e carrinho) + store-nav (departamentos)','promo (oferta real, com ilustração)','cats (departamentos)','pgrid (ofertas, com "ver todas")','perks (retirada, entrega, troca, Pix)','site-footer--brand']),{"sections":ARR(TXT,3,10)},["sections"])
