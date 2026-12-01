# Prumo

Design system aberto de **Érick Jesus**, feito para trabalhar com IA: acessibilidade AAA, peças prontas, manual que a IA lê e um fiscal que confere o resultado.

- Site, editor e catálogo: https://erickjesus.com/prumo/
- Versão atual: veja `prumo.json` e `MUDANCAS.md`

## O que tem aqui

Este repositório é a **fonte única** do Prumo: tudo nasce e volta para cá.

| Pasta / arquivo | Para quê |
|---|---|
| `AGENTS.md` | **Leia primeiro se for mudar o Prumo.** Como começar, montar, testar e devolver o trabalho (vale para qualquer IA). |
| `dsweb/` | Fonte: motor, CSS, catálogo de peças, regras para IA, fiscal, site do Prumo e testes. |
| `showcase/` | Galeria de modelos (sites de exemplo). |
| `motor/` | O motor que os projetos baixam. Gerado no lançamento de cada versão. |
| `mudancas/` | Notas de mudança dos PRs; viram a versão nova e o `MUDANCAS.md`. |
| `ferramentas/` | Atualizador dos projetos, lançamento de versão, trava do fiscal e regras do PR. |
| `MUDANCAS.md` | O que mudou em cada versão. Item com **QUEBRA** pede OK de uma pessoa antes de instalar. |
| `PARA-PROJETOS.md` | Como ligar um projeto ao Prumo (e o texto para colar no CLAUDE.md dele). |

## Como o Prumo muda

1. Cada tarefa (de uma pessoa ou de uma IA) trabalha no seu ramo e devolve um PR com uma nota em `mudancas/`.
2. O robô do GitHub monta o Prumo, roda os testes (TUDO OK), confere que o fiscal não piorou e checa as regras do PR (fontes pesquisadas, Definição de Pronto, mudança que quebra só com OK do Érick).
3. Passou e entrou no `main`: o robô lança a versão sozinho (motor, `prumo.json`, `versoes.json`, `MUDANCAS.md`).

## Como as versões chegam nos projetos

1. Sai uma versão nova do Prumo: ela entra no ramo `main` (versão em `prumo.json`) com a lista do que mudou. As versões antigas ficam anotadas em `versoes.json`.
2. Cada projeto tem o `atualizar-prumo.mjs` e um `prumo.config.json` com a marca dele.
3. Ao começar o trabalho, a IA do projeto roda `node atualizar-prumo.mjs --verificar`. Se a versão nova for segura, atualiza, roda o fiscal e avisa. Se tiver QUEBRA, mostra a lista e pede OK.
4. Sempre dá para voltar: `node atualizar-prumo.mjs --desfazer`.

## Licença

Código (motor, base.css, components.js, ferramentas): MIT (`LICENSE`).
Documentação e regras para IA: CC BY 4.0 (`LICENSE-DOCS.txt`). Crédito: "Baseado no Prumo de Érick Jesus — erickjesus.com/prumo".
