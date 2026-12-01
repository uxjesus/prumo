# AGENTS.md: como trabalhar no Prumo

Este arquivo é para qualquer IA ou pessoa que vá **mudar o Prumo** (Claude, ChatGPT/Codex, Cursor, Copilot etc.).
Leia inteiro antes de mexer. Se uma regra daqui conflitar com um pedido, pergunte a quem pediu.

> Quem só quer **usar** o Prumo num site não precisa deste arquivo: baixe o pacote em https://erickjesus.com/prumo/ e siga o `AGENTS.md` que vem dentro dele.

## 1. A regra de ouro

**Este repositório é a única fonte do Prumo.** Zips, pastas no computador e cópias em conversas antigas são só cópias e podem estar velhas.
Toda mudança começa aqui e volta para cá por um PR. Mudança que não voltou para cá não existe.

## 2. Padrão de qualidade (vale para tudo)

1. **Pesquise antes de decidir.** Para qualquer decisão de design, acessibilidade, código ou processo, procure como o mercado faz **hoje** (na data em que você está trabalhando, não na data do seu treino). Referências de partida: Material Design 3, shadcn/ui, IBM Carbon, Shopify Polaris, GOV.UK Design System, WAI-ARIA APG e WCAG (versão mais recente). Prefira a documentação oficial a blogs.
2. **Cite as fontes** no PR (link + uma linha dizendo o que você tirou dali). Sem fonte, explique por que não precisou.
3. **Qualidade máxima por padrão:** acessibilidade WCAG AAA, mobile-first e 100% responsivo, teclado e leitor de tela, movimento reduzido, desempenho. Ninguém precisa pedir.
4. **Nada de "cara de IA" nem dark pattern:** sem gradiente roxo, sem 3 cards iguais, sem selos ou números inventados, sem urgência falsa.
5. **Não diga que está pronto sem conferir.** Passe pela `dsweb/src/definicao-de-pronto.md` e marque cada item como feito, não se aplica ou sem verificar. "Sem verificar" é resposta honesta; "feito" sem ter feito não é.
6. **Discorde quando tiver motivo.** Se o pedido piora usabilidade ou acessibilidade, diga, com a fonte, e proponha a alternativa.

## 3. Como começar

```bash
git clone https://github.com/uxjesus/prumo.git && cd prumo
git checkout -b <seu-ramo>          # um ramo por conversa/tarefa, nunca trabalhe no main
```

Nome do ramo: curto e descritivo (`componente-tabela`, `ajuste-contraste-tag`). Agentes com ramo definido pela ferramenta usam o dele.

## 4. Montar e testar (antes de abrir o PR)

Precisa de Python 3.10+ e Node 20+. Não há dependências para instalar.

```bash
cd dsweb
python3 build_web.py                  # gera dist/ds-assets.json a partir de src/
(cd ../showcase && node build.js)     # gera a galeria de modelos
python3 montar_prumo.py               # monta o site do Prumo em dist/site-prumo/prumo/
node test_engine.js                   # precisa terminar com: TUDO OK
cd .. && node ferramentas/fiscal-trava.mjs   # o fiscal não pode piorar
```

A montagem também atualiza cópias em `dsweb/site/assets/js/` (`ds-assets.js`, `ds-engine.js`, `ds-fiscal.js`): inclua essas mudanças no commit.

O robô do GitHub roda exatamente isso em todo PR. Se falhar lá, corrija e envie de novo.

## 5. Onde fica cada coisa

| Pasta | O que é | Pode editar? |
|---|---|---|
| `dsweb/src/` | Fonte: motor (`ds-engine.js`), CSS (`base.css`, `material.css`, `pecas-*.css`), catálogo e regras (`*_data.py`), fiscal, Definição de Pronto | Sim, é aqui que se trabalha |
| `dsweb/site/` | Páginas do site do Prumo (editor, catálogo, auditor) | Sim |
| `dsweb/*.py`, `dsweb/test_engine.js` | Montagem e testes | Sim, com cuidado |
| `showcase/` | Galeria de modelos (sites de exemplo) e fotos | Sim |
| `motor/` | Motor que os projetos baixam pelo atualizador | **Não.** É gerado no lançamento da versão |
| `prumo.json`, `versoes.json`, `MUDANCAS.md` | Versão atual, histórico e lista de mudanças | **Não.** São gerados no lançamento (ele também atualiza a versão em `dsweb/site/assets/js/ds-assets.js`) |
| `mudancas/` | Notas de mudança de cada PR | Sim, uma nota por PR |
| `ferramentas/` | Atualizador, lançamento de versão, trava do fiscal | Sim, com cuidado |

Arquivos gerados (`dsweb/dist/`, `showcase/out/`) não entram no git.

## 6. Como devolver o trabalho

1. **Escreva a nota de mudança** em `mudancas/<nome-curto>.md` (modelo em `mudancas/README.md`). Ela vira a versão nova e o item no `MUDANCAS.md`.
2. **Commits pequenos**, com mensagem que diz o porquê.
3. **Antes do PR, traga o main:** `git fetch origin main && git merge origin/main`, monte e teste de novo.
4. **Abra o PR** preenchendo o modelo: o que mudou, fontes pesquisadas, Definição de Pronto e o que ficou sem verificar.
5. O robô confere. **Verde = pode juntar.** Vermelho = corrija; não desligue, não pule e não apague teste para passar.
6. Depois de juntar, o robô lança a versão sozinho (atualiza `motor/`, `prumo.json`, `versoes.json` e `MUDANCAS.md`). Os projetos recebem pelo atualizador.

## 7. O que precisa de uma pessoa (Érick)

- **Mudança que quebra** (`tipo: quebra` na nota): algo que um projeto já usa deixa de funcionar igual (renomear classe, token ou peça, mudar HTML esperado, remover algo). O robô só deixa juntar com a etiqueta `ok-do-erick` no PR.
- **Publicar o site** erickjesus.com/prumo: nunca faça por conta própria. Este repositório não publica o site.
- **Decisão de produto** (nome, posicionamento, preço, o que entra no catálogo): proponha e espere.

## 8. Trabalho em paralelo (várias IAs ao mesmo tempo)

- Um ramo e um PR por tarefa. PR pequeno é revisado mais rápido e briga menos com os outros.
- Não reformate nem reorganize arquivos que a sua tarefa não pede: isso gera conflito com o trabalho dos outros.
- Conflito no merge: resolva mantendo as duas mudanças. Na dúvida, pergunte em vez de apagar o trabalho de outra pessoa.
- Duas tarefas precisam do mesmo arquivo grande (`base.css`, `ds-engine.js`)? Termine e junte uma antes de começar a outra.

## 9. Princípios do Prumo (não negociáveis)

- WCAG AAA como meta, medida pelos testes, não por opinião.
- Peças prontas + manual que a IA lê + fiscal que confere. Diga "guia e confere", nunca "garante".
- Formulário nunca bloqueia: valida, explica e deixa seguir.
- Consistência visual e de interação ganha em empate.
- Comunicação em português simples. Código e nomes técnicos em inglês quando for o padrão do mercado.
- Licenças: código MIT (`LICENSE`), documentação CC BY 4.0 (`LICENSE-DOCS.txt`).
