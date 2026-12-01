const E=require(require('path').join(__dirname,'../dsweb/src/ds-engine.js')),A=require(require('path').join(__dirname,'../dsweb/dist/ds-assets.json')),fs=require('fs'),path=require('path');
const OUT=path.join(__dirname,'out');fs.rmSync(OUT,{recursive:true,force:true});fs.mkdirSync(OUT+'/fonts',{recursive:true});
for(const f of fs.readdirSync('fonts'))fs.copyFileSync('fonts/'+f,OUT+'/fonts/'+f);

// Fotos do streaming hospedadas junto da galeria (a prévia do claude.ai e alguns navegadores bloqueiam imagem externa).
// showcase/fotos/<id-unsplash>-g.webp (1600px) e -p.webp (560px). Sem a pasta, fica o link do Unsplash, como no pacote.
const FOTOS=path.join(__dirname,'fotos'),TEM_FOTOS=fs.existsSync(FOTOS);
if(TEM_FOTOS){fs.mkdirSync(OUT+'/fotos',{recursive:true});for(const f of fs.readdirSync(FOTOS))if(f.endsWith('.webp'))fs.copyFileSync(path.join(FOTOS,f),OUT+'/fotos/'+f)}
const FORCAR=!!process.env.FOTOS_LOCAIS; // fotos baixadas direto na pasta publicada (fotos/), sem passar por aqui
const fotoLocal=h=>!(TEM_FOTOS||FORCAR)?h:h.replace(/https:\/\/images\.unsplash\.com\/photo-([0-9a-f-]+)\?auto=format&(?:amp;)?fit=crop&(?:amp;)?w=(\d+)&(?:amp;)?q=70/g,(m,id,w)=>{const f=id+(+w>=1000?'-g':'-p')+'.webp';return (FORCAR||fs.existsSync(path.join(FOTOS,f)))?'fotos/'+f:m});
const FF=(fam,file,w)=>`@font-face{font-family:"${fam}";src:url("fonts/${file}") format("woff2");font-weight:${w};font-style:normal;font-display:swap}`;
const fontsCss=[FF('Archivo','archivo-latin-wght-normal.woff2','100 900'),FF('Bricolage Grotesque','bricolage-grotesque-latin-wght-normal.woff2','200 800'),FF('Nunito Sans','nunito-sans-latin-wght-normal.woff2','200 1000'),FF('Public Sans','public-sans-latin-wght-normal.woff2','100 900'),FF('Figtree','figtree-latin-wght-normal.woff2','300 900'),FF('Red Hat Display','red-hat-display-latin-wght-normal.woff2','300 900'),FF('Source Serif 4','source-serif-4-latin-wght-normal.woff2','200 900'),FF('Source Sans 3','source-sans-3-latin-wght-normal.woff2','200 900'),FF('Bebas Neue','bebas-neue-latin-400-normal.woff2','400')].join('\n');
fs.writeFileSync(OUT+'/fonts.css',fontsCss+'\n');
const S=(f)=>`"${f}", system-ui, sans-serif`;
const CFG={
 'template-ecommerce':{marca:'Varejo Online',brand:'#0086ff',accent:'#ffc800',radius:12,base:S('Nunito Sans'),disp:S('Nunito Sans'),kicker:'Varejo',tags:['4 telas: início, lista, produto e checkout','CEP preenche o endereço','Pix, cartão e boleto']},
 'template-dashboard':{marca:'Banco Digital',brand:'#6c2bc4',accent:'#d9c2ff',radius:16,base:S('Figtree'),disp:S('Figtree'),kicker:'Banco digital',tags:['3 telas: início, Pix e cartão','Saldo que se esconde','Transferência com senha']},
 'template-landing':{marca:'Seguradora Online',brand:'#0046c0',accent:'#00b4e6',radius:8,base:S('Red Hat Display'),disp:S('Red Hat Display'),kicker:'Seguros',tags:['Landing e cotador','Total sempre visível','Comparação lado a lado']},
 'template-article-blog':{marca:'Portal de Saúde',brand:'#00506b',accent:'#5bbfba',radius:4,base:S('Source Sans 3'),disp:'"Source Serif 4", Georgia, serif',kicker:'Blog',tags:['Página do blog e artigo','Índice e progresso de leitura','Tabelas e checklist']},
 'template-streaming':{marca:'Streaming Online',brand:'#b0142f',accent:'#ff6175',radius:6,base:S('Figtree'),disp:'"Bebas Neue", Impact, sans-serif',kicker:'Streaming',tags:['Carrossel e top 10','40 títulos, 11 seções','Player e minha lista']}
};
const GROUP={};for(const t of A.templates){GROUP[t.id]=t.group||t.id;if(!CFG[t.id])CFG[t.id]=CFG[t.group]}
const base=E.exportFiles({name:'x'},A).files;
fs.writeFileSync(OUT+'/base.css',base['base.css']);fs.writeFileSync(OUT+'/components.js',base['components.js']);
// Barra de demonstração: só na galeria (não vai no pacote). Deixa claro que é um exemplo e dá a volta para os modelos e o portfólio.
const DEMO_BAR=`<style>.demo-bar{background:#17352a;color:#fff;font:600 .9375rem/1.3 "Archivo",system-ui,sans-serif}.demo-bar__in{display:flex;align-items:center;justify-content:space-between;gap:1rem;max-width:72rem;margin:0 auto;padding:0 1rem}.demo-bar a{display:inline-flex;align-items:center;gap:.375rem;min-height:44px;color:#fff}.demo-bar__brand{font:800 1.125rem/1 "Bricolage Grotesque","Archivo",system-ui,sans-serif;text-decoration:none}@media (hover:hover){.demo-bar__brand:hover{text-decoration:underline}}.demo-bar__back{text-decoration:underline;text-underline-offset:.2em}@media (hover:hover){.demo-bar__back:hover{text-decoration-thickness:2px}}.demo-bar a:focus-visible{outline:3px solid #fff;outline-offset:-3px}.demo-bar__note{margin:0 auto 0 0;font-weight:400}.demo-bar svg{width:1.125rem;height:1.125rem;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}@media (max-width:48rem){.demo-bar__note{display:none}}</style>`+
 `<nav class="demo-bar" aria-label="Design System de Érick Jesus"><div class="demo-bar__in"><a class="demo-bar__brand" href="https://erickjesus.com/">Érick Jesus</a><p class="demo-bar__note">Exemplo do Prumo · marca fictícia</p><a class="demo-bar__back" href="./"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M15 18l-6-6 6-6"/></svg>Voltar aos modelos</a></div></nav>`;

// Conceitos de UX aplicados em cada tela (pedido do Érick: aparecer no fim de cada modelo). Liga para o guia de conceitos.
const UXN={hierarquia:'Hierarquia visual',contraste:'Contraste',linguagem:'Linguagem simples',consistencia:'Consistência',toque:'Área de toque',celular:'Celular primeiro',teclado:'Teclado e foco visível',alt:'Texto alternativo',formularios:'Formulários curtos e claros',velocidade:'Velocidade',acao:'Uma ação principal por tela',feedback:'Retorno (feedback)','dark-patterns':'Sem truques (dark patterns)',prova:'Prova social honesta'};
const UX={
 'template-ecommerce':[['hierarquia','A oferta e o botão de comprar vêm primeiro; o resto em ordem de importância.'],['prova','Avaliações com número de pessoas, sem selo inventado.'],['celular','Tudo cabe numa mão: vitrine em coluna, botões grandes.'],['consistencia','Os mesmos cards e botões em toda a loja.']],
 'template-ecommerce-lista':[['hierarquia','Filtros e ordem no topo, resultado logo abaixo.'],['feedback','O número de produtos muda na hora quando você filtra.'],['toque','Filtros e cards com área de toque de 44px ou mais.']],
 'template-ecommerce-produto':[['acao','Um botão principal: comprar. O resto é secundário.'],['formularios','Frete pelo CEP, sem cadastro.'],['linguagem','Prazo e preço escritos como a pessoa fala.'],['dark-patterns','Sem contador falso de estoque ou pressa.']],
 'template-checkout':[['formularios','O CEP preenche o endereço; só o necessário é obrigatório.'],['feedback','Erro em cada campo, dito em português claro, e você sempre pode seguir.'],['teclado','Dá para comprar só com o teclado.'],['dark-patterns','Total com frete visível antes de pagar.']],
 'template-dashboard':[['hierarquia','Saldo e atalhos mais usados no topo.'],['toque','Atalhos redondos grandes, fáceis no polegar.'],['consistencia','Mesmo padrão de bloco para conta, cartão e empréstimo.'],['contraste','Texto e ícones com contraste AAA, até no fundo da marca.']],
 'template-dashboard-pix':[['acao','Cada etapa do Pix tem uma única pergunta.'],['feedback','Revisão antes de transferir e comprovante no fim.'],['formularios','Valor, chave e senha, nada além.'],['linguagem','"Para quem você quer transferir?" em vez de jargão bancário.']],
 'template-dashboard-cartao':[['hierarquia','Fatura e limite em destaque.'],['dark-patterns','O pagamento mínimo avisa que o resto vai com juros.'],['feedback','Bloqueio e pagamento confirmam o que aconteceu.']],
 'template-landing':[['linguagem','Seguro explicado sem juridiquês.'],['dark-patterns','Mostra o que não está coberto, antes da compra.'],['acao','Um caminho principal: fazer a cotação.'],['hierarquia','Proposta, coberturas, como funciona e dúvidas, nessa ordem.']],
 'template-landing-cotacao':[['formularios','Só o mínimo que a lei exige antes de mostrar o preço.'],['feedback','Valor total sempre visível e atualizado a cada escolha.'],['consistencia','Os dois planos usam os mesmos campos, lado a lado.'],['prova','Percentuais marcados como ilustrativos, sem inventar dado.']],
 'template-article-blog':[['hierarquia','Destaque, filtros e lista, nessa ordem.'],['feedback','O filtro anuncia quantos artigos sobraram.'],['velocidade','Ilustrações leves em SVG, sem imagem pesada.']],
 'template-article':[['linguagem','Texto de saúde sem jargão, com tabela e resumo.'],['hierarquia','Índice, barra de leitura e títulos claros.'],['teclado','Tabelas roláveis e índice navegáveis pelo teclado.'],['prova','Autoria e data visíveis para gerar confiança.']],
 'template-streaming':[['hierarquia','Destaque grande e fileiras por assunto.'],['celular','Fileiras deslizam com o dedo; setas no computador.'],['alt','Cada capa tem o nome do título para leitores de tela.'],['teclado','Carrossel com botão de pausa e controle pelo teclado.']],
 'template-streaming-titulo':[['acao','"Assistir" é o botão principal.'],['feedback','Minha lista confirma quando você adiciona.'],['alt','Imagens com descrição e legenda nos títulos.']],
 'template-streaming-erro':[['linguagem','Explica o que houve e o que fazer agora.'],['acao','Um caminho claro de volta ao início.']]
};
const uxBlock=id=>{const it=UX[id];if(!it)return '';return `<style>.ux-ap{background:#f7f3ea;color:#17352a;border-top:4px solid #17352a;font:400 1rem/1.5 "Archivo",system-ui,sans-serif}.ux-ap__in{max-width:72rem;margin:0 auto;padding:2.5rem 1rem 3rem}.ux-ap h2{margin:0 0 .5rem;font:800 1.5rem/1.2 "Bricolage Grotesque","Archivo",system-ui,sans-serif;color:#17352a}.ux-ap>div>p{margin:0 0 1.5rem;max-width:60ch;color:#2c4136}.ux-ap ul{list-style:none;margin:0;padding:0;display:grid;gap:1rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,16rem),1fr))}.ux-ap li{background:#fff;border:2px solid #dce3dd;border-radius:12px;padding:1rem}.ux-ap li a{display:inline-flex;align-items:center;min-height:44px;font-weight:700;color:#17352a;text-decoration:underline;text-underline-offset:.2em}@media (hover:hover){.ux-ap li a:hover{text-decoration-thickness:3px}}.ux-ap li a:focus-visible{outline:3px solid #17352a;outline-offset:2px}.ux-ap li p{margin:.25rem 0 0;color:#2c4136}</style><aside class="ux-ap" aria-labelledby="ux-ap-t"><div class="ux-ap__in"><h2 id="ux-ap-t">Conceitos de UX nesta tela</h2><p>O que o Prumo aplicou aqui e por quê. Toque em um conceito para ver a explicação completa.</p><ul>${it.map(([k,t])=>`<li><a href="conceitos-ux.html#${k}">${UXN[k]}</a><p>${t}</p></li>`).join('')}</ul></div></aside>`};
const TITLES={'template-ecommerce':'Loja virtual','template-ecommerce-lista':'Lista de produtos','template-ecommerce-produto':'Produto','template-checkout':'Finalizar compra','template-dashboard':'Banco digital','template-dashboard-pix':'Área Pix','template-dashboard-cartao':'Cartão de crédito','template-landing':'Seguro de vida','template-landing-cotacao':'Cotação','template-article-blog':'Blog','template-article':'Artigo','template-streaming':'Streaming','template-streaming-titulo':'Título','template-streaming-erro':'Página não encontrada'};
const ORDER=['template-ecommerce','template-dashboard','template-landing','template-article-blog','template-streaming'];
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
for(const t of A.templates){const c=CFG[t.id];if(!c)continue;
 const o=E.exportFiles({name:c.marca,brand:c.brand,accent:c.accent,radius:c.radius,font:'system'},A).files;
 let css=o['tokens.css'].replace(/--font-base:[^;]*;/,'--font-base: '+c.base+';').replace(/--font-display:[^;]*;/,'--font-display: '+c.disp+';');
 fs.writeFileSync(`${OUT}/tokens-${t.id}.css`,css);
 const body=t.body.split('{{marca}}').join(c.marca);
 fs.writeFileSync(`${OUT}/${t.id}.html`,fotoLocal(`<!doctype html>\n<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><script>if("scrollRestoration" in history){history.scrollRestoration="manual"}if(!location.hash){scrollTo(0,0)}</script><title>${esc(TITLES[t.id])} - ${esc(c.marca)}</title>\n<link rel="stylesheet" href="fonts.css"><link rel="stylesheet" href="tokens-${t.id}.css"><link rel="stylesheet" href="base.css"></head>\n<body>${body.replace('Pular para o conteúdo</a>','Pular para o conteúdo</a>'+DEMO_BAR)}${uxBlock(t.id)}<script src="components.js" defer></script></body></html>\n`));
}
// galeria no estilo do portfólio (v0.4.1): montada SÓ com componentes do DS (site-header--brand, lang-switch, work-card, tag, btn--cta, wcag-badge, site-footer)
// Tema = marca do portfólio (#17352a, destaque #c9a227, raio 8 → xl 24, fonte "portfolio": Archivo + Bricolage 800)
const g=E.exportFiles({name:'Galeria',brand:'#17352a',accent:'#c9a227',radius:8,font:'portfolio'},A).files;
fs.writeFileSync(OUT+'/tokens-galeria.css',g['tokens.css']);
const DESC={'template-ecommerce':'Do produto ao pedido confirmado: busca, departamentos, frete com prazo dos Correios, CEP que preenche o endereço e pagamento por Pix, cartão ou boleto.','template-dashboard':'App de banco digital com saldo que se esconde, atalhos, cartão com fatura e bloqueio, e Pix em 4 passos até o comprovante.','template-landing':'Landing de seguro de vida e cotador em 5 telas: dados mínimos, preço desde o início, opcionais e dois planos lado a lado.','template-article-blog':'Blog de saúde com destaque, filtro por assunto e um artigo completo com índice, tabelas, checklist e perguntas frequentes.','template-streaming':'Carrossel de destaques, top 10, continuar assistindo, gêneros, animações desenhadas, busca, minha lista e player.'};
const CARD_BG=id=>(fs.readFileSync(`${OUT}/tokens-${id}.css`,'utf8').match(/--color-action-primary-default:\s*([^;]+);/)||[])[1];
const TAGC=['sun','mint','sky','lilac','peach','aqua'];
const cards=ORDER.map((id,i)=>{const c=CFG[id];return `<li><article class="card">
<div class="card__media" data-ds-preview style="--media-bg:${CARD_BG(id)}"><iframe src="${id}.html" tabindex="-1" loading="lazy" title="" aria-hidden="true"></iframe></div>
<p class="eyebrow">Modelo · ${esc(c.kicker)}${c.kicker.toLowerCase()===String(TITLES[id]).toLowerCase()?'':' · '+esc(TITLES[id])}</p>
<h3 class="card__title">${esc(c.marca)}</h3>
<p class="card__text">${esc(DESC[id])}</p>
<ul class="cluster" aria-label="Destaques">${c.tags.map((x,j)=>`<li><span class="tag tag--${TAGC[(i+j)%TAGC.length]}">${esc(x)}</span></li>`).join('')}</ul>
<div class="card__actions"><a class="btn btn--primary" data-card-main href="${id}.html">Abrir o modelo<span class="sr-only">: ${esc(TITLES[id])} ${esc(c.marca)}</span></a></div>
</article></li>`}).join('\n');
fs.writeFileSync(OUT+'/index.html',`<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#17352a">
<script>if("scrollRestoration" in history){history.scrollRestoration="manual"}if(!location.hash){scrollTo(0,0)}</script>
<title>Modelos · Prumo · Érick Jesus</title>
<meta name="description" content="Cinco sites de exemplo feitos com as mesmas peças do meu design system, cada um com a cara de uma marca diferente.">
<link rel="stylesheet" href="fonts.css"><link rel="stylesheet" href="tokens-galeria.css"><link rel="stylesheet" href="base.css">
<!-- v0.7: esta página usa só tokens e componentes do Prumo, sem CSS próprio. Mudou o Prumo, muda a página. -->
</head><body>
<a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
<header class="site-header site-header--brand">
 <div class="container site-header__bar">
  <a class="site-header__brand" href="https://erickjesus.com/">Érick Jesus</a>
  <nav class="site-nav" aria-label="Principal"><button class="site-nav__toggle" type="button" aria-expanded="false" aria-controls="g-nav" data-ds-nav-toggle><svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 6h16M4 12h16M4 18h16"/></svg>Menu</button>
   <ul class="site-nav__list" id="g-nav"><li><a href="https://erickjesus.com/#trabalhos">Trabalhos</a></li><li><a href="https://erickjesus.com/ideias/">Ideias</a></li><li><a href="#conteudo" aria-current="page">Design System</a></li><li><a href="https://erickjesus.com/sobre.html">Sobre</a></li><li><a href="https://erickjesus.com/?origem=ds-modelos#contato">Contato</a></li></ul></nav>
  <nav class="lang-switch" aria-label="Idioma"><a class="lang-switch__opt" href="#" lang="pt-BR" hreflang="pt-BR" aria-current="true"><span aria-hidden="true">PT</span><span class="sr-only">Português</span></a><a class="lang-switch__opt" href="#" lang="en" hreflang="en"><span aria-hidden="true">EN</span><span class="sr-only">English (em breve)</span></a></nav>
 </div>
</header>
<main id="conteudo">
 <section class="hero"><div class="container">
  <p class="eyebrow">Prumo · Design system aberto, AI Ready</p>
  <h1 class="hero__title">Mesmas peças, marcas diferentes.</h1>
  <p class="hero__lead">Cinco sites completos, ${A.templates.length} páginas, todos com os mesmos componentes. Troque cor, fonte e raio e cada página se refaz sozinha, sem perder a acessibilidade AAA.</p>
  <div class="hero__actions"><a class="btn btn--primary btn--lg" href="criar-site.html">Criar e baixar em 3 passos</a><a class="btn btn--tonal btn--lg" href="#g-titulo">Ver os modelos</a></div>
 </div></section>
 <section class="section" aria-labelledby="g-como"><div class="container">
  <div class="section__head"><h2 id="g-como">Como funciona</h2><p>Do zero ao site no ar, sem programar.</p></div>
  <ol class="howto">
   <li><h3>Escolha</h3><p>Nome, logo, cores, fonte e o tipo de site. Você vê o resultado na hora.</p></li>
   <li><h3>Baixe</h3><p>Um único .zip com o site pronto e as regras do design system para a IA.</p></li>
   <li><h3>Entregue à sua IA</h3><p>Copie o pedido pronto, anexe o .zip no Claude, ChatGPT ou Gemini e cole. Ela troca os textos pelos do seu negócio.</p></li>
  </ol>
  <div class="cluster section__actions"><a class="btn btn--secondary" href="auditor.html">Já tenho site: conferir a acessibilidade</a><a class="btn btn--tonal" href="componentes.html">Ver os ${A.catalog.components.length} componentes</a><a class="btn btn--text" href="conceitos-ux.html">Conceitos de UX em linguagem simples</a></div>
 </div></section>
 <section class="section" aria-labelledby="g-titulo"><div class="container">
  <div class="section__head"><h2 id="g-titulo">Modelos</h2><p>${ORDER.length} sites, ${A.templates.length} páginas, ${A.catalog.components.length} componentes</p></div>
  <ul class="grid grid--2 card-list">
${cards}
  </ul>
 </div></section>
 <section class="section" aria-labelledby="g-ajuda"><div class="container">
  <div class="cta-banner"><h2 id="g-ajuda">Quer ajuda para fazer isso?</h2><p>Me fala o que você precisa e eu te respondo.</p><div class="cluster"><a class="btn btn--cta" href="https://erickjesus.com/?origem=ds-modelos#contato">Mandar uma mensagem</a></div></div>
 </div></section>
</main>
<footer class="site-footer"><div class="container">
 <ul class="site-footer__links"><li><a href="https://www.linkedin.com/in/erickjesus/">LinkedIn</a></li><li><a href="https://erickjesus.com/privacidade.html">Privacidade</a></li><li><a class="wcag-badge" href="https://erickjesus.com/acessibilidade.html"><svg class="icon wcag-badge__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="4.5" r="2"/><path d="M5 8.5h14M12 8.5v5M9 21l3-7.5 3 7.5"/></svg>Acessibilidade: meta WCAG AAA</a></li></ul>
 <p class="site-footer__legal">© 2026 Érick Jesus · São Paulo · BR</p>
</div></footer>
<script src="components.js" defer></script>
</body></html>`);
// v0.4.3: as ferramentas para leigos (assistente, conceitos, auditor) vão junto da galeria
const SITE=path.join(__dirname,'../dsweb/site');
for(const pg of ['criar-site.html','conceitos-ux.html','auditor.html']){let h=fs.readFileSync(path.join(SITE,pg),'utf8');h=h.split('href="design-system.html"').join('href="./"');fs.writeFileSync(path.join(OUT,pg),h)}
for(const [d,files] of [['css',['auditor.css','criar-site.css','ds-base.css','ds-fonts.css','ds-tokens.css']],['js',['ds-components.js','axe-pt_BR.js','axe.min.js','ds-assets.js','ds-auditor.js','ds-fiscal.js','ds-engine.js','ds-wizard.js','LICENSE-axe-core-MPL-2.0.txt']],['fonts',fs.readdirSync(path.join(SITE,'assets/fonts'))]]){fs.mkdirSync(path.join(OUT,'assets',d),{recursive:true});for(const f of files)fs.copyFileSync(path.join(SITE,'assets',d,f),path.join(OUT,'assets',d,f))}
console.log('ok',fs.readdirSync(OUT).length);
