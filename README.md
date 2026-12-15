# @voguh/rslint-standards

Config do RSLint para JavaScript, TypeScript, React e Jest. Testado com `@rslint/core` 0.10.1 e 0.11.0.

## Instalação

```json
{
  "devDependencies": {
    "@voguh/rslint-standards": "0.1.0",
    "@rslint/core": "^0.10.1"
  }
}
```

`rslint.config.js` (`rslint.config.mjs` com `import` em projeto com `"type": "module"`):

```js
const standards = require("@voguh/rslint-standards");
const standardsFormatter = require("@voguh/rslint-standards/formatter");
const standardsJest = require("@voguh/rslint-standards/jest");
const standardsReact = require("@voguh/rslint-standards/react");
const standardsTypescript = require("@voguh/rslint-standards/typescript");
const { defineConfig, globalIgnores } = require("@rslint/core");

module.exports = defineConfig([
  globalIgnores(["**/dist/"]),
  standards,
  standardsTypescript,
  standardsReact,
  standardsFormatter,
  standardsJest,
]);
```

Cada entrada é opcional. `/typescript` desliga regras do core que o principal liga, por isso vem depois dele. `/formatter` liga as demais regras de formatação e vem depois do principal; com ele, `rslint --fix .` formata o código. Com formatador externo, como o dprint, omitir `/formatter` e rodar o lint antes: `rslint --fix . && dprint fmt`.

O alias de import e as demais opções de `import-helpers/order-imports` se trocam com uma entrada de `rules` no fim do array, com as opções completas.
