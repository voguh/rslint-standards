# Paridade

Gerado por `pnpm parity`.

| Regra                                        | eslint      | oxlint     | rslint     |
| -------------------------------------------- | ----------- | ---------- | ---------- |
| `@typescript-eslint/consistent-type-imports` | ok          | warn       | warn       |
| `@typescript-eslint/no-dupe-class-members`   | ok          | limitation | ok         |
| `camelcase`                                  | ok          | limitation | ok         |
| `import/first`                               | ok          | info (fix) | ok         |
| `jest/no-standalone-expect`                  | ok          | ok         | error      |
| `jest/valid-describe-callback`               | ok          | ok         | warn       |
| `jest/valid-expect-in-promise`               | ok          | ok         | error      |
| `no-delete-var`                              | ok          | limitation | ok         |
| `no-dupe-args`                               | ok          | limitation | ok         |
| `no-extra-bind`                              | ok          | info (fix) | warn       |
| `no-extra-boolean-cast`                      | ok          | info (fix) | ok         |
| `no-lonely-if`                               | ok          | info (fix) | ok         |
| `no-regex-spaces`                            | ok          | info (fix) | ok         |
| `no-undef`                                   | ok          | limitation | ok         |
| `no-unneeded-ternary`                        | ok          | info (fix) | ok         |
| `no-var`                                     | ok          | info (fix) | ok         |
| `no-with`                                    | ok          | limitation | ok         |
| `prefer-object-spread`                       | ok          | info (fix) | ok         |
| `react/jsx-no-target-blank`                  | ok          | info (fix) | ok         |
| `react/jsx-no-useless-fragment`              | ok          | info (fix) | ok         |
| `react/no-unknown-property`                  | ok          | info (fix) | ok         |
| `unicorn/no-for-each`                        | ok          | info (fix) | info (fix) |
| `unicorn/no-instanceof-builtins`             | ok          | info (fix) | ok         |
| `unicorn/no-useless-spread`                  | ok          | ok         | info       |
| `unicorn/prefer-array-flat`                  | ok          | ok         | error      |
| `unicorn/prefer-array-some`                  | ok          | ok         | error      |
| `unicorn/prefer-string-slice`                | error (fix) | info (fix) | info (fix) |
| `unicorn/throw-new-error`                    | ok          | ok         | info (fix) |

- `error`: não reporta, reporta o que não devia ou a correção muda o comportamento
- `warn`: reporta com diferença pequena, como a linha
- `info`: reporta certo; a correção não existe ou formata diferente
- `limitation`: depende do linter, sem solução nos pacotes
- `(fix)`: a divergência é só na correção automática

## Motivos

### `@typescript-eslint/consistent-type-imports`

- oxlint, warn: a nativa acusa no `import`; o ESLint acusa no primeiro nome usado só como tipo; a original precisa de `parserServices`, que o oxlint não fornece, então não roda por ele
- rslint, warn: acusa no `import`; o ESLint acusa no primeiro nome usado só como tipo

### `@typescript-eslint/no-dupe-class-members`

- oxlint, limitation: o parser do oxc rejeita membros de classe duplicados (erro: Identifier method has already been declared) e aborta o arquivo antes de qualquer regra

### `camelcase`

- oxlint, limitation: mesmo com a regra original carregada pelo oxlint, o escopo não registra comentários `/* global */`, então `ignoreGlobals` só respeita `globals` da config e acusa `my_global`

### `import/first`

- oxlint, info, fix: acusa sem corrigir

### `jest/no-standalone-expect`

- rslint, error: acusa `expect.hasAssertions()` e `expect.assertions()` em `beforeEach`, que são válidos; o ESLint não acusa

### `jest/valid-describe-callback`

- rslint, warn: quando a arrow function devolve o `it`, acusa no `it`; o ESLint acusa no `describe`

### `jest/valid-expect-in-promise`

- rslint, error: acusa `expect` dentro do `.then` de promise retornada por `Promise.any`, `Promise.race` ou `Promise.allSettled`; o ESLint não acusa

### `no-delete-var`

- oxlint, limitation: o parser do oxc rejeita `delete` de identificador (erro: Delete of an unqualified identifier in strict mode) e aborta o arquivo antes de qualquer regra

### `no-dupe-args`

- oxlint, limitation: o parser do oxc rejeita parâmetros duplicados em TypeScript (erro: Identifier _a has already been declared) e aborta o arquivo antes de qualquer regra

### `no-extra-bind`

- oxlint, info, fix: acusa sem corrigir
- rslint, warn: acusa na função; o ESLint acusa no `bind`

### `no-extra-boolean-cast`

- oxlint, info, fix: acusa sem corrigir

### `no-lonely-if`

- oxlint, info, fix: acusa sem corrigir

### `no-regex-spaces`

- oxlint, info, fix: acusa sem corrigir

### `no-undef`

- oxlint, limitation: a regra nativa e a original ignoram comentários `/* global */` e acusam `my_global`; só `globals` na config o declara

### `no-unneeded-ternary`

- oxlint, info, fix: acusa sem corrigir

### `no-var`

- oxlint, info, fix: acusa sem corrigir um `var` no topo de arquivo sem `import` nem `export`

### `no-with`

- oxlint, limitation: o parser do oxc rejeita `with` (erro: 'with' statements are not allowed) e aborta o arquivo antes de qualquer regra

### `prefer-object-spread`

- oxlint, info, fix: acusa sem corrigir quando o argumento não é um literal de objeto, como `Object.assign({}, b)`

### `react/jsx-no-target-blank`

- oxlint, info, fix: acusa sem corrigir

### `react/jsx-no-useless-fragment`

- oxlint, info, fix: acusa sem corrigir

### `react/no-unknown-property`

- oxlint, info, fix: acusa sem corrigir

### `unicorn/no-for-each`

- oxlint, info, fix: acusa sem corrigir
- rslint, info, fix: acusa sem corrigir; o `no-array-for-each` do ESLint reescreve `forEach` para `for-of`

### `unicorn/no-instanceof-builtins`

- oxlint, info, fix: acusa sem corrigir

### `unicorn/no-useless-spread`

- rslint, info: acusa `[...l.map(fn)]` quando o tipo de `l` é array, e o spread ali é de fato inútil; o ESLint não percebe e não acusa

### `unicorn/prefer-array-flat`

- rslint, error: não acusa `[].concat(x)`; o ESLint acusa

### `unicorn/prefer-array-some`

- rslint, error: não acusa o resultado de `.find(...)` guardado em variável e usado só como condição; o ESLint acusa

### `unicorn/prefer-string-slice`

- eslint, error, fix: a correção reescreve `s.substring(0, a)` para `s.slice(0, Math.max(0, a))`, o que muda o resultado quando `a` é `undefined`
- oxlint, info, fix: acusa sem corrigir quando o fim não é um literal, como `s.substring(0, s.lastIndexOf("."))`
- oxlint, info, fix: acusa sem corrigir quando o fim não é um literal, como `s.substring(0, b)`
- rslint, info, fix: acusa `s.substring(0, s.lastIndexOf("."))` sem corrigir; o ESLint reescreve para `s.slice(0, Math.max(0, s.lastIndexOf(".")))`

### `unicorn/throw-new-error`

- rslint, info, fix: acusa sem corrigir; o ESLint troca `Error()` por `new Error()`
