# Definição de pronto (crivo mínimo profissional)

Parte do Prumo. Vale para o site ou app que você montar com este pacote e para cada componente novo que entrar nele. A IA deve responder a este crivo antes de dizer que algo está pronto.

Use em todo projeto (app, site, produto digital). Marque cada item como **feito**, **não se aplica** (com motivo) ou **sem verificar** (listado na entrega). Nenhum item pode ficar em branco.

## 1. Funciona
- [ ] Fluxo principal testado de ponta a ponta, do começo ao fim, por quem não construiu
- [ ] Testes automáticos passando (se houver lógica) e build sem erro
- [ ] Testado em **celular de verdade** (Android e iPhone, se possível): toque, teclado, Voltar do sistema
- [ ] Instalação e uso **offline** conferidos (se for PWA)
- [ ] Estados de erro, vazio e carregando existem e dizem o que fazer
- [ ] Dados da pessoa (se houver) salvam e restauram sem quebrar quando o armazenamento falha

## 2. Acessibilidade (meta WCAG AAA)
- [ ] Contraste 7:1 em texto normal; bordas de controle e foco 3:1
- [ ] Área de toque mínima 44×44 px
- [ ] Tudo funciona só com teclado, com foco visível e ordem lógica
- [ ] Verificador automático (axe) sem violações em 320, 390, 768 e 1280 px
- [ ] Zoom 200% sem perder conteúdo nem gerar rolagem horizontal
- [ ] Leitor de tela testado no fluxo principal (ou listado como sem verificar)
- [ ] Movimento reduzido respeitado; imagens com texto alternativo

## 3. Performance
- [ ] Core Web Vitals medidos antes de otimizar (LCP, INP, CLS) e anotados
- [ ] Imagens otimizadas, sem distorcer, nítidas em 2x
- [ ] Peso total e tempo de abertura em rede lenta anotados

## 4. Conteúdo e fatos
- [ ] Fatos conferidos na fonte, com a referência (página, link)
- [ ] O que ficou sem conferir está listado na entrega
- [ ] Textos revisados: curtos, escaneáveis, no tom certo
- [ ] Direitos de imagem e fontes: o que é de terceiros está identificado

## 5. Pessoas reais
- [ ] Pelo menos 1 sessão com gente de verdade fora de quem desenhou (ideal: 5)
- [ ] Teste de árvore: 5 a 8 situações reais, sem consultar a especificação
- [ ] Simulação com personas de IA, se feita, tratada só como hipótese (não substitui pessoas)
- [ ] Feedback registrado e o que mudou por causa dele

## 6. Documentação mínima
- [ ] **Decisões**: o problema que resolve, para quem, como medir sucesso, o que ficou de fora e por quê
- [ ] **Problemas conhecidos**: lista curta, com impacto e plano
- [ ] **Como publicar e como voltar atrás** (passo a passo curto)
- [ ] **Onde está tudo**: pastas, arquivos, contas, quem tem acesso
- [ ] **Versão** e data de cada publicação
- [ ] Registro para virar case: antes/depois, números, aprendizados

## 7. Publicação
- [ ] OK explícito de quem decide, depois de ver em prévia privada
- [ ] Versão anterior preservada para voltar atrás
- [ ] Depois de publicar: abrir o endereço real e repetir o fluxo principal

## 8. Ética e negócio
- [ ] Sem dark patterns (urgência falsa, confirmshaming, custo escondido, difícil cancelar)
- [ ] Uma métrica de sucesso definida e um jeito de coletar feedback
- [ ] Viabilidade técnica e de manutenção pensadas (quem mantém, quanto custa)

## 9. Crivo por componente do Prumo

Todo componente novo (ou alterado) só entra no catálogo quando passa nestes pontos. Mesma regra de marcar: **feito**, **não se aplica** (com motivo) ou **sem verificar**.

- [ ] Contraste 7:1 no texto e 3:1 em borda de controle e foco, **no claro e no escuro** (`data-theme="dark"`)
- [ ] Só tokens: nenhuma cor, px de fonte ou família solta (o escuro funciona sozinho se só houver tokens)
- [ ] Área de toque de 44×44 px em todo controle
- [ ] Funciona só com teclado (Tab, Enter, Espaço, Esc, setas quando fizer sentido), foco visível de 3 px
- [ ] `:hover` só dentro de `@media (hover: hover)`; `:focus-visible` e `:active` fora
- [ ] Verificador (axe + alvo 44 px + rolagem) sem problemas em 320, 390, 768 e 1280 px
- [ ] Texto longo não estoura (palavras e links compridos quebram; filhos de grid e flex com `min-width: 0`)
- [ ] Movimento reduzido respeitado
- [ ] Funciona em app de página única (React, Preact, Vue): o comportamento não depende de `document.referrer` nem de rodar `DS.init` de novo quando o app desenha a peça depois
- [ ] Combina com o CSS de outro projeto: nome de classe genérico tem versão sem conflito ou aviso no COMO-USAR
- [ ] Documentado em `components.json`: para que serve, quando usar, **quando não usar**, acessibilidade, classes e tokens
- [ ] Todo card que leva a um destino é clicável inteiro (um link principal, foco no card todo)
- [ ] Nota no `CHANGELOG.md`

## De onde veio

Crivo escrito durante o app Rulekeeper (feito com o Prumo v0.5) em 30/11/2026, a partir do que faltava para chamar o trabalho de profissional: celular real, sessão com pessoas, decisões registradas e performance medida.
