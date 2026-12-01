#!/usr/bin/env node
/* SPDX-License-Identifier: MIT
   Copyright (c) 2026 Érick Jesus — Prumo
   atualizar-prumo.mjs — mantém o Prumo de um projeto em dia, sem trabalho manual.

   Fica na raiz do projeto (ou em scripts/) junto com prumo.config.json. Sem dependências: só Node 18+ e git.

   node atualizar-prumo.mjs --verificar        só confere se há versão nova (não muda nada)
   node atualizar-prumo.mjs                    atualiza se a versão nova for segura
   node atualizar-prumo.mjs --aceitar-quebra   atualiza mesmo com mudança que quebra (só com OK de uma pessoa)
   node atualizar-prumo.mjs --desfazer         volta para a versão anterior (usa o último backup)
   node atualizar-prumo.mjs --versao 0.12.4    instala uma versão específica
   Opções: --config <arquivo> (padrão: prumo.config.json na pasta atual)

   Saída (para a IA decidir o próximo passo):
     0  em dia, ou atualizado com sucesso
     10 há versão nova segura (só com --verificar)
     11 há versão nova com mudança que QUEBRA: mostre a lista a uma pessoa e peça OK
     12 atualizou, mas o fiscal reprovou: corrija antes de seguir
     1  erro (sem rede, configuração errada...). Nada foi alterado. */

import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import vm from 'node:vm';
import { execFileSync, spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const has = (f) => args.includes(f);
const val = (f) => { const i = args.indexOf(f); return i >= 0 ? args[i + 1] : undefined; };
const say = (s = '') => process.stdout.write(s + '\n');
const fail = (s) => { process.stderr.write('ERRO: ' + s + '\n'); process.exit(1); };

const configPath = path.resolve(val('--config') || 'prumo.config.json');
if (!fs.existsSync(configPath)) fail('não achei ' + configPath + '. Copie o prumo.config.exemplo.json do repositório do Prumo e ajuste a marca e a pasta.');
const root = path.dirname(configPath);
const cfg = JSON.parse(fs.readFileSync(configPath, 'utf8'));
const repo = cfg.repositorio || 'https://github.com/uxjesus/prumo';
const pasta = path.resolve(root, cfg.pasta || 'prumo');
const atual = cfg.versao || '0.0.0';

// ---------- versões ----------
const parse = (v) => String(v).replace(/^v/, '').split('.').map((n) => parseInt(n, 10) || 0);
const cmp = (a, b) => { const x = parse(a), y = parse(b); for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) - (y[i] || 0); return 0; };

function git(a, opts = {}) { return execFileSync('git', a, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], ...opts }); }

// A versão mais nova é sempre a do ramo main (prumo.json). Versões antigas ficam em versoes.json (versão -> commit).
function clonarMain() {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'prumo-'));
  // O repositório também guarda a fonte do Prumo (fotos, site). O projeto só precisa do motor:
  // baixa só motor/, ferramentas/ e os arquivos da raiz. Git antigo sem esse recurso cai no clone normal.
  try {
    try {
      git(['clone', '--quiet', '--depth', '1', '--filter=blob:none', '--sparse', repo, tmp]);
      git(['-C', tmp, 'sparse-checkout', 'set', 'motor', 'ferramentas']);
    } catch (e1) {
      fs.rmSync(tmp, { recursive: true, force: true }); fs.mkdirSync(tmp, { recursive: true });
      git(['clone', '--quiet', '--depth', '1', repo, tmp]);
    }
  }
  catch (e) { fs.rmSync(tmp, { recursive: true, force: true }); fail('não consegui ler ' + repo + ' (sem rede ou sem acesso ao GitHub). Nada foi alterado.\n' + (e.stderr || e.message)); }
  return tmp;
}
function lerJson(dir, nome, padrao) { const f = path.join(dir, nome); return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : padrao; }
function baixarCommit(sha) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'prumo-'));
  try {
    git(['init', '--quiet', tmp]);
    git(['-C', tmp, 'fetch', '--quiet', '--depth', '1', repo, sha]);
    git(['-C', tmp, 'checkout', '--quiet', 'FETCH_HEAD']);
  } catch (e) { fs.rmSync(tmp, { recursive: true, force: true }); fail('não consegui baixar o commit ' + sha + ' de ' + repo + '.\n' + (e.stderr || e.message)); }
  return tmp;
}

// MUDANCAS.md: "## 0.12.4 (2026-12-01)" seguido de itens; item com "QUEBRA" = mudança que quebra.
function mudancas(dir, de, ate) {
  const f = path.join(dir, 'MUDANCAS.md');
  if (!fs.existsSync(f)) return [];
  const blocos = []; let cur = null;
  for (const linha of fs.readFileSync(f, 'utf8').split('\n')) {
    const m = linha.match(/^##\s+v?(\d+\.\d+\.\d+)/);
    if (m) { cur = { versao: m[1], titulo: linha.replace(/^##\s+/, ''), itens: [] }; blocos.push(cur); continue; }
    if (cur && /^\s*[-*]\s+/.test(linha)) cur.itens.push(linha.replace(/^\s*[-*]\s+/, '').trim());
  }
  return blocos.filter((b) => cmp(b.versao, de) > 0 && cmp(b.versao, ate) <= 0).sort((a, b) => cmp(a.versao, b.versao));
}

function mostrarMudancas(lista) {
  for (const b of lista) {
    say('  ' + b.titulo);
    for (const i of b.itens) say('    ' + (/QUEBRA/.test(i) ? '!! ' : '- ') + i);
  }
}

// ---------- gerar o pacote com a marca do projeto ----------
function gerar(dir) {
  const req = createRequire(path.join(dir, 'motor', 'x.js'));
  const E = req('./ds-engine.js');
  const ctx = { window: {} }; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(dir, 'motor', 'ds-assets.js'), 'utf8'), ctx);
  const A = ctx.window.DS_ASSETS;
  const marca = { ...E.DEFAULTS, ...(cfg.marca || {}) };
  const out = E.exportFiles(marca, A);
  const files = { ...out.files };
  for (const f of out.fontFiles || []) {
    const src = path.join(dir, 'motor', 'fonts', path.basename(f));
    if (fs.existsSync(src)) files[f] = fs.readFileSync(src);
  }
  return files;
}

function copiarPasta(de, para) { fs.mkdirSync(para, { recursive: true }); fs.cpSync(de, para, { recursive: true }); }

function backupDir() { return path.join(root, '.prumo-backup'); }

function desfazer() {
  const b = backupDir();
  const lista = fs.existsSync(b) ? fs.readdirSync(b).filter((n) => fs.statSync(path.join(b, n)).isDirectory()).sort() : [];
  if (!lista.length) fail('não há backup para voltar.');
  const ultimo = lista[lista.length - 1];
  const meta = JSON.parse(fs.readFileSync(path.join(b, ultimo, 'backup.json'), 'utf8'));
  fs.rmSync(pasta, { recursive: true, force: true });
  if (meta.tinhaPasta) copiarPasta(path.join(b, ultimo, 'pasta'), pasta);
  fs.writeFileSync(configPath, JSON.stringify({ ...cfg, versao: meta.versao }, null, 2) + '\n');
  fs.rmSync(path.join(b, ultimo), { recursive: true, force: true });
  say('Voltei o Prumo para a versão ' + meta.versao + '.');
  process.exit(0);
}

function rodarFiscal() {
  const f = cfg.fiscal; if (!f) return null;
  if (!fs.existsSync(path.join(pasta, 'fiscal.cjs'))) { say('\n(Esta versão do Prumo ainda não tem o fiscal; pulei.)'); return null; }
  if (f.antes) {
    say('\nPreparando para o fiscal: ' + f.antes);
    const r = spawnSync(f.antes, { cwd: root, shell: true, stdio: 'inherit' });
    if (r.status !== 0) return { codigo: 1, motivo: 'o comando "' + f.antes + '" falhou' };
  }
  const alvo = path.resolve(root, f.pasta || '.');
  say('\nFiscal do Prumo em ' + path.relative(root, alvo) + ' ...');
  const r = spawnSync(process.execPath, [path.join(pasta, 'fiscal.cjs'), alvo], { cwd: root, stdio: 'inherit' });
  return { codigo: r.status };
}

// ---------- fluxo ----------
if (has('--desfazer')) desfazer();

let dir = clonarMain();
const ultima = lerJson(dir, 'prumo.json', {}).versao;
const historico = lerJson(dir, 'versoes.json', {});
if (!ultima) { fs.rmSync(dir, { recursive: true, force: true }); fail('o repositório ' + repo + ' ainda não tem versão publicada (falta prumo.json).'); }
const alvo = val('--versao') || ultima;
if (alvo !== ultima) {
  const sha = historico[alvo];
  if (!sha) { fs.rmSync(dir, { recursive: true, force: true }); fail('a versão ' + alvo + ' não existe. Publicadas: ' + Object.keys(historico).concat(ultima).sort(cmp).join(', ')); }
  fs.rmSync(dir, { recursive: true, force: true });
  dir = baixarCommit(sha);
}
if (cmp(alvo, atual) <= 0 && !val('--versao')) {
  fs.rmSync(dir, { recursive: true, force: true });
  say('Prumo em dia (versão ' + atual + ').');
  process.exit(0);
}

const sair = (c) => { fs.rmSync(dir, { recursive: true, force: true }); process.exit(c); };
{
  const lista = mudancas(dir, atual, alvo);
  const quebras = lista.flatMap((b) => b.itens.filter((i) => /QUEBRA/.test(i)));
  say('Prumo: versão instalada ' + atual + ', versão nova ' + alvo + '.');
  if (lista.length) { say('O que mudou:'); mostrarMudancas(lista); }

  if (has('--verificar')) {
    say(quebras.length ? '\nTem ' + quebras.length + ' mudança(s) que QUEBRAM (marcadas com !!). Precisa do OK de uma pessoa.' : '\nAtualização segura. Rode sem --verificar para instalar.');
    sair(quebras.length ? 11 : 10);
  }
  if (quebras.length && !has('--aceitar-quebra')) {
    say('\nNÃO atualizei: tem ' + quebras.length + ' mudança(s) que QUEBRAM (marcadas com !!).');
    say('Mostre a lista para uma pessoa. Com o OK dela, rode de novo com --aceitar-quebra.');
    sair(11);
  }

  const files = gerar(dir);

  // backup da pasta atual
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const b = path.join(backupDir(), stamp + '_v' + atual);
  fs.mkdirSync(b, { recursive: true });
  const tinhaPasta = fs.existsSync(pasta);
  if (tinhaPasta) copiarPasta(pasta, path.join(b, 'pasta'));
  fs.writeFileSync(path.join(b, 'backup.json'), JSON.stringify({ versao: atual, tinhaPasta, data: new Date().toISOString() }, null, 2));
  // guarda só os 3 últimos backups
  const todos = fs.readdirSync(backupDir()).sort();
  for (const velho of todos.slice(0, Math.max(0, todos.length - 3))) fs.rmSync(path.join(backupDir(), velho), { recursive: true, force: true });

  // escreve os arquivos novos (arquivos que o projeto pôs na pasta e o Prumo não gera ficam onde estão)
  const manter = new Set(cfg.manter || []);
  let n = 0;
  for (const [rel, conteudo] of Object.entries(files)) {
    if (manter.has(rel)) continue;
    const dest = path.join(pasta, rel);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, conteudo); n++;
  }
  fs.writeFileSync(path.join(pasta, 'PRUMO-VERSAO.json'), JSON.stringify({ versao: alvo, atualizadoEm: new Date().toISOString(), repositorio: repo, marca: cfg.marca || {} }, null, 2) + '\n');
  fs.writeFileSync(configPath, JSON.stringify({ ...cfg, versao: alvo }, null, 2) + '\n');

  // o próprio atualizador também se mantém em dia
  const novo = path.join(dir, 'ferramentas', 'atualizar-prumo.mjs');
  const eu = fileURLToPath(import.meta.url);
  if (alvo === ultima && fs.existsSync(novo) && fs.readFileSync(novo, 'utf8') !== fs.readFileSync(eu, 'utf8')) { fs.copyFileSync(novo, eu); say('(O atualizador também foi atualizado.)'); }

  say('\nPronto: Prumo ' + atual + ' -> ' + alvo + ' em ' + path.relative(root, pasta) + ' (' + n + ' arquivos). Backup em ' + path.relative(root, b) + '.');
  say('Para voltar: node ' + path.relative(root, eu) + ' --desfazer');

  const fis = rodarFiscal();
  if (fis && fis.codigo !== 0) {
    say('\nO fiscal não aprovou' + (fis.motivo ? ' (' + fis.motivo + ')' : '') + '. Corrija antes de seguir, ou volte com --desfazer.');
    sair(12);
  }
  if (fis) say('\nFiscal APROVADO.');
  else if (!cfg.fiscal) say('\nAgora: rode os testes do projeto e o fiscal (node ' + path.relative(root, path.join(pasta, 'fiscal.cjs')) + ' <pasta do site>).');
  sair(0);
}
