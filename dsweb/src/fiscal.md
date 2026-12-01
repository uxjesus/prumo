# Fiscal do Prumo

O Prumo não só orienta a sua IA: ele confere o trabalho dela. O fiscal lê o site, abre cada página num navegador invisível em 4 larguras de tela e responde **APROVADO** ou **REPROVADO**, com a lista do que corrigir.

**Quem edita é a IA (ou você). O fiscal só confere: ele nunca muda um arquivo do site.**

## Como rodar

Precisa do Node.js 18 ou mais novo (nodejs.org). Na primeira vez, dentro da pasta do projeto:

```
npm i -D playwright axe-core
npx playwright install chromium
```

Depois, sempre que quiser conferir:

```
node design-system/fiscal.cjs site
```

`site` é a pasta com as páginas `.html`. Rode na pasta **inteira, do jeito que vai pro ar** (com todas as subpastas juntas): uma página pode depender do CSS de outra pasta. Nada é enviado para a internet.

## O ciclo de correção (para a IA)

```
node design-system/fiscal.cjs site --ciclo --json
```

1. O fiscal reprova e lista cada erro com o arquivo, o que está errado, como corrigir e **quem resolve** (`"quem": "ia"` ou `"humano"`).
2. A IA corrige todos os erros marcados `ia` e roda de novo.
3. O ciclo repete até um destes pontos:
   - **APROVADO** (código 0): pode ir para a prévia.
   - **PRECISA DE HUMANO** (código 3): sobraram só decisões de gente, ou o ciclo travou. Ele trava quando chega a 5 tentativas, quando uma tentativa não reduz os erros, ou quando um erro já corrigido volta.
4. Ao parar sem aprovar, a IA entrega um relatório curto: o que corrigiu, o que sobrou, por quê e qual decisão você precisa tomar.

Depois de decidir, rode com `--novo-ciclo` para começar de novo.

Códigos de saída: 0 APROVADO, 1 REPROVADO (a IA corrige), 2 INCOMPLETO (falta instalar algo), 3 PRECISA DE HUMANO.

## O que ele confere

| Regra | Quem resolve |
|---|---|
| Peça inventada (classe que não existe no Prumo nem no CSS do site) | IA |
| Peça própria sem declarar, ou peça do Prumo modificada por fora | IA |
| Peça mal montada (parte fora do bloco, variante sem a classe base) | IA |
| Peça usada fora da regra (ex.: dois botões primary na mesma seção) | IA |
| Peça com comportamento sem o `components.js`, atributo `data-ds-*` inventado | IA |
| Cor, fonte, espaço, raio, sombra e duração fora dos tokens; fonte em px | IA |
| `:hover` fora de `@media (hover: hover)`, foco removido ou invisível no Tab | IA |
| Contraste e acessibilidade (axe, WCAG AAA) em 390 e 1280 px, e no escuro se houver | IA |
| Card que leva a conteúdo deve ser clicável inteiro, não só no botão (padrão do Prumo) | IA |
| Clica e nada acontece: menu, abas, alternar, copiar, mostrar senha e avatar precisam responder | IA |
| Estilo quebrado: variável de estilo que não existe na página, ou texto caindo na fonte padrão do navegador | IA |
| Área de toque de 44 px e rolagem lateral em 320, 390, 768 e 1280 px | IA |
| Básico da página: idioma, título, descrição, um h1, `<main>`, "pular para o conteúdo", zoom liberado | IA |
| Movimento sem `prefers-reduced-motion` | IA |
| Dark patterns óbvios (consentimento pré-marcado, urgência ou escassez escritas, botão que envergonha) | Pessoa |
| Exceção sem motivo, ou exceção criada durante o ciclo | Pessoa |

## Exceções (só com OK de uma pessoa)

Às vezes o site precisa de algo que o Prumo não tem, como um mapa ou a cor de um parceiro. Isso vai em `prumo-fiscal.json`, na pasta do site, sempre com motivo (veja `prumo-fiscal.exemplo.json`). Toda exceção aparece no relatório, e se o arquivo mudar no meio de um ciclo, o fiscal para e chama uma pessoa. Assim a IA não consegue "passar" escondendo problema.

## O que o fiscal NÃO consegue checar

Seja honesto com quem vai receber o site, porque isto depende de gente:

- Se o texto está claro, correto e no tom certo.
- Se a peça escolhida é a melhor para aquela tarefa (ele vê se está bem montada, não se é a certa).
- A experiência real com leitor de tela e teclado no fluxo inteiro.
- Dark patterns sutis (ele só pega os óbvios).
- Se fotos e ícones fazem sentido e se o texto alternativo descreve bem a imagem.
- Desempenho, testes com pessoas reais e a parte de documentação da Definição de pronto.

APROVADO no fiscal quer dizer "segue o manual". Não quer dizer "está ótimo". O resto é com a Definição de pronto (`DEFINICAO-DE-PRONTO.md`).
