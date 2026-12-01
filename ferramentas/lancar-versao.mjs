#!/usr/bin/env node
// Lança uma versão nova do Prumo a partir das notas em mudancas/.
// Roda sozinho no GitHub quando um PR entra no main (.github/workflows/lancar-versao.yml).
// Também dá para rodar à mão: node ferramentas/lancar-versao.mjs [--simular]
//
// O que faz:
//  1. lê mudancas/*.md (menos README.md); sem notas, sai sem fazer nada
//  2. decide a versão: alguma nota "quebra" sobe o número do meio (0.x), senão sobe o último
//  3. anota a versão que sai em versoes.json (versão -> commit atual)
//  4. monta e testa o Prumo (precisa dar TUDO OK)
//  5. copia o motor montado para motor/, atualiza prumo.json e MUDANCAS.md, apaga as notas
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SIMULAR = process.argv.includes('--simular');
const TIPOS = ['quebra', 'novo', 'ajuste'];
const p = (...a) => path.join(RAIZ, ...a);
const falha = (m) => { console.error('ERRO: ' + m); process.exit(1); };

export function lerNotas(dir = p('mudancas')) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((n) => n.endsWith('.md') && n.toLowerCase() !== 'readme.md').sort().map((nome) => {
    const txt = fs.readFileSync(path.join(dir, nome), 'utf8').replace(/\r\n/g, '\n');
    const m = txt.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
    if (!m) throw new Error(`mudancas/${nome}: falta o cabeçalho com "tipo" (veja mudancas/README.md)`);
    const tipo = (m[1].match(/^tipo:\s*([a-z]+)/m) || [])[1];
    if (!TIPOS.includes(tipo)) throw new Error(`mudancas/${nome}: tipo "${tipo || ''}" inválido. Use ${TIPOS.join(', ')}.`);
    const itens = m[2].split('\n').filter((l) => /^\s*-\s+\S/.test(l)).map((l) => l.replace(/^\s*-\s+/, '').trim());
    if (!itens.length) throw new Error(`mudancas/${nome}: escreva pelo menos um item começando com "- "`);
    return { nome, tipo, itens };
  });
}

export function proximaVersao(atual, notas) {
  const [ma, mi, pa] = atual.split('.').map(Number);
  const quebra = notas.some((n) => n.tipo === 'quebra');
  if (ma === 0) return quebra ? `0.${mi + 1}.0` : `0.${mi}.${pa + 1}`;
  if (quebra) return `${ma + 1}.0.0`;
  return notas.some((n) => n.tipo === 'novo') ? `${ma}.${mi + 1}.0` : `${ma}.${mi}.${pa + 1}`;
}

function rodar(cmd, args, cwd) {
  return execFileSync(cmd, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'], maxBuffer: 64 * 1024 * 1024 });
}

export function montarETestar() {
  const ds = p('dsweb');
  rodar('python3', ['build_web.py'], ds);
  rodar('node', ['build.js'], p('showcase'));
  rodar('python3', ['montar_prumo.py'], ds);
  const t = rodar('node', ['test_engine.js'], ds);
  if (!/TUDO OK/.test(t)) { console.log(t); falha('os testes não deram TUDO OK. Nada foi lançado.'); }
  return p('dsweb', 'dist', 'site-prumo', 'prumo');
}

function main() {
  let notas;
  try { notas = lerNotas(); } catch (e) { falha(e.message); }
  if (!notas.length) { console.log('Nenhuma nota em mudancas/. Nada a lançar.'); return; }

  const info = JSON.parse(fs.readFileSync(p('prumo.json'), 'utf8'));
  const antiga = info.versao;
  const nova = proximaVersao(antiga, notas);
  const hoje = new Date().toISOString().slice(0, 10);
  const itens = [
    ...notas.filter((n) => n.tipo === 'quebra').flatMap((n) => n.itens.map((i) => '**QUEBRA**: ' + i)),
    ...notas.filter((n) => n.tipo === 'novo').flatMap((n) => n.itens),
    ...notas.filter((n) => n.tipo === 'ajuste').flatMap((n) => n.itens),
  ];
  console.log(`Versão ${antiga} -> ${nova} (${notas.length} nota(s))`);
  itens.forEach((i) => console.log('  - ' + i));
  if (SIMULAR) { console.log('\n(--simular: nada foi alterado)'); return; }

  // 3. guarda onde está a versão que sai
  const hist = fs.existsSync(p('versoes.json')) ? JSON.parse(fs.readFileSync(p('versoes.json'), 'utf8')) : {};
  if (antiga && antiga !== '0.0.0') hist[antiga] = rodar('git', ['rev-parse', 'HEAD'], RAIZ).trim();

  // 4. monta e testa
  process.env.PRUMO_VERSAO = nova;
  const build = montarETestar();

  // 5. motor, versão, lista de mudanças
  fs.copyFileSync(path.join(build, 'assets/js/ds-engine.js'), p('motor/ds-engine.js'));
  fs.copyFileSync(path.join(build, 'assets/js/ds-assets.js'), p('motor/ds-assets.js'));
  fs.rmSync(p('motor/fonts'), { recursive: true, force: true });
  fs.cpSync(path.join(build, 'assets/fonts'), p('motor/fonts'), { recursive: true });
  fs.writeFileSync(p('versoes.json'), JSON.stringify(hist, null, 2) + '\n');
  fs.writeFileSync(p('prumo.json'), JSON.stringify({ ...info, versao: nova, data: hoje }, null, 2) + '\n');
  const mud = fs.readFileSync(p('MUDANCAS.md'), 'utf8');
  const bloco = `## ${nova} (${hoje})\n${itens.map((i) => '- ' + i).join('\n')}\n\n`;
  const pos = mud.search(/^## /m);
  fs.writeFileSync(p('MUDANCAS.md'), pos < 0 ? mud.trimEnd() + '\n\n' + bloco : mud.slice(0, pos) + bloco + mud.slice(pos));
  notas.forEach((n) => fs.rmSync(p('mudancas', n.nome)));
  console.log(`\nPrumo ${nova} pronto. Commit: "Prumo ${nova}".`);
  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `versao=${nova}\n`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
