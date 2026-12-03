# Mudanças do Prumo

Cada versão nova entra aqui, da mais nova para a mais antiga.
Item que começa com **QUEBRA** muda algo que um projeto já usa: o atualizador não instala sozinho e pede o OK de uma pessoa.

## 0.12.11 (2026-12-03)
- Bottom sheet: variante `modal modal--sheet` do modal, no mesmo `<dialog class="modal">` com `modal__head`, `modal__body` e `modal__foot` (sem peça nova). Até 48rem fica ancorado embaixo, na largura toda, com cantos arredondados só em cima, altura máxima de 85dvh com rolagem interna e respeito à área segura do celular. A partir de 48rem é o modal centralizado de sempre. Exemplo em `components/bottom-sheet.html` e na galeria.
- O bottom sheet entra deslizando de baixo (250 ms, sem animação com movimento reduzido), tem alça decorativa no topo (desenhada pelo CSS, não é lida por leitor de tela) e fecha pelo botão Fechar, por Esc, por toque no fundo ou arrastando o topo para baixo.
- Todo modal, drawer e bottom sheet aberto por `data-ds-open` ou `DS.open(dialog, quemAbriu)` devolve o foco a quem abriu, também no Safari (que não põe foco no botão ao clicar).
- O `CHANGELOG.md` do pacote agora sai da lista oficial de mudanças do Prumo e mostra as versões 0.12.x de verdade.
- Modal, drawer e bottom sheet: o botão Fechar não encolhe mais em tela estreita (fica com 48×48 px em 320 px) e título com palavra longa quebra em vez de estourar.

## 0.12.10 (2026-12-02)
- A mensagem de sucesso do formulário (`.form-success`) ganhou a forma do alerta de sucesso: borda, cor de sucesso e ícone à esquerda centrado na primeira linha. Quando o texto quebra, a segunda linha alinha com o texto, não embaixo do ícone.
- O formulário de demonstração (`data-ds-demo`) agora mostra o ícone de check junto da mensagem.
- O ícone do alerta (`.alert .icon`) também se alinha pela primeira linha, em qualquer tamanho de fonte.

## 0.12.9 (2026-12-01)
- Regras novas no manual que a IA lê (AGENTS.md, CLAUDE.md e .cursorrules do pacote): pesquisar como o mercado faz hoje antes de decidir, citar as fontes e entregar com qualidade máxima por padrão.
- Fiscal: com `--json`, o relatório grande não chega mais cortado quando outro programa lê a saída.
- A versão do catálogo (`components.json`) agora acompanha a versão do Prumo.

## 0.12.8 (2026-12-01)
- Card inteiro clicável de verdade: o link principal não se move, e a área de clique fica estável no hover e ao apertar.
- Sublinhado só em link dentro de texto corrido.
- Prumo animado mais leve (Web Animations), e exemplos animados pausam quando saem da tela.

## 0.12.7 (2026-12-01)
- Card inteiro clicável passa a ser o padrão (CSS, manual e Definição de Pronto). O fiscal agora dá erro quando o card leva a um destino mas só o botão é clicável.
- Variante nova `cta-banner--soft`.

## 0.12.6 (2026-12-01)
- Peças novas vindas do portfólio: page-header, doc-section e contact-section.
- scope-compare: rótulo AAA no bloco "minha parte".

## 0.12.5 (2026-12-01)
- 12 peças novas vindas dos cases (gráficos, telas e números).
- card__title em negrito também quando não é um título h3.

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
