# @voguh/eslint-standards

Config do ESLint 9 para JavaScript, TypeScript, React e Jest.

## Instalação

`.npmrc`:

```ini
@voguh:registry=https://nexus.voguh.me/repository/npm-hosted/
```

```sh
pnpm add -D @voguh/eslint-standards eslint@9
```

Cada subpath usado além do principal e do `/formatter` pede as próprias dependências:

| Entrada                   | Regras                                | Dependências                                                                 |
| ------------------------- | ------------------------------------- | ---------------------------------------------------------------------------- |
| `@voguh/eslint-standards` | gerais, de import e de Node.js        | `eslint` ^9.38.0                                                             |
| `/formatter`              | formatação                            | nenhuma                                                                      |
| `/typescript`             | arquivos `.ts` e `.tsx`               | opcionais: `typescript-eslint` ^8.75.0, `typescript` >=4.8.4 <6.1.0          |
| `/react`                  | React e JSX                           | opcionais: `eslint-plugin-react` ^7.37.5, `eslint-plugin-react-hooks` ^7.1.1 |
| `/jest`                   | `*.test.*`, `*.spec.*` e `__tests__/` | opcional: `eslint-plugin-jest` ^29.17.4                                      |

## Configuração

`eslint.config.mjs`:

```js
import standards from "@voguh/eslint-standards";
import standardsFormatter from "@voguh/eslint-standards/formatter";
import standardsJest from "@voguh/eslint-standards/jest";
import standardsReact from "@voguh/eslint-standards/react";
import standardsTypescript from "@voguh/eslint-standards/typescript";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
    globalIgnores(["**/dist/**"]),
    standards,
    standardsTypescript,
    standardsReact,
    standardsFormatter,
    standardsJest
]);
```

`/typescript` vem depois do principal, porque desliga as regras do core que substitui. A ordem dos demais é livre.

`/react` adiciona os globals de navegador, e `/jest`, os do Jest.

Com `/formatter`, `eslint --fix .` formata o código. Com formatador externo, como o dprint, omitir `/formatter` e rodar o lint antes: `eslint --fix . && dprint fmt`.

## Sobrescrever uma regra

Uma entrada no fim do array. As opções informadas substituem todas as anteriores da regra.

```js
export default defineConfig([
    standards,
    standardsTypescript,
    {
        rules: {
            "import-helpers/order-imports": [
                "warn",
                {
                    newlinesBetween: "always",
                    groups: ["/^node:/", "module", "/^@\\//", ["parent", "sibling", "index"]],
                    alphabetize: { order: "asc", ignoreCase: true }
                }
            ]
        }
    },
    {
        files: ["**/*.{ts,tsx}"],
        rules: {
            "@typescript-eslint/explicit-function-return-type": "error"
        }
    }
]);
```

Regra de `/typescript` e de `/jest` pede `files`: fora dos arquivos desses subpaths o plugin não está registrado e o ESLint encerra com erro.

As regras do `eslint-plugin-n` usam o prefixo `node/`.

## Alias e JavaScript que importa TypeScript

Alias do `tsconfig.json` e `.ts` importado sem extensão por arquivo JavaScript não são resolvidos. Para resolver os dois, instalar `eslint-import-resolver-typescript` e incluir no fim do array:

```js
export default defineConfig([
    standards,
    standardsTypescript,
    {
        settings: {
            "import/resolver": { typescript: true }
        }
    }
]);
```

Mesmo com o resolver, `import/export` não lê `.ts` a partir de arquivo JavaScript.

## Limitações

- O ESLint 10 não é suportado.
- Sem `/typescript`, arquivo `.ts` ou `.tsx` falha no parse.
- `jest/no-deprecated-functions` lê a versão do pacote `jest` instalado. Sem ele, o ESLint encerra com erro, e a versão precisa estar na config: `{ settings: { jest: { version: 30 } } }`.

Diferenças em relação aos outros linters: [docs/parity.md](https://github.com/voguh/eslint-standards/blob/main/docs/parity.md).
