# Passagem do projeto: Design System open source do Érick

Documento de contexto para continuar o trabalho em um Projeto novo. Escrito em 21/11/2026, com base em toda a conversa até aqui. Leia inteiro antes de agir. O código-fonte atual está no arquivo `ds-fonte.zip`, enviado junto.

---

## 1. Quem é e por que este projeto existe

- **Érick Jesus**, Senior UX/Product Designer em São Paulo, 10+ anos (saúde, finanças, seguros, entretenimento). Generalista com profundidade: estratégia de UX, pesquisa, design systems, liderança. Constrói produtos próprios nas horas vagas, com IA como colaboradora central.
- **Não escreve nem quer editar código.** Você cuida de toda a parte técnica e entrega pronto para usar e publicar.
- **O projeto:** um Design System **gratuito, de código aberto e pronto para IA ("AI Ready")**, nascido do portfólio dele (erickjesus.com). É peça de portfólio e ferramenta: qualquer pessoa leiga baixa, personaliza (marca, cor, fonte, raio) e usa em um site sem quebrar acessibilidade.
- **Público do portfólio:** recrutadores e líderes de contratação para vagas CLT. Freelas para pequenos clientes são secundários e **não podem baixar o valor percebido dele**. Por isso: nada de preços, prazos de resposta, tom de "compre agora" ou de loja pequena no material voltado ao portfólio.
- **Contato:** uma linha discreta, nunca de "mendigo". Texto aprovado: *"Quer ajuda para fazer isso? Me fala."*

## 2. Roadmap em fatias (aprovado)

| # | Fatia | Estado |
|---|---|---|
| 1 | Templates de página (modelos) | **Em refinamento** (veja seção 6) |
| 2 | Assistente em 3 passos para leigos (nome da marca, logo que fica só no navegador, fonte, cor principal e de destaque, raio, fundo, escolha do template com prévia ao vivo, download; passo opcional de upload de fotos) | Não iniciado |
| 3 | Pacote "site pronto" + guia de publicação (ex.: Cloudflare, arrastar e soltar) | Não iniciado |
| 4 | Guia de conceitos de UX | Não iniciado |
| 5 | Auditor de acessibilidade e depois MCP | Não iniciado |

Regra: entregar **uma fatia por vez, mostrar, esperar aprovação**, e só então seguir.

## 3. Regras permanentes de trabalho com o Érick

1. **Antes de construir, discuta a abordagem** e dê o porquê. Pode e deve discordar dele, de forma direta e curta.
2. **Pergunte em um único bloco** quando algo estiver ambíguo. Não pergunte aos poucos.
3. **Sugestões de design:** comece pela opção preferida (com o porquê) e liste as outras de forma breve.
4. **Acessibilidade WCAG AAA** desde a primeira decisão. Mobile-first e sempre 100% responsivo. Performance medida antes de otimizar.
5. **Consistência visual e de interação** vence qualquer outro critério em caso de trade-off. Se ele quebrar uma heurística de propósito, sinalize no checklist.
6. **Fim de cada entrega:** checklist curto do que foi contemplado e do que falta, e **o que ficou sem verificar**.
7. **Texto para copiar** (mensagens, prompts, comandos): sempre com botão de copiar.
8. **Mensagens que ele envia como próprias:** voz dele em versão corporativa, sem gíria; sinalize quando trocar uma expressão dele.
9. **Imagens:** nunca pixeladas nem distorcidas, fundo transparente quando couber, asset original sempre. Marcas de terceiros: **nunca logo, nome ou imagem real.**
10. **Nada vai ao ar sem o OK dele.** Deploy só com autorização explícita.
11. **Ética:** sinalize proativamente dark patterns e áreas cinzentas.
12. **Conecte decisões a impacto de negócio** e pense em como cada entrega vira case de portfólio/LinkedIn.
13. **Figma:** ele não estava no Figma nesta fase e pediu "pode fazer tudo". Se for criar telas, sugira o Figma Make proativamente e escreva o prompt; ele roda e você audita.
14. **Coaching de comunicação:** se ele for grosso, perder a paciência ou usar palavrão/gíria que não cabe no ambiente corporativo, aponte na hora, curto e respeitoso, mostrando como poderia ter dito. Fale com ele de forma calma, clara e respeitosa.
15. **Aproveitar o limite semanal** de uso dele: proponha ativamente usos para a sobra, sem ele pedir.
16. Quando ele mandar prints do celular, o app dele mostra fontes grandes: confira também em 390 px de largura.

## 4. Direção visual e de conteúdo dos templates (decisões)

**Problema que ele apontou:** os primeiros templates pareciam "feios, amadores, genéricos, de IA". Decisão: pesquisar as críticas a designs de IA e criar regras anti-genérico (arquivo `ANTI-GENERICO.md` exportado pelo motor).

**Tells de "cara de IA" a evitar:** fonte Inter por padrão; gradiente roxo/índigo; três cards iguais arredondados; hero centralizado; ícone dentro de quadradinho acima de títulos; selos e rótulos aleatórios; cartão com borda colorida à esquerda; ritmo hero → 3 benefícios → CTA; depoimentos e estrelas falsos; foto de banco de imagem ou vazio. **Antídoto:** decisões deliberadas, conteúdo real, composição variada, tipografia com caráter.

**Cada template parece de uma marca grande** (como se um time da empresa usasse o design system): cor, fonte e tom inspirados, **nome fictício, sem logo, sem imagem real, sem nota de "exemplo ilustrativo" e sem pedido de desculpas** (decisão dele, explícita).

| Modelo | Inspiração | Nome fictício | Marca / destaque | Fonte (self-hosted, OFL) |
|---|---|---|---|---|
| Loja virtual (início, lista, produto) | Magazine Luiza | Casa Viva | #0086ff (o motor escurece para AAA) / #ffc800 | Nunito Sans |
| Painel | Itaú | Horizonte | #00287a / #ec7000 | Public Sans |
| Login | Nubank | Violeta | #820ad1 / #d9b8ff | Figtree |
| Landing | Porto Seguro | Segura Vida | #0046c0 / #00b4e6 | Red Hat Display |
| Artigo | Einstein | Saúde Plena | #00506b / #5bbfba | Source Serif 4 (títulos) + Source Sans 3 |
| Página de erro | streaming (vermelho/preto) | Tela Cheia | #b20710 / #f5b301 | Bebas Neue (títulos) + Figtree |
| Checkout | varejo (mesmo da loja) | Casa Viva | igual à loja | Nunito Sans |

O modelo "negócio local" (açougue etc.) foi **removido** por ser pequeno demais e baixar o valor percebido.

**Imagens:** onde houver imagem, ilustrar. Decisão: **ilustrações SVG originais**, coloridas por tokens (mudam sozinhas com a paleta) e com espaço para foto real. Figma `generate_image` ficou como opção.

**Galeria de modelos** (tela que leva aos templates): deve ter o visual do portfólio dele: fundo verde-escuro, Archivo no texto e Bricolage Grotesque 800 nos títulos, tom direto em primeira pessoa, cards estilo "case" com linha de contexto, tags e ação. Cartão **não** pode parecer link sublinhado. As miniaturas (iframes reduzidos) agradaram.

## 5. Feedback do Érick e correções (aprendizados)

- Cards da galeria e chips **apertados**, botão colado nos chips → o corpo do card não tinha espaçamento. Corrigido: ritmo único de espaçamento.
- **Rodapé em cor genérica** (amarelo vindo da cor de destaque) → rodapé da loja na cor da marca; o rodapé padrão usa o fundo suave da marca (como o site dele).
- Link "Ver todas" **desalinhado com o título** e colado nos produtos → mesma linha, com respiro abaixo.
- **Preço quebrando em duas linhas** ("R$ / 1.599,00") → sem quebra e fonte que se ajusta à largura do card.
- Último card sozinho no celular → a grade mostra só o número de itens que fecha a linha.
- **Aba que parecia selecionada ao tocar** (hover preso no toque) → hover só em telas com mouse.
- **A segunda aba não tinha conteúdo** → criadas as telas de lista e de produto, navegáveis, com ordenação, carrinho simulado e cálculo de entrega simulado.
- **Modelos abriam no meio da tela** → script inline no início do `<head>` (o mesmo do site dele) cancela a restauração de rolagem e vai ao topo.
- Princípio dele: **"design system não pode ter problema de espaçamento nem de alinhamento; o cliente baixa e faz o projeto dele com isso."** Cabeçalho de uma cor e rodapé de outra não pode acontecer.

## 6. Estado atual do código

**Fonte:** `ds-fonte.zip` (veja `LEIA-ME-FONTE.md` dentro dele).

Arquitetura:
- `src/ds-engine.js` — motor. Deriva todos os tokens AAA a partir de marca, destaque, raio e fonte. Funções-chave: `exportFiles(theme, assets)`, `templatePage`, `templatesIndex`.
  - Texto padrão = cor da marca se ela já for muito escura (contraste ≥ 12:1 com branco, como no site dele); senão, uma mistura com preto (evita texto todo azul).
  - `FONTS`: system, archivo, inter, editorial (títulos com serifa do sistema), atkinson. Token `--font-display` separado.
  - Gera também `ANTI-GENERICO.md`, `COMO-EVOLUIR.md`, `CHANGELOG.md`.
- `src/base.css` — CSS só com tokens (sem hex solto). Inclui blocos de página (hero, split, faixa, preços, loja, lista, produto, rodapé da marca).
- `src/components_data.py`, `organisms_data.py` — catálogo (88 componentes). `src/templates_pages.py` — as páginas dos modelos. `src/illustrations.py` — ilustrações SVG.
- `build_web.py` gera `dist/ds-assets.json`. `test_engine.js` roda os testes (resultado atual: **"TUDO OK"**).
- Contagem atual: **88 componentes; 9 páginas de modelo** (7 modelos; a loja tem 3 telas: início, lista, produto).

Como construir e testar: `python3 build_web.py && node test_engine.js`. A galeria com temas por marca sai de `showcase/build.js` (`node build.js` gera `showcase/out/`).

Publicado para revisão (privado): artefato **"Design System — modelos de página (marcas diferentes)"**, https://claude.ai/artifact/AcV7sCq5ga1BTeTNxvWeNW (slug `4dd69bc3-89f0-4594-9fcc-255de2b9908b`, versão atual `1795011146-57bd`). A galeria antiga de 87 componentes (slug `138a8d5c-d362-40b4-8ede-f0088892a711`) está desatualizada.

**Validação feita:** axe-core com 0 violações (wcag2a/aa/aaa + best-practice) em 390, 800 e 1280 px, nos 9 modelos e na galeria, sem rolagem horizontal; fluxo da loja testado (abrir produto, quantidade, carrinho, CEP, abas, ordenação). **Não testado:** Safari, Firefox, leitor de tela real. A serifa "editorial" do motor usa a fonte do sistema e varia por sistema operacional; na galeria usamos fontes self-hosted.

## 7. De-para: site do Érick × design system

Fonte: `styles.css` real do site (98 KB; `motion.css`, `ideias.css`), comparado com os tokens gerados pelo motor com marca #17352a, destaque #c9a227, raio 8, Archivo.

| Item | Site | Design system | Situação |
|---|---|---|---|
| Espaçamento 4–128 px (10 degraus) | igual | igual | OK |
| Raios 4/8/12/pílula | igual | igual | OK |
| Cores das tags (sun #ffd84d, lilac, mint, sky…) | igual | igual | OK |
| Cor do texto (#17352a) | verde da marca | verde da marca | OK (ajustado) |
| Fonte do corpo Archivo | igual | igual | OK |
| Hover do botão | #2b6248 (verde vivo) | #455d55 (acinzentado) | Diferente |
| Bordas/fundos suaves | mais verdes (#dce3dd, #829b86, #e8efea) | mais cinza | Diferença pequena |
| Fundo creme | #f7f3ea | #fbf8ee | Diferença pequena |
| Fonte dos títulos | Bricolage Grotesque 800 | Archivo | **Falta** |
| Raio dos cards de case | 24 px fixo | só até 12 | **Falta** |
| Movimento | pressionar 80/160 ms, entrada 480 ms, elevação 4 px, curva `cubic-bezier(.2,.7,.2,1)` | só rápido/base/curva | **Falta** |

Componentes do site com equivalente no DS: botão, tag, campo, cabeçalho, rodapé, card de case (`work-card`), card de métrica, depoimento. **Sem equivalente ainda:** faixa de logos em movimento, card de ideia, selo WCAG, troca PT/EN, faixa de captura. O site também usa nomes de classe em português (`rodape`, `nav-wrap`) e variáveis próprias (`--primary`, `--foreground`…), enquanto o DS usa tokens semânticos (`--color-action-primary-default`…).

Outros fatos do site: cor do tema #102a21; breakpoints 768 e 1200 px; foco visível de 3 px; script de topo de página já presente; cases Tele Sena, Prudential e Einstein; páginas acessibilidade, privacidade, sobre.

## 8. Próximos passos (ordem acordada; aguardando o "sim" dele)

1. Família de fontes **"portfólio"** (Archivo + Bricolage nos títulos) e raio de 24 px.
2. Tokens de **movimento** do site (microinterações padronizadas, ex.: todo botão com estado pressionado).
3. Aproximar hover e cores suaves dos valores exatos do site.
4. Criar os componentes faltantes: faixa de logos, card de ideia, selo WCAG, troca de idioma.
5. Trocar a **galeria de modelos** para ficar idêntica ao site (hoje só se parece), usando o próprio design system.
6. Preparar a troca no site: renomear as variáveis do `styles.css` para os nomes do DS. **Somente em modo de simulação** (`aplicar_design_system.py --dry`), com backup e comparação visual antes e depois. Nada vai ao ar sem o OK dele.

Depois disso, voltar ao roadmap: **replicar o acabamento da loja nos outros seis modelos** (painel Itaú, login Nubank, landing Porto Seguro, artigo Einstein, erro streaming, checkout), cada um com conteúdo próprio, ilustrações e sem preços/prazos/"compre agora" no material voltado ao portfólio (inclusive remover o preço de exemplo do template de landing).

Pendências de manutenção:
- Atualizar a descrição e os slots do `tpl('template-ecommerce', ...)` em `organisms_data.py` (ainda cita hero, feature-grid, newsletter).
- Atualizar contagens (88 componentes, 9 páginas/7 modelos) em `site/design-system.html`, LEIA-ME, CHANGELOG e no card da home. Garantir que nenhuma referência a "negócio local" sobrou.
- O pacote em `pkg/_work-design-system` e o `.zip` na pasta do PC dele (`_work-design-system-v04.zip`) estão **desatualizados**. Sincronizar tudo, reconstruir, testar, gerar a versão v0.4.1+ e entregar de novo.
- O exportador do motor ainda **não inclui os arquivos de fonte** (a galeria usa woff2 self-hosted via @fontsource; o pacote exportado não). Decidir como entregar.
- O CEP e o carrinho da loja são simulados.

## 9. Lembretes de portfólio

- Ao publicar o portfólio: palavras-chave por case, lista de tags na home e a tag **"AI Ready"** (também no CV e no LinkedIn). **CV, LinkedIn e site devem dizer exatamente a mesma coisa**; nunca afirme que está alinhado sem verificar.
- Fonte de verdade do portfólio: o **site publicado** (alterações direto nele), não o Figma, não o Behance.
- Pasta do site no PC dele: `C:\Users\T-GAMER\Documents\erickjesus-site`. Deploy pelo script `deploy-17-11-ds.ps1`, somente com OK.
- Trate este design system como um case: registre decisões e o porquê, métricas (testes de acessibilidade, número de componentes), e antes/depois.

## 10. Armadilhas técnicas do ambiente

- `publish_files`: arquivos em `/tmp` não podem ser anexados; copie para `/home/claude/art` (ou outra pasta) antes. No modo `replace`, não use `remove`; arquivos não listados somem.
- Se rodar `build.js` (apaga e recria `out/`), reinicie o servidor local (`python3 -m http.server 8790 --directory .../out`), porque ele perde a pasta.
- Rede do shell é restrita a registros de pacotes e GitHub; sites externos precisam do WebFetch/WebSearch ou de um navegador.
- A ponte com o computador dele (`mcp__remote-devices__`) pode estar desconectada; nesse caso entregue arquivos por `SendUserFile`.
- Playwright usa `/usr/bin/google-chrome --no-sandbox`; axe-core fica em `/tmp/axe/...` (reinstale se o ambiente for novo: `npm i axe-core`).
- Sempre rodar em seguida: `python3 build_web.py && node test_engine.js` ("TUDO OK") e uma varredura axe nos modelos em 390 e 1280 px.

## 11. Honestidade sobre limites

Só Chrome foi testado. Não houve teste com leitor de tela real. As marcas inspiradas usam nomes fictícios e nenhum logo; a semelhança é de paleta, tipografia e tom. As cores AAA podem ser ajustadas pelo motor (ex.: o azul vivo da loja escurece para passar contraste).
