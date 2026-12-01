#!/usr/bin/env node
// Trava do fiscal: o site do Prumo não pode ter MAIS erros do fiscal do que o registrado em
// ferramentas/fiscal-base.json. Pode ter menos (aí atualize a base com --atualizar, para travar o ganho).
// É a técnica de "catraca" usada para dívida técnica (ex.: Betterer): não exige zerar de uma vez,
// mas impede piorar.
//
// Uso (depois de montar o Prumo, veja AGENTS.md):
//   node ferramentas/fiscal-trava.mjs              confere
//   node ferramentas/fiscal-trava.mjs --atualizar  grava a contagem atual como nova base
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = path.join(RAIZ, 'dsweb', 'dist', 'site-prumo', 'prumo');
const FISCAL = path.join(RAIZ, 'dsweb', 'src', 'fiscal.cjs');
const BASE = path.join(RAIZ, 'ferramentas', 'fiscal-base.json');

if (!fs.existsSync(path.join(SITE, 'index.html'))) {
  console.error('ERRO: monte o Prumo antes (veja AGENTS.md, seção 4).'); process.exit(1);
}
// Parte estática do fiscal: é determinística e rápida. A parte com navegador fica para o fiscal do projeto.
// A saída vai para um arquivo: o fiscal encerra com process.exit e, num pipe, a saída grande chega cortada.
const tmp = path.join(os.tmpdir(), `prumo-fiscal-${process.pid}.json`);
const fd = fs.openSync(tmp, 'w');
const r = spawnSync(process.execPath, [FISCAL, SITE, '--ds', SITE, '--sem-navegador', '--json'], { stdio: ['ignore', fd, 'pipe'], encoding: 'utf8' });
fs.closeSync(fd);
const saida = fs.readFileSync(tmp, 'utf8'); fs.rmSync(tmp, { force: true });
let j;
try { j = JSON.parse(saida); } catch (e) { console.error('ERRO: o fiscal não respondeu em JSON.\n' + saida.slice(0, 2000) + (r.stderr || '')); process.exit(1); }

const contar = (lista) => (lista || []).reduce((c, e) => ((c[e.regra] = (c[e.regra] || 0) + 1), c), {});
const atual = { erros: contar(j.erros), total: (j.erros || []).length };

if (process.argv.includes('--atualizar') || !fs.existsSync(BASE)) {
  fs.writeFileSync(BASE, JSON.stringify(atual, null, 2) + '\n');
  console.log(`Base do fiscal gravada: ${atual.total} erro(s).`); process.exit(0);
}

const base = JSON.parse(fs.readFileSync(BASE, 'utf8'));
const piorou = Object.entries(atual.erros).filter(([k, v]) => v > (base.erros[k] || 0));
if (piorou.length) {
  console.error('O fiscal piorou no site do Prumo:');
  piorou.forEach(([k, v]) => console.error(`  ${k}: ${base.erros[k] || 0} -> ${v}`));
  const novos = (j.erros || []).filter((e) => piorou.some(([k]) => k === e.regra)).slice(0, 15);
  novos.forEach((e) => console.error(`  - [${e.regra}] ${e.arquivo}:${e.linha || ''} ${e.msg} -> ${e.como}`));
  process.exit(1);
}
const melhorou = atual.total < base.total;
console.log(`Fiscal OK: ${atual.total} erro(s), base ${base.total}.` + (melhorou ? ' Melhorou! Rode com --atualizar e inclua fiscal-base.json no PR para travar o ganho.' : ''));
