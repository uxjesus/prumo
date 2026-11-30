const path=require('path');
const E=require('./src/ds-engine.js'), A=require('./dist/ds-assets.json'), fs=require('fs');
let fail=0; const t=(n,c,x='')=>{if(!c){fail++;console.log('FALHOU:',n,x)}else console.log('ok  ',n)};
// 1) padrao passa AAA
let d=E.derive({}); t('padrao: todos os pares passam',d.report.allPass,JSON.stringify(d.report.failures));
// 2) cores aleatorias, inclusive ruins, sempre geram AAA
const R=()=>'#'+[0,0,0].map(()=>Math.floor(Math.random()*256).toString(16).padStart(2,'0')).join('');
let bad=0,adj=0; for(let i=0;i<3000;i++){const x=E.derive({brand:R(),accent:R(),radius:Math.floor(Math.random()*25)}); if(!x.report.allPass){bad++; if(bad<4)console.log(JSON.stringify(x.input),JSON.stringify(x.report.failures))} if(x.notes.some(n=>n.level==='ajuste'))adj++}
t('3000 combinacoes aleatorias: 0 falhas AAA',bad===0,bad+' falharam'); console.log('     ajustes automaticos em',adj,'de 3000');
// casos extremos
for(const c of ['#ffffff','#000000','#ffff00','#ff0000','#0000ff','#808080','#fff','nope',null]){const x=E.derive({brand:c,accent:c}); t('extremo '+c,x.report.allPass,JSON.stringify(x.report.failures))}
// v0.4.1) marca padrão reproduz os valores do site de referência
{const s=E.derive({brand:'#17352a',accent:'#c9a227',radius:8,font:'portfolio'});const ex={'action.primary.hover':'#2b6248','surface.muted':'#e8efea','surface.subtle':'#f7f3ea','surface.accent-subtle':'#f0e4be','border.decorative':'#dce3dd','text.default':'#17352a'};
 for(const k in ex)t('site: '+k+' = '+ex[k],s.tokens[k]===ex[k],s.tokens[k]);
 t('raios Fibonacci 8/13/21',s.radius.md===8&&s.radius.lg===13&&s.radius.xl===21,JSON.stringify(s.radius));
 const css=E.exportFiles({brand:'#17352a',accent:'#c9a227',radius:8,font:'portfolio'},A).files['tokens.css'];
 for(const v of ['--duration-press: 80ms','--duration-release: 160ms','--duration-enter: 480ms','--ease-out: cubic-bezier(0.2, 0.7, 0.2, 1)','--lift: -4px','--radius-xl: 1.3125rem','--font-display: "Bricolage Grotesque"','--font-display-weight: 800'])t('tokens.css tem '+v,css.includes(v));}
t('editor do site usa o motor atual',fs.readFileSync(__dirname+'/site/assets/js/ds-engine.js','utf8')===fs.readFileSync(__dirname+'/src/ds-engine.js','utf8'));
t('editor do site usa os assets atuais',fs.readFileSync(__dirname+'/site/assets/js/ds-assets.js','utf8')===fs.readFileSync(__dirname+'/dist/ds-assets.js','utf8'));
// 3) hover diferente do primary
for(const c of ['#17352a','#0b4ea2','#6a1b9a']){const x=E.derive({brand:c}); t('hover difere de primary '+c,x.tokens['action.primary.hover']!==x.tokens['action.primary.default'])}
// 4) borda de controle >=3
d=E.derive({brand:'#0b4ea2'}); t('border.control >=3:1',E.contrast(d.tokens['border.control'],'#ffffff')>=3);
// 5) exportacao
const out=E.exportFiles({name:'Teste',brand:'#6a1b9a',accent:'#ff9800',radius:12,font:'atkinson'},A);
const names=Object.keys(out.files); console.log('arquivos:',names.length); 
for(const n of ['tokens.json','tokens.css','base.css','components.json','AGENTS.md','CLAUDE.md','.cursorrules','AI_CONTEXT.md','llms.txt','ACCESSIBILITY.md','a11y.json','contrast-report.md','COMO-USAR.md','COMO-EVOLUIR.md','ANTI-GENERICO.md','CHANGELOG.md']) t('contem '+n,names.includes(n));
const NC=A.catalog.components.length; console.log('componentes:',NC); t('schemas = componentes',names.filter(n=>n.startsWith('schemas/')).length===NC);
t('exemplos = componentes (+_template)',names.filter(n=>n.startsWith('components/')).length===NC+1);t('todo componente tem level',A.catalog.components.every(c=>['atomo','molecula','organismo','template'].includes(c.level)));
for(const n of ['components.js','galeria.html','LICENSE','LICENSE-DOCS.txt','NOTICE.md']) t('contem '+n,names.includes(n));
t('LICENSE tem copyright Érick Jesus',out.files['LICENSE'].includes('2026 Érick Jesus')&&out.files['LICENSE'].includes('MIT License'));
t('CC BY 4.0 integral',out.files['LICENSE-DOCS.txt'].length>15000);
t('base.css com SPDX',out.files['base.css'].includes('SPDX-License-Identifier: MIT')&&out.files['components.js'].includes('SPDX-License-Identifier: MIT'));
JSON.parse(out.files['tokens.json']); JSON.parse(out.files['a11y.json']); JSON.parse(out.files['components.json']); t('JSONs validos',true);
t('tokens.css sem undefined/null',!/undefined|null|NaN/.test(out.files['tokens.css']+out.files['AGENTS.md']+out.files['tokens.json']));
// base.css so usa variaveis que tokens.css define
const defd=new Set([...out.files['tokens.css'].matchAll(/(--[a-z0-9-]+):/g)].map(m=>m[1]));
const usedv=new Set([...out.files['base.css'].matchAll(/var\((--[a-z0-9-]+)\)/g)].map(m=>m[1]));
const localv=new Set([...out.files['base.css'].matchAll(/(--[a-z0-9-]+):/g)].map(m=>m[1])); const undef=[...usedv].filter(v=>!defd.has(v)&&!localv.has(v)); t('base.css: todas as variaveis existem em tokens.css',undef.length===0,undef.join(','));
// base.css sem cor solta
const hexs=out.files['base.css'].match(/#[0-9a-fA-F]{3,6}\b/g)||[]; t('base.css sem hex solto',hexs.length===0,hexs.join(','));
// classes do catalogo existem no base.css
const cls=A.catalog.components.flatMap(c=>c.classes);
// toda classe usada nos exemplos existe no base.css
const used=new Set(); A.examples.forEach(e=>{for(const m of e.example.matchAll(/class="([^"]+)"/g)) m[1].split(/\s+/).forEach(c=>used.add(c))}); const miss2=[...used].filter(c=>!new RegExp('\\.'+c.replace(/[-]/g,'\\-')+'(?![a-z0-9_-])').test(out.files['base.css'])); t('toda classe dos exemplos existe no base.css',miss2.length===0,miss2.join(','));
// toda classe do base.css aparece em algum exemplo ou no catalogo
// ids unicos na galeria
const ids=[...out.files['galeria.html'].matchAll(/ id="([^"]+)"/g)].map(m=>m[1]); const dup=ids.filter((x,i)=>ids.indexOf(x)!==i); t('ids unicos na galeria',dup.length===0,dup.join(',')); const miss=cls.filter(c=>!out.files['base.css'].includes('.'+c)); t('toda classe do catalogo existe no base.css',miss.length===0,miss.join(','));
// v0.4.2: fontes no pacote
{ const fp=E.exportFiles({name:'x',font:'portfolio'},A); t('portfólio leva Archivo e Bricolage',fp.fontFiles.includes('fonts/archivo-latin-wght-normal.woff2')&&fp.fontFiles.includes('fonts/bricolage-grotesque-latin-wght-normal.woff2'));
  t('cada fonte leva a licença OFL',fp.fontFiles.filter(f=>f.endsWith('.txt')).length===2&&!!fp.files['fonts/LEIA-ME.md']);
  t('tokens.css liga as fontes',/@font-face\{font-family:"Bricolage Grotesque";src:url\("fonts\//.test(fp.files['tokens.css']));
  t('fonte do sistema não leva arquivo',E.exportFiles({name:'x'},A).fontFiles.length===0&&!/@font-face/.test(E.exportFiles({name:'x'},A).files['tokens.css']));
  const all=new Set(Object.values(E.FONTS).flatMap(f=>(f.files||[]).map(x=>x[1])));
  t('todo arquivo de fonte existe em src/fonts',[...all].every(f=>fs.existsSync(path.join(__dirname,'src','fonts',f))));
  t('o editor tem as fontes para o download',[...all].every(f=>fs.existsSync(path.join(__dirname,'site','assets','fonts',f))));
  fp.fontFiles.forEach(f=>{fp.files[f]=new Uint8Array(fs.readFileSync(path.join(__dirname,'src',f)))});
  const z2=E.zip(fp.files,'p'); t('zip aceita arquivo binário',z2.length>Object.values(fp.files).filter(v=>v instanceof Uint8Array).reduce((a,b)=>a+b.length,0));
  t('tokens do site sem @font-face',!/@font-face/.test(fs.readFileSync(path.join(__dirname,'site','assets','css','ds-tokens.css'),'utf8'))); }
// v0.4.2: modelos
{ const css=out.files['base.css']; const usedT=new Set(); A.templates.forEach(tp=>{for(const m of tp.body.matchAll(/class="([^"]+)"/g)) m[1].split(/\s+/).forEach(c=>c&&/^[a-z0-9_-]+$/.test(c)&&usedT.add(c))});
  const missT=[...usedT].filter(c=>!new RegExp('\\.'+c.replace(/[-]/g,'\\-')+'(?![a-z0-9_-])').test(css)); t('toda classe dos modelos existe no base.css',missT.length===0,missT.join(','));
  const lp=A.templates.find(x=>x.id==='template-landing').body; t('landing sem preço',!/R\$|pricing/.test(lp));
  ['template-landing','template-article','template-article-blog','template-checkout'].forEach(id=>{const b=A.templates.find(x=>x.id===id).body; t(id+': cabeçalho e rodapé na cor da marca',/site-header--brand/.test(b)&&/site-footer--brand/.test(b))});
  t('modelos sem "negócio local"',!A.templates.some(x=>/neg[oó]cio local|açougue/i.test(x.body)));
  t('14 páginas de modelo em 5 sites',A.templates.length===14&&new Set(A.templates.map(x=>x.group)).size===5); }

// v0.8: modo escuro (Rulekeeper)
{let badD=0;for(let i=0;i<3000;i++){const x=E.derive({brand:R(),accent:R()});if(!x.reportDark.allPass){badD++;if(badD<4)console.log(JSON.stringify(x.input),JSON.stringify(x.reportDark.failures))}}
 t('escuro: 3000 combinacoes aleatorias, 0 falhas AAA',badD===0,badD+' falharam');
 for(const c of ['#ffffff','#000000','#ffff00','#808080','nope'])t('escuro extremo '+c,E.derive({brand:c,accent:c}).reportDark.allPass);
 const x=E.derive({});t('escuro tem os mesmos nomes de token do claro',JSON.stringify(Object.keys(x.dark).sort())===JSON.stringify(Object.keys(x.tokens).sort()));
 const css=E.exportFiles({},A).files['tokens.css'];t('tokens.css tem [data-theme="dark"] e auto',css.includes('[data-theme="dark"]{')&&css.includes('@media (prefers-color-scheme: dark)')&&css.includes('[data-theme="auto"]'));
 const rk=E.derive({brand:'#7a1420',accent:'#c9a227'});t('marca do Rulekeeper: página escura igual à do app (#1a0a0c)',rk.dark['surface.page']==='#1a0a0c',rk.dark['surface.page']);
 const f=E.exportFiles({},A).files;t('pacote traz DEFINICAO-DE-PRONTO.md',!!f['DEFINICAO-DE-PRONTO.md']&&f['DEFINICAO-DE-PRONTO.md'].includes('Crivo por componente'));
 t('llms.txt fala do modo escuro',f['llms.txt'].includes('escuro'));t('contrast-report tem seção do escuro',f['contrast-report.md'].includes('## Modo escuro'));
 t('base.css: títulos com reserva de fonte',!/var\(--font-display\)/.test(f['base.css']));
 const lf=E.exportFiles({font:'leitura'},A);t('fonte Leitura: Atkinson no texto e Archivo nos títulos',lf.files['tokens.css'].includes('--font-display: "Archivo"')&&lf.fontFiles.includes('fonts/archivo-latin-wght-normal.woff2'));}
// v0.4.3: fundo da página e site pronto
{ ['branco','suave','marca'].forEach(bg=>{ for(let i=0;i<200;i++){const b='#'+Math.floor(Math.random()*16777215).toString(16).padStart(6,'0'),a='#'+Math.floor(Math.random()*16777215).toString(16).padStart(6,'0');const d=E.derive({brand:b,accent:a,bg});if(!d.report.allPass){t('fundo '+bg+' passa AAA com '+b,false);return}} t('fundo '+bg+': 200 marcas aleatórias passam AAA',true)});
  t('fundo marca usa o tom claro da marca',E.derive({bg:'marca'}).tokens['surface.page']==='#e8efea');
  const sp=E.sitePackage({name:'Padaria Sol',font:'archivo',bg:'suave'},A,{template:'template-ecommerce-lista',about:'Padaria de bairro',logo:{ext:'svg',bytes:new Uint8Array([60])},photos:[{name:'foto-1.jpg',bytes:new Uint8Array([1]),alt:'Pães'}]});
  t('loja leva as 3 telas e index',['index','template-ecommerce','template-ecommerce-lista','template-ecommerce-produto'].every(n=>sp.files['site/'+n+'.html']));
  t('site usa caminhos da própria pasta',/href="tokens\.css"/.test(sp.files['site/index.html'])&&!/\.\.\//.test(sp.files['site/index.html']));
  t('logo no cabeçalho com texto alternativo',/<img class="brand-logo" src="logo\.svg" alt="Padaria Sol">/.test(sp.files['site/index.html'])&&!!sp.files['site/logo.svg']);
  t('foto no destaque com descrição',/promo__photo" src="fotos\/foto-1\.jpg" alt="Pães"/.test(sp.files['site/index.html']));
  t('pedido para IA com o negócio e as regras',/Padaria de bairro/.test(sp.files['PEDIDO-PARA-IA.md'])&&/AGENTS\.md/.test(sp.files['PEDIDO-PARA-IA.md']));
  t('guia de publicação e leia-me',!!sp.files['COMO-PUBLICAR.md']&&!!sp.files['LEIA-ME.md']&&!!sp.files['design-system/AGENTS.md']);
  t('fontes pedidas para site e design-system',sp.fontFiles.includes('site/fonts/archivo-latin-wght-normal.woff2')&&sp.fontFiles.includes('design-system/fonts/OFL-archivo.txt'));
  const sem=E.sitePackage({name:'X'},A,{}); t('sem logo, o nome continua em texto',/site-header__brand" href="#">X</.test(sem.files['site/index.html']));
  t('guia de publicação só promete o que veio no pacote',/fontes, o seu logo e as suas fotos\./.test(sp.files['COMO-PUBLICAR.md'])&&/tudo: páginas e cores\./.test(sem.files['COMO-PUBLICAR.md'])); }
// zip
const z=E.zip(out.files,'meu-design-system'); fs.writeFileSync(require('os').tmpdir()+'/test.zip',Buffer.from(z)); console.log('zip bytes',z.length);
// v0.4.3: servidor MCP local dentro do pacote
{ const os=require('os'),cp=require('child_process');
  const pk=E.exportFiles({name:'MCP Teste',brand:'#17352a'},A).files; const dir=fs.mkdtempSync(path.join(os.tmpdir(),'dsmcp-'));
  for(const [n,c] of Object.entries(pk)){const f=path.join(dir,n);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,c instanceof Uint8Array?Buffer.from(c):c)}
  t('pacote traz mcp/servidor.cjs e LEIA-ME',!!pk['mcp/servidor.cjs']&&!!pk['mcp/LEIA-ME.md']);
  const msgs=[{jsonrpc:'2.0',id:1,method:'initialize',params:{protocolVersion:'2025-06-18',capabilities:{},clientInfo:{name:'t',version:'1'}}},{jsonrpc:'2.0',method:'notifications/initialized'},{jsonrpc:'2.0',id:2,method:'tools/list'},
    {jsonrpc:'2.0',id:3,method:'tools/call',params:{name:'buscar_componente',arguments:{pedido:'aviso de cookies'}}},{jsonrpc:'2.0',id:4,method:'tools/call',params:{name:'obter_componente',arguments:{nome:'btn'}}},
    {jsonrpc:'2.0',id:5,method:'tools/call',params:{name:'verificar_contraste',arguments:{texto:'#777777',fundo:'#ffffff'}}},{jsonrpc:'2.0',id:6,method:'tools/call',params:{name:'obter_componente',arguments:{nome:'carrossel-magico'}}},
    {jsonrpc:'2.0',id:7,method:'resources/list'}];
  const out=cp.execFileSync('node',[path.join(dir,'mcp/servidor.cjs')],{input:msgs.map(m=>JSON.stringify(m)).join('\n')+'\n'}).toString().trim().split('\n').map(l=>JSON.parse(l));
  const by=id=>out.find(r=>r.id===id); const txt=id=>JSON.parse(by(id).result.content[0].text);
  t('MCP: initialize responde com nome e ferramentas',by(1).result.serverInfo.name==='prumo'&&!!by(1).result.capabilities.tools);
  t('MCP: notificação não gera resposta',out.length===7);
  t('MCP: 7 ferramentas',by(2).result.tools.length===7);
  t('MCP: busca acha cookies',JSON.stringify(txt(3)).includes('cookie'));
  t('MCP: componente traz HTML pronto',/class="btn/.test(txt(4).html||''));
  t('MCP: #777 em branco não passa AAA',txt(5).texto_normal_AAA===false);
  t('MCP: peça inexistente vira erro, sem inventar',by(6).result.isError===true);
  t('MCP: recursos incluem AGENTS.md',by(7).result.resources.some(r=>r.name==='AGENTS.md'));
  fs.rmSync(dir,{recursive:true,force:true}); }

console.log(fail?('FALHAS: '+fail):'TUDO OK'); process.exit(fail?1:0);
