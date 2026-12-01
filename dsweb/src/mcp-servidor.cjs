#!/usr/bin/env node
// SPDX-License-Identifier: MIT
// Servidor MCP do Prumo, design system aberto de Érick Jesus (v0.4.3).
// MCP (Model Context Protocol) é o jeito padrão de uma IA consultar uma ferramenta.
// Com ele, a IA pergunta ao design system só o que precisa (uma peça, um token, uma regra)
// em vez de ler o pacote inteiro, e fica mais difícil ela inventar peças.
// Roda no seu computador, sem internet e sem instalar nada além do Node.js 18+.
// Não envia nada para lugar nenhum: só lê os arquivos desta pasta do pacote.
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(process.env.DS_PACOTE || path.join(__dirname, '..'));
const NOME = 'prumo', VERSAO = '0.5.0';

function ler(rel) { try { return fs.readFileSync(path.join(ROOT, rel), 'utf8'); } catch (e) { return null; } }
function json(rel) { const t = ler(rel); try { return t ? JSON.parse(t) : null; } catch (e) { return null; } }
const CAT = json('components.json') || { components: [] };
const TOKENS = json('tokens.json') || {};
const COMPS = CAT.components || [];
const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

function achar(nome) { const n = norm(nome).replace(/^\./, ''); return COMPS.find(c => norm(c.name) === n) || COMPS.find(c => norm(c.title) === n) || COMPS.find(c => (c.classes || []).some(k => norm(String(k).split(/\s/)[0]) === n)); }
function resumo(c) { return { nome: c.name, titulo: c.title, nivel: c.level, categoria: c.category, para_que_serve: c.purpose }; }
function hex2rgb(h) { h = String(h).trim().replace('#', ''); if (h.length === 3) h = h.split('').map(x => x + x).join(''); if (!/^[0-9a-f]{6}$/i.test(h)) return null; return [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16) / 255); }
function lum(rgb) { const f = v => v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); const [r, g, b] = rgb.map(f); return 0.2126 * r + 0.7152 * g + 0.0722 * b; }
function tokenAchatado(obj, pre, out) {
  for (const k of Object.keys(obj || {})) {
    if (k.startsWith('$')) continue; const v = obj[k], p = pre ? pre + '.' + k : k;
    if (v && typeof v === 'object' && '$value' in v) { const val = v.$value; out.push({ token: p, tipo: v.$type, valor: val && val.hex ? val.hex : val, uso: v.$description || '' }); }
    else if (v && typeof v === 'object') tokenAchatado(v, p, out);
  }
  return out;
}
const TOKS = tokenAchatado(TOKENS, '', []);

const TOOLS = [
  { name: 'listar_componentes', description: 'Lista as peças do design system (nome, nível, categoria e para que serve). Use antes de montar qualquer tela.',
    inputSchema: { type: 'object', properties: { categoria: { type: 'string', description: 'Filtra pela categoria (opcional).' }, nivel: { type: 'string', description: 'átomo, molécula, organismo ou template (opcional).' } } } },
  { name: 'buscar_componente', description: 'Procura a peça certa para um pedido em linguagem comum (ex.: "botão de comprar", "aviso de cookies"). Devolve as mais prováveis.',
    inputSchema: { type: 'object', properties: { pedido: { type: 'string' } }, required: ['pedido'] } },
  { name: 'obter_componente', description: 'Devolve tudo de uma peça: quando usar, quando NÃO usar, variantes, regras de acessibilidade, tokens, o HTML pronto e o schema das propriedades.',
    inputSchema: { type: 'object', properties: { nome: { type: 'string', description: 'Nome da peça ou classe principal, ex.: button, btn, cookie-banner.' } }, required: ['nome'] } },
  { name: 'listar_tokens', description: 'Lista os tokens (cores por intenção, espaço, raio, fonte) com o valor desta marca. Nunca use valor solto: use estes.',
    inputSchema: { type: 'object', properties: { filtro: { type: 'string', description: 'Parte do nome, ex.: color.intent.text, space, radius (opcional).' } } } },
  { name: 'verificar_contraste', description: 'Mede o contraste entre duas cores e diz se passa no nível AAA (7:1 para texto, 4,5:1 para texto grande) e AA.',
    inputSchema: { type: 'object', properties: { texto: { type: 'string', description: 'Cor do texto em hex, ex.: #17352a' }, fundo: { type: 'string', description: 'Cor do fundo em hex' } }, required: ['texto', 'fundo'] } },
  { name: 'listar_modelos', description: 'Lista os modelos de página prontos (loja, landing, painel, login, artigo, checkout, erro).',
    inputSchema: { type: 'object', properties: {} } },
  { name: 'obter_regras', description: 'Devolve as regras do design system para a IA: o que sempre fazer, o que nunca fazer (sem dark patterns, sem inventar peças) e o checklist de entrega.',
    inputSchema: { type: 'object', properties: {} } }
];

function chamar(nome, a) {
  a = a || {};
  if (nome === 'listar_componentes') {
    let l = COMPS; if (a.categoria) l = l.filter(c => norm(c.category).includes(norm(a.categoria))); if (a.nivel) l = l.filter(c => norm(c.level) === norm(a.nivel));
    return { total: l.length, componentes: l.map(resumo) };
  }
  if (nome === 'buscar_componente') {
    const termos = norm(a.pedido).split(/[^a-z0-9]+/).filter(t => t.length > 2);
    const pont = COMPS.map(c => { const alvo = norm([c.name, c.title, c.purpose, (c.whenToUse || []).join(' '), c.category].join(' ')); let s = 0; termos.forEach(t => { if (alvo.includes(t)) s += norm(c.title).includes(t) ? 3 : 1; }); return { c, s }; })
      .filter(x => x.s > 0).sort((x, y) => y.s - x.s).slice(0, 5);
    if (!pont.length) return { resultado: 'Nenhuma peça parecida. Não invente uma: avise a pessoa e proponha combinar peças existentes, ou adicionar uma nova seguindo COMO-EVOLUIR.md.' };
    return { sugestoes: pont.map(x => Object.assign(resumo(x.c), { quando_usar: x.c.whenToUse })) };
  }
  if (nome === 'obter_componente') {
    const c = achar(a.nome); if (!c) return { erro: 'Peça "' + a.nome + '" não existe neste design system. Use buscar_componente ou listar_componentes. Não invente.' };
    return Object.assign({}, c, { html: ler(c.example || ('components/' + c.name + '.html')), schema: json(c.schema || ('schemas/' + c.name + '.schema.json')) });
  }
  if (nome === 'listar_tokens') {
    const f = norm(a.filtro); const l = f ? TOKS.filter(t => norm(t.token).includes(f)) : TOKS;
    return { total: l.length, regra: 'Use as variáveis CSS do tokens.css (ex.: var(--color-text-default)). Nunca escreva hex ou px solto.', tokens: l };
  }
  if (nome === 'verificar_contraste') {
    const t = hex2rgb(a.texto), b = hex2rgb(a.fundo); if (!t || !b) return { erro: 'Use cores em hex, ex.: #17352a e #ffffff.' };
    const L1 = lum(t), L2 = lum(b), r = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05), rr = Math.round(r * 100) / 100;
    return { contraste: rr + ':1', texto_normal_AAA: r >= 7, texto_grande_AAA: r >= 4.5, texto_normal_AA: r >= 4.5, borda_ou_icone: r >= 3,
      conclusao: r >= 7 ? 'Passa no AAA para qualquer texto.' : r >= 4.5 ? 'Só passa no AAA para texto grande (24px, ou 18,66px em negrito). Para texto comum, use um token de texto do tokens.css.' : 'Não serve para texto. Use os tokens de texto do tokens.css.' };
  }
  if (nome === 'listar_modelos') {
    let arqs = []; try { arqs = fs.readdirSync(path.join(ROOT, 'templates')).filter(f => f.endsWith('.html') && f !== 'index.html'); } catch (e) {} // index.html é só a lista de modelos
    return { modelos: arqs.map(f => 'templates/' + f), dica: 'Abra o arquivo, copie a estrutura e troque só textos, links e imagens. As classes já são do design system.' };
  }
  if (nome === 'obter_regras') return { regras: ler('AGENTS.md') || 'AGENTS.md não encontrado nesta pasta.', anti_generico: ler('ANTI-GENERICO.md') || '' };
  throw new Error('Ferramenta desconhecida: ' + nome);
}

const RES = ['AGENTS.md', 'ACCESSIBILITY.md', 'CONCEITOS-DE-UX.md', 'COMO-EVOLUIR.md', 'tokens.css', 'llms.txt'].filter(f => ler(f) !== null);

function responder(msg) {
  const { id, method, params } = msg;
  const ok = result => ({ jsonrpc: '2.0', id, result }), err = (code, message) => ({ jsonrpc: '2.0', id, error: { code, message } });
  if (method === 'initialize') return ok({ protocolVersion: (params && params.protocolVersion) || '2025-06-18', capabilities: { tools: {}, resources: {} }, serverInfo: { name: NOME, version: VERSAO },
    instructions: 'Antes de gerar uma tela, chame obter_regras e listar_componentes. Use só peças e tokens deste design system. Se faltar uma peça, avise em vez de inventar.' });
  if (method === 'ping') return ok({});
  if (method === 'tools/list') return ok({ tools: TOOLS });
  if (method === 'tools/call') {
    try { const r = chamar(params && params.name, params && params.arguments); return ok({ content: [{ type: 'text', text: JSON.stringify(r, null, 2) }], isError: !!(r && r.erro) }); }
    catch (e) { return ok({ content: [{ type: 'text', text: e.message }], isError: true }); }
  }
  if (method === 'resources/list') return ok({ resources: RES.map(f => ({ uri: 'ds://' + f, name: f, mimeType: f.endsWith('.css') ? 'text/css' : 'text/markdown' })) });
  if (method === 'resources/read') { const f = String(params && params.uri || '').replace('ds://', ''); if (!RES.includes(f)) return err(-32602, 'Recurso não encontrado'); return ok({ contents: [{ uri: 'ds://' + f, mimeType: f.endsWith('.css') ? 'text/css' : 'text/markdown', text: ler(f) }] }); }
  if (id === undefined) return null; // notificação (ex.: notifications/initialized): não responde
  return err(-32601, 'Método não suportado: ' + method);
}

if (require.main === module) {
  let buf = '';
  process.stdin.setEncoding('utf8');
  process.stdin.on('data', d => {
    buf += d; let i;
    while ((i = buf.indexOf('\n')) >= 0) {
      const linha = buf.slice(0, i).trim(); buf = buf.slice(i + 1); if (!linha) continue;
      let msg; try { msg = JSON.parse(linha); } catch (e) { process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'JSON inválido' } }) + '\n'); continue; }
      const r = responder(msg); if (r) process.stdout.write(JSON.stringify(r) + '\n');
    }
  });
  if (!COMPS.length) process.stderr.write('[ds-mcp] Aviso: components.json não encontrado em ' + ROOT + '\n');
}
module.exports = { responder, chamar, TOOLS };
