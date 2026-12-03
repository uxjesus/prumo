---
tipo: novo
---
- Bottom sheet: variante `modal modal--sheet` do modal, no mesmo `<dialog class="modal">` com `modal__head`, `modal__body` e `modal__foot` (sem peça nova). Até 48rem fica ancorado embaixo, na largura toda, com cantos arredondados só em cima, altura máxima de 85dvh com rolagem interna e respeito à área segura do celular. A partir de 48rem é o modal centralizado de sempre. Exemplo em `components/bottom-sheet.html` e na galeria.
- O bottom sheet entra deslizando de baixo (250 ms, sem animação com movimento reduzido), tem alça decorativa no topo (desenhada pelo CSS, não é lida por leitor de tela) e fecha pelo botão Fechar, por Esc, por toque no fundo ou arrastando o topo para baixo.
- Todo modal, drawer e bottom sheet aberto por `data-ds-open` ou `DS.open(dialog, quemAbriu)` devolve o foco a quem abriu, também no Safari (que não põe foco no botão ao clicar).
- O `CHANGELOG.md` do pacote agora sai da lista oficial de mudanças do Prumo e mostra as versões 0.12.x de verdade.
- Modal, drawer e bottom sheet: o botão Fechar não encolhe mais em tela estreita (fica com 48×48 px em 320 px) e título com palavra longa quebra em vez de estourar.
