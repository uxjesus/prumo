#!/usr/bin/env node
// Confere as regras de um PR do Prumo (roda no GitHub, em .github/workflows/verificar.yml).
// Lê do ambiente: PR_BODY (texto do PR), PR_LABELS (JSON com os nomes das etiquetas), BASE_REF (ex.: origin/main).
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { lerNotas } from './lancar-versao.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const corpo = (process.env.PR_BODY || '').replace(/\r\n/g, '\n').replace(/<!--[\s\S]*?-->/g, '');
const etiquetas = JSON.parse(process.env.PR_LABELS || '[]');
const base = process.env.BASE_REF || 'origin/main';
const tem = (e) => etiquetas.includes(e);
const erros = [];

const mudados = execFileSync('git', ['diff', '--name-only', `${base}...HEAD`], { cwd: RAIZ, encoding: 'utf8' }).split('\n').filter(Boolean);
const mexeNoPrumo = mudados.some((f) => /^(dsweb|showcase)\//.test(f));
const gerados = mudados.filter((f) => /^(motor\/|prumo\.json$|versoes\.json$|MUDANCAS\.md$)/.test(f));

// 1. nota de mudança
let notas = [];
try { notas = lerNotas(); } catch (e) { erros.push(e.message); }
const notasNovas = mudados.filter((f) => /^mudancas\/(?!README\.md$).+\.md$/i.test(f));
if (mexeNoPrumo && !notasNovas.length && !tem('sem-versao')) {
  erros.push('Falta a nota de mudança em mudancas/ (veja mudancas/README.md). Se o PR não muda o Prumo, use a etiqueta "sem-versao".');
}

// 2. mudança que quebra precisa do OK do Érick
if (notas.some((n) => n.tipo === 'quebra') && !tem('ok-do-erick')) {
  erros.push('Tem nota "quebra": o PR só pode entrar com a etiqueta "ok-do-erick" (só o Érick coloca).');
}

// 3. arquivos que só o lançamento mexe
if (gerados.length && !tem('lancamento')) {
  erros.push('Estes arquivos são gerados no lançamento e não devem ser editados no PR: ' + gerados.join(', ') + '.');
}

// 4. fontes pesquisadas e Definição de Pronto
const secao = (titulo) => { const m = corpo.match(new RegExp('##\\s*' + titulo + '[^\\n]*\\n([\\s\\S]*?)(?=\\n##\\s|$)', 'i')); return m ? m[1].trim() : null; };
const fontes = secao('Fontes pesquisadas');
if (fontes === null) erros.push('O PR não tem a seção "Fontes pesquisadas" (use o modelo do PR).');
else if (!/https?:\/\//.test(fontes) && fontes.replace(/[-\s]/g, '').length < 30) {
  erros.push('"Fontes pesquisadas" está vazia: cite as fontes (link + o que tirou delas) ou explique por que não precisou pesquisar.');
}
if (secao('Defini[çc][ãa]o de Pronto') === null) erros.push('O PR não tem a seção "Definição de Pronto" (use o modelo do PR).');

if (erros.length) { console.error('PR fora das regras do Prumo (AGENTS.md):\n- ' + erros.join('\n- ')); process.exit(1); }
console.log(`Regras do PR OK (${mudados.length} arquivo(s), ${notas.length} nota(s)).`);
