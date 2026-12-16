# @voguh/oxlint-standards

Config do Oxlint para JavaScript, TypeScript, React e Jest. Regra sem equivalente nativo, ou com resultado diferente do ESLint, roda a original por `jsPlugins`, recurso em alfa no Oxlint.

## Instalação

`.npmrc`:

```ini
@voguh:registry=https://nexus.voguh.me/repository/npm-hosted/
```

```sh
pnpm add -D @voguh/oxlint-standards oxlint
```

A versão do `oxlint` é ^1.97.0. Nenhum subpath tem dependência opcional.

## Configuração

`oxlint.config.mts`:

```ts
import standards from "@voguh/oxlint-standards";
import standardsFormatter from "@voguh/oxlint-standards/formatter";
import standardsJest from "@voguh/oxlint-standards/jest";
import standardsReact from "@voguh/oxlint-standards/react";
import standardsTypescript from "@voguh/oxlint-standards/typescript";
import { defineConfig } from "oxlint";

export default defineConfig({
    extends: [standards, standardsTypescript, standardsReact, standardsFormatter, standardsJest],
    ignorePatterns: ["**/node_modules/**", "**/dist/**"],
    settings: {
        jest: { version: 30 },
        react: { version: "19" }
    }
});
```

Todos os subpaths são opcionais, e a ordem em `extends` é livre: `/typescript` e `/jest` usam `overrides`, que o Oxlint aplica depois das regras gerais.

`/react` adiciona os globals de navegador, e `/jest`, os do Jest.

`settings` não passa por `extends`: as versões do Jest e do React ficam na config do projeto.

O Oxlint analisa `node_modules` se a pasta não estiver em `ignorePatterns` nem no `.gitignore`.

Com a extensão `.ts`, o Node.js emite um aviso em projeto sem `"type": "module"`. Config em TypeScript exige Node.js 22.18. Em versão anterior, usar o mesmo conteúdo em `oxlint.config.mjs` e rodar `oxlint -c oxlint.config.mjs`, porque o Oxlint não procura esse nome sozinho.

Com `/formatter`, `oxlint --fix` formata o código. Com formatador externo, como o dprint, omitir `/formatter` e rodar o lint antes: `oxlint --fix && dprint fmt`. O `--fix` faz uma passada por execução: correções que se sobrepõem só entram na seguinte.

## Sobrescrever uma regra

A chave vem do reporte: `react-js(jsx-fragments)` vira `react-js/jsx-fragments`. O sufixo `-js` indica regra que roda por `jsPlugins`, e a chave sem ele não a altera. `oxlint --print-config` lista todas as chaves, com as de `eslint/` sem prefixo (`curly` e `eslint/curly` são a mesma). As opções informadas substituem todas as anteriores da regra.

Regra do principal, de `/react` e de `/formatter` vai em `rules`. Regra de `/typescript` e de `/jest` vai em `overrides`, com os globs do subpath; em `rules` ela não tem efeito.

```ts
export default defineConfig({
    extends: [standards, standardsTypescript, standardsReact, standardsFormatter, standardsJest],
    ignorePatterns: ["**/node_modules/**", "**/dist/**"],
    rules: {
        "eslint/curly": "off",
        "eslint/no-lonely-if": "off",
        "react-js/jsx-fragments": "off",
        "import-helpers/order-imports": [
            "warn",
            {
                newlinesBetween: "always",
                groups: ["/^node:/", "module", "/^@\\//", ["parent", "sibling", "index"]],
                alphabetize: { order: "asc", ignoreCase: true }
            }
        ]
    },
    overrides: [
        {
            files: ["**/*.{ts,tsx}"],
            rules: {
                "typescript/no-namespace": "off",
                "typescript-js/no-unused-vars": "off"
            }
        },
        {
            files: ["**/*.{test,spec}.{js,cjs,mjs,jsx,ts,tsx}", "**/__tests__/**/*.{js,cjs,mjs,jsx,ts,tsx}"],
            rules: {
                "jest/no-disabled-tests": "off",
                "jest-js/valid-title": "off"
            }
        }
    ]
});
```

## Alias e JavaScript que importa TypeScript

Alias do `tsconfig.json` e `.ts` importado sem extensão por arquivo JavaScript não são resolvidos. Para resolver os dois, instalar `eslint-import-resolver-typescript` e incluir em `settings`:

```ts
export default defineConfig({
    extends: [standards, standardsTypescript],
    ignorePatterns: ["**/node_modules/**"],
    settings: {
        "import/extensions": [".mjs", ".js", ".cjs", ".jsx", ".ts", ".tsx"],
        "import/resolver": { typescript: true }
    }
});
```

O `eslint-import-resolver-typescript` declara `eslint` como peer. Aqui ele funciona sem o `eslint` instalado.

## Limitações

- Nos casos abaixo o Oxlint acusa erro de sintaxe, sem nome de regra, e nenhuma outra regra roda no arquivo até a correção:
  - arquivo com `import` ou `export`: parâmetro duplicado, `delete` em variável e `with`;
  - qualquer arquivo TypeScript: membro de classe duplicado e `with`.
- Comentário `/* global nome */` é ignorado por `no-undef` e `camelcase`. Declarar na config: `globals: { nome: "readonly" }`.

Diferenças em relação aos outros linters: [docs/parity.md](https://github.com/voguh/eslint-standards/blob/main/docs/parity.md).
