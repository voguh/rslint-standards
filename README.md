# voguh-standards

As mesmas regras de lint para JavaScript, TypeScript, React e Jest em três linters. Cada linter tem um pacote próprio, com instalação e exemplo de config no README dele.

| Pacote                                                 | Conteúdo                                             |
| ------------------------------------------------------ | ---------------------------------------------------- |
| [`@voguh/eslint-standards`](packages/eslint/README.md) | config do ESLint 9                                   |
| [`@voguh/rslint-standards`](packages/rslint/README.md) | config do RSLint                                     |
| [`@voguh/oxlint-standards`](packages/oxlint/README.md) | config do Oxlint                                     |
| [`@voguh/standards-common`](packages/common/README.md) | tabelas de regras e plugins usados pelos outros três |

## Desenvolvimento

```sh
pnpm install
pnpm build
pnpm test
```

O build vem antes do teste, que carrega o código gerado em `dist/`. Para testar um pacote só:

```sh
pnpm --filter @voguh/eslint-standards test
```

- `packages/common/src/rules`: regras, com o nome que têm no RSLint.
- `__tests__/cases.js`: casos e resultados esperados, os mesmos para os três linters. Toda regra ativa precisa de um caso que a dispare.
- `packages/<linter>/__tests__/<linter>.test.mjs`: executa os casos no linter.
- `packages/<linter>/__tests__/divergences.js`: exceções do linter.

## Divergências

Quando um linter não reproduz o resultado esperado de um caso, a exceção entra na lista de `packages/<linter>/__tests__/divergences.js`. `cases.js` não muda por causa de um linter. Depois de alterar uma lista, rodar `pnpm parity` para regenerar [docs/parity.md](docs/parity.md); a CI roda `pnpm parity --check` e falha se o arquivo estiver desatualizado.

```js
module.exports = [
    {
        rule: "unicorn/throw-new-error",
        kind: "fix",
        level: "info",
        reason: "o rslint 0.11.0 acusa sem fix; o ESLint troca `Error()` por `new Error()`"
    }
];
```

- `rule`: nome da regra em `packages/common/src/rules`.
- `case`: fixture do caso. Sem ele, a exceção vale para todos os casos da regra.
- `kind`: `"fix"` quando só a saída da correção automática difere. Sem ele, a exceção é do reporte.
- `level`: gravidade, conforme a tabela.
- `reason`: em português; o que o linter faz de diferente, com a versão ou a mensagem que comprova. Vai para `docs/parity.md`.
- A mesma regra pode ter várias entradas no mesmo linter; a tabela mostra um nível só, na ordem `error`, `limitation`, `warn`, `info`.

| Nível        | Critério                                                                | O que fazer                               |
| ------------ | ----------------------------------------------------------------------- | ----------------------------------------- |
| `error`      | não reporta, reporta o que não devia ou a correção muda o comportamento | corrigir                                  |
| `warn`       | reporta com diferença pequena, como a linha                             | corrigir se for simples; senão, registrar |
| `info`       | reporta certo; a correção não existe ou formata diferente               | registrar                                 |
| `limitation` | depende do linter, sem solução nos pacotes                              | registrar com o motivo                    |

Na detecção, a referência é o ESLint. Na correção automática, o critério é não mudar o comportamento do código, e vale também para o ESLint.

Antes de registrar, descartar erro de config: opções da regra, plugin, parser, versão e, no Oxlint, a regra original por `jsPlugins`. O caso continua sendo executado, e o teste falha quando a divergência deixa de existir.

## Release

1. Subir a versão da raiz e dos quatro pacotes: `pnpm bump 1.0.0`. Aceita também `major`, `minor`, `patch` e `prerelease`.
2. Fazer o commit e enviar a tag `v<versão>`.

O workflow `Publish` para antes do build se a tag não bater com as versões ou se alguma delas já estiver no Nexus. Versão com hífen, como `1.0.0-rc.0`, sai com a dist-tag `next`; as demais, com `latest`.

Se a publicação falhar no meio, usar "Re-run failed jobs": os pacotes já publicados são pulados. "Re-run all jobs" para na conferência de versão.
