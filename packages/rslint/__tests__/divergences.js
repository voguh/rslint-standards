module.exports = [
    {
        rule: "unicorn/throw-new-error",
        kind: "fix",
        level: "info",
        reason: "acusa sem corrigir; o ESLint troca `Error()` por `new Error()`"
    },
    {
        rule: "unicorn/no-for-each",
        kind: "fix",
        level: "info",
        reason: "acusa sem corrigir; o `no-array-for-each` do ESLint reescreve `forEach` para `for-of`"
    },
    {
        rule: "unicorn/prefer-array-flat",
        case: "style/__code__/opt-unicorn-prefer-array-flat-50.js",
        level: "error",
        reason: "não acusa `[].concat(x)`; o ESLint acusa"
    },
    {
        rule: "unicorn/no-useless-spread",
        case: "style/__code__/opt-unicorn-no-useless-spread-51.ts",
        level: "info",
        reason: "acusa `[...l.map(fn)]` quando o tipo de `l` é array, e o spread ali é de fato inútil; o ESLint não "
            + "percebe e não acusa"
    },
    {
        rule: "unicorn/prefer-string-slice",
        case: "style/__code__/fix-prefer-string-slice-computed.ts",
        kind: "fix",
        level: "info",
        reason: 'acusa `s.substring(0, s.lastIndexOf("."))` sem corrigir; o ESLint reescreve para '
            + '`s.slice(0, Math.max(0, s.lastIndexOf(".")))`'
    },
    {
        rule: "no-extra-bind",
        case: "style/__code__/fix-no-extra-bind.js",
        level: "warn",
        reason: "acusa na função; o ESLint acusa no `bind`"
    },
    {
        rule: "@typescript-eslint/consistent-type-imports",
        case: "style/__code__/consistent-type-imports-line.ts",
        level: "warn",
        reason: "acusa no `import`; o ESLint acusa no primeiro nome usado só como tipo"
    },
    {
        rule: "unicorn/prefer-array-some",
        case: "style/__code__/opt-unicorn-prefer-array-some-58.js",
        level: "error",
        reason: "não acusa o resultado de `.find(...)` guardado em variável e usado só como condição; o ESLint "
            + "acusa"
    },
    {
        rule: "jest/no-standalone-expect",
        case: "jest/standalone-expect.spec.js",
        level: "error",
        reason: "acusa `expect.hasAssertions()` e `expect.assertions()` em `beforeEach`, que são válidos; o ESLint "
            + "não acusa"
    },
    {
        rule: "jest/valid-expect-in-promise",
        case: "jest/expect-in-promise.spec.js",
        level: "error",
        reason: "acusa `expect` dentro do `.then` de promise retornada por `Promise.any`, `Promise.race` ou "
            + "`Promise.allSettled`; o ESLint não acusa"
    },
    {
        rule: "jest/valid-describe-callback",
        case: "jest/describe-callback.spec.js",
        level: "warn",
        reason: "quando a arrow function devolve o `it`, acusa no `it`; o ESLint acusa no `describe`"
    }
];
