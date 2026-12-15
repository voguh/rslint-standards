import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import test, { after } from "node:test";
import { fileURLToPath } from "node:url";

import { Rslint } from "@rslint/core";

import standards from "../dist/common.js";
import standardsFormatter from "../dist/formatter.js";
import standardsJest from "../dist/jest.js";
import standardsReact from "../dist/react.js";
import standardsTypescript from "../dist/typescript.js";

const fixturesDir = new URL("./fixtures/", import.meta.url);
const rslint = new Rslint({
    cwd: fileURLToPath(new URL("../", import.meta.url)),
    overrideConfigFile: fileURLToPath(new URL("./test.config.js", import.meta.url))
});

after(() => rslint.close());

const longComment = "x".repeat(130);
const longCode = `export const long = Math.max(${Array.from({ length: 30 }, (_, i) => i + 1).join(", ")});`;
const unicornCases = Object.entries({
    "no-thenable": ["export const a = { then() {} };\n", "export const a = { value: 1 };\n"],
    "no-negation-in-equality-check": [
        "export const a = (x, y) => !x === y;\n",
        "export const a = (x, y) => x === y;\n"
    ],
    "no-invalid-fetch-options": [
        "fetch(\"/\", { method: \"GET\", body: \"x\" });\n",
        "fetch(\"/\", { method: \"POST\", body: \"x\" });\n"
    ],
    "no-instanceof-builtins": [
        "export const a = (x) => x instanceof Array;\n",
        "class Foo {}\nexport const a = (x) => x instanceof Foo;\n"
    ],
    "no-array-fill-with-reference-type": [
        "export const a = Array.from({ length: 3 }).fill([]);\n",
        "export const a = Array.from({ length: 3 }).fill(0);\n"
    ],
    "no-object-as-default-parameter": [
        "export function a(b = { c: 1 }) {\n    return b;\n}\n",
        "export function a(b = 1) {\n    return b;\n}\n"
    ],
    "no-await-in-promise-methods": [
        "export const a = async (p) => Promise.all([await p]);\n",
        "export const a = async (p) => Promise.all([p]);\n"
    ],
    "no-unnecessary-await": [
        "export const a = async () => await 1;\n",
        "export const a = async (p) => {\n    await p;\n};\n"
    ],
    "prefer-string-starts-ends-with": [
        "export const a = (s) => /^a/.test(s);\n",
        "export const a = (s) => s.startsWith(\"a\");\n"
    ],
    "prefer-array-some": [
        "export const a = (l) => l.filter((x) => x > 1).length > 0;\n",
        "export const a = (l) => l.some((x) => x > 1);\n"
    ],
    "prefer-string-slice": ["export const a = (s) => s.substr(1);\n", "export const a = (s) => s.slice(1);\n"],
    "prefer-number-properties": [
        "export const a = parseInt(\"1\", 10);\n",
        "export const a = Number.parseInt(\"1\", 10);\nexport const b = NaN;\n"
    ],
    "no-useless-fallback-in-spread": [
        "export const a = (x) => ({ ...(x || {}) });\n",
        "export const a = (x) => ({ ...x });\n"
    ],
    "no-useless-spread": ["export const a = [...[1, 2]];\n", "export const a = (x) => [...x];\n"],
    "no-for-each": [
        "export const a = (l) => l.forEach((x) => x);\n",
        "export const a = (l) => {\n    for (const x of l) {\n        x;\n    }\n};\n"
    ],
    "no-zero-fractions": ["export const a = 1.0;\n", "export const a = 1.5;\n"]
}).flatMap(([name, [bad, valid]]) => [
    {
        name: `unicorn/${name}`,
        file: `unicorn-${name}.js`,
        code: bad,
        rule: `unicorn/${name}`,
        expected: [`1: unicorn/${name}`]
    },
    {
        name: `unicorn/${name} valido`,
        file: `unicorn-${name}-valid.js`,
        code: valid,
        rule: `unicorn/${name}`,
        expected: []
    }
]);
const jsRules = {
    "@stylistic/operator-linebreak": [
        "export const a = 1 +\n    2;\n",
        "export const a = 1\n    + 2;\nexport const b =\n    1;\n"
    ],
    "@stylistic/indent-binary-ops": [
        "export const a = 1\n  + 2;\n",
        "export const a = 1\n    + 2;\n",
        [2]
    ],
    "@stylistic/max-statements-per-line": [
        "export const a = 1; export const b = 2;\n",
        "export const a = 1;\nexport const b = 2;\n"
    ],
    "func-style": [
        "export const a = () => 1;\n",
        "export function a() {\n    return 1;\n}\n"
    ],
    "no-nested-ternary": [
        "export const a = (x, y) => (x ? 1 : y ? 2 : 3);\n",
        "export const a = (x) => (x ? 1 : 2);\n"
    ],
    "prefer-arrow-callback": [
        "[1].map(function (x) {\n    return x;\n});\n",
        "[1].map((x) => x);\n[1].map(function named(x) {\n    return x;\n});\n"
    ],
    "no-lonely-if": [
        "if (a) {\n    f();\n} else {\n    if (b) {\n        g();\n    }\n}\n",
        "if (a) {\n    f();\n} else if (b) {\n    g();\n}\n",
        [4]
    ],
    "operator-assignment": [
        "let a = 1;\na = a + 1;\nexport { a };\n",
        "let a = 1;\na += 1;\nexport { a };\n",
        [2]
    ],
    "prefer-object-spread": [
        "export const a = Object.assign({}, { b: 1 });\n",
        "export const a = { ...{ b: 1 } };\n"
    ],
    "prefer-object-has-own": [
        "export const a = Object.prototype.hasOwnProperty.call({}, \"b\");\n",
        "export const a = Object.hasOwn({}, \"b\");\n"
    ],
    "unicorn/prefer-regexp-test": [
        "export const a = (s) => (s.match(/a/) ? 1 : 2);\n",
        "export const a = (s) => (/a/.test(s) ? 1 : 2);\n"
    ],
    "unicorn/prefer-array-flat": [
        "export const a = (l) => l.reduce((x, y) => x.concat(y), []);\n",
        "export const a = (l) => l.flat();\n"
    ],
    "unicorn/prefer-array-flat-map": [
        "export const a = (l) => l.map((x) => [x]).flat();\n",
        "export const a = (l) => l.flatMap((x) => [x]);\n"
    ],
    "unicorn/throw-new-error": [
        "throw Error(\"x\");\n",
        "throw new Error(\"x\");\n"
    ],
    "import/no-useless-path-segments": [
        "export { a } from \"./sub/../mod\";\n",
        "export { a } from \"./mod\";\n"
    ],
    "@stylistic/exp-list-style": [
        "export const a = {\n    b: 1, c: 2\n};\n"
        + "export const e = [\"x\",\n    \"y\"];\n"
        + "export const f = [\n    \"x\", \"y\"\n];\n",
        "export const a = { b: 1, c: 2 };\nexport const d = {\n    b: 1,\n    c: 2\n};\n"
        + "export const e = [\"x\", \"y\"];\n"
        + "export const f = [\n    \"x\",\n    \"y\"\n];\n",
        [2, 4, 7]
    ],
    "@stylistic/no-extra-semi": [
        "export const a = 1;;\n",
        "export const a = 1;\n"
    ],
    "@stylistic/switch-colon-spacing": [
        "switch (1) {\n    case 1 :\n        break;\n}\n",
        "switch (1) {\n    case 1:\n        break;\n}\n",
        [2]
    ],
    "@stylistic/multiline-ternary": [
        "export const a = (c) => (c ? 1 :\n    2);\n",
        "export const a = (c) => (c\n    ? 1\n    : 2);\n"
    ],
    "prefer-template": [
        "export const a = (b) => \"a\" + b;\n",
        "export const a = (b) => [\"a\", b].join(\"\");\n"
    ]
};
const tsRules = {
    "@typescript-eslint/explicit-member-accessibility": [
        "export class A {\n    a = 1;\n    public constructor() {}\n}\n",
        "export class A {\n    public a = 1;\n\n    constructor() {}\n}\n",
        [2, 3]
    ],
    "@typescript-eslint/consistent-generic-constructors": [
        "export const a: Map<string, number> = new Map();\n",
        "export const a = new Map<string, number>();\n"
    ],
    "@typescript-eslint/consistent-type-definitions": [
        "export type A = { a: 1 };\n",
        "export interface A {\n    a: 1;\n}\n"
    ],
    "@typescript-eslint/array-type": [
        "export type A = Array<number>;\n",
        "export type A = number[];\n"
    ],
    "@typescript-eslint/consistent-type-imports": [
        "import { A } from \"./a\";\n\nexport const a: A = 1;\n",
        "import type { A } from \"./a\";\n\nexport const a: A = 1;\n"
    ]
};
const jsxRules = {
    "@stylistic/multiline-ternary": [
        "export const a = <p>{c ? (\n    <div />\n) : other(1)}</p>;\n",
        "export const a = <p>{c\n    ? <div />\n    : other(1)}</p>;\n"
    ],
    "react/function-component-definition": [
        "export const A = () => <div />;\n",
        "export function A() {\n    return <div />;\n}\n"
    ],
    "react/self-closing-comp": [
        "export const a = <div></div>;\n",
        "export const a = <div />;\n"
    ],
    "react/jsx-no-useless-fragment": [
        "export const a = <><div /></>;\n",
        "export const a = <><div /><div /></>;\n"
    ],
    "react/jsx-fragments": [
        "import React from \"react\";\n\nexport const a = <React.Fragment><i /><i /></React.Fragment>;\n",
        "export const a = <><i /><i /></>;\n",
        [3]
    ],
    "react/jsx-boolean-value": [
        "export const a = <input disabled={true} />;\n",
        "export const a = <input disabled />;\n"
    ],
    "react/jsx-curly-brace-presence": [
        "export const a = <div title={\"a\"} />;\n",
        "export const a = <div title=\"a\" />;\n"
    ]
};
const ruleCases = Object.entries({ js: jsRules, ts: tsRules, jsx: jsxRules }).flatMap(([ext, rules]) => {
    return Object.entries(rules).flatMap(([rule, [bad, valid, lines = [1]]]) => {
        const file = `rule-${rule.replace(/^@/, "").replace("/", "-")}-${ext}`;
        return [
            {
                name: `${rule} ${ext}`,
                file: `${file}.${ext}`,
                code: bad,
                rule: rule,
                expected: lines.map((line) => `${line}: ${rule}`)
            },
            { name: `${rule} ${ext} valido`, file: `${file}-valid.${ext}`, code: valid, rule: rule, expected: [] }
        ];
    });
});
const codeCases = [
    ...unicornCases,
    ...ruleCases,
    { name: "eol-last", file: "eol-last.js", code: "export const a = 1;", expected: ["1: @stylistic/eol-last"] },
    {
        name: "no-multiple-empty-lines no inicio",
        file: "bof.js",
        code: "\nexport const a = 1;\n",
        expected: ["1: @stylistic/no-multiple-empty-lines"]
    },
    {
        name: "no-multiple-empty-lines no fim",
        file: "eof.js",
        code: "export const a = 1;\n\n",
        expected: ["2: @stylistic/no-multiple-empty-lines"]
    },
    {
        name: "no-multiple-empty-lines no meio",
        file: "middle.js",
        code: "export const a = 1;\n\n\nexport const b = 2;\n",
        expected: ["3: @stylistic/no-multiple-empty-lines"]
    },
    {
        name: "no-trailing-spaces em codigo",
        file: "trailing-code.js",
        code: "export const a = 1; \n",
        expected: ["1: @stylistic/no-trailing-spaces"]
    },
    {
        name: "no-trailing-spaces em comentario",
        file: "trailing-comment.js",
        code: "// comment \nexport const a = 1;\n",
        expected: ["1: @stylistic/no-trailing-spaces"]
    },
    {
        name: "no-trailing-spaces em linha em branco",
        file: "trailing-blank.js",
        code: "export const a = 1;\n    \nexport const b = 2;\n",
        expected: ["2: @stylistic/no-trailing-spaces"]
    },
    {
        name: "no-tabs",
        file: "tabs.js",
        code: "export function a() {\n\treturn 1;\n}\n",
        expected: ["2: @stylistic/no-tabs", "2: @stylistic/indent"]
    },
    {
        name: "no-mixed-spaces-and-tabs",
        file: "mixed.js",
        code: "export function a() {\n    \treturn 1;\n}\n",
        expected: ["2: @stylistic/no-mixed-spaces-and-tabs", "2: @stylistic/no-tabs", "2: @stylistic/indent"]
    },
    {
        name: "max-len reporta comentario acima de 120 depois de codigo",
        file: "max-len-trailing-comment.js",
        code: `export const a = 1; // ${longComment}\n`,
        expected: ["1: @stylistic/max-len"]
    },
    {
        name: "max-len aceita comentario de 100 colunas depois de codigo",
        file: "max-len-trailing-comment-ok.js",
        code: `export const a = 1; // ${"x".repeat(70)}\n`,
        expected: []
    },
    {
        name: "max-len aceita comentario de 81 a 120 em linha propria",
        file: "max-len-line-comment-ok.js",
        code: `// ${"x".repeat(80)}\n/* ${"x".repeat(80)} */\n// ${"x".repeat(117)}\nexport const a = 1;\n`,
        expected: []
    },
    {
        name: "max-len reporta comentario acima de 120 em linha propria",
        file: "max-len-line-comment.js",
        code: `// ${"x".repeat(118)}\n/* ${"x".repeat(116)} */\nexport const a = 1;\n`,
        expected: ["1: @stylistic/max-len", "2: @stylistic/max-len"]
    },
    {
        name: "max-len aceita banner de 120 colunas",
        file: "max-len-banner.js",
        code: `/*!${"*".repeat(117)}\n * banner\n ${"*".repeat(117)}*/\nexport const a = 1;\n`,
        expected: []
    },
    {
        name: "max-len ignora decorator longo",
        file: "max-len-decorator.ts",
        code: `export class A {\n    @Column({ name: "${"x".repeat(130)}" })\n    public b = 1;\n}\n`,
        expected: []
    },
    {
        name: "max-len reporta JSDoc com anotacao acima de 120",
        file: "max-len-jsdoc.ts",
        code: `/**\n * @param a ${"x".repeat(120)}\n */\nexport function f(a: string): string {\n    return a;\n}\n`,
        expected: ["2: @stylistic/max-len"]
    },
    {
        name: "max-len reporta codigo longo com comentario curto",
        file: "max-len-code.js",
        code: `${longCode} // ok\n`,
        expected: ["1: @stylistic/max-len"]
    },
    {
        name: "padded-blocks",
        file: "padded.js",
        code: "export function a() {\n\n    return 1;\n}\nexport class B {\n\n    c = 1;\n\n}\n"
            + "export function d(v) {\n    switch (v) {\n\n        case 1:\n            return 1;\n    }\n}\n",
        expected: [
            "1: @stylistic/padded-blocks",
            "5: @stylistic/padded-blocks",
            "7: @stylistic/padded-blocks",
            "11: @stylistic/padded-blocks"
        ]
    },
    {
        name: "padded-blocks valido",
        file: "padded-valid.js",
        code: "export function a() {\n    return 1;\n}\n",
        expected: []
    },
    {
        name: "empty-brace-spaces",
        file: "empty-brace.js",
        code: "export function a() {\n}\nexport function b() { }\nexport class C { }\nexport const d = { };\n",
        expected: [
            "1: unicorn/empty-brace-spaces",
            "3: unicorn/empty-brace-spaces",
            "4: unicorn/empty-brace-spaces",
            "5: unicorn/empty-brace-spaces"
        ]
    },
    {
        name: "empty-brace-spaces valido",
        file: "empty-brace-valid.js",
        code: "export function a() {\n    // comment\n}\nexport function b() {}\nexport class C {}\nexport const d = {};\n",
        expected: []
    },
    {
        name: "lines-between-class-members",
        file: "members.js",
        code: "export class A {\n    a = 1;\n    b() {\n        return 1;\n    }\n    c() {\n        return 2;\n    }\n    d = 2;\n}\n",
        expected: ["6: @stylistic/lines-between-class-members", "9: @stylistic/lines-between-class-members"]
    },
    {
        name: "no-multi-str",
        file: "multi-str.js",
        code: "export const a = \"a\\\nb\";\n",
        expected: ["1: no-multi-str"]
    },
    {
        name: "lines-between-class-members valido",
        file: "members-valid.js",
        code: "export class A {\n    a = 1;\n    b = 2;\n\n    c() {\n        return 1;\n    }\n\n    d = 2;\n}\n",
        expected: []
    },
    ...Object.entries({
        declaration: ["1", "export const a = <div>\n    <span />\n</div>;\n"],
        return: ["2", "export function a() {\n    return <div>\n        <span />\n    </div>;\n}\n"],
        arrow: ["1", "export const a = () => <div>\n    <span />\n</div>;\n"],
        logical: ["2", "const c = true;\nexport const a = c && <div>\n    <span />\n</div>;\n"],
        condition: ["3", "const c = true;\nexport const a = c\n    ? <div>\n        <span />\n    </div>\n    : null;\n"]
    }).map(([name, [line, code]]) => ({
        name: `jsx-wrap-multilines ${name}`,
        file: `wrap-${name}.jsx`,
        code: code,
        rule: "@stylistic/jsx-wrap-multilines",
        expected: [`${line}: @stylistic/jsx-wrap-multilines`]
    }))
];

function parseExpected(source) {
    const expected = [];
    source.split("\n").forEach((line, index) => {
        const match = line.match(/\/\/ expect: (.+)$/);
        for (const ruleId of match?.[1].split(",") ?? []) {
            expected.push(`${index + 1}: ${ruleId.trim()}`);
        }
    });
    return expected;
}

function assertMessages(messages, expected) {
    const expectedSet = new Set(expected);
    const actual = new Set(messages.map((m) => `${m.line}: ${m.ruleId ?? m.message}`));

    const missing = [...expectedSet].filter((entry) => !actual.has(entry));
    const unexpected = [...actual].filter((entry) => !expectedSet.has(entry));
    assert.deepEqual({ missing: missing, unexpected: unexpected }, { missing: [], unexpected: [] });
}

function activeRules(...configs) {
    return Object.fromEntries(
        configs.flat().flatMap((entry) => Object.entries(entry.rules ?? {}))
            .filter(([, value]) => (Array.isArray(value) ? value[0] : value) !== "off")
    );
}

const fixtureNames = readdirSync(fixturesDir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => relative(fileURLToPath(fixturesDir), join(entry.parentPath, entry.name)));

for (const name of fixtureNames) {
    test(name, async () => {
        const path = fileURLToPath(new URL(name, fixturesDir));
        const [result] = await rslint.lintFiles([path]);
        assertMessages(result.messages, parseExpected(readFileSync(path, "utf8")));
    });
}

for (const item of codeCases) {
    test(`style/code ${item.name}`, async () => {
        const [result] = await rslint.lintText(item.code, {
            filePath: fileURLToPath(new URL(`style/__code__/${item.file}`, fixturesDir))
        });
        assertMessages(result.messages.filter((m) => !item.rule || m.ruleId === item.rule), item.expected);
    });
}

test("every active rule exists", () => {
    const declarations = readFileSync(fileURLToPath(import.meta.resolve("@rslint/core")).replace(/js$/, "d.ts"), "utf8");
    const native = new Set(
        [...declarations.slice(declarations.indexOf("declare interface RulesRecord")).matchAll(/^ {4}"([^"]+)"\?:/gm)]
            .map((match) => match[1])
    );
    const jsPlugins = Object.assign({}, ...standards.map((entry) => Array.isArray(entry.plugins) ? {} : entry.plugins));
    function exists(rule) {
        const slash = rule.lastIndexOf("/");
        return slash !== -1 && rule.slice(0, slash) in jsPlugins
            ? rule.slice(slash + 1) in jsPlugins[rule.slice(0, slash)].rules
            : native.has(rule);
    }

    assert.ok(native.size > 800);
    assert.deepEqual(
        Object.keys(activeRules(standards, standardsTypescript, standardsReact, standardsFormatter, standardsJest))
            .filter((rule) => !exists(rule)),
        []
    );
});

test("react-hooks registered with rules-of-hooks only", () => {
    assert.deepEqual(
        Object.keys(activeRules(standardsReact)).filter((rule) => rule.startsWith("react-hooks/")),
        ["react-hooks/rules-of-hooks"]
    );
});

const warnRules = new Set([
    "@typescript-eslint/array-type",
    "@typescript-eslint/consistent-generic-constructors",
    "@typescript-eslint/consistent-type-definitions",
    "@typescript-eslint/consistent-type-imports",
    "@typescript-eslint/explicit-function-return-type",
    "@typescript-eslint/explicit-member-accessibility",
    "@typescript-eslint/no-array-constructor",
    "@typescript-eslint/no-empty-object-type",
    "@typescript-eslint/no-extra-non-null-assertion",
    "@typescript-eslint/no-namespace",
    "@typescript-eslint/no-this-alias",
    "@typescript-eslint/no-unnecessary-type-constraint",
    "@typescript-eslint/no-unused-vars",
    "@typescript-eslint/prefer-as-const",
    "@typescript-eslint/prefer-namespace-keyword",
    "@typescript-eslint/triple-slash-reference",
    "camelcase",
    "curly",
    "default-case-last",
    "dot-notation",
    "func-style",
    "import-helpers/order-imports",
    "import/newline-after-import",
    "import/no-duplicates",
    "import/no-named-default",
    "import/no-useless-path-segments",
    "jest/expect-expect",
    "jest/no-commented-out-tests",
    "jest/no-disabled-tests",
    "jest/no-identical-title",
    "jest/no-test-prefixes",
    "new-cap",
    "no-array-constructor",
    "no-extra-bind",
    "no-extra-boolean-cast",
    "no-labels",
    "no-lone-blocks",
    "no-lonely-if",
    "no-nested-ternary",
    "no-new",
    "no-object-constructor",
    "no-regex-spaces",
    "no-undef-init",
    "no-unneeded-ternary",
    "no-unused-vars",
    "no-useless-call",
    "no-useless-catch",
    "no-useless-computed-key",
    "no-useless-rename",
    "no-useless-return",
    "no-void",
    "node/no-path-concat",
    "node/prefer-node-protocol",
    "one-var",
    "operator-assignment",
    "prefer-arrow-callback",
    "prefer-const",
    "prefer-object-has-own",
    "prefer-object-spread",
    "prefer-regex-literals",
    "prefer-rest-params",
    "prefer-spread",
    "prefer-template",
    "react/display-name",
    "react/function-component-definition",
    "react/jsx-boolean-value",
    "react/jsx-curly-brace-presence",
    "react/jsx-fragments",
    "react/jsx-no-useless-fragment",
    "react/no-children-prop",
    "react/no-unescaped-entities",
    "react/self-closing-comp",
    "symbol-description",
    "unicode-bom",
    "unicorn/empty-brace-spaces",
    "unicorn/no-for-each",
    "unicorn/no-unnecessary-await",
    "unicorn/no-useless-fallback-in-spread",
    "unicorn/no-useless-spread",
    "unicorn/no-zero-fractions",
    "unicorn/prefer-array-flat",
    "unicorn/prefer-array-flat-map",
    "unicorn/prefer-array-some",
    "unicorn/prefer-number-properties",
    "unicorn/prefer-regexp-test",
    "unicorn/prefer-string-slice",
    "unicorn/prefer-string-starts-ends-with",
    "unicorn/throw-new-error",
    "yoda"
]);

test("severities", () => {
    const rules = activeRules(standards, standardsTypescript, standardsReact, standardsFormatter, standardsJest);
    function stylisticWarn(rule) {
        return rule.startsWith("@stylistic/") && rule !== "@stylistic/no-mixed-operators";
    }
    function expected(rule) {
        return warnRules.has(rule) || stylisticWarn(rule) ? "warn" : "error";
    }

    assert.deepEqual([...warnRules].filter((rule) => !(rule in rules)), []);
    assert.deepEqual(
        Object.entries(rules)
            .filter(([rule, value]) => (Array.isArray(value) ? value[0] : value) !== expected(rule))
            .map(([rule]) => rule),
        []
    );
});

const withoutFixture = ["no-octal", "no-octal-escape", "react/jsx-uses-vars"];

test("every active rule has a case", () => {
    const covered = new Set(codeCases.flatMap((item) => item.expected));
    for (const name of fixtureNames) {
        const source = readFileSync(fileURLToPath(new URL(name, fixturesDir)), "utf8");
        parseExpected(source).forEach((entry) => covered.add(entry));
    }
    const coveredRules = new Set([...covered].map((entry) => entry.split(": ")[1]));

    assert.deepEqual(
        Object.keys(activeRules(standards, standardsTypescript, standardsReact, standardsFormatter, standardsJest))
            .filter((rule) => !coveredRules.has(rule) && !withoutFixture.includes(rule)),
        []
    );
});

test("common.js without formatter.js keeps only the rules that coexist with a formatter", async () => {
    const layout = Object.keys(activeRules(standards))
        .filter((rule) => rule.startsWith("@stylistic/") || rule === "unicorn/empty-brace-spaces");
    assert.deepEqual(layout.sort(), [
        "@stylistic/brace-style",
        "@stylistic/lines-between-class-members",
        "@stylistic/max-len",
        "@stylistic/multiline-ternary",
        "@stylistic/no-extra-parens",
        "@stylistic/no-floating-decimal",
        "@stylistic/no-mixed-operators",
        "@stylistic/spaced-comment"
    ]);

    const standalone = new Rslint({
        cwd: fileURLToPath(new URL("../", import.meta.url)),
        overrideConfigFile: fileURLToPath(new URL("./common.config.js", import.meta.url))
    });
    try {
        const code = "export  const a = {b:1,\n  c:2};;\nexport function f(){\n}\n";
        const [result] = await standalone.lintText(code, {
            filePath: fileURLToPath(new URL("style/__code__/standalone.js", fixturesDir))
        });
        assert.deepEqual(result.messages, []);
    } finally {
        await standalone.close();
    }
});
