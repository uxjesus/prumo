# Ligar um projeto ao Prumo (uma vez só)

Precisa de: Node 18 ou mais novo e git. Nada para instalar com npm.

1. Copie `ferramentas/atualizar-prumo.mjs` deste repositório para a raiz do projeto (ou para `scripts/`).
2. Copie `ferramentas/prumo.config.exemplo.json` para a raiz do projeto com o nome `prumo.config.json` e ajuste:
   - `pasta`: onde o Prumo fica no projeto (ex.: `src/prumo`). Essa pasta é do Prumo: o atualizador reescreve os arquivos dele ali. Ajustes do projeto ficam em outro arquivo (ex.: `src/app.css`).
   - `marca`: as escolhas do editor (`brand`, `accent`, `radius`, `font`, `bg`, `name`). Fontes possíveis: system, archivo, inter, editorial, atkinson, leitura, portfolio. Fundos: branco, suave, marca.
   - `versao`: a versão que o projeto tem hoje (ex.: `0.10.0`). Se não souber, `0.0.0`.
   - `manter`: arquivos da pasta que o projeto mudou de propósito e o atualizador não deve tocar (evite: o certo é ajustar fora da pasta).
   - `fiscal` (opcional): `antes` = comando que gera o site (ex.: `npm run build`) e `pasta` = onde o site fica pronto (ex.: `dist`). Se tiver, o fiscal roda sozinho depois de cada atualização.
3. Rode `node atualizar-prumo.mjs`. Na primeira vez ele instala a versão mais nova.
4. Ponha `.prumo-backup/` no `.gitignore`.
5. Cole o texto abaixo no `CLAUDE.md` (ou `AGENTS.md`) do projeto.

## Texto para o CLAUDE.md do projeto

```
## Prumo (design system): manter em dia
Este projeto usa o Prumo (github.com/uxjesus/prumo). A pasta do Prumo é gerada: não edite os arquivos dela à mão.
No começo de cada conversa, antes de outra tarefa, rode:
  node atualizar-prumo.mjs --verificar
- Saída 0: em dia, siga normalmente.
- Saída 10 (versão nova segura): rode `node atualizar-prumo.mjs`, depois os testes e o build do projeto. Se tudo passar, faça um commit "Prumo vX.Y.Z" e avise em uma linha o que mudou.
- Saída 11 (tem QUEBRA): não atualize. Mostre a lista do que muda (itens com !!) e peça OK. Com o OK, rode `node atualizar-prumo.mjs --aceitar-quebra` e ajuste o projeto.
- Saída 12 (fiscal reprovou depois de atualizar): corrija o projeto até o fiscal aprovar, ou volte com `node atualizar-prumo.mjs --desfazer` e avise.
- Saída 1 (sem rede/sem acesso ao GitHub): siga com a versão atual e avise em uma linha.
Se algo do Prumo atrapalhar o projeto, escreva o retorno em `prumo-retorno.md` (o que, onde, por quê) para o Érick levar ao Prumo.
```

## Se o ambiente não alcançar o GitHub

O atualizador usa `git` para ler `https://github.com/uxjesus/prumo`. Em ambientes com rede restrita, libere `github.com` ou adicione o repositório `uxjesus/prumo` ao projeto. Enquanto isso, a saída 1 avisa e nada muda.
