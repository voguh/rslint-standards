# @voguh/rslint-standards

Config do RSLint para JavaScript, TypeScript, React e Jest.

## Instalação

`.npmrc`:

```ini
@voguh:registry=https://nexus.voguh.me/repository/npm-hosted/
```

```sh
pnpm add -D @voguh/rslint-standards @rslint/core
```

A versão do `@rslint/core` é ^0.10.1 ou ^0.11.0. Nenhum subpath tem dependência opcional: os plugins de TypeScript, React e Jest vêm no RSLint.

## Configuração

`rslint.config.mjs`:

```js
import { defineConfig, globalIgnores } from "@rslint/core";
import standards from "@voguh/rslint-standards";
import standardsFormatter from "@voguh/rslint-standards/formatter";
import standardsJest from "@voguh/rslint-standards/jest";
import standardsReact from "@voguh/rslint-standards/react";
import standardsTypescript from "@voguh/rslint-standards/typescript";

export default defineConfig([
    globalIgnores(["**/dist/**"]),
    standards,
    standardsTypescript,
    standardsReact,
    standardsFormatter,
    standardsJest
]);
```

Todos os subpaths são opcionais. `/typescript` vem depois do principal, porque desliga as regras do core que substitui. A ordem dos demais é livre.

`/react` adiciona os globals de navegador, e `/jest`, os do Jest.

Com `/formatter`, `rslint --fix .` formata o código. Com formatador externo, como o dprint, omitir `/formatter` e rodar o lint antes: `rslint --fix . && dprint fmt`.

## Sobrescrever uma regra

Uma entrada no fim do array. As opções informadas substituem todas as anteriores da regra. Para trocar o alias de import:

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

## Limitações

- `@typescript-eslint/no-unsafe-function-type` e `@typescript-eslint/no-wrapper-object-types` só rodam em arquivo coberto por um `tsconfig.json`.
- `import/export` não acusa nome repetido entre dois `export *` quando os arquivos de origem não fazem parte da execução nem de um `tsconfig.json`, como em `rslint src/index.js`.
- `globalIgnores(["**/dist/"])`, com a barra no fim, não ignora o conteúdo da pasta: usar `**/dist/**`.

Diferenças em relação aos outros linters: [docs/parity.md](https://github.com/voguh/eslint-standards/blob/main/docs/parity.md).
