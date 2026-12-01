# -*- coding: utf-8 -*-
# SPDX-License-Identifier: MIT
# v0.5: modelos completos. Este arquivo roda dentro de templates_pages.py (mesmo escopo),
# então usa os mesmos ajudantes: shell, bhead, bfoot, bmin_header, bmin_footer, sec, tiles, howto, faq, illo, PRODS, CAT...
# Regras: marca fictícia, nada de aviso de "demonstração", nenhum dado sai da página (exceto a busca pública de CEP).

def ic(path, size=24):
    return f'<svg class="m-ico" width="{size}" height="{size}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">{path}</svg>'
I = dict(
  back='<path d="M15 18l-6-6 6-6"/>', chev='<path d="m9 6 6 6-6 6"/>', eye='<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  eyeoff='<path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.6C3.9 8.4 2 12 2 12s3.6 7 10 7a9.6 9.6 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  help='<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14"/><path d="M12 17h.01"/>',
  mail='<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  pix='<path d="m12 3 9 9-9 9-9-9z"/><path d="m8.5 12 3.5-3.5 3.5 3.5-3.5 3.5z"/>', bar='<path d="M4 6v12M8 6v12M11 6v12M15 6v12M18 6v12M21 6v12"/>',
  send='<path d="M7 17 17 7M8 7h9v9"/>', down='<path d="M12 4v12M6 11l6 6 6-6M5 20h14"/>', loan='<path d="M12 3v18M16.5 7.5c0-1.7-2-3-4.5-3s-4.5 1.3-4.5 3 2 2.6 4.5 3 4.5 1.3 4.5 3-2 3-4.5 3-4.5-1.3-4.5-3"/>',
  phone='<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>', coin='<circle cx="12" cy="12" r="9"/><path d="M8 12h8M12 8v8"/>',
  piggy='<path d="M19 10c0-3.3-3.1-6-7-6S5 6.7 5 10c0 2 1.1 3.8 2.8 4.9L8 19h3v-2h2v2h3l.4-4c1.6-1 2.6-2.4 2.6-5z"/><path d="M3 9h2M16 9h.01"/>',
  card='<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>', shop='<path d="M3 7h18l-2 13H5z"/><path d="M8 7a4 4 0 0 1 8 0"/>',
  food='<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 0-3 2-3 5s1 4 3 4v9"/>', bus='<rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16M8 21v-3M16 21v-3"/>',
  in_='<path d="M17 7 7 17M16 17H7V8"/>', bulb='<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
  lock='<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>', qr='<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3"/>',
  copy='<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>', key='<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M16 7l3 3"/>',
  gauge='<path d="M12 14l4-4M3.3 17a9 9 0 1 1 17.4 0"/>', share='<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
  home='<path d="M3 11 12 4l9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>', search='<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>', bell='<path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 0 0 4 0"/>',
  plus='<path d="M12 5v14M5 12h14"/>', check='<path d="m5 12 5 5 9-10"/>', x='<path d="M6 6l12 12M18 6 6 18"/>', play='<path d="M7 4v16l13-8z"/>',
  pause='<path d="M7 4h4v16H7zM13 4h4v16h-4z"/>', left='<path d="M15 18l-6-6 6-6"/>', right='<path d="m9 6 6 6-6 6"/>', doc='<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h8M9 17h8"/>',
)
def ico(n, size=24): return ic(I[n], size)

# ======================================================================
# VAREJO: checkout completo, CEP automático e prazo dos Correios
# ======================================================================
# Frete por região (primeiro dígito do CEP). Prazos em dias úteis, já com 1 dia de separação.
SHIP_JS = r'''
var SHIP={0:[4,18.9,2,29.9],1:[4,18.9,2,29.9],2:[6,22.9,3,36.9],3:[6,22.9,3,36.9],4:[8,27.9,4,44.9],5:[9,29.9,4,46.9],6:[10,32.9,5,52.9],7:[7,24.9,3,39.9],8:[6,22.9,3,36.9],9:[7,24.9,3,39.9]};
var MES=['jan.','fev.','mar.','abr.','maio','jun.','jul.','ago.','set.','out.','nov.','dez.'],DIA=['dom.','seg.','ter.','qua.','qui.','sex.','sáb.'];
function brl(v){return 'R$ '+v.toFixed(2).replace('.',',').replace(/\B(?=(\d{3})+(?!\d))/g,'.')}
function uteis(n){var d=new Date();d.setHours(12,0,0,0);while(n>0){d.setDate(d.getDate()+1);var w=d.getDay();if(w!==0&&w!==6)n--}return d}
function dataCurta(d){return DIA[d.getDay()]+', '+d.getDate()+' de '+MES[d.getMonth()]}
function opcoes(cep){var r=SHIP[cep.charAt(0)]||SHIP[9];var pac=uteis(r[0]),sed=uteis(r[2]);return [{id:'pac',nome:'Correios PAC',prazo:r[0],data:pac,preco:r[1]},{id:'sedex',nome:'Correios SEDEX',prazo:r[2],data:sed,preco:r[3]},{id:'loja',nome:'Retirar na loja',prazo:0,data:new Date(),preco:0}]}
function soCep(v){return String(v||'').replace(/\D/g,'').slice(0,8)}
function mascaraCep(el){el.addEventListener('input',function(){var v=soCep(el.value);el.value=v.length>5?v.slice(0,5)+'-'+v.slice(5):v})}
function buscaCep(cep,cb){var done=false,t=setTimeout(function(){if(!done){done=true;cb('rede')}},6000);
 try{fetch('https://viacep.com.br/ws/'+cep+'/json/').then(function(r){return r.json()}).then(function(j){if(done)return;done=true;clearTimeout(t);cb(j&&!j.erro?null:'nao',j)}).catch(function(){if(!done){done=true;clearTimeout(t);cb('rede')}})}catch(e){done=true;clearTimeout(t);cb('rede')}}
'''

UFS = 'AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO'.split()
def fld(id, label, attrs='', help='', cls=''):
    h = f'<p class="field-help" id="{id}-h">{help}</p>' if help else ''
    d = f' aria-describedby="{id}-h"' if help else ''
    return f'<div class="field{(" " + cls) if cls else ""}"><label for="{id}">{label}</label><input id="{id}" name="{id}"{d} {attrs}>{h}</div>'

def steps3(cur):
    names = [('Entrega', 'Endereço e frete'), ('Pagamento', 'Cartão, Pix ou boleto'), ('Confirmação', 'Pedido feito')]
    out = []
    for i, (t, s) in enumerate(names):
        st = ' data-done' if i < cur else (' aria-current="step"' if i == cur else '')
        sr = ' <span class="sr-only">(concluída)</span>' if i < cur else (' <span class="sr-only">(etapa atual)</span>' if i == cur else '')
        out.append(f'<li{st}><span class="steps__marker" aria-hidden="true">{i+1}</span><div><p class="steps__title">{t}{sr}</p><p class="steps__text">{s}</p></div></li>')
    return '<ol class="steps" id="co-steps" aria-label="Etapas da compra">' + ''.join(out) + '</ol>'

CO_ADDR = ('<form class="card stack" id="co-addr" data-ds-validate data-ds-soft data-ds-demo data-ds-success="" novalidate aria-labelledby="co-a-t">'
  '<div class="row-head" style="margin:0"><h2 id="co-a-t" style="margin:0">Para onde enviamos?</h2><button type="button" class="btn btn--secondary" data-ds-fill>Preencher com exemplo</button></div>'
  '<div class="form-grid">'
  + fld('co-nome', 'Nome completo (obrigatório)', 'type="text" autocomplete="name" required data-example="Maria Souza"')
  + fld('co-email', 'E-mail (obrigatório)', 'type="email" autocomplete="email" required data-example="maria.souza@exemplo.com" data-error="Digite um e-mail como nome@exemplo.com."', 'Para mandar o andamento do pedido.')
  + '</div>'
  '<div class="cep"><div class="field"><label for="co-cep">CEP (obrigatório)</label><input id="co-cep" name="co-cep" type="text" inputmode="numeric" autocomplete="postal-code" maxlength="9" required data-example="01310-100" pattern="[0-9]{5}-?[0-9]{3}" data-error="Digite o CEP com 8 números." aria-describedby="co-cep-msg"></div>'
  '<a class="text-link" href="https://buscacepinter.correios.com.br/" target="_blank" rel="noopener" style="align-self:end;min-height:44px;display:inline-flex;align-items:center">Não sei meu CEP<span class="sr-only"> (abre o site dos Correios em nova aba)</span></a></div>'
  '<p class="co-addr-msg" id="co-cep-msg" role="status"></p>'
  '<div class="form-grid">'
  + fld('co-rua', 'Rua (obrigatório)', 'type="text" autocomplete="address-line1" required data-example="Avenida Paulista"', cls='span-all')
  + fld('co-num', 'Número (obrigatório)', 'type="text" inputmode="numeric" autocomplete="off" required data-example="1000"')
  + fld('co-comp', 'Complemento', 'type="text" autocomplete="address-line2"', 'Apartamento, bloco, referência.')
  + fld('co-bairro', 'Bairro (obrigatório)', 'type="text" autocomplete="address-level3" required data-example="Bela Vista"')
  + fld('co-cidade', 'Cidade (obrigatório)', 'type="text" autocomplete="address-level2" required data-example="São Paulo"')
  + '<div class="field"><label for="co-uf">Estado (obrigatório)</label><div class="select-wrap"><select id="co-uf" name="co-uf" autocomplete="address-level1" required data-example="SP"><option value="">Escolha</option>' + ''.join(f'<option>{u}</option>' for u in UFS) + '</select></div></div>'
  '</div>'
  '<fieldset class="co-ship" id="co-ship"><legend>Como você quer receber?</legend><p class="m-note" id="co-ship-empty">Digite o CEP para ver os prazos e valores.</p></fieldset>'
  '<button class="btn btn--cta" type="submit">Continuar para o pagamento</button></form>')

CO_PAY = ('<section class="card stack m-panel" id="co-pay" aria-labelledby="co-p-t" hidden>'
  '<div class="row-head" style="margin:0"><h2 id="co-p-t" style="margin:0" tabindex="-1">Como você quer pagar?</h2><button class="btn btn--secondary" type="button" id="co-edit">Alterar entrega</button></div>'
  '<p class="m-note" id="co-dest"></p>'
  '<div class="tabs" data-ds-tabs><div class="tabs__list" role="tablist" aria-label="Forma de pagamento">'
  '<button class="tabs__tab" role="tab" id="pay-t1" aria-controls="pay-p1" aria-selected="true" type="button">Cartão de crédito</button>'
  '<button class="tabs__tab" role="tab" id="pay-t2" aria-controls="pay-p2" aria-selected="false" tabindex="-1" type="button">Pix</button>'
  '<button class="tabs__tab" role="tab" id="pay-t3" aria-controls="pay-p3" aria-selected="false" tabindex="-1" type="button">Boleto</button></div>'
  # cartão
  '<div class="tabs__panel" role="tabpanel" id="pay-p1" aria-labelledby="pay-t1" tabindex="0"><form class="stack" id="co-card" data-ds-validate data-ds-soft data-ds-demo data-ds-success="" novalidate><button type="button" class="btn btn--secondary" data-ds-fill>Preencher com exemplo</button>'
  + fld('cc-num', 'Número do cartão (obrigatório)', 'type="text" inputmode="numeric" autocomplete="cc-number" required data-example="4111 1111 1111 1111" pattern="[0-9 ]{13,23}" data-error="Digite de 13 a 19 números."')
  + fld('cc-nome', 'Nome impresso no cartão (obrigatório)', 'type="text" autocomplete="cc-name" required data-example="MARIA SOUZA"')
  + '<div class="form-grid">' + fld('cc-val', 'Validade (obrigatório)', 'type="text" inputmode="numeric" autocomplete="cc-exp" required data-example="08/29" placeholder="MM/AA" pattern="(0[1-9]|1[0-2])/?[0-9]{2}" data-error="Use mês e ano, ex.: 08/29."')
  + fld('cc-cvv', 'Código de segurança (obrigatório)', 'type="text" inputmode="numeric" autocomplete="cc-csc" required data-example="123" pattern="[0-9]{3,4}" data-error="Digite os 3 ou 4 números do verso do cartão."', 'Os 3 números no verso do cartão.') + '</div>'
  '<div class="field"><label for="cc-parc">Parcelas</label><div class="select-wrap"><select id="cc-parc"></select></div><p class="field-help">Sem juros em todas as parcelas.</p></div>'
  '<button class="btn btn--cta" type="submit" id="cc-go">Pagar</button></form></div>'
  # pix
  '<div class="tabs__panel" role="tabpanel" id="pay-p2" aria-labelledby="pay-t2" tabindex="0" hidden><div class="stack" id="pix-a">'
  '<p style="margin:0">Pague com Pix e ganhe <strong>5% de desconto</strong>. A confirmação sai na hora.</p><p class="price" style="margin:0;font-size:1.5rem" id="pix-total"></p>'
  '<button class="btn btn--cta" type="button" id="pix-gen">Gerar código Pix</button></div>'
  '<div class="co-pix m-panel" id="pix-b" hidden><h3 style="margin:0" tabindex="-1" id="pix-h">Escaneie o QR code ou copie o código</h3>'
  '<div class="co-qr" id="pix-qr"></div>'
  '<ol style="margin:0;padding-left:1.25rem"><li>Abra o app do seu banco e entre na área Pix.</li><li>Escolha pagar com QR code ou Pix copia e cola.</li><li>Confira o valor e confirme.</li></ol>'
  '<figure class="code" style="width:100%;margin:0"><figcaption class="code__bar"><span>Pix copia e cola</span><button class="icon-btn" type="button" aria-label="Copiar código Pix" data-ds-copy="#pix-code">' + ico('copy', 20) + '</button></figcaption><pre style="white-space:pre-wrap;word-break:break-all"><code id="pix-code"></code></pre></figure>'
  '<p class="m-note" id="pix-timer" aria-live="off"></p>'
  '<button class="btn btn--cta" type="button" id="pix-ok">Já fiz o Pix</button><p class="co-wait" id="pix-wait" role="status"></p></div></div>'
  # boleto
  '<div class="tabs__panel" role="tabpanel" id="pay-p3" aria-labelledby="pay-t3" tabindex="0" hidden><div class="stack">'
  '<p style="margin:0">O boleto vence em 3 dias úteis. O pedido é enviado depois que o banco confirma o pagamento, em até 2 dias úteis.</p>'
  '<button class="btn btn--cta" type="button" id="bol-go">Gerar boleto e concluir</button></div></div>'
  '</div></section>')

CO_OK = ('<section class="co-ok m-panel" id="co-ok" hidden aria-labelledby="ok-t" data-ds-celebrate>'
  '<div class="co-ok__head"><span class="m-done__ico">' + ico('check', 40) + '</span><h1 id="ok-t" tabindex="-1">Pedido confirmado!</h1>'
  '<p class="co-ok__num" id="ok-num"></p><p id="ok-lead"></p></div>'
  '<div class="co-eta"><p class="m-note" id="ok-eta-l">Previsão de entrega</p><p class="co-eta__date" id="ok-eta"></p><p class="m-note" id="ok-eta-s"></p></div>'
  '<div class="card stack"><h2 style="margin:0">Acompanhe o seu pedido</h2><ol class="co-track" id="ok-track"></ol></div>'
  '<div class="card stack" id="ok-boleto" hidden><h2 style="margin:0">Seu boleto</h2><figure class="code" style="margin:0"><figcaption class="code__bar"><span>Linha digitável</span><button class="icon-btn" type="button" aria-label="Copiar linha digitável" data-ds-copy="#bol-code">' + ico('copy', 20) + '</button></figcaption><pre style="white-space:pre-wrap;word-break:break-all"><code id="bol-code"></code></pre></figure></div>'
  '<div class="cluster"><a class="btn btn--primary" href="template-ecommerce.html">Continuar comprando</a><a class="btn btn--secondary" href="#" id="ok-print">Imprimir comprovante</a></div></section>')

CO_JS = (r'''(function(){var C=__CAT__;''' + SHIP_JS + r'''
function $(i){return document.getElementById(i)}
var q=new URLSearchParams(location.search),pid=q.get('p'),qtd=Math.max(1,Math.min(9,Number(q.get('q'))||1));
var itens=pid&&C[pid]?[{n:C[pid].name,q:qtd,v:Number(C[pid].price.replace(/[^\d,]/g,'').replace(',','.')),svg:C[pid].svg,tone:C[pid].tone}]:[{n:'Air fryer 5 L',q:1,v:279,svg:C['airfryer-5'].svg,tone:'peach'},{n:'Fone de ouvido sem fio',q:1,v:149,svg:C['fone-sem-fio'].svg,tone:'sky'}];
var sub=itens.reduce(function(s,i){return s+i.v*i.q},0),frete=null,ship=null;
function total(){return sub+(frete?frete.preco:0)}
function resumo(){var n=itens.reduce(function(s,i){return s+i.q},0);
 $('sum-items').innerHTML=itens.map(function(i){return '<li><span class="summary-items__media summary-items__media--'+i.tone+'">'+i.svg+'</span><div><p>'+i.n+'</p><p class="summary-items__qty">Quantidade: '+i.q+'</p></div><p class="price">'+brl(i.v*i.q)+'</p></li>'}).join('');
 $('sum-sub-l').textContent='Subtotal ('+n+(n===1?' item)':' itens)');$('sum-sub').textContent=brl(sub);
 $('sum-frete-l').textContent=frete?(frete.id==='loja'?'Retirada na loja':'Frete ('+frete.nome+')'):'Frete';$('sum-frete').textContent=frete?(frete.preco?brl(frete.preco):'Grátis'):'Calcule com o CEP';
 $('sum-total').textContent=brl(total());
 var p=$('cc-parc'),v=total(),h='';for(var k=1;k<=10;k++){if(k>1&&v/k<50)break;h+='<option value="'+k+'">'+k+'x de '+brl(v/k)+' sem juros</option>'}p.innerHTML=h;
 $('cc-go').textContent='Pagar '+brl(v);$('pix-total').textContent=brl(v*0.95)+' no Pix'}
function passo(n){var li=$('co-steps').children;for(var i=0;i<li.length;i++){li[i].removeAttribute('data-done');li[i].removeAttribute('aria-current');var t=li[i].querySelector('.steps__title'),s=t.querySelector('.sr-only');if(s)s.remove();
 if(i<n){li[i].setAttribute('data-done','');t.insertAdjacentHTML('beforeend',' <span class="sr-only">(concluída)</span>')}else if(i===n){li[i].setAttribute('aria-current','step');t.insertAdjacentHTML('beforeend',' <span class="sr-only">(etapa atual)</span>')}}}
function fretes(cep){var f=$('co-ship'),o=opcoes(cep);
 f.innerHTML='<legend>Como você quer receber?</legend>'+o.map(function(x,i){var s=x.id==='loja'?'Pronto em até 2 horas, sem custo':'Chega até '+dataCurta(x.data)+' ('+x.prazo+(x.prazo===1?' dia útil)':' dias úteis)');
  return '<label class="co-ship__opt"><input type="radio" name="frete" value="'+x.id+'"'+(i===0?' checked':'')+' required><span><strong>'+x.nome+'</strong><span>'+s+'</span></span><strong>'+(x.preco?brl(x.preco):'Grátis')+'</strong></label>'}).join('');
 ship=o;frete=o[0];resumo();
 [].forEach.call(f.querySelectorAll('input'),function(r){r.addEventListener('change',function(){frete=ship.filter(function(x){return x.id===r.value})[0];resumo()})})}
var cepEl=$('co-cep'),msg=$('co-cep-msg'),ult='';mascaraCep(cepEl);
function aoCep(){var c=soCep(cepEl.value);if(c.length!==8||c===ult)return;ult=c;fretes(c);msg.removeAttribute('data-state');msg.textContent='Buscando o endereço…';
 buscaCep(c,function(err,j){if(err==='nao'){msg.dataset.state='erro';msg.textContent='Não achamos esse CEP. Confira os números ou preencha o endereço abaixo.';return}
  if(err){msg.dataset.state='erro';msg.textContent='Não conseguimos buscar o endereço agora. Preencha abaixo, por favor.';return}
  $('co-rua').value=j.logradouro||'';$('co-bairro').value=j.bairro||'';$('co-cidade').value=j.localidade||'';$('co-uf').value=j.uf||'';
  ['co-rua','co-bairro','co-cidade','co-uf'].forEach(function(i){var e=$(i);if(e.value)e.dispatchEvent(new Event('input',{bubbles:true}))});
  msg.dataset.state='ok';msg.textContent='Endereço encontrado: '+[j.logradouro,j.bairro,j.localidade+'/'+j.uf].filter(Boolean).join(', ')+'. Falta só o número.';
  if(!j.logradouro)$('co-rua').focus();else $('co-num').focus()})}
cepEl.addEventListener('input',aoCep);cepEl.addEventListener('change',aoCep);
function mostra(id){['co-addr','co-pay','co-ok'].forEach(function(x){$(x).hidden=x!==id});$('co-side').hidden=$('co-head').hidden=(id==='co-ok');$('co-grid').classList.toggle('grid--2',id!=='co-ok')}
$('co-addr').addEventListener('ds:valid',function(){if(!frete){aoCep()}
 $('co-dest').textContent='Entregar para '+$('co-nome').value.split(' ')[0]+' em '+$('co-rua').value+', '+$('co-num').value+' - '+$('co-cidade').value+'/'+$('co-uf').value+' · '+(frete?frete.nome:'');
 mostra('co-pay');passo(1);$('co-p-t').focus();scrollTo(0,0)});
$('co-edit').addEventListener('click',function(){mostra('co-addr');passo(0);$('co-a-t').setAttribute('tabindex','-1');$('co-a-t').focus()});
var ccn=$('cc-num');ccn.addEventListener('input',function(){var v=ccn.value.replace(/\D/g,'').slice(0,19);ccn.value=v.replace(/(.{4})/g,'$1 ').trim()});
var ccv=$('cc-val');ccv.addEventListener('input',function(){var v=ccv.value.replace(/\D/g,'').slice(0,4);ccv.value=v.length>2?v.slice(0,2)+'/'+v.slice(2):v});
function pedido(){return String(Date.now()).slice(-8).replace(/(\d{4})(\d{4})/,'$1-$2')}
function concluir(forma){var num=pedido(),pago=forma!=='boleto',d=frete&&frete.id!=='loja'?uteis(frete.prazo+(pago?0:2)):null;
 $('ok-num').textContent='Pedido nº '+num;
 $('ok-lead').textContent=pago?'Pagamento aprovado. Agora é só esperar: avisamos '+$('co-email').value+' a cada etapa.':'Pague o boleto até o vencimento. Assim que o banco confirmar, separamos o seu pedido e avisamos '+$('co-email').value+'.';
 if(frete&&frete.id==='loja'){$('ok-eta-l').textContent='Retirada na loja';$('ok-eta').textContent=pago?'Pronto em até 2 horas':'Pronto 2 horas depois da confirmação';$('ok-eta-s').textContent='Leve um documento com foto e o número do pedido.'}
 else{$('ok-eta').textContent='Chega até '+dataCurta(d);$('ok-eta-s').textContent=frete.nome+' · '+$('co-rua').value+', '+$('co-num').value+' - '+$('co-cidade').value+'/'+$('co-uf').value}
 var et=[['Pedido recebido','Agora',1],[pago?'Pagamento aprovado':'Aguardando pagamento do boleto',pago?'Agora':'Até 2 dias úteis após o pagamento',pago?1:0],['Pedido em separação','Até 1 dia útil',0],[frete&&frete.id==='loja'?'Pronto para retirar':'Enviado pelos Correios','Você recebe o código de rastreio por e-mail',0],[frete&&frete.id==='loja'?'Retirado':'Entregue',d?dataCurta(d):'Na loja',0]];
 $('ok-track').innerHTML=et.map(function(e,i){return '<li'+(e[2]?' data-done':'')+'><span class="co-track__dot" aria-hidden="true">'+(e[2]?'✓':(i+1))+'</span><div><p class="co-track__t">'+e[0]+(e[2]?' <span class="sr-only">(feito)</span>':'')+'</p><p class="m-note">'+e[1]+'</p></div></li>'}).join('');
 if(forma==='boleto'){$('ok-boleto').hidden=false;var b='';for(var i=0;i<47;i++)b+=Math.floor(Math.random()*10);$('bol-code').textContent=b.replace(/^(\d{5})(\d{5})(\d{5})(\d{6})(\d{5})(\d{6})(\d)(\d{14})$/,'$1.$2 $3.$4 $5.$6 $7 $8')}
 try{sessionStorage.setItem('cart-n',0)}catch(e){}
 mostra('co-ok');passo(3);scrollTo(0,0);$('ok-t').focus()}
$('co-card').addEventListener('ds:valid',function(){var b=$('cc-go');b.disabled=true;b.innerHTML='<span class="m-spinner" aria-hidden="true"></span> Processando o pagamento…';setTimeout(function(){concluir('cartao')},1600)});
function qr(seed){var n=25,s='',r=seed;function rnd(){r=(r*9301+49297)%233280;return r/233280}function fin(x,y){s+='<rect x="'+x+'" y="'+y+'" width="7" height="7" fill="#111"/><rect x="'+(x+1)+'" y="'+(y+1)+'" width="5" height="5" fill="#fff"/><rect x="'+(x+2)+'" y="'+(y+2)+'" width="3" height="3" fill="#111"/>'}
 for(var y=0;y<n;y++)for(var x=0;x<n;x++){if((x<8&&y<8)||(x>16&&y<8)||(x<8&&y>16))continue;if(rnd()>.52)s+='<rect x="'+x+'" y="'+y+'" width="1" height="1" fill="#111"/>'}fin(0,0);fin(18,0);fin(0,18);
 return '<svg viewBox="0 0 25 25" role="img" aria-label="QR code do Pix" shape-rendering="crispEdges">'+s+'</svg>'}
var tm=null;$('pix-gen').addEventListener('click',function(){$('pix-a').hidden=true;$('pix-b').hidden=false;var seed=Date.now()%9999;$('pix-qr').innerHTML=qr(seed);
 $('pix-code').textContent='00020126580014br.gov.bcb.pix0136'+('a1b2c3d4-'+seed+'-4e5f-9a8b-7c6d5e4f3a2b').slice(0,36)+'5204000053039865406'+(total()*0.95).toFixed(2)+'5802BR5913VAREJO ONLINE6009SAO PAULO62070503***6304'+(seed%9000+1000);
 var fim=Date.now()+30*60000;clearInterval(tm);function tick(){var s=Math.max(0,Math.round((fim-Date.now())/1000));$('pix-timer').textContent='O código vale por '+Math.floor(s/60)+' min e '+('0'+s%60).slice(-2)+' s.'}tick();tm=setInterval(tick,1000);$('pix-h').focus()});
$('pix-ok').addEventListener('click',function(){var b=this;b.disabled=true;$('pix-wait').innerHTML='<span class="m-spinner" aria-hidden="true"></span> Confirmando o pagamento com o banco…';setTimeout(function(){clearInterval(tm);concluir('pix')},2000)});
$('bol-go').addEventListener('click',function(){var b=this;b.disabled=true;b.innerHTML='<span class="m-spinner" aria-hidden="true"></span> Gerando o boleto…';setTimeout(function(){concluir('boleto')},1200)});
$('ok-print').addEventListener('click',function(e){e.preventDefault();print()});
resumo();})();''')

CHECKOUT_BODY = (bmin_header('<a class="m-back" href="template-ecommerce-produto.html">' + ico('back') + 'Voltar à loja</a>')
  + '<main id="main" class="container" style="padding-block:var(--space-6) var(--space-8);display:grid;grid-template-columns:minmax(0,1fr);gap:var(--space-5)">'
  + '<div id="co-head" class="stack"><h1 style="margin:0">Finalizar compra</h1>' + steps3(0) + '</div>'
  + '<div class="grid grid--2" id="co-grid" style="align-items:start"><div style="display:grid;grid-template-columns:minmax(0,1fr);min-width:0;gap:var(--space-5)">' + CO_ADDR + CO_PAY + CO_OK + '</div>'
  + '<aside id="co-side" aria-labelledby="rs-t"><section class="card stack"><h2 id="rs-t" style="margin:0">Resumo do pedido</h2><ul class="summary-items" id="sum-items"></ul>'
  + '<dl class="summary"><div class="summary__row"><dt id="sum-sub-l">Subtotal</dt><dd class="price" id="sum-sub"></dd></div><div class="summary__row"><dt id="sum-frete-l">Frete</dt><dd class="price" id="sum-frete"></dd></div><div class="summary__row summary__total"><dt>Total</dt><dd class="price" id="sum-total"></dd></div></dl>'
  + '<p class="m-note" style="display:flex;gap:var(--space-2);align-items:center">' + ico('lock', 20) + 'Pagamento protegido e criptografado.</p></section></aside></div></main>'
  + bmin_footer() + '<script>' + CO_JS.replace('__CAT__', json.dumps(CAT, ensure_ascii=False)) + '</script>')
page('template-checkout', 'Finalizar compra', 'Entrega com CEP automático e prazo dos Correios, pagamento por cartão, Pix ou boleto e confirmação do pedido.', shell(CHECKOUT_BODY))

# Loja: carrinho leva ao checkout; produto ganha "Comprar agora" e cálculo de frete com CEP de verdade.
for _id in ('template-ecommerce', 'template-ecommerce-lista', 'template-ecommerce-produto'):
    P[_id]['body'] = P[_id]['body'].replace('<a href="#" id="cart-link"', '<a href="template-checkout.html" id="cart-link"')
_pb = P['template-ecommerce-produto']['body']
_pb = _pb.replace('<button class="btn btn--cta" type="submit">Adicionar ao carrinho</button></div>',
  '<button class="btn btn--secondary" type="submit">Adicionar ao carrinho</button></div><a class="btn btn--cta" id="buy-now" href="template-checkout.html" style="width:100%;justify-content:center">Comprar agora</a>')
_old_cep = _pb[_pb.index("$('cep-form').addEventListener"):_pb.index("function cart(n)")]
_new_cep = (SHIP_JS + r'''var ce=$('cep');mascaraCep(ce);
function buyNow(){$('buy-now').href='template-checkout.html?p='+id+'&q='+(Number(q.value)||1)}buyNow();q.addEventListener('change',buyNow);[].forEach.call(document.querySelectorAll('[data-q]'),function(b){b.addEventListener('click',buyNow)});
$('cep-form').addEventListener('submit',function(e){e.preventDefault();var v=soCep(ce.value),o=$('cep-out');if(v.length!==8){o.textContent='Digite um CEP com 8 números, por exemplo 01310-100.';return}
 var op=opcoes(v);function lista(onde){o.innerHTML=(onde?'<strong>Entrega em '+onde+'</strong><br>':'')+op.map(function(x){return x.id==='loja'?'Retirar na loja: pronto em até 2 horas, grátis':x.nome+': chega até '+dataCurta(x.data)+', '+brl(x.preco)}).join('<br>')}
 o.textContent='Calculando…';buscaCep(v,function(err,j){if(err==='nao'){o.textContent='Não achamos esse CEP. Confira os números.';return}lista(err?'':[j.logradouro,j.bairro,j.localidade+'/'+j.uf].filter(Boolean).join(', '))})});
''')
P['template-ecommerce-produto']['body'] = _pb.replace(_old_cep, _new_cep)

# ======================================================================
# BANCO DIGITAL: início, área Pix (transferência completa) e cartão
# Experiência de app de banco digital brasileiro: saldo no topo, atalhos redondos, blocos empilhados.
# ======================================================================
BK_HOME, BK_PIX, BK_CARD = 'template-dashboard.html', 'template-dashboard-pix.html', 'template-dashboard-cartao.html'
BK_JS = r'''
function $(i){return document.getElementById(i)}
function brl(v){return 'R$ '+v.toFixed(2).replace('.',',').replace(/\B(?=(\d{3})+(?!\d))/g,'.')}
function store(k,v){try{if(v===undefined){return JSON.parse(sessionStorage.getItem(k))}sessionStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
function saldo(v){if(v!==undefined)store('bk-saldo',v);var s=store('bk-saldo');return typeof s==='number'?s:4218.37}
function fatura(v){if(v!==undefined)store('bk-fatura',v);var s=store('bk-fatura');return typeof s==='number'?s:1284.90}
function ocultar(){var h=store('bk-hide')===true;[].forEach.call(document.querySelectorAll('[data-hidden]'),function(e){e.setAttribute('data-hidden',h)});var b=$('bk-eye');if(b){b.setAttribute('aria-pressed',h);b.setAttribute('aria-label',h?'Mostrar valores':'Ocultar valores');b.innerHTML=h?b.dataset.on:b.dataset.off}}
function money(id,v){var e=$(id);if(e)e.querySelector('.bk-v').textContent=brl(v)}
var eye=$('bk-eye');if(eye)eye.addEventListener('click',function(){store('bk-hide',!(store('bk-hide')===true));ocultar()});
'''
def bk_money(id, v, cls='bk-money', tag='p'):
    return f'<{tag} class="{cls}" id="{id}" data-hidden="false"><span class="bk-v">{v}</span><span class="bk-dots" aria-label="Valor oculto">••••••</span></{tag}>'
def bk_head(title, back=BK_HOME, back_label='Voltar para o início', back_id='bk-back'):
    return (f'<header class="bk-page-head"><div class="container bk-page-head__in"><a class="bk-round" style="background:var(--color-surface-muted);color:var(--color-text-default)" id="{back_id}" href="{back}" aria-label="{back_label}">' + ico('back') + f'</a><h1>{title}</h1></div></header>')
EYE_BTN = ('<button class="bk-round" type="button" id="bk-eye" aria-pressed="false" aria-label="Ocultar valores" data-off="' + ico('eye').replace('"', '&quot;') + '" data-on="' + ico('eyeoff').replace('"', '&quot;') + '">' + ico('eye') + '</button>')
TX = [('food','Mercado Bom Preço','Hoje · Débito','− R$ 186,40',False),('in_','Pix recebido de Carlos Lima','Ontem · Pix','+ R$ 350,00',True),('bus','Recarga do bilhete','Ontem · Débito','− R$ 50,00',False),
      ('bulb','Conta de luz','20 nov. · Boleto','− R$ 142,18',False),('in_','Salário','5 nov. · Transferência','+ R$ 5.200,00',True)]
def tx_li(t):
    i, n, d, v, inn = t
    return f'<li><span class="bk-tx__ico">{ico(i,22)}</span><div><p class="bk-tx__t">{n}</p><p class="bk-tx__d">{d}</p></div><p class="bk-tx__v{" bk-tx__v--in" if inn else ""}">{v}</p></li>'
SHORT = [('pix','Área Pix',BK_PIX),('bar','Pagar',BK_PIX+'#pagar'),('send','Transferir',BK_PIX+'#transferir'),('down','Depositar','#'),('loan','Pegar emprestado','#emprestimo'),('phone','Recarga de celular','#'),('coin','Cobrar',BK_PIX+'#cobrar'),('piggy','Caixinhas','#caixinhas')]
BK_HOME_BODY = ('<div class="bk grow"><header class="bk-top"><div class="container"><div class="bk-top__bar"><a class="bk-round bk-avatar" href="#"><span aria-hidden="true">MS</span><span class="sr-only">Meu perfil, Maria Souza</span></a><h1 class="bk-hello">Olá, Maria</h1>'
  '<div class="bk-top__icons">' + EYE_BTN + '<a class="bk-round" href="#" aria-label="Ajuda">' + ico('help') + '</a><a class="bk-round" href="#" aria-label="Convidar amigos">' + ico('mail') + '</a></div></div>'
  '</div></header>'
  '<main id="main" class="container bk-main"><div class="bk-cols"><div>'
  '<section class="bk-block" aria-labelledby="bk-conta"><a class="bk-row" href="#extrato"><h2 class="bk-row__t" id="bk-conta">Conta</h2>' + ico('chev') + '</a>' + bk_money('bk-saldo', 'R$ 4.218,37')
  + '<ul class="bk-short" aria-label="Atalhos">' + ''.join(f'<li><a href="{h}"><span class="bk-short__ico">{ico(i,26)}</span>{t}</a></li>' for i, t, h in SHORT) + '</ul>'
  '<a class="bk-pill" href="' + BK_CARD + '">' + ico('card', 22) + 'Meus cartões</a>'
  '<ul class="m-scroller" aria-label="Novidades para você" style="list-style:none;margin:0">'
  '<li><a class="bk-info" href="#emprestimo"><p>Você tem <strong>R$ 12.000,00</strong> disponíveis para empréstimo.</p></a></li>'
  '<li><a class="bk-info" href="#caixinhas"><p>Separe o dinheiro da viagem em uma <strong>Caixinha</strong> e veja render todo dia.</p></a></li>'
  '<li><a class="bk-info" href="' + BK_CARD + '"><p>Seu <strong>cartão virtual</strong> está pronto para compras on-line.</p></a></li></ul></section>'
  '<section class="bk-block" id="extrato" aria-labelledby="bk-hist"><div class="bk-row"><h2 class="bk-row__t" id="bk-hist">Histórico</h2></div><ul class="bk-tx" id="bk-tx">' + ''.join(tx_li(t) for t in TX) + '</ul></section>'
  '</div><div>'
  '<section class="bk-block" aria-labelledby="bk-cc"><a class="bk-row" href="' + BK_CARD + '"><h2 class="bk-row__t" id="bk-cc">Cartão de crédito</h2>' + ico('chev') + '</a>'
  '<p class="bk-sub">Fatura atual</p>' + bk_money('bk-fat', 'R$ 1.284,90')
  + '<div class="bk-bar" role="img" aria-label="Você usou 26% do limite"><span id="bk-limbar" style="width:26%"></span></div>'
  '<p class="bk-sub">Limite disponível de <strong class="bk-mask" id="bk-lim" data-hidden="false"><span class="bk-v">R$ 3.715,10</span><span class="bk-dots" aria-label="Valor oculto">••••</span></strong></p><p class="bk-sub">Fecha em 3 de dez. · Vence em 10 de dez.</p></section>'
  '<section class="bk-block" id="emprestimo" aria-labelledby="bk-emp"><a class="bk-row" href="#emprestimo"><h2 class="bk-row__t" id="bk-emp">Empréstimo</h2>' + ico('chev') + '</a><p class="bk-sub">Valor disponível de até</p><p class="bk-money" style="font-size:1.5rem">R$ 12.000,00</p><p class="bk-sub">Você vê as parcelas e o custo total antes de contratar.</p></section>'
  '<section class="bk-block" id="caixinhas" aria-labelledby="bk-cx"><a class="bk-row" href="#caixinhas"><h2 class="bk-row__t" id="bk-cx">Caixinhas e investimentos</h2>' + ico('chev') + '</a><p class="bk-sub">Total guardado</p>' + bk_money('bk-guard', 'R$ 8.540,00', 'bk-money" style="font-size:1.5rem')
  + '<p class="bk-sub">Reserva de emergência · Viagem de julho · Notebook novo</p></section>'
  '<section class="bk-block" aria-labelledby="bk-desc"><h2 class="bk-row__t" id="bk-desc">Descubra mais</h2><ul class="m-scroller" style="list-style:none;margin:0">'
  + ''.join(f'<li><a class="bk-disc" href="#"><span class="bk-disc__art" style="background:var(--color-tag-{c})">{illo(il)}</span><p>{t}</p></a></li>' for il, c, t in (('phone_lock','sky','Proteja o celular contra roubo'),('growth','mint','Comece a investir com R$ 1'),('plane','peach','Junte milhas nas compras do cartão')))
  + '</ul></section></div></div></main>' + bmin_footer() + '</div>'
  '<script>(function(){' + BK_JS + r'''money('bk-saldo',saldo());money('bk-fat',fatura());var lim=5000-fatura();money('bk-lim',lim);$('bk-limbar').style.width=Math.round(fatura()/50)+'%';$('bk-limbar').parentNode.setAttribute('aria-label','Você usou '+Math.round(fatura()/50)+'% do limite');
var ex=store('bk-tx')||[];if(ex.length){$('bk-tx').insertAdjacentHTML('afterbegin',ex.map(function(t){return '<li><span class="bk-tx__ico">'+document.querySelector('.bk-short a .m-ico').outerHTML+'</span><div><p class="bk-tx__t">'+t.n+'</p><p class="bk-tx__d">'+t.d+'</p></div><p class="bk-tx__v">− '+brl(t.v)+'</p></li>'}).join(''))}
ocultar();})();</script>''')
page('template-dashboard', 'Banco digital', 'App de banco digital: saldo que dá para esconder, atalhos, cartão, empréstimo, caixinhas e histórico.', shell(BK_HOME_BODY))

CONTATOS = [('Carlos Lima','CL','Banco Azul · Celular'),('Ana Paula Reis','AR','Banco Digital · CPF'),('Condomínio Jardim','CJ','Banco Verde · CNPJ'),('João Pereira','JP','Cooperativa · E-mail')]
PIX_TILES = [('send','Transferir','transferir'),('qr','Pagar com QR code','pagar'),('copy','Pix copia e cola','pagar'),('coin','Cobrar','cobrar'),('key','Minhas chaves','chaves'),('gauge','Meu limite Pix','limite')]
BK_PIX_BODY = ('<div class="bk grow">' + bk_head('Área Pix') + '<main id="main" class="container">'
  # 0: menu
  '<section class="bk-flow m-panel" id="px-0" aria-labelledby="px-0-t"><h2 id="px-0-t" tabindex="-1">O que você quer fazer?</h2>'
  '<p class="bk-sub">Saldo disponível: <strong class="bk-mask" id="px-saldo" data-hidden="false"><span class="bk-v">R$ 4.218,37</span><span class="bk-dots" aria-label="Valor oculto">••••</span></strong></p>'
  '<ul class="bk-grid">' + ''.join(f'<li><button class="bk-tile" type="button" data-go="{a}">{ico(i,28)}<span>{t}</span></button></li>' for i, t, a in PIX_TILES) + '</ul>'
  '<h3 style="margin:0">Transferir de novo</h3><ul class="bk-contacts">' + ''.join(f'<li><button type="button" data-contato="{n}"><span class="bk-ini" aria-hidden="true">{s}</span><span><strong>{n}</strong><span>{b}</span></span></button></li>' for n, s, b in CONTATOS) + '</ul>'
  '<p class="m-note" id="px-info" role="status"></p></section>'
  # 1: valor
  '<section class="bk-flow m-panel" id="px-1" aria-labelledby="px-1-t" hidden><h2 id="px-1-t" tabindex="-1">Qual é o valor da transferência?</h2>'
  '<p class="bk-sub">Saldo disponível em conta: <strong id="px-saldo2">R$ 4.218,37</strong></p>'
  '<form id="px-f1" class="stack" novalidate><label class="sr-only" for="px-valor">Valor em reais</label><div class="bk-amount"><span aria-hidden="true">R$</span><input id="px-valor" inputmode="numeric" autocomplete="off" placeholder="0,00" aria-describedby="px-e1" data-example="5000"></div>'
  '<p class="field-error" id="px-e1" role="alert"></p><button class="btn btn--cta" type="submit">Continuar</button></form></section>'
  # 2: para quem
  '<section class="bk-flow m-panel" id="px-2" aria-labelledby="px-2-t" hidden><h2 id="px-2-t" tabindex="-1">Para quem você quer transferir <span id="px-v2"></span>?</h2>'
  '<form id="px-f2" class="stack" novalidate><div class="field"><label for="px-chave">CPF, CNPJ, celular, e-mail ou chave aleatória</label><input id="px-chave" autocomplete="off" aria-describedby="px-e2" data-example="(11) 98765-4321"><p class="field-error" id="px-e2" role="alert"></p></div><button class="btn btn--cta" type="submit">Continuar</button></form>'
  '<h3 style="margin:0">Contatos</h3><ul class="bk-contacts">' + ''.join(f'<li><button type="button" data-para="{n}|{b}"><span class="bk-ini" aria-hidden="true">{s}</span><span><strong>{n}</strong><span>{b}</span></span></button></li>' for n, s, b in CONTATOS) + '</ul></section>'
  # 3: revisar
  '<section class="bk-flow m-panel" id="px-3" aria-labelledby="px-3-t" hidden><h2 id="px-3-t" tabindex="-1">Revise antes de transferir</h2>'
  '<p class="bk-money" id="px-v3"></p><dl class="m-kv"><dt>Para</dt><dd id="px-nome"></dd><dt>Instituição</dt><dd id="px-inst"></dd><dt>Chave</dt><dd id="px-k"></dd><dt>Quando</dt><dd>Agora</dd><dt>Tarifa</dt><dd>Grátis</dd></dl>'
  '<div class="field"><label for="px-msg">Mensagem para quem recebe (opcional)</label><input id="px-msg" maxlength="140" autocomplete="off"></div>'
  '<form id="px-f3" class="stack" novalidate><div class="field"><label for="px-senha">Senha de 4 números (obrigatório)</label><input id="px-senha" type="password" inputmode="numeric" maxlength="4" autocomplete="current-password" aria-describedby="px-senha-h px-e3" data-example="1234"><p class="field-help" id="px-senha-h">A mesma senha que você usa no app.</p><p class="field-error" id="px-e3" role="alert"></p></div>'
  '<button class="btn btn--cta" type="submit" id="px-go">Transferir</button></form></section>'
  # 4: comprovante
  '<section class="bk-flow m-panel" id="px-4" aria-labelledby="px-4-t" hidden data-ds-celebrate><div class="m-done"><span class="m-done__ico">' + ico('check', 40) + '</span><h2 id="px-4-t" tabindex="-1">Transferência feita</h2><p class="bk-money" id="px-v4"></p></div>'
  '<dl class="m-kv"><dt>Para</dt><dd id="px-nome4"></dd><dt>Data e hora</dt><dd id="px-data"></dd><dt>ID da transação</dt><dd id="px-id" style="word-break:break-all"></dd><dt>Novo saldo</dt><dd id="px-novo"></dd></dl>'
  '<div class="cluster"><button class="btn btn--primary" type="button" id="px-share">' + ico('share', 20) + ' Compartilhar comprovante</button><a class="btn btn--secondary" href="' + BK_HOME + '">Voltar para o início</a></div><p class="m-note" id="px-share-s" role="status"></p></section>'
  '</main>' + bmin_footer() + '</div>'
  '<script>(function(){' + BK_JS + r'''var passo=0,valor=0,para={nome:'',inst:'',chave:''};
function ir(n){passo=n;for(var i=0;i<5;i++)$('px-'+i).hidden=i!==n;var h=$('px-'+n+'-t');h.focus();scrollTo(0,0)}
money('px-saldo',saldo());$('px-saldo2').textContent=brl(saldo());ocultar();
$('bk-back').addEventListener('click',function(e){if(passo>0&&passo<4){e.preventDefault();ir(passo-1)}});
[].forEach.call(document.querySelectorAll('[data-go]'),function(b){b.addEventListener('click',function(){var g=b.dataset.go;if(g==='transferir'){ir(1);return}
 var m={pagar:'Aponte a câmera para o QR code ou cole o código Pix. Essa função usa a câmera do celular.',cobrar:'Crie um QR code com o valor que você quer receber e envie para quem vai pagar.',chaves:'Você tem 2 chaves: celular e e-mail. Elas servem para receber Pix sem passar dados da conta.',limite:'Seu limite Pix é de R$ 5.000,00 de dia e R$ 1.000,00 à noite (das 20h às 6h).'};$('px-info').textContent=m[g]})});
[].forEach.call(document.querySelectorAll('[data-contato]'),function(b){b.addEventListener('click',function(){var p=b.querySelector('span span').textContent.split(' · ');para={nome:b.dataset.contato,inst:p[0],chave:p[1]};ir(1)})});
var vi=$('px-valor');vi.addEventListener('input',function(){var d=vi.value.replace(/\D/g,'').replace(/^0+/,'').slice(0,9);while(d.length<3)d='0'+d;valor=Number(d)/100;vi.value=brl(valor).replace('R$ ','');$('px-e1').textContent=''});

$('px-f1').addEventListener('submit',function(e){e.preventDefault();if(valor<=0){$('px-e1').textContent='Digite um valor maior que zero.';vi.setAttribute('aria-invalid','true');vi.focus();this.dispatchEvent(new CustomEvent('ds:invalid',{bubbles:true}));return}if(valor>saldo()){$('px-e1').textContent='O valor passa do seu saldo de '+brl(saldo())+'.';vi.focus();return}
 $('px-v2').textContent=brl(valor);if(para.nome){rev()}else ir(2)});
function rev(){$('px-v3').textContent=brl(valor);$('px-nome').textContent=para.nome;$('px-inst').textContent=para.inst;$('px-k').textContent=para.chave;ir(3)}
$('px-f2').addEventListener('submit',function(e){e.preventDefault();var k=$('px-chave').value.trim();if(k.length<5){$('px-e2').textContent='Digite uma chave Pix válida, por exemplo um celular com DDD ou um e-mail.';$('px-chave').setAttribute('aria-invalid','true');$('px-chave').focus();this.dispatchEvent(new CustomEvent('ds:invalid',{bubbles:true}));return}$('px-e2').textContent='';para={nome:'Pessoa da chave '+k,inst:'Banco do destinatário',chave:k};rev()});
[].forEach.call(document.querySelectorAll('[data-para]'),function(b){b.addEventListener('click',function(){var p=b.dataset.para.split('|'),q=p[1].split(' · ');para={nome:p[0],inst:q[0],chave:q[1]};rev()})});
$('px-f3').addEventListener('submit',function(e){e.preventDefault();var s=$('px-senha').value;if(!/^\d{4}$/.test(s)){$('px-e3').textContent='Digite os 4 números da sua senha.';$('px-senha').setAttribute('aria-invalid','true');$('px-senha').focus();this.dispatchEvent(new CustomEvent('ds:invalid',{bubbles:true}));return}$('px-e3').textContent='';
 var b=$('px-go');b.disabled=true;b.innerHTML='<span class="m-spinner" aria-hidden="true"></span> Transferindo…';
 setTimeout(function(){var novo=saldo()-valor;saldo(novo);var tx=store('bk-tx')||[];tx.unshift({n:'Pix enviado para '+para.nome,d:'Agora · Pix',v:valor});store('bk-tx',tx.slice(0,5));
  var d=new Date();$('px-v4').textContent=brl(valor);$('px-nome4').textContent=para.nome;$('px-data').textContent=d.toLocaleDateString('pt-BR')+' às '+d.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
  $('px-id').textContent='E'+String(Date.now())+Math.random().toString(36).slice(2,12).toUpperCase();$('px-novo').textContent=brl(novo);b.disabled=false;b.textContent='Transferir';$('px-senha').value='';ir(4)},1400)});
$('px-share').addEventListener('click',function(){var t='Comprovante de Pix: '+$('px-v4').textContent+' para '+$('px-nome4').textContent+' em '+$('px-data').textContent+'. ID '+$('px-id').textContent;
 if(navigator.share){navigator.share({title:'Comprovante de Pix',text:t}).catch(function(){})}else if(navigator.clipboard){navigator.clipboard.writeText(t).then(function(){$('px-share-s').textContent='Comprovante copiado. Agora é só colar na conversa.'})}});
var h=location.hash.slice(1);if(h==='transferir')ir(1);else if(h){var b=document.querySelector('[data-go="'+h+'"]');if(b)b.click()}
})();</script>''')
page('template-dashboard-pix', 'Área Pix', 'Transferência por Pix em 4 passos: valor, para quem, revisão com senha e comprovante.', shell(BK_PIX_BODY))

FAT_ABERTA = [('shop','Loja de roupas','28 nov. · 2 de 3','R$ 119,90'),('food','Restaurante Sabor','27 nov.','R$ 86,50'),('bus','Aplicativo de transporte','26 nov.','R$ 23,70'),('phone','Assinatura de música','25 nov.','R$ 21,90'),('shop','Farmácia Saúde','22 nov.','R$ 64,32'),('food','Padaria Pão Quente','21 nov.','R$ 18,40')]
FAT_FECHADA = [('shop','Supermercado','30 out.','R$ 412,75'),('plane','Passagem aérea · 4 de 6','29 out.','R$ 198,00'),('bus','Combustível','25 out.','R$ 230,00')]
def fat_li(t):
    i, n, d, v = t
    i = i if i in I else 'send'
    return f'<li><span class="bk-tx__ico">{ico(i,22)}</span><div><p class="bk-tx__t">{n}</p><p class="bk-tx__d">{d}</p></div><p class="bk-tx__v">{v}</p></li>'
BK_CARD_BODY = ('<div class="bk grow">' + bk_head('Cartão de crédito') + '<main id="main" class="container" style="padding-block:var(--space-6) var(--space-8)"><div class="bk-cols"><div style="gap:var(--space-5)">'
  '<div class="bk-card" aria-label="Cartão de crédito final 4821"><p style="font-weight:800">{{marca}}</p><p class="bk-card__num" id="cc-num-v">•••• •••• •••• 4821</p><p style="display:flex;justify-content:space-between"><span>MARIA SOUZA</span><span id="cc-exp-v">••/••</span></p></div>'
  '<div class="cluster"><button class="btn btn--secondary" type="button" id="cc-show" aria-pressed="false">Ver dados do cartão virtual</button><button class="btn btn--secondary" type="button" id="cc-lock" aria-pressed="false">' + ico('lock', 20) + ' Bloquear cartão</button></div>'
  '<p class="m-note" id="cc-status" role="status"></p>'
  '<section class="bk-block" aria-labelledby="ft-t"><p class="bk-sub" id="ft-t">Fatura atual</p>' + bk_money('ft-v', 'R$ 1.284,90')
  + '<p class="bk-sub">Fecha em 3 de dez. · Vence em 10 de dez.</p><div class="bk-bar" role="img" id="ft-bar-l" aria-label="Você usou 26% do limite"><span id="ft-bar" style="width:26%"></span></div>'
  '<p class="bk-sub">Limite disponível de <strong id="ft-lim">R$ 3.715,10</strong> de R$ 5.000,00</p>'
  '<div class="cluster"><button class="btn btn--cta" type="button" id="ft-pay">Pagar fatura</button><a class="btn btn--secondary" href="#">Ajustar limite</a></div></section>'
  '<section class="bk-block m-panel" id="ft-flow" hidden aria-labelledby="ff-t"><h2 id="ff-t" tabindex="-1" style="margin:0">Pagar fatura</h2>'
  '<form id="ft-form" class="stack" novalidate><fieldset class="co-ship"><legend>Quanto você quer pagar?</legend>'
  '<label class="co-ship__opt"><input type="radio" name="ftv" value="total" checked><span><strong>Valor total</strong><span>Sem juros</span></span><strong id="ft-total-l">R$ 1.284,90</strong></label>'
  '<label class="co-ship__opt"><input type="radio" name="ftv" value="min"><span><strong>Pagamento mínimo</strong><span>O restante vai para a próxima fatura com juros</span></span><strong id="ft-min-l">R$ 192,74</strong></label></fieldset>'
  '<p class="bk-sub">Sai do saldo da conta: <strong id="ft-saldo">R$ 4.218,37</strong></p>'
  '<div class="field"><label for="ft-senha">Senha de 4 números (obrigatório)</label><input id="ft-senha" type="password" inputmode="numeric" maxlength="4" autocomplete="current-password" aria-describedby="ft-e" data-example="1234"><p class="field-error" id="ft-e" role="alert"></p></div>'
  '<div class="cluster"><button class="btn btn--cta" type="submit" id="ft-go">Pagar agora</button><button class="btn btn--secondary" type="button" id="ft-cancel">Cancelar</button></div></form></section>'
  '<section class="bk-block m-panel" id="ft-done" hidden aria-labelledby="fd-t" data-ds-celebrate><div class="m-done"><span class="m-done__ico">' + ico('check', 40) + '</span><h2 id="fd-t" tabindex="-1" style="margin:0">Fatura paga</h2><p id="fd-s" style="margin:0"></p></div><div class="cluster"><a class="btn btn--primary" href="' + BK_HOME + '">Voltar para o início</a></div></section>'
  '</div><div>'
  '<div class="tabs" data-ds-tabs><div class="tabs__list" role="tablist" aria-label="Faturas"><button class="tabs__tab" role="tab" id="fz-t1" aria-controls="fz-p1" aria-selected="true" type="button">Fatura atual</button><button class="tabs__tab" role="tab" id="fz-t2" aria-controls="fz-p2" aria-selected="false" tabindex="-1" type="button">Fatura de outubro</button></div>'
  '<div class="tabs__panel" role="tabpanel" id="fz-p1" aria-labelledby="fz-t1" tabindex="0"><ul class="bk-tx">' + ''.join(fat_li(t) for t in FAT_ABERTA) + '</ul></div>'
  '<div class="tabs__panel" role="tabpanel" id="fz-p2" aria-labelledby="fz-t2" tabindex="0" hidden><p class="bk-sub">Paga em 10 de nov. · R$ 840,75</p><ul class="bk-tx">' + ''.join(fat_li(t) for t in FAT_FECHADA) + '</ul></div></div>'
  '</div></div></main>' + bmin_footer() + '</div>'
  '<script>(function(){' + BK_JS + r'''function upd(){var f=fatura();money('ft-v',f);$('ft-lim').textContent=brl(5000-f);var p=Math.round(f/50);$('ft-bar').style.width=p+'%';$('ft-bar-l').setAttribute('aria-label','Você usou '+p+'% do limite');
 $('ft-total-l').textContent=brl(f);$('ft-min-l').textContent=brl(f*0.15);$('ft-saldo').textContent=brl(saldo());$('ft-pay').disabled=f<=0;if(f<=0)$('ft-pay').textContent='Fatura paga'}
upd();ocultar();
$('cc-show').addEventListener('click',function(){var on=this.getAttribute('aria-pressed')!=='true';this.setAttribute('aria-pressed',on);this.textContent=on?'Esconder dados do cartão virtual':'Ver dados do cartão virtual';
 $('cc-num-v').textContent=on?'5162 3048 7719 4821':'•••• •••• •••• 4821';$('cc-exp-v').textContent=on?'08/31 · CVV 274':'••/••'});
$('cc-lock').addEventListener('click',function(){var on=this.getAttribute('aria-pressed')!=='true';this.setAttribute('aria-pressed',on);this.lastChild.textContent=on?' Desbloquear cartão':' Bloquear cartão';
 $('cc-status').textContent=on?'Cartão bloqueado. Compras novas serão recusadas até você desbloquear.':'Cartão desbloqueado. Já pode usar normalmente.'});
$('ft-pay').addEventListener('click',function(){$('ft-flow').hidden=false;$('ft-done').hidden=true;$('ff-t').focus()});
$('ft-cancel').addEventListener('click',function(){$('ft-flow').hidden=true;$('ft-pay').focus()});
$('ft-form').addEventListener('submit',function(e){e.preventDefault();var s=$('ft-senha').value;if(!/^\d{4}$/.test(s)){$('ft-e').textContent='Digite os 4 números da sua senha.';$('ft-senha').setAttribute('aria-invalid','true');$('ft-senha').focus();this.dispatchEvent(new CustomEvent('ds:invalid',{bubbles:true}));return}
 var tot=this.ftv.value==='total',v=tot?fatura():fatura()*0.15;if(v>saldo()){$('ft-e').textContent='O saldo da conta não cobre esse valor.';return}$('ft-e').textContent='';
 var b=$('ft-go');b.disabled=true;b.innerHTML='<span class="m-spinner" aria-hidden="true"></span> Pagando…';
 setTimeout(function(){saldo(saldo()-v);fatura(fatura()-v);var tx=store('bk-tx')||[];tx.unshift({n:'Pagamento da fatura',d:'Agora · Conta',v:v});store('bk-tx',tx.slice(0,5));
  b.disabled=false;b.textContent='Pagar agora';$('ft-senha').value='';$('ft-flow').hidden=true;$('ft-done').hidden=false;$('fd-s').textContent='Você pagou '+brl(v)+'. O limite já foi liberado. Novo saldo da conta: '+brl(saldo())+'.';upd();$('fd-t').focus()},1300)});
})();</script>''')
page('template-dashboard-cartao', 'Cartão de crédito', 'Fatura, limite, cartão virtual, bloqueio e pagamento da fatura com senha.', shell(BK_CARD_BODY))

# ======================================================================
# SEGURADORA: landing de seguro de vida + cotador em 5 telas (mesma lógica do case de seguros do Érick:
# lista de cotações, dados mínimos, cobertura básica com total sempre visível, opcionais e comparação lado a lado)
# ======================================================================
COT = 'template-landing-cotacao.html'
page('template-landing', 'Seguro de vida', 'Landing de seguro de vida: proposta, coberturas, como funciona, o que não cobre, dúvidas e cotação.',
 shell(bhead(('Início','Coberturas','Como funciona','Dúvidas')) + main(
  promo('Seguro de vida que cabe na sua vida.', 'Você monta a proteção em poucos minutos, vê o valor desde a primeira tela e decide sem pressão.',
        f'<a class="btn btn--cta" href="{COT}">Fazer minha cotação</a><a class="btn btn--secondary" href="#coberturas">Ver coberturas</a>', 'heart', kicker='Seguro de vida')
  + '<div id="coberturas">' + sec('O que o seguro de vida cobre', tiles([
      ('heart','peach','Básica','Morte por qualquer causa','A família recebe o valor contratado para manter a vida que tem hoje.',False),
      ('clipboard','sky','Opcional','Doenças graves','Um valor na hora do diagnóstico, para focar no tratamento.',False),
      ('clinic','mint','Opcional','Diária por internação','Ajuda com as contas enquanto você está no hospital.',False),
      ('house','sun','Opcional','Invalidez por acidente','Proteção se um acidente impedir você de trabalhar.',False)])) + '</div>'
  + sec('Como funciona', howto([('Conte o básico','Nome, data de nascimento e sexo: só o que a lei exige para mostrar o primeiro valor.'),
      ('Monte a proteção','Escolha o valor e as coberturas. O total muda na hora, na sua frente.'),
      ('Compare e decida','Veja dois planos lado a lado, baixe o plano e gere a proposta quando quiser.')]), band=True)
  + sec('Números que importam', '<ul class="perks">' + ''.join(f'<li>{CHECK}<span><strong>{a}</strong> {b}</span></li>' for a, b in (('4 minutos','em média para cotar, do começo ao fim'),('1 tela','com tudo o que você escolheu, antes de assinar'),('7 dias','para desistir sem custo depois de contratar'),('24 horas','de atendimento por pessoas, todos os dias'))) + '</ul>')
  + sec('O que não está coberto', '<p style="margin:0 0 var(--space-5);max-width:60ch">Falar do que fica de fora evita surpresa na hora em que a família mais precisa.</p><ul class="perks">' + ''.join(f'<li>{I_NO}<span>{t}</span></li>' for t in ('Doenças que você já tinha e não informou','Acidentes em esportes de risco sem cobertura específica','Suicídio nos 2 primeiros anos de contrato, como manda a lei','Atos praticados de propósito para receber o seguro')) + '</ul>')
  + sec('Dúvidas frequentes', faq('faq-vida', [('Preciso fazer exame médico?','Para a maior parte dos valores, não. Você responde algumas perguntas sobre a sua saúde.'),
      ('Quem recebe o dinheiro?','As pessoas que você indicar. Se não indicar ninguém, segue o que a lei define para herdeiros.'),
      ('Posso mudar as coberturas depois?','Pode. Você aumenta, diminui ou cancela coberturas quando quiser.'),
      ('O valor sobe todo ano?','O valor é corrigido pela inflação uma vez por ano. Você é avisado antes.')]))
  + f'<div class="container" style="padding-block:var(--space-8)" id="simular"><section class="cta-banner" aria-labelledby="lp-cta"><h2 id="lp-cta">Veja quanto custa proteger quem você ama.</h2><p>Leva poucos minutos e você não precisa se cadastrar para ver o valor.</p><div class="cluster"><a class="btn btn--cta" href="{COT}">Fazer minha cotação</a></div></section></div>')
  + bfoot(('Coberturas','Cotação'), ('Central de ajuda','Ouvidoria'), 'Seguros', 'Atendimento')))

# Cotação: cópia fiel do protótipo do case de seguros do Érick (prototipo/prudential.html), com marca fictícia.
# Mesmas telas (menos a lista de clientes: aqui o próprio cliente preenche), mesmos campos, textos, produtos, regras e valores.
PQ_BACK = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>'
PQ_LOGO = '<svg class="pq-seal" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><circle cx="24" cy="24" r="22" fill="currentColor"/><path d="M14 31c4-9 7-14 10-14s6 5 10 14" fill="none" stroke="var(--pq-top)" stroke-width="3.5" stroke-linecap="round"/><circle cx="24" cy="13" r="3" fill="var(--pq-top)"/></svg>'
def pq_bar(where):
    return (f'<div class="pq-bar{" pq-bar--inline" if where != "m" else ""}" id="{where}-bar"><div><small>Valor total (IOF incluso)</small><strong id="{where}-total"{" aria-live=&quot;polite&quot;" if where == "m" else ""}></strong></div>'
            '<div class="pq-bar__btns"><button type="button" class="btn pq-ghost" data-act="download">Baixar plano</button><button type="button" class="btn btn--cta" data-act="proposal">Gerar proposta</button></div></div>').replace('&quot;', '"')
COT_BODY = ('<div class="pq grow">'
  '<header class="pq-top"><div class="pq-top__in"><a class="pq-brand" href="template-landing.html">' + PQ_LOGO + '<strong>Cotação {{marca}}</strong></a>'
  '<button type="button" class="pq-info" data-act="about" aria-haspopup="dialog" aria-label="Ajuda sobre a cotação">?</button></div></header>'
  '<div role="region" aria-label="Etapas da cotação"><ol class="pq-steps" id="pq-steps"><li class="cur" aria-current="step"><span class="n">1</span><span class="pq-long">Informações do cliente</span><span class="pq-short">Cliente</span></li>'
  '<li class="sep" aria-hidden="true"></li><li><span class="n">2</span><span class="pq-long">Criar plano</span><span class="pq-short">Plano</span></li></ol></div>'
  '<main id="main" class="pq-main">'
  # tela 1: dados do cliente
  '<section id="v1" aria-labelledby="t1"><div class="pq-head"><a class="pq-backbtn" href="template-landing.html" aria-label="Voltar">' + PQ_BACK + '</a><h1 id="t1" tabindex="-1">Dados do cliente</h1></div>'
  '<form id="f1" class="pq-form" novalidate>'
  '<div class="field"><label for="partner">Parceiro comercial *</label><div class="select-wrap"><select id="partner" required aria-describedby="partner-err"><option value="">Selecione</option><option value="A">Parceiro A</option><option value="B">Parceiro B</option><option value="C">Parceiro C</option></select></div><p class="field-error" id="partner-err" hidden></p></div>'
  '<div class="field"><label for="name">Nome *</label><input type="text" id="name" autocomplete="name" required aria-describedby="name-err"><p class="field-error" id="name-err" hidden></p></div>'
  '<div class="pq-grid2"><div class="field"><label for="dob">Data de nascimento *</label><input type="text" id="dob" inputmode="numeric" placeholder="DD/MM/AAAA" maxlength="10" autocomplete="bday" required aria-describedby="dob-err"><p class="field-error" id="dob-err" hidden></p></div>'
  '<div class="field"><label for="age">Idade</label><input type="text" id="age" readonly aria-live="polite" class="pq-ro"></div></div>'
  '<fieldset class="pq-fs" aria-describedby="sex-err"><legend>Sexo *</legend><div class="pq-radios"><label class="pq-rad"><input type="radio" name="sex" value="M">Masculino</label><label class="pq-rad"><input type="radio" name="sex" value="F">Feminino</label></div><p class="field-error" id="sex-err" hidden></p></fieldset>'
  '<div class="field"><label for="income">Renda mensal (opcional)</label><input type="text" id="income" inputmode="numeric" placeholder="R$ 0,00" autocomplete="off"></div>'
  '<p class="pq-hint">* Obrigatório por lei. Todo o resto é opcional. Os dados preenchidos são um exemplo, pode editar.</p>'
  '<div class="pq-alert" id="f1-alert" role="alert" hidden><p>Alguns campos precisam de ajuste. Você pode corrigir agora ou seguir com os dados de exemplo nesses campos e voltar depois em "Editar".</p><button type="button" class="btn btn--secondary" data-act="force">Seguir com dados de exemplo</button></div>'
  '<div class="pq-cta"><button type="submit" class="btn btn--primary">Salvar e continuar</button><span class="pq-hint">ou pressione Enter</span></div>'
  '</form></section>'
  # tela 2: plano (cobertura básica + opcionais)
  '<section id="v2" aria-labelledby="t2" hidden><div class="pq-head"><button type="button" class="pq-backbtn" data-act="edit" aria-label="Voltar">' + PQ_BACK + '</button></div>'
  '<div class="pq-sum"><span id="sum2"></span><button type="button" class="pq-link" data-act="edit">Editar</button></div>'
  '<div class="pq-grid2"><div class="field"><label for="pay">Pagamento (IOF incluso)</label><div class="select-wrap"><select id="pay"><option value="M">Mensal</option><option value="A">Anual (5% de desconto)</option></select></div></div>'
  '<div class="field pq-end"><button type="button" class="btn btn--secondary" data-act="compare">Comparar plano</button></div></div>'
  '<h1 id="t2" tabindex="-1">Cobertura básica</h1><div id="m-fields"></div>'
  '<h2>Coberturas opcionais</h2><ul class="pq-opts" id="m-opts"></ul>'
  '<p class="pq-hint">Percentuais ilustrativos. Em um produto real, só com dado medido e fonte.</p>' + pq_bar('m') + '</section>'
  # tela 3: comparar planos
  '<section id="v3" aria-labelledby="t3" hidden><div class="pq-head"><button type="button" class="pq-backbtn" data-act="back" aria-label="Voltar">' + PQ_BACK + '</button></div>'
  '<div class="pq-sum"><span id="sum3"></span><button type="button" class="pq-link" data-act="edit">Editar</button></div>'
  '<h1 id="t3" tabindex="-1">Comparar planos</h1><p class="pq-hint" id="paynote"></p><div class="pq-cmp">'
  + ''.join(f'<div class="pq-card"><h2>Plano {L}</h2><div id="c{L}-fields"></div><h3>Coberturas opcionais</h3><ul class="pq-opts pq-opts--sm" id="c{L}-opts"></ul>' + pq_bar('c' + L) + '</div>' for L in 'AB')
  + '</div><div class="pq-cta"><button type="button" class="btn btn--secondary" data-act="back">Voltar ao plano</button></div></section>'
  '</main>'
  '<dialog id="about" class="pq-dialog" aria-labelledby="about-t"><h2 id="about-t">Como funciona a cotação</h2><p>Primeiro você informa só o que a lei exige. Depois monta o plano e vê o valor total o tempo todo, com o IOF incluso.</p><p>Dá para comparar dois planos lado a lado, baixar o plano e gerar a proposta quando quiser. O que você digita fica só no seu navegador.</p><button type="button" class="btn btn--primary" data-act="closeabout">Entendi</button></dialog>'
  '<div id="toast" class="pq-toast" hidden></div><div id="status" class="sr-only" role="status" aria-live="polite"></div>'
  '</div>'
  '<script>' + r'''(function(){
var $=function(s,r){return (r||document).querySelector(s)};var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var BRL=new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'});var r2=function(n){return Math.round(n*100)/100};
var PRODUCTS={VI:{name:'Vida Inteira',rate:0.00055,lim:[50000,1000000],per:[['Pagamento por 20 anos',1],['Pagamento vitalício',0.85]],defPer:0},
 TP:{name:'Temporário',rate:0.00019,lim:[100000,420000],per:[['Temporário por 10 anos',0.7],['Temporário por 20 anos',1],['Temporário por 30 anos',1.35]],defPer:1}};
var OPTS=[['TP','Temporário',22,62],['TD','Temporário Decrescente',18.5,41],['MA','Morte Acidental',14.9,90],['DG','Doenças Graves',41,74],['RH','Renda Hospitalar',12.3,58]];
var PM={m:'P',cA:'P',cB:'Q'};
var mkP=function(){return {prod:'VI',per:0,cap:300000,opts:{MA:true,DG:true}}};var mkQ=function(){return {prod:'TP',per:1,cap:300000,opts:{MA:true}}};
var EX={partner:'A',name:'Cliente Exemplo',dob:'18/05/1985',sex:'M',income:''};
var st={view:1,pay:'M',client:JSON.parse(JSON.stringify(EX)),P:mkP(),Q:mkQ(),msg:{m:'',cA:'',cB:''}},toastTimer=null;
function say(t){$('#status').textContent='';setTimeout(function(){$('#status').textContent=t},30)}
function toast(t){var el=$('#toast');el.textContent='✓ '+t;el.hidden=false;say(t);clearTimeout(toastTimer);toastTimer=setTimeout(function(){el.hidden=true},6000)}
function parseDob(v){var m=/^(\d{2})\/(\d{2})\/(\d{4})$/.exec(v);if(!m)return null;var d=+m[1],mo=+m[2],y=+m[3];var dt=new Date(y,mo-1,d);if(dt.getFullYear()!==y||dt.getMonth()!==mo-1||dt.getDate()!==d)return null;return dt}
function ageOf(dt){var n=new Date();var a=n.getFullYear()-dt.getFullYear();var m=n.getMonth()-dt.getMonth();if(m<0||(m===0&&n.getDate()<dt.getDate()))a--;return a}
var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function burst(btn,kind){if(RM||!btn.animate)return;var r=btn.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,down=kind==='download';
 var cs=getComputedStyle(document.documentElement),c1=cs.getPropertyValue('--color-action-primary-default')||'#0b4ea2',c2=cs.getPropertyValue('--color-highlight-sun')||'#ffd100';
 var colors=down?[c1,'#7de2a6','#8fbbff']:[c2,'#7de2a6',c1,'#8fbbff','#ff8a3d'],n=down?28:36;
 for(var i=0;i<n;i++){var el=document.createElement('i');el.className='pq-fx';el.setAttribute('aria-hidden','true');var w=down?6+Math.random()*5:5+Math.random()*7,h=down?w:(Math.random()<.5?w:w*2.2);
  el.style.cssText='left:'+cx+'px;top:'+cy+'px;width:'+w+'px;height:'+h+'px;background:'+colors[i%colors.length]+';border-radius:'+(!down&&Math.random()<.4?'50%':'2px');document.body.appendChild(el);
  var a=down?Math.random()*Math.PI*2:(-Math.PI*(0.08+Math.random()*0.84)),d=(down?70:100)+Math.random()*(down?150:190),dx=Math.cos(a)*d,dy=Math.sin(a)*d,rot=(Math.random()-.5)*720;
  var an=el.animate([{transform:'translate(-50%,-50%) scale(.3)',opacity:1},{transform:'translate(calc(-50% + '+dx+'px),calc(-50% + '+dy+'px)) rotate('+(rot/2)+'deg) scale(1)',opacity:1,offset:.45},{transform:'translate(calc(-50% + '+dx*1.12+'px),calc(-50% + '+(dy+150)+'px)) rotate('+rot+'deg) scale(.9)',opacity:0}],{duration:900+Math.random()*600,easing:'cubic-bezier(.2,.7,.3,1)',fill:'forwards'});
  an.onfinish=(function(e){return function(){e.remove()}})(el)}}
function clampPlan(p){var l=PRODUCTS[p.prod].lim;if(p.cap<l[0]||p.cap>l[1]){p.cap=Math.min(l[1],Math.max(l[0],p.cap));return 'Valor ajustado para ficar dentro do limite permitido, entre '+BRL.format(l[0])+' e '+BRL.format(l[1])+'.'}return ''}
function calc(p){var PR=PRODUCTS[p.prod];var basic=r2(p.cap*PR.rate*PR.per[p.per][1]);var opt=0;OPTS.forEach(function(o){if(p.opts[o[0]])opt+=o[2]});var month=r2(basic+opt);var A=st.pay==='A';return {basicShown:A?r2(basic*12*0.95):basic,total:A?r2(month*12*0.95):month}}
function selectHTML(id,label,opts,val,pref,key){return '<div class="field"><label for="'+id+'">'+label+'</label><div class="select-wrap"><select id="'+id+'" data-pref="'+pref+'" data-k="'+key+'">'+opts.map(function(o){return '<option value="'+o[0]+'"'+(String(o[0])===String(val)?' selected':'')+'>'+o[1]+'</option>'}).join('')+'</select></div></div>'}
function fieldsHTML(pref){var p=st[PM[pref]],PR=PRODUCTS[p.prod];
 return selectHTML(pref+'-prod','Cobertura básica',Object.keys(PRODUCTS).map(function(c){return [c,PRODUCTS[c].name]}),p.prod,pref,'prod')+selectHTML(pref+'-per','Vigência',PR.per.map(function(x,i){return [i,x[0]]}),p.per,pref,'per')+
 '<div class="pq-capro"><div class="field"><label for="'+pref+'-cap">Capital segurado</label><input type="text" id="'+pref+'-cap" inputmode="numeric" autocomplete="off" data-pref="'+pref+'" data-k="cap" value="'+BRL.format(p.cap)+'" aria-describedby="'+pref+'-hint"></div><div class="pq-readout"><span id="'+pref+'-basic-label"></span><strong id="'+pref+'-basic"></strong></div></div>'+
 '<p class="pq-hint" id="'+pref+'-hint">Entre '+BRL.format(PR.lim[0])+' e '+BRL.format(PR.lim[1])+'.</p><div class="pq-banner" id="'+pref+'-banner" role="status"'+(st.msg[pref]?'':' hidden')+'>'+st.msg[pref]+'</div>'}
function renderFields(pref,focusId){$('#'+pref+'-fields').innerHTML=fieldsHTML(pref);if(focusId){var e=document.getElementById(focusId);if(e)e.focus()}}
function renderAll(focusId){['m','cA','cB'].forEach(function(p){renderFields(p,focusId&&focusId.indexOf(p+'-')===0?focusId:null)});updateOutputs()}
function optsHTML(pref){var p=st[PM[pref]];return OPTS.map(function(o){return '<li><label class="pq-opt"><input type="checkbox" id="'+pref+'-o-'+o[0]+'" data-o="'+o[0]+'" data-pref="'+pref+'"'+(p.opts[o[0]]?' checked':'')+'><span class="pq-otext"><strong>'+o[1]+'</strong><span class="pq-tag">'+o[3]+'% dos clientes contratam</span></span><span class="pq-oprice">+ '+BRL.format(o[2])+' por mês</span></label></li>'}).join('')}
function renderOptsAll(){['m','cA','cB'].forEach(function(p){$('#'+p+'-opts').innerHTML=optsHTML(p)})}
function updateOutputs(){var lab=st.pay==='A'?'Anual':'Mensal';
 [['m','P'],['cA','P'],['cB','Q']].forEach(function(x){var c=calc(st[x[1]]);var a=$('#'+x[0]+'-basic'),b=$('#'+x[0]+'-basic-label');if(a)a.textContent=BRL.format(c.basicShown);if(b)b.textContent=lab});
 $('#m-total').textContent=BRL.format(calc(st.P).total);$('#cA-total').textContent=BRL.format(calc(st.P).total);$('#cB-total').textContent=BRL.format(calc(st.Q).total);
 $('#paynote').textContent='Valores '+(st.pay==='A'?'anuais':'mensais')+', IOF incluso. Você pode editar as coberturas opcionais de cada plano.'}
function renderSummary(){var c=st.client;var a=parseDob(c.dob);var t=c.name+' · '+c.dob+' · '+(a?ageOf(a)+' anos':'')+' · '+(c.sex==='M'?'Masculino':'Feminino');$('#sum2').textContent=t;$('#sum3').textContent=t}
function show(n){st.view=n;['v1','v2','v3'].forEach(function(id,i){$('#'+id).hidden=i+1!==n});var step=n===1?1:2;
 $$('#pq-steps li').forEach(function(li){var num=li.querySelector('.n');if(!num)return;var i=+num.textContent;li.classList.toggle('cur',i===step);li.classList.toggle('done',i<step);if(i===step)li.setAttribute('aria-current','step');else li.removeAttribute('aria-current')});
 if(n>1){renderSummary();updateOutputs()}var h=$('#v'+n+' h1');if(h)h.focus({preventScroll:true});window.scrollTo(0,0);say(n===1?'Dados do cliente':n===2?'Cobertura básica':'Comparar planos')}
function setErr(id,msg){var e=$('#'+id+'-err');e.textContent=msg||'';e.hidden=!msg;var f=$('#'+id);if(id==='sex')$$('input[name=sex]').forEach(function(r){if(msg)r.setAttribute('aria-invalid','true');else r.removeAttribute('aria-invalid')});if(f){if(msg)f.setAttribute('aria-invalid','true');else f.removeAttribute('aria-invalid')}}
function loadClient(){var c=st.client;$('#partner').value=c.partner;$('#name').value=c.name;$('#dob').value=c.dob;$('#income').value=c.income;$$('input[name=sex]').forEach(function(r){r.checked=r.value===c.sex});updateAge()}
function updateAge(){var d=parseDob($('#dob').value);$('#age').value=d&&ageOf(d)>=0?ageOf(d)+' anos':''}
function validate(){var ok=true,first=null;function bad(id,msg){setErr(id,msg);ok=false;if(!first)first=id}
 ['partner','name','dob','sex'].forEach(function(i){setErr(i,'')});
 if(!$('#partner').value)bad('partner','Escolha o parceiro comercial.');if($('#name').value.trim().length<3)bad('name','Informe o nome do cliente.');
 var d=parseDob($('#dob').value);if(!d)bad('dob','Informe uma data válida, como 18/05/1985.');else{var a=ageOf(d);if(a<18||a>75)bad('dob','A cotação vale para pessoas de 18 a 75 anos.')}
 if(!$('input[name=sex]:checked'))bad('sex','Escolha uma opção.');return {ok:ok,first:first}}
function save(force){var r=validate();
 if(!r.ok&&!force){$('#f1-alert').hidden=false;say('Corrija os campos destacados ou siga com os dados de exemplo.');var t=r.first==='sex'?$('input[name=sex]'):$('#'+r.first);if(t)t.focus();return}
 var sx=$('input[name=sex]:checked'),d=parseDob($('#dob').value),okAge=d&&ageOf(d)>=18&&ageOf(d)<=75;
 st.client={partner:$('#partner').value||EX.partner,name:$('#name').value.trim().length>=3?$('#name').value.trim():EX.name,dob:okAge?$('#dob').value:EX.dob,sex:sx?sx.value:EX.sex,income:$('#income').value};
 if(force){['partner','name','dob','sex'].forEach(function(i){setErr(i,'')});loadClient()}$('#f1-alert').hidden=true;show(2)}
$('#dob').addEventListener('input',function(e){var v=e.target.value.replace(/\D/g,'').slice(0,8);var o=v;if(v.length>4)o=v.slice(0,2)+'/'+v.slice(2,4)+'/'+v.slice(4);else if(v.length>2)o=v.slice(0,2)+'/'+v.slice(2);e.target.value=o;updateAge()});
$('#income').addEventListener('input',function(e){var v=e.target.value.replace(/\D/g,'');e.target.value=v?'R$ '+v.replace(/\B(?=(\d{3})+(?!\d))/g,'.'):''});
$('#f1').addEventListener('submit',function(e){e.preventDefault();save(false)});
function baixar(){var c=st.client,P=st.P,PR=PRODUCTS[P.prod],l=['Plano de seguro de vida','Cliente: '+c.name+' · '+c.dob,'','Cobertura básica: '+PR.name+' · '+PR.per[P.per][0],'Capital segurado: '+BRL.format(P.cap),'Coberturas opcionais: '+(OPTS.filter(function(o){return P.opts[o[0]]}).map(function(o){return o[1]}).join(', ')||'nenhuma'),'Valor total (IOF incluso): '+BRL.format(calc(P).total)+(st.pay==='A'?' por ano':' por mês')].join('\n');
 var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([l],{type:'text/plain;charset=utf-8'}));a.download='plano-seguro-de-vida.txt';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500)}
var app=$('.pq');
app.addEventListener('change',function(e){var t=e.target;
 if(t.id==='pay'){st.pay=t.value;updateOutputs();return}
 if(t.dataset&&t.dataset.o){var key=PM[t.dataset.pref];st[key].opts[t.dataset.o]=t.checked;$$('input[data-o="'+t.dataset.o+'"]').forEach(function(i){if(PM[i.dataset.pref]===key)i.checked=t.checked});updateOutputs();return}
 if(t.dataset&&t.dataset.k){var pref=t.dataset.pref,p=st[PM[pref]];
  if(t.dataset.k==='prod'){p.prod=t.value;p.per=PRODUCTS[p.prod].defPer;var m=clampPlan(p);st.msg={m:'',cA:'',cB:''};st.msg[pref]=m;renderAll(pref+'-prod');if(m)say(m);return}
  if(t.dataset.k==='per'){p.per=+t.value;updateOutputs();return}
  if(t.dataset.k==='cap'){var m2=clampPlan(p);t.value=BRL.format(p.cap);st.msg[pref]=m2;var b=$('#'+pref+'-banner');b.textContent=m2;b.hidden=!m2;if(m2)say(m2);$$('input[data-k=cap]').forEach(function(i){if(PM[i.dataset.pref]===PM[pref]&&i!==t)i.value=BRL.format(p.cap)});updateOutputs()}}});
app.addEventListener('input',function(e){var t=e.target;if(t.dataset&&t.dataset.k==='cap'){var v=t.value.replace(/\D/g,'');var p=st[PM[t.dataset.pref]];p.cap=v?+v:0;t.value=v?'R$ '+v.replace(/\B(?=(\d{3})+(?!\d))/g,'.'):'';updateOutputs()}
 if(t.closest&&t.closest('#f1')&&t.getAttribute('aria-invalid')){var id=t.name==='sex'?'sex':t.id;setErr(id,'')}});
app.addEventListener('click',function(e){var b=e.target.closest('[data-act]');if(!b)return;var a=b.dataset.act;
 if(a==='edit'){loadClient();show(1)}else if(a==='compare'){st.msg={m:st.msg.m,cA:'',cB:''};renderAll();renderOptsAll();show(3)}else if(a==='back'){renderAll();show(2)}
 else if(a==='force'){save(true)}else if(a==='about'){$('#about').showModal()}else if(a==='closeabout'){$('#about').close()}
 else if(a==='download'){burst(b,'download');baixar();toast('Plano baixado.')}else if(a==='proposal'){burst(b,'proposal');toast('Proposta gerada! O link para assinar vai para o e-mail e o celular do cliente.')}});
$('#about').addEventListener('click',function(e){if(e.target===this)this.close()});
loadClient();renderOptsAll();renderAll();show(1);$('#t1').blur();
})();''' + '</script>')
page('template-landing-cotacao', 'Cotação de seguro', 'Cotação em 3 telas, igual ao case de seguros: dados mínimos exigidos por lei, plano com valor total sempre visível e comparação de dois planos.', shell(COT_BODY))


# ======================================================================
# BLOG (portal de saúde): artigo completo + página inicial do blog
# Mostra o que um blog profissional precisa: índice, progresso de leitura, tabela, destaques, FAQ, autoria, compartilhar, relacionados.
# ======================================================================
BLOG, ART = 'template-article-blog.html', 'template-article.html'
SECS = [('tipos','Os tipos de plano'),('cobertura','O que cada cobertura inclui'),('rede','Rede credenciada'),('carencia','Carência'),('copart','Coparticipação'),('reajuste','Reajuste'),('checklist','Checklist antes de assinar'),('duvidas','Dúvidas frequentes')]
CHK = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m5 12 5 5 9-10"/></svg>'
SHARE = ('<div class="bl-share" aria-label="Compartilhar"><a class="btn btn--secondary" href="https://wa.me/?text=Como%20escolher%20um%20plano%20de%20sa%C3%BAde" target="_blank" rel="noopener">WhatsApp<span class="sr-only"> (abre em nova aba)</span></a>'
         '<a class="btn btn--secondary" href="https://www.linkedin.com/sharing/share-offsite/" target="_blank" rel="noopener">LinkedIn<span class="sr-only"> (abre em nova aba)</span></a>'
         '<button class="btn btn--secondary" type="button" data-copylink>Copiar link</button></div>')
ART_BODY = (bhead(('Início','Planos','Prevenção','Alimentação','Saúde mental'), 1).replace('<li><a href="#" aria-current="page">Início</a></li>', f'<li><a href="{BLOG}">Início</a></li>').replace('<li><a href="#">Planos</a></li>', f'<li><a href="{BLOG}?c=planos" aria-current="page">Planos</a></li>')
  + '<div class="bl-progress" id="bl-progress" aria-hidden="true"></div><main id="main">'
  + '<header class="bl-hero"><div class="container"><div class="bl-hero__in">' + crumbs(f'<a href="{BLOG}">Blog</a>', f'<a href="{BLOG}?c=planos">Planos</a>', '<span aria-current="page">Como escolher um plano de saúde</span>')
  + f'<a class="bl-cat" href="{BLOG}?c=planos">Planos de saúde</a><h1>Como escolher um plano de saúde sem cair em armadilhas</h1>'
  '<p class="bl-hero__lead">Tipos de plano, carência, coparticipação e reajuste explicados sem juridiquês, com um checklist para usar antes de assinar.</p>'
  '<div class="bl-meta"><div class="bl-author"><span class="avatar avatar--sun" aria-hidden="true">RM</span><p style="margin:0"><strong>Dra. Renata Moura</strong><br>Médica de família</p></div>'
  '<p style="margin:0"><time datetime="2026-11-17">17 de novembro de 2026</time> · 9 min de leitura</p></div>' + SHARE + '</div></div></header>'
  '<div class="container bl-layout"><nav class="bl-toc" aria-labelledby="toc-t"><h2 id="toc-t">Neste artigo</h2><ol>' + ''.join(f'<li><a href="#{i}">{t}</a></li>' for i, t in SECS) + '</ol></nav>'
  '<article class="bl-body">'
  '<p>Escolher um plano de saúde parece uma decisão de preço, mas o que pesa no dia a dia é outra coisa: se o seu médico atende pelo plano, quanto tempo você espera para usar e quanto a mensalidade sobe todo ano. Este guia passa por cada ponto na ordem em que eles costumam aparecer.</p>'
  '<figure><div class="bl-feat__art">' + illo('clinic') + '</div><figcaption>O plano certo é o que funciona perto de você, não o mais barato da tabela.</figcaption></figure>'
  '<h2 id="tipos">Os tipos de plano</h2><p>No Brasil, os planos se dividem pela forma de contratação. Ela muda o preço, as regras de reajuste e quem pode cancelar o contrato.</p>'
  '<div class="bl-table-wrap" tabindex="0" role="region" aria-label="Tabela: formas de contratação"><table class="bl-table"><caption>Formas de contratação</caption><thead><tr><th scope="col">Tipo</th><th scope="col">Quem contrata</th><th scope="col">Reajuste</th><th scope="col">Bom para</th></tr></thead><tbody>'
  '<tr><th scope="row">Individual ou familiar</th><td>Você, direto com a operadora</td><td>Teto definido pela ANS todo ano</td><td>Quem quer mais estabilidade</td></tr>'
  '<tr><th scope="row">Coletivo por adesão</th><td>Por meio de sindicato ou associação</td><td>Negociado, sem teto da ANS</td><td>Profissionais com entidade de classe</td></tr>'
  '<tr><th scope="row">Empresarial</th><td>A empresa, para quem trabalha nela</td><td>Negociado pela empresa</td><td>Empregados e sócios (inclusive MEI)</td></tr></tbody></table></div>'
  '<h2 id="cobertura">O que cada cobertura inclui</h2><ul><li><strong>Ambulatorial:</strong> consultas, exames e terapias, sem internação.</li><li><strong>Hospitalar:</strong> internação, cirurgias e UTI. Pode vir com ou sem obstetrícia.</li><li><strong>Referência:</strong> tudo junto, com quarto coletivo (enfermaria).</li><li><strong>Odontológico:</strong> costuma ser vendido à parte.</li></ul>'
  '<p>Todo plano precisa cobrir o rol de procedimentos da ANS para o segmento contratado. O que muda entre eles é a rede, o tipo de quarto e os extras.</p>'
  '<aside class="bl-box" aria-labelledby="bx1"><h3 id="bx1">Dica rápida</h3><p style="margin:0">Peça o contrato e o guia da rede antes de assinar. Se a operadora não envia, desconfie.</p></aside>'
  '<h2 id="rede">Rede credenciada</h2><p>É a lista de hospitais, laboratórios e médicos que atendem pelo plano. Confira três coisas: se o hospital mais perto da sua casa está na lista, se o pronto-socorro atende adultos e crianças e se os especialistas que você já usa estão nela.</p>'
  '<blockquote class="bl-quote"><p style="margin:0">“Plano bom é aquele que você consegue usar numa terça-feira à noite, perto de casa.”</p><footer>Dra. Renata Moura</footer></blockquote>'
  '<h2 id="carencia">Carência</h2><p>É o tempo entre assinar e poder usar cada serviço. A ANS define o prazo máximo que a operadora pode cobrar:</p>'
  '<div class="bl-table-wrap" tabindex="0" role="region" aria-label="Tabela: prazos de carência"><table class="bl-table"><caption>Prazos máximos de carência</caption><thead><tr><th scope="col">Situação</th><th scope="col">Prazo máximo</th></tr></thead><tbody>'
  '<tr><th scope="row">Urgência e emergência</th><td>24 horas</td></tr><tr><th scope="row">Parto a termo</th><td>300 dias</td></tr><tr><th scope="row">Demais casos (consultas, exames, internações)</th><td>180 dias</td></tr><tr><th scope="row">Doenças que você já tinha</th><td>Até 24 meses para procedimentos de alta complexidade ligados a elas</td></tr></tbody></table></div>'
  '<p>Se você já tem plano há algum tempo, pergunte sobre a <strong>portabilidade de carências</strong>: em muitos casos dá para trocar de plano sem cumprir os prazos de novo.</p>'
  '<h2 id="copart">Coparticipação</h2><p>Nos planos com coparticipação, a mensalidade é menor e você paga uma parte de cada consulta ou exame. Vale a pena para quem usa pouco. Para quem faz acompanhamento frequente, a conta costuma virar.</p>'
  '<div class="alert alert--info" role="note"><div class="alert__body"><p class="alert__title">Faça a conta do seu ano</p><p class="alert__text">Some as consultas e exames que você fez nos últimos 12 meses e multiplique pelo valor da coparticipação. Compare com a diferença de mensalidade.</p></div></div>'
  '<h2 id="reajuste">Reajuste</h2><p>Há dois tipos. O <strong>anual</strong>, que corrige o preço uma vez por ano, e o <strong>por faixa etária</strong>, que acontece quando você muda de faixa de idade. A última faixa é aos 59 anos, e a lei impede aumentos por idade depois dos 60.</p>'
  '<h2 id="checklist">Checklist antes de assinar</h2><ul class="bl-checklist">' + ''.join(f'<li>{CHK}<span>{t}</span></li>' for t in ('O hospital e o pronto-socorro mais perto estão na rede.','Os médicos que você já usa atendem pelo plano.','Você sabe quais carências vai cumprir e quando acabam.','Entendeu se há coparticipação e quanto custa cada uso.','Sabe como funciona o reajuste do seu tipo de plano.','Recebeu o contrato e o guia da rede por escrito.')) + '</ul>'
  '<h2 id="duvidas">Dúvidas frequentes</h2>' + faq('faq-plano', [('Posso cancelar quando quiser?','No plano individual, sim, com aviso à operadora. Nos coletivos, siga as regras do contrato e da entidade ou empresa.'),
      ('O plano pode recusar quem tem doença?','Não. Ele pode aplicar a cobertura parcial temporária para aquela doença, por até 24 meses, mas não pode recusar a contratação.'),
      ('Como reclamar se o plano negar um atendimento?','Peça a negativa por escrito, fale com a ouvidoria da operadora e, se não resolver, registre uma reclamação na ANS.')])
  + '<div class="alert alert--info" role="note" style="margin-top:var(--space-6)"><div class="alert__body"><p class="alert__title">Este texto não substitui orientação profissional</p><p class="alert__text">Ele ajuda a comparar planos. Para casos específicos, converse com um corretor de sua confiança ou com a própria ANS.</p></div></div>'
  '<section class="done-note" data-ds-celebrate="view" aria-labelledby="fim-t">' + ico('check', 32) + '<h2 id="fim-t">Você chegou ao fim do artigo</h2><p>Agora você já sabe comparar planos. O próximo passo é ver quanto custa o seu.</p><a class="btn btn--primary" href="' + BLOG + '">Ler o próximo artigo</a></section>'
  '<div class="bl-bio"><span class="avatar avatar--sun" aria-hidden="true">RM</span><div><p><strong>Dra. Renata Moura</strong> é médica de família há 15 anos e escreve sobre como usar o sistema de saúde sem se perder. Atende em São Paulo.</p></div></div>'
  '<div style="margin-top:var(--space-5)">' + SHARE + '</div><p class="m-note" id="bl-copied" role="status"></p>'
  '</article></div>'
  '<section class="section section--band" aria-labelledby="rel-t"><div class="container"><div class="row-head"><h2 class="section-title" id="rel-t">Leia também</h2><a class="text-link" href="' + BLOG + '">Ver todos<span class="sr-only"> os artigos</span></a></div>' + tiles([
      ('clipboard','mint','Exames','Check-up: o que perguntar','Perguntas que ajudam a entender os resultados.',True),
      ('sleep','lilac','Saúde mental','Pequenos hábitos para dormir melhor','O que costuma ajudar e o que atrapalha o descanso.',True),
      ('water','sky','Prevenção','Água no calor, sem exagero','Sinais de que o corpo está pedindo água.',True)], cols=3) + '</div></section>'
  '<div class="container article-wrap"><div class="article-body">' + ex('comments').replace('Ótimo artigo, usei a ideia de tokens por intenção.','A tabela de carência me ajudou a entender por que não consegui marcar o exame. Obrigada!').replace('Funcionou muito bem para o nosso time também.','Usei o checklist para comparar dois planos da empresa.')
  + ex('newsletter').replace('Casos reais de design e IA.','Um texto por semana sobre cuidar da saúde e usar melhor o seu plano.') + '</div></div></main>'
  + bfoot(('Artigos','Sobre o portal'), ('Fale conosco','Política editorial'), 'Conteúdo', 'Contato')
  + '<script>(function(){' + r'''var bar=document.getElementById('bl-progress'),art=document.querySelector('.bl-body'),links=[].slice.call(document.querySelectorAll('.bl-toc a')),secs=links.map(function(a){return document.getElementById(a.getAttribute('href').slice(1))});
function onScroll(){var r=art.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight)));bar.style.transform='scaleX('+p+')';var cur=0;secs.forEach(function(s,i){if(s.getBoundingClientRect().top<innerHeight*0.3)cur=i});links.forEach(function(a,i){if(i===cur)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})}
addEventListener('scroll',onScroll,{passive:true});onScroll();
[].forEach.call(document.querySelectorAll('[data-copylink]'),function(b){b.addEventListener('click',function(){var s=document.getElementById('bl-copied');if(navigator.clipboard)navigator.clipboard.writeText(location.href).then(function(){s.textContent='Link copiado.'});else s.textContent=location.href})});
})();</script>''')
page('template-article', 'Artigo completo', 'Artigo longo com índice, progresso de leitura, tabelas, destaques, checklist, perguntas, autoria e compartilhamento.', shell(ART_BODY))

POSTS = [('planos','Planos','Como escolher um plano de saúde sem cair em armadilhas','Tipos de plano, carência, coparticipação e reajuste, sem juridiquês.','clinic','teal','9 min',ART),
         ('prevencao','Prevenção','Check-up: o que perguntar no consultório','Perguntas simples que ajudam a entender os resultados dos exames.','clipboard','mint','5 min','#'),
         ('saude-mental','Saúde mental','Pequenos hábitos para dormir melhor','O que costuma ajudar e o que atrapalha o descanso.','sleep','lilac','6 min','#'),
         ('prevencao','Prevenção','Água no calor, sem exagero','Sinais de que o corpo está pedindo água e quanto beber.','water','sky','4 min','#'),
         ('alimentacao','Alimentação','Marmita da semana em uma hora','Um jeito de cozinhar no domingo e comer bem até sexta.','growth','sun','7 min','#'),
         ('planos','Planos','Portabilidade: trocar de plano sem nova carência','Quem pode, quais documentos separar e quanto tempo leva.','house','peach','6 min','#'),
         ('saude-mental','Saúde mental','Quando procurar ajuda para a ansiedade','Sinais de alerta e por onde começar, pelo SUS ou pelo plano.','heart','rose','8 min','#')]
CATS = [('todos','Todos'),('planos','Planos'),('prevencao','Prevenção'),('alimentacao','Alimentação'),('saude-mental','Saúde mental')]
def post_li(p):
    c, cn, t, d, il, tone, mins, href = p
    return (f'<li class="bl-post" data-cat="{c}"><div class="bl-post__art" style="background:var(--color-tag-{tone})">{illo(il)}</div><p class="bl-cat" style="background:var(--color-tag-{tone})">{cn}</p>'
            f'<h3><a href="{href}">{t}</a></h3><p>{d}</p><p class="bl-meta">{mins} de leitura</p></li>')
BLOG_BODY = (bhead(('Início','Planos','Prevenção','Alimentação','Saúde mental')).replace('<li><a href="#" aria-current="page">Início</a></li>', f'<li><a href="{BLOG}" aria-current="page">Início</a></li>')
  .replace('<li><a href="#">Planos</a></li>', f'<li><a href="{BLOG}?c=planos">Planos</a></li>').replace('<li><a href="#">Prevenção</a></li>', f'<li><a href="{BLOG}?c=prevencao">Prevenção</a></li>')
  .replace('<li><a href="#">Alimentação</a></li>', f'<li><a href="{BLOG}?c=alimentacao">Alimentação</a></li>').replace('<li><a href="#">Saúde mental</a></li>', f'<li><a href="{BLOG}?c=saude-mental">Saúde mental</a></li>')
  + '<main id="main"><section class="bl-hero"><div class="container"><div class="bl-feat"><div class="bl-feat__art">' + illo('clinic') + '</div><div class="stack">'
  + f'<p class="bl-cat">Em destaque · Planos de saúde</p><h1 class="sr-only">Blog do {{{{marca}}}}</h1><h2><a href="{ART}">Como escolher um plano de saúde sem cair em armadilhas</a></h2><p style="margin:0;font-size:1.1875rem">Tipos de plano, carência, coparticipação e reajuste explicados sem juridiquês, com um checklist para usar antes de assinar.</p>'
  '<p class="bl-meta">Dra. Renata Moura · 9 min de leitura</p><div class="cluster"><a class="btn btn--cta" href="' + ART + '">Ler o artigo</a></div></div></div></div></section>'
  '<section class="section"><div class="container"><div class="row-head"><h2 class="section-title" id="todos-t">Últimos artigos</h2></div>'
  '<ul class="bl-chips" aria-label="Filtrar por assunto">' + ''.join(f'<li><button type="button" data-f="{k}" aria-pressed="{"true" if k == "todos" else "false"}">{t}</button></li>' for k, t in CATS) + '</ul>'
  '<p class="sr-only" id="bl-count" role="status"></p><ul class="bl-posts" id="bl-posts">' + ''.join(post_li(p) for p in POSTS) + '</ul></div></section>'
  '<section class="section section--band" aria-labelledby="pop-t"><div class="container grid grid--2" style="align-items:start"><div><h2 class="section-title" id="pop-t">Mais lidos da semana</h2><ol class="bl-popular">'
  + ''.join(f'<li><a href="{p[7]}">{p[2]}</a></li>' for p in (POSTS[0], POSTS[6], POSTS[2], POSTS[5])) + '</ol></div>'
  + ex('newsletter').replace('Casos reais de design e IA.','Um texto por semana sobre cuidar da saúde e usar melhor o seu plano.') + '</div></section></main>'
  + bfoot(('Artigos','Sobre o portal'), ('Fale conosco','Política editorial'), 'Conteúdo', 'Contato')
  + '<script>(function(){' + r'''var bs=[].slice.call(document.querySelectorAll('[data-f]')),ps=[].slice.call(document.querySelectorAll('.bl-post')),N={todos:'Últimos artigos',planos:'Planos de saúde',prevencao:'Prevenção',alimentacao:'Alimentação','saude-mental':'Saúde mental'};
function f(k,anuncia){var n=0;bs.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.f===k)});ps.forEach(function(p){var ok=k==='todos'||p.dataset.cat===k;p.hidden=!ok;if(ok)n++});document.getElementById('todos-t').textContent=N[k]||N.todos;
 if(anuncia)document.getElementById('bl-count').textContent=n+(n===1?' artigo':' artigos');[].forEach.call(document.querySelectorAll('.site-nav__list a'),function(a){var h=a.getAttribute('href')||'';if((k==='todos'&&h.indexOf('?c=')<0)||h.indexOf('c='+k)>-1)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}
bs.forEach(function(b){b.addEventListener('click',function(){f(b.dataset.f,true)})});var c=new URLSearchParams(location.search).get('c');if(c&&N[c])f(c,false);
})();</script>''')
page('template-article-blog', 'Blog', 'Página inicial do blog com destaque, filtro por assunto, artigos, mais lidos e newsletter.', shell(BLOG_BODY))

# ======================================================================
# STREAMING: início com carrossel, top 10, gêneros, animações desenhadas, página do título com player e 404
# Fotos: Unsplash (licença livre), carregadas da internet. O pacote avisa para trocar antes de publicar.
# Se a foto não carregar, fica um degradê com o nome do título (nunca um buraco).
# ======================================================================
ST_HOME, ST_TIT, ST_ERR = 'template-streaming.html', 'template-streaming-titulo.html', 'template-streaming-erro.html'
ST_THEME = ''
ST_THEME_OLD = '<style>.st{--st-bg:#0d0d10;--st-bg-2:#18181d;--st-bg-3:#2a2a32;--st-text:#ffffff;--st-muted:#cfcfd6;--st-muted-2:#e6e6ec;--st-line:#3a3a44;--st-accent:#ffb52e;--st-on-accent:#1a1a1a;--st-control:#8a8a96;--st-black:#000000;--st-placeholder:#b9b9c3;--st-play-hover:#e4e4ea}</style>'
def U(pid, w=640): return f'https://images.unsplash.com/photo-{pid}?auto=format&fit=crop&w={w}&q=70'
# id, nome, foto (ou None = desenho), tipo, gêneros, ano, classificação, duração, sinopse, elenco, cores do degradê
T = [
 ('neblina','Neblina','1760772481955-dcb947cb2d3f','Série','Suspense',2026,'14','2 temporadas','Uma guarda-florestal some na serra durante a neblina mais densa em 40 anos. A irmã volta à cidade para procurar, e cada morador conta uma versão diferente.','Clara Nunes Vidal, Otávio Reis, Bia Castro',('#1d3b33','#0b1512')),
 ('raizes','Raízes Antigas','1760705186476-f99676a9d8c9','Documentário','Documentários',2025,'L','1h 32min','As árvores mais velhas da Mata Atlântica e as pessoas que dedicaram a vida a protegê-las.','Narração de Helena Prado',('#3d4d2a','#141a0e')),
 ('cume','Cume','1767486463574-6414a6d974dc','Filme','Ação e aventura',2026,'12','1h 58min','Dois irmãos que não se falam há dez anos precisam subir juntos a montanha onde perderam o pai.','Rafael Teles, Duda Martins, Jorge Ávila',('#2b3e57','#0e1520')),
 ('orion','Além de Órion','1462331940025-496dfbfc7564','Série','Ficção científica',2026,'14','1 temporada','Uma nave de pesquisa capta um sinal que repete a voz de uma tripulante morta. A missão muda de rumo.','Lia Fontes, Marcos Dantas, Yuki Tanaka',('#3a1f5c','#0d0717')),
 ('estrada','Estrada de Areia','1519209627486-391d19e1e510','Filme','Ação e aventura',2024,'16','2h 04min','Um motorista de aplicativo aceita uma corrida de 900 km pelo sertão sem saber o que leva no porta-malas.','Caio Brandão, Sofia Lins',('#7a3d16','#24110a')),
 ('retorno','Último Retorno','1600112218627-1a108bf83e1a','Filme','Suspense',2025,'14','1h 47min','Na volta para casa, uma família pega o desvio errado e encontra uma cidade que não está no mapa.','Paula Rocha, Igor Mendes',('#5e3b1c','#1c1209')),
 ('miragem','Miragem','1765211003784-a82564cb8d3d','Série','Ação e aventura',2025,'16','3 temporadas','Uma dupla de golpistas atravessa o deserto num carro antigo, fugindo de quem enganaram.','Nina Albuquerque, Téo Sampaio',('#8a5a2b','#2a1b0c')),
 ('lua','Lua de Asfalto','1764917538272-60eb743ea221','Filme','Romance',2026,'12','1h 41min','Dois desconhecidos dividem a carona numa estrada vazia e uma noite de conversas que muda os dois.','Lara Pinheiro, Diego Assis',('#24304a','#0a0e18')),
 ('poeira','Poeira','1762945050745-2d1c4235e0a7','Série','Ação e aventura',2024,'16','2 temporadas','Caminhoneiros do Centro-Oeste enfrentam uma rede de roubo de cargas que conhece cada rota.','Beto Siqueira, Rosa Amaral',('#7b4a1e','#22140a')),
 ('mare','Maré Alta','1759559585252-5b4531879bf5','Filme','Esportes',2025,'L','1h 36min','Uma surfista de 16 anos treina para o campeonato que pode mudar a vida da família de pescadores.','Iara Moreira, Zeca Barros',('#b05a2a','#2a140a')),
 ('arrebentacao','Arrebentação','1488289209768-16ceec3f0b22','Documentário','Documentários',2026,'L','58min','A força das ondas no litoral brasileiro e quem vive dela: pescadores, salva-vidas e cientistas.','Narração de Tom Valença',('#24506b','#0a1820')),
 ('chuva','Dias de Chuva','1761583031764-c854ce72cb3e','Série','Romance',2026,'12','1 temporada','Numa São Paulo que não para de chover, duas pessoas se cruzam todos os dias no mesmo ponto de ônibus.','Mel Duarte, Henrique Sá',('#2d3a4a','#0c1117')),
 ('neon','Néon','1764193875770-01a71e433cac','Série','Suspense',2025,'18','2 temporadas','Uma investigadora de crimes digitais segue a pista de um hacker pelas ruas molhadas do centro.','Jade Kim, Rodrigo Paz',('#4a1a5c','#12071a')),
 ('linha','Linha Noturna','1712323374006-b29d66576909','Filme','Suspense',2024,'16','1h 52min','O último trem da noite para em uma estação desativada. Ninguém do vagão consegue sair.','Akira Sato, Bruna Leal',('#5c1a2e','#1a070d')),
 ('seul','Seul às 3','1695249747530-57460a88ad80','Série','Romance',2026,'12','1 temporada','Uma brasileira que trabalha à noite em Seul conhece o dono da loja de conveniência da esquina.','Ana Ji, Min-ho Park',('#1a3a5c','#071220')),
 ('domingo','Domingo em Família','1761839258568-fd466a93f68b','Série','Comédia',2026,'L','4 temporadas','Todo domingo a família inteira se junta para o almoço. E todo domingo alguém tem uma notícia.','Dira Paes Lima, Fábio Jr. Souza, Nina Rios',('#8a4b1e','#24130a')),
 ('cafe','Café com a Vó','1758874959820-56eb362040e5','Filme','Comédia',2025,'L','1h 34min','Uma neta que não sabe cozinhar tem um mês para aprender as receitas da avó antes do concurso da cidade.','Lúcia Alves, Pietra Gomes',('#7a5530','#21160c')),
 ('tempero','Tempero','1758523421504-fa56813bf6ff','Filme','Romance',2024,'12','1h 39min','Um casal reabre o restaurante que fechou na pandemia e redescobre por que se apaixonou.','Gabi Lopes, André Mota',('#6b3a22','#1e100a')),
 ('cordada','Cordada','1526963057617-9bc28fd645e5','Documentário','Esportes',2025,'L','1h 21min','Cinco amigas tentam a primeira subida feminina brasileira de uma parede nos Andes.','Narração de Carol Fontes',('#3b5470','#0f1720')),
 ('final','Noite de Final','1762013315117-1c8005ad2b41','Filme','Esportes',2026,'10','1h 55min','O técnico de um time do interior tem 90 minutos para levar o clube à primeira divisão.','Wagner Cruz, Thaís Moura',('#1f4a2e','#08160d')),
 ('arquibancada','Arquibancada','1705593973313-75de7bf95b56','Série','Esportes',2025,'12','2 temporadas','Histórias de torcedores que fazem de tudo para não perder um jogo do time do coração.','Elenco de não atores',('#5c2a1a','#1a0b07')),
 ('prorrogacao','Prorrogação','1549333580-4cb2c5c8e421','Filme','Comédia',2024,'L','1h 37min','Um juiz de futebol aposentado volta a apitar no campeonato de várzea do bairro.','Toninho Ramos, Lia Brito',('#2a3a5c','#0a1018')),
 ('mata','O Que a Mata Esconde','1507149677524-254e3ebb240f','Filme','Suspense e terror',2025,'18','1h 44min','Um grupo de estudantes acampa numa trilha abandonada. Na primeira noite, um deles some.','Caio Neves, Luana Prates',('#1e2b22','#070b08')),
 ('cidade','Cidade Acesa','1767973419928-11ffdfe630a4','Série','Comédia',2026,'14','1 temporada','Três amigos tentam abrir um bar no centro com zero dinheiro e muita confiança.','Babu Lima, Tati Reis, Gui Franco',('#5c1a4a','#1a0714')),
 ('sessao','Sessão da Meia-Noite','1627133805103-ce2d34ccdd37','Filme','Suspense e terror',2024,'16','1h 29min','Um cinema de rua exibe um filme que ninguém lembra de ter programado. Quem assiste não volta igual.','Dora Vaz, Leo Chaves',('#5c1a1a','#1a0707')),
 ('luz','Velocidade da Luz','1770076215307-375ef4acc421','Filme','Ficção científica',2026,'12','1h 50min','Uma física brasileira descobre como mandar mensagens para o passado. Só pode mandar uma.','Marina Lobo, Hugo Faria',('#1a3a6b','#070f1e')),
 ('rosa','Rosa e Azul','1744107163280-5a4683877efe','Filme','Romance',2025,'12','1h 43min','Uma fotógrafa e um músico se encontram em todas as festas de fim de ano, por dez anos seguidos.','Sara Leme, Bento Rios',('#6b2a5c','#1e0b1a')),
 ('creditos','Os Créditos Finais','1707008441301-bc50ee81509c','Filme','Comédia',2024,'12','1h 38min','O projecionista do último cinema da cidade decide fazer o próprio filme antes de o prédio ser vendido.','Seu Jorge Lima, Nanda Costa Reis',('#3a2a1a','#120d08')),
 ('plateia','Plateia','1688678004647-945d5aaf91c1','Documentário','Documentários',2026,'L','1h 12min','O que acontece com o público durante um filme. Câmeras escondidas em salas de todo o Brasil.','Direção de Ana Muylaert Silva',('#2a2a3a','#0b0b12')),
 ('cortina','Cortina Vermelha','1514306191717-452ec28c7814','Série','Suspense',2026,'16','1 temporada','Um teatro centenário, uma estreia marcada e um ator principal que recebe ameaças pelo correio.','Eva Rocha, Paulo Gil',('#6b1a1a','#1e0707')),
 ('fotograma','Fotograma','1635868797256-e4817c6ecb73','Documentário','Documentários',2024,'L','1h 05min','A história do cinema brasileiro contada por quem guardou os rolos de filme em casa.','Narração de Zezé Motta Dias',('#4a3a1a','#141008')),
 # animações (desenhos feitos em código)
 ('pipa','A Pipa que Voou Longe',None,'Animação','Animação para a família',2026,'L','1h 24min','Uma pipa escapa da mão de um menino e atravessa o Brasil inteiro tentando voltar para casa.','Vozes de Lia Rocha e Duda Mar',('#ffb703','#fb8500')),
 ('tatu','Tatu e o Segredo da Toca',None,'Animação','Animação para a família',2025,'L','1h 18min','Um tatu medroso descobre que a toca da família esconde a entrada de um mundo subterrâneo.','Vozes de Rui Lopes e Bia Sol',('#8ecae6','#219ebc')),
 ('estrelas','Caçadores de Estrelas',None,'Animação','Animação para a família',2026,'L','1h 30min','Duas irmãs constroem um foguete de papelão para buscar a estrela cadente que caiu no quintal.','Vozes de Mel e Ana Lis',('#3a0ca3','#7209b7')),
 ('peixe','O Peixinho do Rio Doce',None,'Série','Animação para a família',2024,'L','3 temporadas','Um peixinho curioso faz amigos e resolve mistérios no rio onde vive.','Vozes de Téo Ramos',('#48cae4','#0077b6')),
 ('robo','Robô Jardineiro',None,'Animação','Animação para a família',2025,'L','1h 22min','Um robô de limpeza encontra uma semente e decide transformar a cidade cinza num jardim.','Vozes de Caio Prado',('#90be6d','#43aa8b')),
 ('dragao','Dragãozinho de Festa Junina',None,'Animação','Animação para a família',2026,'L','1h 15min','Um dragão pequeno que não solta fogo vira a atração da festa junina da vila.','Vozes de Joana Flor',('#f94144','#f3722c')),
 ('baleia','A Baleia e o Farol',None,'Animação','Animação para a família',2024,'L','1h 20min','Uma baleia perdida segue a luz de um farol e ganha a amizade do velho faroleiro.','Vozes de Seu Dito e Lua',('#023e8a','#0096c7')),
 ('gato','Gato de Bairro',None,'Série','Animação para a família',2025,'L','2 temporadas','As aventuras de um gato que conhece cada telhado e cada vizinho do bairro.','Vozes de Nando Reis Lima',('#e76f51','#f4a261')),
]
KEYS = ['id','nome','foto','tipo','genero','ano','idade','dur','sinopse','elenco','cor']
TD = {t[0]: dict(zip(KEYS, t)) for t in T}

_GN = 0
def art(tid):
    """Desenho em SVG (vetor, leve, troca de cor fácil). Cada animação tem uma cena própria."""
    global _GN
    _GN += 1; gid = f'g-{tid}-{_GN}'
    t = TD[tid]; a, b = t['cor']
    sky = f'<defs><linearGradient id="{gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{a}"/><stop offset="1" stop-color="{b}"/></linearGradient></defs><rect width="320" height="180" fill="url(#{gid})"/>'
    hills = '<path d="M0 140 Q80 110 160 135 T320 125 V180 H0z" fill="#2d6a4f"/><path d="M0 160 Q100 140 200 158 T320 150 V180 H0z" fill="#1b4332"/>'
    sc = {
     'pipa': '<circle cx="270" cy="40" r="18" fill="#fff3b0"/>' + hills + '<path d="M170 40 l22 22 -22 22 -22 -22z" fill="#e63946"/><path d="M170 40v44M148 62h44" stroke="#fff" stroke-width="2"/><path d="M170 84 q-10 20 -30 30 q-20 10 -40 35" fill="none" stroke="#fff" stroke-width="1.5" stroke-dasharray="3 3"/><circle cx="95" cy="150" r="7" fill="#ffd6a5"/><rect x="89" y="157" width="12" height="16" rx="4" fill="#457b9d"/>',
     'tatu': hills.replace('#2d6a4f', '#bc6c25').replace('#1b4332', '#7f4f24') + '<ellipse cx="160" cy="142" rx="38" ry="22" fill="#a68a64"/><path d="M132 135 q28 -25 56 0" fill="none" stroke="#7f5539" stroke-width="3"/><path d="M140 128 v14M152 123 v18M164 122 v20M176 125 v17" stroke="#7f5539" stroke-width="2"/><circle cx="196" cy="140" r="9" fill="#a68a64"/><circle cx="199" cy="138" r="2" fill="#1a1a1a"/><ellipse cx="60" cy="158" rx="26" ry="10" fill="#3d2b1f"/>',
     'estrelas': ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#fff"/>' for x, y, r in ((30,30,1.5),(80,50,1),(120,20,2),(200,40,1.2),(250,25,1.6),(290,60,1),(60,80,1))) + '<path d="M240 30 l60 -20" stroke="#ffd166" stroke-width="3" stroke-linecap="round"/><circle cx="240" cy="30" r="5" fill="#ffd166"/>' + hills.replace('#2d6a4f', '#240046').replace('#1b4332', '#10002b') + '<path d="M150 150 v-48 l12 -18 12 18 v48z" fill="#e9c46a"/><rect x="156" y="110" width="12" height="12" rx="6" fill="#8ecae6"/><path d="M150 150 l-8 10h48l-8 -10" fill="#e76f51"/>',
     'peixe': '<path d="M0 60 Q80 50 160 62 T320 58 V180 H0z" fill="#0096c7" opacity=".6"/>' + ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="none" stroke="#caf0f8" stroke-width="1.5"/>' for x, y, r in ((210,70,4),(220,55,3),(205,45,2))) + '<ellipse cx="170" cy="105" rx="34" ry="20" fill="#ffb703"/><path d="M136 105 l-22 -16 v32z" fill="#fb8500"/><circle cx="188" cy="100" r="5" fill="#fff"/><circle cx="189" cy="100" r="2.5" fill="#1a1a1a"/><path d="M0 165 q40 -20 80 0 t80 0 t80 0 t80 0 V180H0z" fill="#e9c46a"/><path d="M60 165 v-35 M66 165 q10 -25 0 -40" stroke="#2d6a4f" stroke-width="4" fill="none"/>',
     'robo': hills.replace('#2d6a4f', '#6c757d').replace('#1b4332', '#495057') + '<rect x="135" y="80" width="50" height="45" rx="8" fill="#adb5bd"/><rect x="145" y="92" width="30" height="14" rx="7" fill="#212529"/><circle cx="153" cy="99" r="3" fill="#90e0ef"/><circle cx="167" cy="99" r="3" fill="#90e0ef"/><path d="M160 80 v-12" stroke="#adb5bd" stroke-width="3"/><circle cx="160" cy="66" r="4" fill="#f94144"/><rect x="140" y="125" width="12" height="18" fill="#868e96"/><rect x="168" y="125" width="12" height="18" fill="#868e96"/><path d="M210 150 v-22" stroke="#40916c" stroke-width="3"/><circle cx="210" cy="124" r="8" fill="#f72585"/><circle cx="210" cy="124" r="3" fill="#ffd166"/>',
     'dragao': ''.join(f'<path d="M{x} 0 v{24 + (i % 2) * 10} l-8 10h16l-8 -10" fill="{c}" stroke="none"/>' for i, (x, c) in enumerate(((30,'#ffd166'),(80,'#06d6a0'),(130,'#118ab2'),(180,'#ef476f'),(230,'#ffd166'),(280,'#06d6a0')))) + '<path d="M0 22 Q160 50 320 22" stroke="#fff" fill="none"/>' + hills.replace('#2d6a4f', '#bc6c25').replace('#1b4332', '#99582a') + '<ellipse cx="160" cy="128" rx="30" ry="22" fill="#52b788"/><circle cx="190" cy="108" r="16" fill="#52b788"/><circle cx="196" cy="104" r="3" fill="#1a1a1a"/><path d="M150 108 l-12 -16 18 8z" fill="#2d6a4f"/><path d="M130 130 q-20 0 -26 -14" stroke="#52b788" stroke-width="7" fill="none" stroke-linecap="round"/>',
     'baleia': ''.join(f'<circle cx="{x}" cy="{y}" r="1.4" fill="#fff"/>' for x, y in ((40,20),(90,35),(150,15),(200,30),(260,18))) + '<path d="M250 100 v-60 h14 v60z" fill="#f1faee"/><path d="M250 55 h14 v8 h-14z" fill="#e63946"/><path d="M244 40 h26 l-13 -12z" fill="#e63946"/><path d="M264 46 l50 -16 v26z" fill="#ffd166" opacity=".55"/><path d="M0 100 Q160 90 320 100 V180 H0z" fill="#03045e"/><path d="M60 130 q40 -30 90 -5 q20 10 30 -8 l6 18 q-10 12 -36 12 q-60 4 -90 -17z" fill="#48cae4"/><circle cx="85" cy="125" r="2.5" fill="#03045e"/><path d="M110 108 q-4 -14 4 -20 M110 108 q8 -12 -2 -22" stroke="#caf0f8" stroke-width="2" fill="none"/>',
     'gato': '<circle cx="60" cy="40" r="16" fill="#fff3b0"/><path d="M0 120 h70 v-30 l20 -18 20 18 v30 h40 v-40 h60 v40 h40 v-24 l18 -16 18 16 v24 h34 V180 H0z" fill="#3d405b"/><path d="M0 132 H320" stroke="#81b29a" stroke-width="4"/>' + ''.join(f'<rect x="{x}" y="{y}" width="10" height="12" fill="#f2cc8f"/>' for x, y in ((82,98),(170,92),(190,92),(260,104))) + '<path d="M150 80 q-6 -10 0 -18 l4 8 8 0 4 -8 q6 8 0 18z" fill="#1a1a1a"/><ellipse cx="160" cy="88" rx="12" ry="9" fill="#1a1a1a"/><path d="M172 90 q14 -4 12 -16" stroke="#1a1a1a" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="155" cy="78" r="1.6" fill="#ffd166"/><circle cx="163" cy="78" r="1.6" fill="#ffd166"/>',
    }[tid]
    return f'<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false" style="width:100%;height:100%;display:block">{sky}{sc}</svg>'

def media(tid, w=640, eager=False):
    t = TD[tid]; a, b = t['cor']
    fb = f'<span class="st-fallback" style="background:linear-gradient(160deg,{a},{b})"></span>'
    if not t['foto']: return art(tid)
    return fb + f'<img src="{U(t["foto"], w)}" alt="" {"" if eager else "loading=&quot;lazy&quot; "}decoding="async" onerror="this.remove()">'.replace('&quot;', '"')

def meta_line(t):
    return f'<span class="st-badge st-badge--age" aria-label="Classificação {"livre" if t["idade"] == "L" else t["idade"] + " anos"}">{t["idade"]}</span><span>{t["ano"]}</span><span>{t["tipo"]}</span><span>{t["dur"]}</span>'

def card(tid, extra=''):
    t = TD[tid]
    return (f'<a class="st-card" href="{ST_TIT}?t={tid}" data-tipo="{t["tipo"]}">{media(tid)}{extra}'
            f'<span class="st-card__label"><span class="st-card__t">{t["nome"]}</span><span class="st-card__s">{t["tipo"]} · {t["genero"]}</span></span></a>')

def row(rid, title, ids, top=False, prog=None, new=False):
    lis = []
    for i, tid in enumerate(ids):
        ex_ = ''
        if prog: ex_ += f'<span class="st-card__prog" role="img" aria-label="Assistido {prog[i]}%"><span style="width:{prog[i]}%"></span></span>'
        if new: ex_ += '<span class="st-new">Novo</span>'
        if top:
            lis.append(f'<li><a class="st-rank" href="{ST_TIT}?t={tid}"><span class="sr-only">Número {i+1} no top 10: </span><span class="st-rank__n" aria-hidden="true">{i+1}</span><span class="st-card" style="aspect-ratio:2/3">{media(tid, 400)}<span class="st-card__label"><span class="st-card__t">{TD[tid]["nome"]}</span></span></span></a></li>')
        else:
            lis.append(f'<li>{card(tid, ex_)}</li>')
    nav = (f'<div class="st-row__nav"><button type="button" data-scroll="-1" aria-label="Voltar na lista {title}">{ico("left",22)}</button>'
           f'<button type="button" data-scroll="1" aria-label="Avançar na lista {title}">{ico("right",22)}</button></div>')
    return (f'<section class="st-row" id="{rid}" aria-labelledby="{rid}-t"><div class="container"><div class="st-row__head"><h2 id="{rid}-t">{title}</h2>{nav}</div>'
            f'<ul class="st-track{" st-top" if top else ""}">{"".join(lis)}</ul></div></section>')

def st_head(cur='inicio'):
    items = [('inicio','Início',ST_HOME),('series','Séries',ST_HOME + '?tipo=series'),('filmes','Filmes',ST_HOME + '?tipo=filmes'),('lista','Minha lista',ST_HOME + '#minha-lista')]
    lis = ''.join(f'<li><a href="{h}"{" aria-current=&quot;page&quot;" if k == cur else ""} data-nav="{k}">{t}</a></li>' for k, t, h in items).replace('&quot;', '"')
    return ('<header class="st-head"><div class="container"><div class="st-head__in"><a class="st-logo" href="' + ST_HOME + '">{{marca}}</a>'
      '<nav class="st-nav" aria-label="Principal"><ul>' + lis + '</ul></nav>'
      '<div class="st-tools"><form class="st-search" role="search" id="st-search" action="' + ST_HOME + '"><label class="sr-only" for="st-q">Buscar títulos</label><input id="st-q" name="q" type="search" placeholder="Títulos, gêneros, elenco" autocomplete="off"></form>'
      '<a class="st-icon" href="#" aria-label="Notificações">' + ico('bell') + '</a><a class="st-avatar" href="#"><span aria-hidden="true">M</span><span class="sr-only">Perfil de Maria</span></a></div></div>'
      '<nav aria-label="Seções"><ul class="st-tabs">' + lis + '</ul></nav></div></header>')
def st_foot():
    return ('<footer class="st-foot"><div class="container"><ul>' + ''.join(f'<li><a href="#">{x}</a></li>' for x in ('Central de ajuda','Planos e preços','Dispositivos','Termos de uso','Privacidade','Preferências de cookies','Acessibilidade','Fale conosco'))
      + '</ul><p>© 2026 {{marca}}. Legendas e audiodescrição em todos os títulos originais.</p></div></footer>')
PLAYER = ('<dialog class="st-player" id="st-player" aria-labelledby="st-player-t"><div class="st-player__bar"><p id="st-player-t">Assistindo</p>'
          '<button class="st-icon" type="button" id="st-close" aria-label="Fechar o player">' + ico('x') + '</button></div><div class="st-player__frame" id="st-frame"></div></dialog>')
ST_DATA = {k: {kk: v[kk] for kk in ('nome','tipo','genero','ano','idade','dur','sinopse','elenco')} | {'img': (U(v['foto'], 1600) if v['foto'] else ''), 'thumb': (U(v['foto'], 480) if v['foto'] else ''), 'cor': list(v['cor']), 'svg': ('' if v['foto'] else art(k))} for k, v in TD.items()}
ST_COMMON_JS = r'''
var D=__DATA__;function $(i){return document.getElementById(i)}
function lista(v){try{if(v){localStorage.setItem('st-lista',JSON.stringify(v));return v}return JSON.parse(localStorage.getItem('st-lista'))||[]}catch(e){return v||[]}}
function btnLista(b,id){function s(){var on=lista().indexOf(id)>-1;b.setAttribute('aria-pressed',on);b.querySelector('span').textContent=on?'Na minha lista':'Minha lista'}s();
 b.addEventListener('click',function(){var l=lista(),i=l.indexOf(id);if(i>-1)l.splice(i,1);else l.unshift(id);lista(l);s();if(window.renderLista)renderLista()})}
var dlg=$('st-player'),fr=$('st-frame'),volta=null;
function play(id){var t=D[id];volta=document.activeElement;$('st-player-t').textContent='Assistindo: '+t.nome;
 atual=id;prog=0;fr.innerHTML='<iframe id="st-yt" src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0&enablejsapi=1" title="Player: '+t.nome+'" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
 if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','')}
function fecha(){fr.innerHTML='';if(dlg.open)dlg.close();if(volta)volta.focus()}
var atual=null,prog=0,ids=Object.keys(D);
function proximo(id){var i=ids.indexOf(id);return ids[(i+1)%ids.length]}
function terminou(){if(!atual||!fr.querySelector('iframe'))return;var t=D[atual],n=proximo(atual),nx=D[n];
 fr.innerHTML='<section class="st-done" aria-labelledby="st-done-t"><h2 id="st-done-t" tabindex="-1">Você terminou '+t.nome+'</h2><p>Esperamos que tenha gostado. Quer continuar?</p><div class="cluster"><button class="st-btn st-btn--play" type="button" id="st-next">Assistir '+nx.nome+'</button><button class="st-btn st-btn--ghost" type="button" id="st-back">Voltar ao início</button></div></section>';
 $('st-next').addEventListener('click',function(){play(n)});$('st-back').addEventListener('click',fecha);$('st-done-t').focus();if(window.DS&&DS.celebrate)DS.celebrate(fr.firstChild)}
addEventListener('message',function(e){if(!/youtube/.test(e.origin))return;var d;try{d=JSON.parse(e.data)}catch(x){return}
 var st=d.event==='onStateChange'?d.info:(d.info&&d.info.playerState);if(d.info&&d.info.duration)prog=(d.info.currentTime||0)/d.info.duration;if(st===0)terminou()});
fr.addEventListener('load',function(){var f=$('st-yt');if(f)f.contentWindow.postMessage('{"event":"listening","id":1}','*')},true);
$('st-close').addEventListener('click',fecha);dlg.addEventListener('close',function(){fr.innerHTML='';if(volta)volta.focus()});dlg.addEventListener('click',function(e){if(e.target===dlg)fecha()});
[].forEach.call(document.querySelectorAll('[data-scroll]'),function(b){b.addEventListener('click',function(){var tr=b.closest('.st-row').querySelector('.st-track');tr.scrollBy({left:Number(b.dataset.scroll)*tr.clientWidth*0.9,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})})});
function cardHtml(id){var t=D[id],m=t.svg?t.svg:'<span class="st-fallback" style="background:linear-gradient(160deg,'+t.cor[0]+','+t.cor[1]+')"></span><img src="'+t.thumb+'" alt="" loading="lazy" onerror="this.remove()">';
 return '<a class="st-card" href="__TIT__?t='+id+'">'+m+'<span class="st-card__label"><span class="st-card__t">'+t.nome+'</span><span class="st-card__s">'+t.tipo+' · '+t.genero+'</span></span></a>'}
'''.replace('__TIT__', ST_TIT)

HERO = ['orion', 'neblina', 'mare', 'pipa', 'neon']
def slide(i, tid):
    t = TD[tid]
    bg = (f'<div class="st-bg">{media(tid, 1600, eager=(i == 0))}</div>')
    return (f'<div class="st-slide{" is-on" if i == 0 else ""}" id="sl-{i}" role="group" aria-roledescription="destaque" aria-label="{i+1} de {len(HERO)}: {t["nome"]}"{"" if i == 0 else " aria-hidden=&quot;true&quot;"}>'.replace('&quot;', '"')
      + bg + '<div class="st-scrim"></div><div class="container"><div class="st-hero__text">'
      f'<p class="st-kicker">{"Original {{marca}} · " if i in (0, 1, 4) else ""}{t["genero"]}</p>'
      f'<p class="st-title">{t["nome"]}</p><p class="st-meta">{meta_line(t)}</p><p class="st-syn">{t["sinopse"]}</p>'
      f'<div class="st-actions"><button class="st-btn st-btn--play" type="button" data-play="{tid}">{ic(I["play"])}Assistir<span class="sr-only"> {t["nome"]}</span></button>'
      f'<a class="st-btn st-btn--ghost" href="{ST_TIT}?t={tid}">{ico("help")}Mais informações<span class="sr-only"> sobre {t["nome"]}</span></a></div></div></div></div>')
ROWS = [
  ('em-alta', 'Em alta hoje', ['neblina','orion','mare','domingo','neon','cume','pipa','linha','chuva','final'], dict(top=True)),
  ('continuar', 'Continuar assistindo para Maria', ['seul','miragem','cafe','raizes','poeira'], dict(prog=[72,35,90,15,54])),
  ('lancamentos', 'Lançamentos', ['luz','cortina','cidade','estrelas','lua','arrebentacao','dragao','final'], dict(new=True)),
  ('acao', 'Ação e aventura', ['cume','estrada','miragem','poeira','retorno','luz','neblina']),
  ('comedia', 'Comédia', ['domingo','cafe','cidade','prorrogacao','creditos','gato']),
  ('suspense', 'Suspense e terror', ['neblina','neon','linha','mata','sessao','cortina','retorno']),
  ('scifi', 'Ficção científica', ['orion','luz','robo','estrelas','neon']),
  ('familia', 'Animação para a família', ['pipa','tatu','estrelas','peixe','robo','dragao','baleia','gato']),
  ('esportes', 'Esportes', ['mare','final','arquibancada','cordada','prorrogacao']),
  ('romance', 'Romance', ['chuva','seul','lua','tempero','rosa']),
  ('docs', 'Documentários', ['raizes','arrebentacao','plateia','fotograma','cordada']),
]
ST_HOME_BODY = ('<div class="st grow" data-theme="light">' + ST_THEME + st_head() + '<main id="main"><h1 class="sr-only">{{marca}}: filmes, séries e documentários</h1>'
  '<section class="st-hero" id="st-hero" aria-roledescription="carrossel" aria-label="Destaques">' + ''.join(slide(i, t) for i, t in enumerate(HERO))
  + '<div class="st-hero__ctrl"><button class="st-ctrl-btn" type="button" id="st-pause" aria-label="Pausar a troca automática dos destaques">' + ic(I['pause'], 20) + '</button><ul class="st-dots">'
  + ''.join(f'<li><button type="button" data-sl="{i}" aria-label="Destaque {i+1}: {TD[t]["nome"]}"{" aria-current=&quot;true&quot;" if i == 0 else ""}><span></span></button></li>' for i, t in enumerate(HERO)).replace('&quot;', '"')
  + '</ul></div></section>'
  '<section class="st-row" id="st-busca" hidden aria-labelledby="st-busca-t"><div class="container"><h2 id="st-busca-t">Resultados</h2><p class="m-note" style="color:var(--st-muted)" id="st-busca-n" role="status"></p><ul class="st-results" id="st-busca-l"></ul></div></section>'
  '<div class="st-rows" id="st-rows">'
  '<section class="st-row" id="minha-lista" aria-labelledby="minha-lista-t" hidden><div class="container"><div class="st-row__head"><h2 id="minha-lista-t">Minha lista</h2></div><ul class="st-track" id="ml-track"></ul></div></section>'
  + ''.join(row(r, t, ids, **(o[0] if o else {})) for r, t, ids, *o in ROWS) + '</div></main>' + st_foot() + '</div>' + PLAYER
  + '<script>(function(){' + ST_COMMON_JS.replace('__DATA__', json.dumps(ST_DATA, ensure_ascii=False)) + r'''
var sl=[].slice.call(document.querySelectorAll('.st-slide')),dots=[].slice.call(document.querySelectorAll('[data-sl]')),cur=0,tm=null,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,pb=$('st-pause'),hero=$('st-hero');
function vai(n){cur=(n+sl.length)%sl.length;sl.forEach(function(s,i){s.classList.toggle('is-on',i===cur);if(i===cur)s.removeAttribute('aria-hidden');else s.setAttribute('aria-hidden','true')});dots.forEach(function(d,i){if(i===cur)d.setAttribute('aria-current','true');else d.removeAttribute('aria-current')})}
function auto(){clearInterval(tm);if(!paused)tm=setInterval(function(){vai(cur+1)},7000)}
function setPause(p){paused=p;pb.setAttribute('aria-label',p?'Retomar a troca automática dos destaques':'Pausar a troca automática dos destaques');pb.innerHTML=p?'__PLAY__':'__PAUSE__';auto()}
pb.addEventListener('click',function(){setPause(!paused)});if(paused)setPause(true);
dots.forEach(function(d){d.addEventListener('click',function(){vai(+d.dataset.sl);auto()})});
hero.addEventListener('focusin',function(){clearInterval(tm)});hero.addEventListener('focusout',auto);hero.addEventListener('mouseenter',function(){clearInterval(tm)});hero.addEventListener('mouseleave',auto);auto();
[].forEach.call(document.querySelectorAll('[data-play]'),function(b){b.addEventListener('click',function(){play(b.dataset.play)})});
window.renderLista=function(){var l=lista(),s=$('minha-lista');s.hidden=!l.length;$('ml-track').innerHTML=l.filter(function(id){return D[id]}).map(function(id){return '<li>'+cardHtml(id)+'</li>'}).join('')};renderLista();
var p=new URLSearchParams(location.search),tipo=p.get('tipo');
if(tipo){var ok=tipo==='series'?function(t){return t==='Série'}:function(t){return t!=='Série'};
 [].forEach.call(document.querySelectorAll('#st-rows .st-row'),function(r){if(r.id==='minha-lista')return;var n=0;[].forEach.call(r.querySelectorAll('.st-track>li'),function(li){var a=li.querySelector('[href*="?t="]'),id=a.getAttribute('href').split('t=')[1],v=ok(D[id].tipo);li.hidden=!v;if(v)n++});r.hidden=n===0});
 [].forEach.call(document.querySelectorAll('[data-nav]'),function(a){if(a.dataset.nav===tipo)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}
var q=$('st-q'),f=$('st-search');function busca(){var t=q.value.trim().toLowerCase();var on=t.length>1;$('st-busca').hidden=!on;$('st-rows').hidden=on;hero.hidden=on;if(!on)return;
 var ids=Object.keys(D).filter(function(k){var d=D[k];return (d.nome+' '+d.genero+' '+d.tipo+' '+d.elenco).toLowerCase().indexOf(t)>-1});
 $('st-busca-n').textContent=ids.length?ids.length+(ids.length===1?' título encontrado':' títulos encontrados'):'Nada encontrado para “'+q.value.trim()+'”. Tente outro nome ou gênero.';$('st-busca-l').innerHTML=ids.map(function(id){return '<li>'+cardHtml(id)+'</li>'}).join('')}
q.addEventListener('input',busca);f.addEventListener('submit',function(e){e.preventDefault();busca()});q.addEventListener('keydown',function(e){if(e.key==='Escape'){q.value='';busca()}});
if(p.get('q')){q.value=p.get('q');busca()}
})();</script>'''.replace('__PLAY__', ic(I['play'], 20).replace("'", "\\'")).replace('__PAUSE__', ic(I['pause'], 20).replace("'", "\\'")))
page('template-streaming', 'Streaming', 'Início de streaming: carrossel de destaques, top 10, continuar assistindo, gêneros, busca e minha lista.', shell(ST_HOME_BODY))

# Página do título: conteúdo padrão (Além de Órion) e troca pelo ?t= da URL.
d0 = TD['orion']
EPS = ['O sinal','Quem respondeu','Rota de colisão','Silêncio no rádio','A outra nave','Volta para casa']
def ep_li(i, n, thumb_tid):
    return (f'<li class="st-ep"><div class="st-ep__thumb">{media(thumb_tid, 480)}<button type="button" data-play-ep="{i}" aria-label="Assistir episódio {i+1}: {n}">{ic(I["play"], 36)}</button></div>'
            f'<div><h3>{i+1}. {n}</h3><p>{44 + i * 3} min · Um passo a mais na missão, e uma pista que muda tudo.</p></div></li>')
ST_TIT_BODY = ('<div class="st grow" data-theme="light">' + ST_THEME + st_head('') + '<main id="main">'
  '<section class="st-detail"><div class="st-bg" id="tt-bg">' + media('orion', 1600, eager=True) + '</div><div class="st-scrim"></div><div class="container"><div class="st-hero__text">'
  '<p class="st-kicker" id="tt-kick">' + d0['genero'] + '</p><h1 class="st-title" id="tt-nome">' + d0['nome'] + '</h1><p class="st-meta" id="tt-meta">' + meta_line(d0) + '</p>'
  '<p class="st-syn" id="tt-sin">' + d0['sinopse'] + '</p><div class="st-actions"><button class="st-btn st-btn--play" type="button" id="tt-play">' + ic(I['play']) + 'Assistir</button>'
  '<button class="st-btn st-btn--ghost" type="button" id="tt-lista" aria-pressed="false">' + ico('plus') + '<span>Minha lista</span></button></div></div></div></section>'
  '<div class="container st-info"><div class="st-cols"><section aria-labelledby="ep-t" id="tt-eps-s"><div class="st-row__head"><h2 id="ep-t" style="margin:0">Episódios</h2>'
  '<label class="sr-only" for="tt-temp">Temporada</label><select class="st-select" id="tt-temp"><option>Temporada 1</option></select></div><ul class="st-eps" id="tt-eps">' + ''.join(ep_li(i, n, ['luz','orion','neon','linha','cidade','neblina'][i]) for i, n in enumerate(EPS)) + '</ul></section>'
  '<aside aria-labelledby="ficha-t"><h2 id="ficha-t" style="margin:0 0 var(--space-3)">Ficha</h2><dl class="st-facts"><div><dt>Elenco:</dt><dd id="tt-elenco">' + d0['elenco'] + '</dd></div><div><dt>Gênero:</dt><dd id="tt-gen">' + d0['genero'] + '</dd></div>'
  '<div><dt>Áudio:</dt><dd>Português, inglês e audiodescrição</dd></div><div><dt>Legendas:</dt><dd>Português, inglês e espanhol, com opção para surdos</dd></div></dl></aside></div>'
  '<section class="st-row" aria-labelledby="sim-t" style="padding:0"><h2 id="sim-t">Títulos parecidos</h2><ul class="st-results" id="tt-sim">' + ''.join(f'<li>{card(k)}</li>' for k in ('luz','robo','estrelas','neon')) + '</ul></section></div></main>'
  + st_foot() + '</div>' + PLAYER
  + '<script>(function(){' + ST_COMMON_JS.replace('__DATA__', json.dumps(ST_DATA, ensure_ascii=False)) + r'''
var id=new URLSearchParams(location.search).get('t');if(!D[id])id='orion';var t=D[id];
document.title=t.nome+' - '+document.title.split(' - ').pop();$('tt-nome').textContent=t.nome;$('tt-kick').textContent=t.genero;$('tt-sin').textContent=t.sinopse;$('tt-elenco').textContent=t.elenco;$('tt-gen').textContent=t.genero;
$('tt-meta').innerHTML='<span class="st-badge st-badge--age" aria-label="Classificação '+(t.idade==='L'?'livre':t.idade+' anos')+'">'+t.idade+'</span><span>'+t.ano+'</span><span>'+t.tipo+'</span><span>'+t.dur+'</span>';
$('tt-bg').innerHTML=t.svg?t.svg:'<span class="st-fallback" style="background:linear-gradient(160deg,'+t.cor[0]+','+t.cor[1]+')"></span><img src="'+t.img+'" alt="" decoding="async" onerror="this.remove()">';
var serie=t.tipo==='Série';$('tt-eps-s').hidden=!serie;if(serie){var n=parseInt(t.dur)||1,h='';for(var i=1;i<=n;i++)h+='<option>Temporada '+i+'</option>';$('tt-temp').innerHTML=h}
$('tt-play').addEventListener('click',function(){play(id)});btnLista($('tt-lista'),id);
[].forEach.call(document.querySelectorAll('[data-play-ep]'),function(b){b.addEventListener('click',function(){play(id)})});
var sim=Object.keys(D).filter(function(k){return k!==id&&D[k].genero===t.genero});Object.keys(D).forEach(function(k){if(sim.length<8&&k!==id&&sim.indexOf(k)<0&&D[k].tipo===t.tipo)sim.push(k)});
$('tt-sim').innerHTML=sim.slice(0,8).map(function(k){return '<li>'+cardHtml(k)+'</li>'}).join('');
})();</script>''')
page('template-streaming-titulo', 'Página do título', 'Título com capa, sinopse, classificação, episódios por temporada, ficha, minha lista e player.', shell(ST_TIT_BODY))

ST_ERR_BODY = ('<div class="st grow" data-theme="light">' + ST_THEME + st_head('') + '<main id="main"><section class="st-404"><div class="stack" style="justify-items:center">'
  '<p class="st-title" aria-hidden="true">404</p><h1 style="margin:0;font-size:clamp(1.75rem,5vw,2.5rem)">Esta página saiu de cartaz.</h1><p style="margin:0;color:var(--st-muted);max-width:44ch">O endereço pode ter mudado ou nunca ter existido. Que tal voltar para o início ou buscar um título?</p>'
  '<div class="st-actions" style="justify-content:center"><a class="st-btn st-btn--play" href="' + ST_HOME + '">Ir para o início</a><a class="st-btn st-btn--ghost" href="' + ST_HOME + '#st-q">Buscar um título</a></div></div></section>'
  + row('err-sug', 'Que tal assistir a algo daqui?', ['neblina','pipa','mare','orion','domingo','luz']) + '</main>' + st_foot() + '</div>')
page('template-streaming-erro', 'Página não encontrada', 'Erro 404 com a marca presente, saídas claras e sugestões para continuar assistindo.', shell(ST_ERR_BODY))

# Login sai por enquanto (vai voltar completo e funcionando). O componente de login segue no catálogo.
ORDER = ['template-ecommerce','template-ecommerce-lista','template-ecommerce-produto','template-checkout',
         'template-dashboard','template-dashboard-pix','template-dashboard-cartao',
         'template-landing','template-landing-cotacao',
         'template-article-blog','template-article',
         'template-streaming','template-streaming-titulo','template-streaming-erro']
# Grupos: cada modelo da galeria vira um site com estas páginas (a primeira é o index.html).
GROUPS = {'template-ecommerce': ORDER[0:4], 'template-dashboard': ORDER[4:7], 'template-landing': ORDER[7:9], 'template-article-blog': ORDER[9:11], 'template-streaming': ORDER[11:14]}
for _g, _ids in GROUPS.items():
    for _i in _ids: P[_i]['group'] = _g
