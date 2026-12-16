const syntaxErrors = [
    {
        rule: "no-dupe-args",
        case: "standard/core-in-ts-dupe-args.ts",
        level: "limitation",
        reason: "o parser do oxc rejeita parâmetros duplicados em TypeScript (erro: Identifier _a has already been "
            + "declared) e aborta o arquivo antes de qualquer regra"
    },
    {
        rule: "no-delete-var",
        case: "standard/core-in-ts-delete-var.ts",
        level: "limitation",
        reason: "o parser do oxc rejeita `delete` de identificador (erro: Delete of an unqualified identifier in "
            + "strict mode) e aborta o arquivo antes de qualquer regra"
    },
    {
        rule: "no-with",
        case: "standard/core-in-ts-with.ts",
        level: "limitation",
        reason: "o parser do oxc rejeita `with` (erro: 'with' statements are not allowed) e aborta o arquivo antes "
            + "de qualquer regra"
    },
    {
        rule: "@typescript-eslint/no-dupe-class-members",
        case: "typescript/dupe-class-members.ts",
        level: "limitation",
        reason: "o parser do oxc rejeita membros de classe duplicados (erro: Identifier method has already been "
            + "declared) e aborta o arquivo antes de qualquer regra"
    }
];

const otherDivergences = [
    {
        rule: "camelcase",
        case: "style/__code__/opt-camelcase-5.js",
        level: "limitation",
        reason: "mesmo com a regra original carregada pelo oxlint, o escopo não registra comentários "
            + "`/* global */`, então `ignoreGlobals` só respeita `globals` da config e acusa `my_global`"
    },
    {
        rule: "no-undef",
        case: "style/__code__/opt-no-undef-40.js",
        level: "limitation",
        reason: "a regra nativa e a original ignoram comentários `/* global */` e acusam `my_global`; só `globals` "
            + "na config o declara"
    },
    {
        rule: "@typescript-eslint/consistent-type-imports",
        case: "style/__code__/consistent-type-imports-line.ts",
        level: "warn",
        reason: "a nativa acusa no `import`; o ESLint acusa no primeiro nome usado só como tipo; a original "
            + "precisa de `parserServices`, que o oxlint não fornece, então não roda por ele"
    },
    ...[
        ["import/first", "style/__code__/fix-import-first.js"],
        ["no-extra-bind", "style/__code__/fix-no-extra-bind.js"],
        ["no-extra-boolean-cast", "style/__code__/fix-no-extra-boolean-cast.js"],
        ["no-lonely-if", "style/__code__/fix-no-lonely-if.js"],
        ["no-regex-spaces", "style/__code__/fix-no-regex-spaces.js"],
        ["no-unneeded-ternary", "style/__code__/fix-no-unneeded-ternary.js"],
        ["react/jsx-no-target-blank", "style/__code__/fix-react-jsx-no-target-blank.jsx"],
        ["react/jsx-no-useless-fragment", "style/__code__/fix-react-jsx-no-useless-fragment.jsx"],
        ["react/no-unknown-property", "style/__code__/fix-react-no-unknown-property.jsx"],
        ["unicorn/no-for-each", "style/__code__/fix-unicorn-no-for-each.js"],
        ["unicorn/no-instanceof-builtins", "style/__code__/fix-unicorn-no-instanceof-builtins.js"]
    ].map(([rule, fixture]) => ({
        rule: rule,
        case: fixture,
        kind: "fix",
        level: "info",
        reason: "acusa sem corrigir"
    })),
    {
        rule: "prefer-object-spread",
        case: "style/__code__/fix-prefer-object-spread-identifier.js",
        kind: "fix",
        level: "info",
        reason: "acusa sem corrigir quando o argumento não é um literal de objeto, como `Object.assign({}, b)`"
    },
    {
        rule: "unicorn/prefer-string-slice",
        case: "style/__code__/fix-prefer-string-slice-computed.ts",
        kind: "fix",
        level: "info",
        reason: 'acusa sem corrigir quando o fim não é um literal, como `s.substring(0, s.lastIndexOf("."))`'
    },
    {
        rule: "unicorn/prefer-string-slice",
        case: "style/__code__/fix-prefer-string-slice-undefined.ts",
        kind: "fix",
        level: "info",
        reason: "acusa sem corrigir quando o fim não é um literal, como `s.substring(0, b)`"
    },
    {
        rule: "no-var",
        case: "style/__code__/fix-no-var-script.js",
        kind: "fix",
        level: "info",
        reason: "acusa sem corrigir um `var` no topo de arquivo sem `import` nem `export`"
    }
];

module.exports = [...syntaxErrors, ...otherDivergences];
