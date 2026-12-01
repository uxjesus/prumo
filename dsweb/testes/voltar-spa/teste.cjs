const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const res=[];
async function page(noNav){const p=await b.newPage(); if(noNav) await p.addInitScript(()=>{try{delete window.navigation}catch(e){} Object.defineProperty(window,'navigation',{value:undefined,configurable:true})}); return p;}
const t=async p=>p.textContent('#t');
// A: Navigation API, home -> lista -> ficha -> Voltar => lista; Voltar => home
let p=await page(false); await p.goto('http://localhost:8766/'); await p.click('#go-lista'); await p.click('#go-ficha'); await p.click('[data-ds-back]'); await p.waitForTimeout(200); const a1=await t(p); await p.click('[data-ds-back]'); await p.waitForTimeout(200); res.push(['A nav api ficha->lista->home', a1, await t(p), a1==='lista'&&await t(p)==='home']); await p.close();
// B: direct entry on /ficha (no history) => reserva
p=await page(false); await p.goto('http://localhost:8766/ficha'); await p.click('[data-ds-back]'); await p.waitForTimeout(300); res.push(['B entrada direta -> reserva', await t(p), (await t(p))==='reserva']); await p.close();
// C: no Navigation API, no track => falls to href (old behaviour)
p=await page(true); await p.goto('http://localhost:8766/'); await p.click('#go-lista'); await p.click('[data-ds-back]'); await p.waitForTimeout(300); res.push(['C sem nav api, sem track -> reserva', await t(p), (await t(p))==='reserva']); await p.close();
// D: no Navigation API + trackHistory => lista->home ; then at home? direct entry check
p=await page(true); await p.goto('http://localhost:8766/?track'); const hasNav=await p.evaluate(()=>!!window.navigation); await p.click('#go-lista'); await p.click('#go-ficha'); await p.click('[data-ds-back]'); await p.waitForTimeout(200); const d1=await t(p); await p.click('[data-ds-back]'); await p.waitForTimeout(200); res.push(['D track (nav='+hasNav+') ficha->lista->home', d1, await t(p), d1==='lista'&&(await t(p))==='home']); await p.close();
// E: track, direct entry on /lista => reserva
p=await page(true); await p.goto('http://localhost:8766/lista?track'); await p.click('[data-ds-back]'); await p.waitForTimeout(300); res.push(['E track entrada direta -> reserva', await t(p), (await t(p))==='reserva']); await p.close();
// F: decider false => reserva even with history ; decider true => back
p=await page(false); await p.goto('http://localhost:8766/?decider'); await p.click('#go-lista'); await p.click('[data-ds-back]'); await p.waitForTimeout(300); const f1=await t(p); res.push(['F decider false -> reserva', f1, f1==='reserva']); await p.close();
p=await page(false); await p.goto('http://localhost:8766/?decider'); await p.evaluate(()=>window.__ok=true); await p.click('#go-lista'); await p.click('[data-ds-back]'); await p.waitForTimeout(300); res.push(['G decider true -> home', await t(p), (await t(p))==='home']); await p.close();
// H: ctrl-click not intercepted
for(const r of res) console.log(r.at(-1)?'ok  ':'FAIL', r.slice(0,-1).join(' | '));
await b.close();})();
