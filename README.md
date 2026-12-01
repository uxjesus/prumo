# Prumo

Design system aberto de **Érick Jesus**, feito para trabalhar com IA: acessibilidade AAA, peças prontas, manual que a IA lê e um fiscal que confere o resultado.

- Site, editor e catálogo: https://erickjesus.com/prumo/
- Versão atual: veja `prumo.json` e `MUDANCAS.md`

## O que tem aqui

| Pasta / arquivo | Para quê |
|---|---|
| `motor/` | O motor do Prumo. Gera o pacote com a marca de cada projeto (cores, fonte, cantos), sempre AAA. |
| `ferramentas/atualizar-prumo.mjs` | O atualizador que cada projeto usa para receber versões novas sozinho. |
| `ferramentas/prumo.config.exemplo.json` | Modelo da configuração de um projeto. |
| `MUDANCAS.md` | O que mudou em cada versão. Item com **QUEBRA** pede OK de uma pessoa antes de instalar. |
| `PARA-PROJETOS.md` | Como ligar um projeto ao Prumo (e o texto para colar no CLAUDE.md dele). |

## Como as versões chegam nos projetos

1. Sai uma versão nova do Prumo: ela entra no ramo `main` (versão em `prumo.json`) com a lista do que mudou. As versões antigas ficam anotadas em `versoes.json`.
2. Cada projeto tem o `atualizar-prumo.mjs` e um `prumo.config.json` com a marca dele.
3. Ao começar o trabalho, a IA do projeto roda `node atualizar-prumo.mjs --verificar`. Se a versão nova for segura, atualiza, roda o fiscal e avisa. Se tiver QUEBRA, mostra a lista e pede OK.
4. Sempre dá para voltar: `node atualizar-prumo.mjs --desfazer`.

## Licença

Código (motor, base.css, components.js, ferramentas): MIT (`LICENSE`).
Documentação e regras para IA: CC BY 4.0 (`LICENSE-DOCS.txt`). Crédito: "Baseado no Prumo de Érick Jesus — erickjesus.com/prumo".
