# Notas de mudança

Cada PR que muda o Prumo traz **uma nota** nesta pasta. Quando o PR entra no `main`, o robô junta as notas, decide a versão nova, escreve o `MUDANCAS.md` e apaga as notas.

É a mesma ideia do Changesets (usado por Adobe Spectrum, Red Hat Design System e outros): quem faz a mudança descreve a mudança, e a versão sai dessas descrições.

## Modelo

Crie `mudancas/<nome-curto>.md` (o nome não importa, só não repita):

```markdown
---
tipo: novo
---
- Peça nova `tabela-simples`, com cabeçalho fixo e leitura por linha no celular.
```

## Tipos

| tipo | Quando usar | Versão (enquanto o Prumo está em 0.x) |
|---|---|---|
| `quebra` | Algo que um projeto já usa deixa de funcionar igual (renomeou ou removeu classe, token, peça ou HTML esperado) | sobe o do meio: 0.12.7 → 0.13.0 |
| `novo` | Peça, variante, regra do fiscal ou recurso novo, sem quebrar nada | sobe o último: 0.12.7 → 0.12.8 |
| `ajuste` | Correção ou melhoria do que já existe | sobe o último: 0.12.7 → 0.12.8 |

Em 0.x, o número do meio indica mudança que quebra (é a convenção do SemVer para versões antes da 1.0, a mesma do Cargo e do npm).

## Regras

- Escreva para quem usa o Prumo, em português simples: o que muda para ele.
- Um item por linha, começando com `- `.
- Nota `quebra`: diga também **o que o projeto precisa fazer** para continuar funcionando.
- PR que não muda o Prumo (só documentação deste repositório ou ferramentas) pode ir sem nota, com a etiqueta `sem-versao`.
