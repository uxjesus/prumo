# Mudanças do Prumo

Cada versão nova entra aqui, da mais nova para a mais antiga.
Item que começa com **QUEBRA** muda algo que um projeto já usa: o atualizador não instala sozinho e pede o OK de uma pessoa.

## 0.12.4 (2026-12-01)
- Menu inferior e lateral com a pílula de seleção no estilo do Material 3.
- avatar-toy ganhou comportamento (rostos, balão e balanço; respeita movimento reduzido).
- Fiscal: regras novas `clique-sem-reacao`, `variavel-inexistente` e `fonte-padrao`.
- Prévias do catálogo carregam o components.js e avisam quando o botão é só de exemplo.

## 0.12.0 (2026-12-01)
- 8 peças novas: case-hero, case-narrative, video-embed, case-summary, next-case, prototype-frame, profile-bio e avatar-toy (106 no catálogo).
- Fiscal ignora `:has` e `:not` ao achar o alvo de uma regra.

## 0.11.0 (2026-12-01)
- Fiscal do Prumo no pacote: `node fiscal.cjs <pasta do site>` dá APROVADO, REPROVADO, INCOMPLETO ou PRECISA DE HUMANO. Veja FISCAL.md.
- Exceções só em `prumo-fiscal.json`, sempre com motivo.

## 0.10.0 (2026-11-30)
- Voltar com histórico funciona em app de página única (`DS.setBackDecider`, `DS.trackHistory()`).
- Peça nova option-list (escolha única com radio).
- Ranking com vários links por item (automático ou `.rank--multi-link`).
- Nomes sem conflito `.ds-search` e `.ds-search--lg`. O nome antigo `.search` continua funcionando.
