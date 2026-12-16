/*
 * Cases in canonical names (rslint rules). `expected` maps a rule to the lines it reports.
 * With `code`, the fixture is virtual: it does not exist on disk. With `rule`, only that rule's reports are compared.
 * `fix` is the expected output of the automatic fix.
 */

const { join } = require("node:path");

const dollar = "$";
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
        fixture: `style/__code__/unicorn-${name}.js`,
        code: bad,
        rule: `unicorn/${name}`,
        expected: { [`unicorn/${name}`]: [1] }
    },
    {
        fixture: `style/__code__/unicorn-${name}-valid.js`,
        code: valid,
        rule: `unicorn/${name}`,
        expected: {}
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
        const file = `style/__code__/rule-${rule.replace(/^@/, "").replace("/", "-")}-${ext}`;
        return [
            { fixture: `${file}.${ext}`, code: bad, rule: rule, expected: { [rule]: lines } },
            { fixture: `${file}-valid.${ext}`, code: valid, rule: rule, expected: {} }
        ];
    });
});

const fixes = {
    "unicode-bom": ["js", "﻿export const a = 1;\n"],
    "curly": ["js", "export function a(b) {\n    if (b) return 1;\n    return 2;\n}\n"],
    "no-unneeded-ternary": ["js", "export const a = (b) => (b ? true : false);\n"],
    "no-extra-boolean-cast": ["js", "export const a = (b) => (!!b ? 1 : 2);\n"],
    "operator-assignment": ["js", "let a = 1;\na = a + 1;\nexport { a };\n"],
    "eqeqeq": ["js", "export const a = (b) => typeof b == \"string\";\n"],
    "yoda": ["js", "export const a = (b) => 1 === b;\n"],
    "unicorn/no-instanceof-builtins": ["js", "export const a = (b) => b instanceof Array;\n"],
    "no-var": ["js", "var a = 1;\nexport { a };\n"],
    "prefer-const": ["js", "let a = 1;\nexport { a };\n"],
    "one-var": ["js", "export function a() {\n    let b = 1, c = 2;\n    b = 3;\n    c = 4;\n    return b + c;\n}\n"],
    "no-undef-init": ["js", "export function a() {\n    let b = undefined;\n    b = 1;\n    return b;\n}\n"],
    "no-useless-computed-key": ["js", "export const a = { [\"b\"]: 1 };\n"],
    "no-array-constructor": ["js", "export const a = new Array(1, 2);\n"],
    "dot-notation": ["js", "export const a = (b) => b[\"c\"];\n"],
    "unicorn/prefer-array-some": ["js", "export const a = (l) => l.filter((x) => x > 1).length > 0;\n"],
    "unicorn/no-useless-fallback-in-spread": ["js", "export const a = (x) => ({ ...(x || {}) });\n"],
    "unicorn/no-useless-spread": ["js", "export const a = [...[1, 2]];\n"],
    "prefer-object-spread": ["js", "export const a = Object.assign({}, { b: 1 });\n"],
    "prefer-object-has-own": ["js", "export const a = Object.prototype.hasOwnProperty.call({}, \"b\");\n"],
    "unicorn/prefer-array-flat": ["js", "export const a = (l) => l.reduce((x, y) => x.concat(y), []);\n"],
    "unicorn/prefer-array-flat-map": ["js", "export const a = (l) => l.map((x) => [x]).flat();\n"],
    "no-extra-bind": ["js", "export const a = function () {\n    return 1;\n}.bind(this);\n"],
    "no-useless-return": ["js", "export function a() {\n    b();\n    return;\n}\n"],
    "prefer-arrow-callback": ["js", "[1].map(function (x) {\n    return x;\n});\n"],
    "unicorn/no-for-each": ["js", "export const a = (l) => l.forEach((x) => x);\n"],
    "no-lonely-if": ["js", "if (a) {\n    f();\n} else {\n    if (b) {\n        g();\n    }\n}\n"],
    "unicorn/throw-new-error": ["js", "throw Error(\"x\");\n"],
    "unicorn/prefer-string-slice": ["js", "export const a = (s) => s.substr(1);\n"],
    "unicorn/prefer-number-properties": ["js", "export const a = parseInt(\"1\", 10);\n"],
    "unicorn/no-zero-fractions": ["js", "export const a = 1.0;\n"],
    "prefer-template": ["js", "export const a = (b) => \"a\" + b;\n"],
    "no-regex-spaces": ["js", "export const a = /a  b/;\n"],
    "unicorn/prefer-string-starts-ends-with": ["js", "export const a = (s) => /^a/.test(s);\n"],
    "unicorn/prefer-regexp-test": ["js", "export const a = (s) => (s.match(/a/) ? 1 : 2);\n"],
    "unicorn/no-unnecessary-await": ["js", "export const a = async () => await 1;\n"],
    "import/first": ["js", "export const a = 1;\nimport { b } from \"./b\";\n\nexport { b };\n"],
    "import/no-absolute-path": ["js", `export { a } from "${join(__dirname, "fixtures/style/mod.js")}";\n`],
    "import/newline-after-import": ["js", "import { a } from \"./a\";\nexport const b = a;\n"],
    "import/no-duplicates": ["js", "import { a } from \"./a\";\nimport { b } from \"./a\";\n\nexport { a, b };\n"],
    "import/no-useless-path-segments": ["js", "export { a } from \"./sub/../mod\";\n"],
    "no-useless-rename": ["js", "const o = { a: 1 };\nexport const { a: a } = o;\n"],
    "node/prefer-node-protocol": ["js", "import fs from \"fs\";\n\nexport { fs };\n"],
    "@stylistic/spaced-comment": ["js", "//comment\nexport const a = 1;\n"],
    "@stylistic/multiline-ternary": ["js", "export const a = (c) => (c ? 1 :\n    2);\n"],
    "@stylistic/brace-style": ["js", "if (a) {\n    f();\n}\nelse {\n    g();\n}\n"],
    "@stylistic/no-extra-parens": ["js", "export const a = (function () {\n    return 1;\n});\n"],
    "@stylistic/lines-between-class-members": [
        "js",
        "export class A {\n    a() {\n        return 1;\n    }\n    b() {\n        return 2;\n    }\n}\n"
    ],
    "@stylistic/no-floating-decimal": ["js", "export const a = .5;\n"],
    "import-helpers/order-imports": [
        "js",
        "import { b } from \"./b\";\nimport { a } from \"./a\";\n\nexport { a, b };\n"
    ],
    "@stylistic/array-bracket-spacing": ["js", "export const a = [ 1, 2 ];\n"],
    "@stylistic/arrow-spacing": ["js", "export const a = ()=>1;\n"],
    "@stylistic/block-spacing": ["js", "export function a() {return 1;}\n"],
    "@stylistic/computed-property-spacing": ["js", "export const a = (b, c) => b[ c ];\n"],
    "@stylistic/function-call-spacing": ["js", "export const a = (f) => f (1);\n"],
    "@stylistic/generator-star-spacing": ["js", "export function *a() {}\n"],
    "@stylistic/key-spacing": ["js", "export const a = { b : 1 };\n"],
    "@stylistic/keyword-spacing": ["js", "export function a() {\n    if(1) {\n        return 1;\n    }\n}\n"],
    "@stylistic/no-multi-spaces": ["js", "export const a  = 1;\n"],
    "@stylistic/no-whitespace-before-property": ["js", "export const a = (b) => b .c;\n"],
    "@stylistic/object-curly-spacing": ["js", "export const a = {b: 1};\n"],
    "@stylistic/rest-spread-spacing": ["js", "const b = [1];\nexport const a = [... b];\n"],
    "@stylistic/space-before-blocks": ["js", "export function a(){\n    return 1;\n}\n"],
    "@stylistic/space-before-function-paren": ["js", "export function a () {\n    return 1;\n}\n"],
    "@stylistic/space-in-parens": ["js", "export const a = ( 1 + 2 );\n"],
    "@stylistic/space-infix-ops": ["js", "export const a = 1+2;\n"],
    "@stylistic/space-unary-ops": ["js", "export const a = (b) => ! b;\n"],
    "@stylistic/template-curly-spacing": ["js", `export const a = (b) => \`${dollar}{ b }\`;\n`],
    "@stylistic/template-tag-spacing": ["js", "export const a = (t) => t `x`;\n"],
    "@stylistic/yield-star-spacing": ["js", "export function* a() {\n    yield *[1];\n}\n"],
    "@stylistic/switch-colon-spacing": ["js", "switch (1) {\n    case 1 :\n        break;\n}\n"],
    "@stylistic/indent": ["js", "export function a() {\n  return 1;\n}\n"],
    "@stylistic/no-trailing-spaces": ["js", "export const a = 1; \n"],
    "@stylistic/no-multiple-empty-lines": ["js", "export const a = 1;\n\n\nexport const b = 2;\n"],
    "@stylistic/padded-blocks": ["js", "export function a() {\n\n    return 1;\n}\n"],
    "@stylistic/indent-binary-ops": ["js", "export const a = 1\n  + 2;\n"],
    "@stylistic/eol-last": ["js", "export const a = 1;"],
    "@stylistic/dot-location": ["js", "export const a = (b) => b.\n    c;\n"],
    "@stylistic/object-curly-newline": ["js", "export const a = {\n    b: 1,\n    c: 2 };\n"],
    "@stylistic/object-property-newline": ["js", "export const a = {\n    b: 1, c: 2,\n    d: 3\n};\n"],
    "@stylistic/function-call-argument-newline": ["js", "export const a = (f) => f(1,\n    2, 3);\n"],
    "@stylistic/function-paren-newline": ["js", "export const a = (f) => f(\n    1, 2);\n"],
    "@stylistic/array-bracket-newline": ["js", "export const a = [1,\n    2\n];\n"],
    "@stylistic/operator-linebreak": ["js", "export const a = 1 +\n    2;\n"],
    "@stylistic/exp-list-style": ["js", "export const a = {\n    b: 1, c: 2\n};\n"],
    "@stylistic/comma-dangle": ["js", "export const a = [1, 2,];\n"],
    "@stylistic/comma-spacing": ["js", "export const a = [1 ,2];\n"],
    "@stylistic/comma-style": ["js", "export const a = [\n    1\n    , 2\n];\n"],
    "@stylistic/quotes": ["js", "export const a = 'b';\n"],
    "@stylistic/semi": ["js", "export const a = 1\n"],
    "@stylistic/no-extra-semi": ["js", "export const a = 1;;\n"],
    "@stylistic/semi-spacing": ["js", "export const a = 1 ;\n"],
    "unicorn/empty-brace-spaces": ["js", "export function a() { }\n"],
    "@stylistic/arrow-parens": ["js", "export const a = b => b;\n"],
    "@stylistic/new-parens": ["js", "export const a = new Date;\n"],
    "@stylistic/wrap-iife": ["js", "export const a = function () {\n    return 1;\n}();\n"],
    "@stylistic/member-delimiter-style": ["ts", "export interface A {\n    a: 1,\n    b: 2,\n}\n"],
    "@stylistic/type-annotation-spacing": ["ts", "export const a:number = 1;\n"],
    "@stylistic/type-generic-spacing": ["ts", "export type A = Map< string, number >;\n"],
    "@stylistic/type-named-tuple-spacing": ["ts", "export type A = [a : string];\n"],
    "@stylistic/jsx-quotes": ["jsx", "export const a = <div className='a' />;\n"],
    "@stylistic/jsx-closing-bracket-location": [
        "jsx",
        "export const a = (\n    <div\n        className=\"a\"\n        id=\"b\"\n        />\n);\n"
    ],
    "@stylistic/jsx-closing-tag-location": ["jsx", "export const a = (\n    <div>\n        text\n        </div>\n);\n"],
    "@stylistic/jsx-curly-spacing": ["jsx", "const c = true;\n\nexport const a = <div>{ c }</div>;\n"],
    "@stylistic/jsx-equals-spacing": ["jsx", "export const a = <div className = \"a\" />;\n"],
    "@stylistic/jsx-first-prop-new-line": [
        "jsx",
        "export const a = (\n    <div className=\"a\"\n        id=\"b\"\n    />\n);\n"
    ],
    "@stylistic/jsx-indent-props": [
        "jsx",
        "export const a = (\n    <div\n      className=\"a\"\n      id=\"b\"\n    />\n);\n"
    ],
    "@stylistic/jsx-max-props-per-line": [
        "jsx",
        "export const a = (\n    <div\n        className=\"a\" id=\"b\"\n    />\n);\n"
    ],
    "@stylistic/jsx-tag-spacing": ["jsx", "export const a = <div className=\"a\"/>;\n"],
    "@stylistic/jsx-wrap-multilines": ["jsx", "export const a = <div>\n    <span />\n</div>;\n"],
    "@typescript-eslint/no-array-constructor": ["ts", "export const a = new Array(1, 2);\n"],
    "@typescript-eslint/no-extra-non-null-assertion": ["ts", "export const a = (b?: { c: number }) => b!!.c;\n"],
    "@typescript-eslint/no-wrapper-object-types": ["ts", "export const a = (b: String) => b;\n"],
    "@typescript-eslint/prefer-as-const": ["ts", "export const a = \"x\" as \"x\";\n"],
    "@typescript-eslint/prefer-namespace-keyword": ["ts", "export module A {\n    export const b = 1;\n}\n"],
    "@typescript-eslint/explicit-member-accessibility": ["ts", "export class A {\n    public constructor() {}\n}\n"],
    "@typescript-eslint/consistent-generic-constructors": ["ts", "export const a: Map<string, number> = new Map();\n"],
    "@typescript-eslint/consistent-type-definitions": ["ts", "export type A = { a: 1 };\n"],
    "@typescript-eslint/array-type": ["ts", "export type A = Array<number>;\n"],
    "@typescript-eslint/consistent-type-imports": [
        "ts",
        "import { A } from \"./a\";\n\nexport const a: A = 1;\n"
    ],
    "react/function-component-definition": ["jsx", "export const A = () => <div />;\n"],
    "react/jsx-boolean-value": ["jsx", "export const a = <input disabled={true} />;\n"],
    "react/jsx-curly-brace-presence": ["jsx", "export const a = <div title={\"a\"} />;\n"],
    "react/jsx-fragments": [
        "jsx",
        "import React from \"react\";\n\nexport const a = <React.Fragment><i /><i /></React.Fragment>;\n"
    ],
    "react/jsx-no-useless-fragment": ["jsx", "export const a = <><div /></>;\n"],
    "react/jsx-no-target-blank": ["jsx", "export const a = <a href=\"https://x.test\" target=\"_blank\">x</a>;\n"],
    "react/no-unknown-property": ["jsx", "export const a = <div class=\"a\" />;\n"],
    "react/self-closing-comp": ["jsx", "export const a = <div></div>;\n"],
    "jest/no-alias-methods": ["spec.js", "test(\"a\", () => {\n    expect(fn).toBeCalled();\n});\n"],
    "jest/no-deprecated-functions": ["spec.js", "jest.resetModuleRegistry();\n"],
    "jest/no-jasmine-globals": ["spec.js", "test(\"a\", () => {\n    expect(1).toEqual(jasmine.any(Number));\n});\n"],
    "jest/no-test-prefixes": ["spec.js", "fit(\"a\", () => {\n    expect(1).toBe(1);\n});\n"],
    "jest/valid-expect": [
        "spec.js",
        "test(\"a\", async () => {\n    expect(Promise.resolve(1)).resolves.toBe(1);\n});\n"
    ],
    "jest/valid-title": ["spec.js", "test(\" a\", () => {\n    expect(1).toBe(1);\n});\n"]
};

const optionSnippets = [
    [
        "eqeqeq",
        "js",
        "export const a = (b) => b == null;\nexport const c = (d) => d != null;\nexport const e = (f) => f === null;\n"
        + "export const g = (h) => h !== null;\n"
    ],
    ["valid-typeof", "js", "export const a = (b, c) => typeof b === c;\n", [1]],
    [
        "no-unused-vars",
        "js",
        "export function a(b, _c) {\n    try {\n        b();\n    } catch (_e) {\n        return 1;\n    }\n"
        + "    const _d = 1;\n    return 2;\n}\nexport function e(f, g) {\n    return f;\n}\n",
        [10]
    ],
    [
        "@typescript-eslint/no-unused-vars",
        "ts",
        "export function a(b: () => void, _c: number): number {\n    try {\n        b();\n    } catch (_e) {\n"
        + "        return 1;\n    }\n    const _d = 1;\n    return 2;\n}\n"
        + "export function e(f: number, g: number): number {\n    return f;\n}\n",
        [10]
    ],
    ["camelcase", "js", "export const UNSAFE_a = 1;\nexport const unsafe_b = 1;\n", [2]],
    ["camelcase", "js", "/* global my_global */\nexport const c = my_global;\n"],
    ["new-cap", "js", "export const a = new b.c();\n", [1]],
    [
        "no-labels",
        "js",
        "label: switch (1) {\n    case 1:\n        break label;\n}\nouter: for (;;) {\n    break outer;\n}\n"
    ],
    [
        "import/no-absolute-path",
        "js",
        "define([\"/abs/a\"], function () {});\nrequire([\"/abs/b\"], function () {});\n"
    ],
    [
        "node/handle-callback-err",
        "js",
        "export function a(error) {\n    return 1;\n}\nexport function b(e) {\n    return 2;\n}\n",
        [1]
    ],
    [
        "@stylistic/spaced-comment",
        "js",
        "//*package a\n//! a\n/// a\n//, a\n//= a\n//x a\n/*! a */\n/*, a */\n/*: a */\n/*:: a */\n"
        + "/*flow-include a */\n/**package a */\n/***/\n/* a*/\n/*a */\nexport const a = 1;\n",
        [6, 14, 15]
    ],
    [
        "@stylistic/no-mixed-operators",
        "js",
        "export const a = (b, c, d) => [\n    b == c < d,\n    b != c < d,\n    b !== c < d,\n    b > c === d,\n"
        + "    b >= c === d,\n    b <= c === d\n];\n",
        [2, 3, 4, 5, 6, 7]
    ],
    [
        "@stylistic/lines-between-class-members",
        "ts",
        "export class A {\n    a(\n        _c?: string\n    ): void;\n    a(_b?: string): void {}\n\n"
        + "    b(): void {}\n}\n"
    ],
    ["@stylistic/generator-star-spacing", "js", "export class A {\n    static *a() {}\n\n    static* b() {}\n}\n", [4]],
    [
        "@stylistic/key-spacing",
        "js",
        "import a from \"./a.json\" with { type:\"json\" };\nexport { b } from \"./b.json\" with { type:\"json\" };\n"
        + "export * from \"./c.json\" with { type:\"json\" };\n\nexport { a };\n"
    ],
    [
        "@stylistic/no-multi-spaces",
        "js",
        "import a from \"./a.json\" with { type:  \"json\" };\nexport const b =\t\t1;\nexport { a };\n",
        [1]
    ],
    ["@stylistic/indent", "js", "(function () {\n    f();\n})();\n(function () {\n  f();\n})();\n", [5]],
    ["@stylistic/indent", "js", "export const a = function (\n    b,\n    c\n) {\n    return [b, c];\n};\n"],
    [
        "@stylistic/indent",
        "js",
        "import {\n    a,\n    b\n} from \"./a\";\nimport {\n  c\n} from \"./c\";\n\nexport { a, b, c };\n",
        [6]
    ],
    ["@stylistic/indent", "js", "export const x = (a) => a\n    ? 1\n    : a\n    ? 2\n    : 3;\n", [4, 5]],
    ["@stylistic/indent", "js", "export const x = (a) => (a ? 1 :\n    a > 1 ? 2 :\n    3);\n", [3]],
    ["@stylistic/indent", "js", "export function a() {\n    return 1;\n  // comment\n}\n", [3]],
    [
        "@stylistic/operator-linebreak",
        "js",
        "let a = 1;\na\n    += 1;\na\n    -= 1;\na\n    *= 1;\na\n    /= 1;\na\n    %= 1;\na\n    **= 1;\n"
        + "a\n    <<= 1;\na\n    >>= 1;\na\n    >>>= 1;\na\n    &= 1;\na\n    |= 1;\na\n    ^= 1;\n"
        + "a\n    &&= 1;\na\n    ||= 1;\n"
        + "a\n    ??= 1;\nexport { a };\n",
        [3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 25, 27, 29, 31]
    ],
    ["@stylistic/exp-list-style", "js", "export const a = (f) => f(1,\n    2);\n"],
    ["@stylistic/exp-list-style", "ts", "export type A = Map<string,\n    number>;\n"],
    ["@stylistic/exp-list-style", "ts", "export enum E {\n    A, B\n}\n"],
    [
        "@stylistic/exp-list-style",
        "js",
        "import a from \"./a.json\" with {\n    type: \"json\", x: \"y\" };\n\nexport { a };\n"
    ],
    [
        "@stylistic/comma-dangle",
        "js",
        "import {\n    a,\n    b,\n} from \"./a\";\n\nexport {\n    a,\n    b,\n};\n",
        [3, 8]
    ],
    [
        "@stylistic/comma-dangle",
        "ts",
        "export type A<T,> = T;\nexport type B<\n    T,\n    U\n> = [T, U];\n"
        + "import a from \"./a.json\" with { type: \"json\", };\n"
        + "export const c = import(\"./a.json\", { with: { type: \"json\" } },);\nexport { a };\n"
    ],
    [
        "@stylistic/comma-style",
        "js",
        "const [a1\n    , b1] = [1, 2];\nexport const f1 = (a2\n    , b2) => [a2, b2];\n"
        + "export function f2(a3\n    , b3) {\n    return [a3, b3];\n}\n"
        + "export const f3 = function (a4\n    , b4) {\n    return [a4, b4];\n};\n"
        + "import { c1\n    , c2 } from \"./a\";\nexport const { d1\n    , d2 } = {};\n"
        + "export const n = new Map(1\n    , 2);\nexport const s = (1\n    , 2);\nexport { c1\n    , c2 };\n"
        + "export const i = import(\"./a\"\n    , {});\nexport * from \"./b.json\" with { a: \"b\"\n    , c: \"d\" };\n"
        + "export { a1, b1 };\n"
    ],
    [
        "@stylistic/comma-style",
        "ts",
        "interface B {}\ninterface C {}\nexport class A implements B\n    , C {}\n"
        + "export const D = class implements B\n    , C {};\n"
    ],
    [
        "@stylistic/type-annotation-spacing",
        "ts",
        "export type A = (a: string)=> void;\nexport type B = (a: string) =>void;\n"
    ],
    ["@stylistic/jsx-first-prop-new-line", "jsx", "export const a = <div style={{\n    b: 1\n}} />;\n"],
    [
        "@stylistic/jsx-tag-spacing",
        "jsx",
        "export const a = <div className=\"a\"/ >;\nexport const b = <\n    div />;\n",
        [1, 2]
    ],
    ["@stylistic/jsx-wrap-multilines", "jsx", "let a;\na = <div>\n    <span />\n</div>;\nexport { a };\n", [2]],
    ["@stylistic/jsx-wrap-multilines", "jsx", "export const a = <i attr={<div>\n    <span />\n</div>} />;\n", [1]],
    [
        "@stylistic/jsx-wrap-multilines",
        "jsx",
        "const c = true;\nexport const a = c ? <div>\n    <span />\n</div> : null;\n",
        [2]
    ],
    [
        "@stylistic/jsx-wrap-multilines",
        "jsx",
        "export const a = (c) => [c ? <div>\n    <span />\n</div> : null];\n",
        [1]
    ],
    ["react/function-component-definition", "jsx", "export default () => <div />;\n"],
    ["react/jsx-curly-brace-presence", "jsx", "export const a = <div>{\"a\"}</div>;\n", [1]],
    ["no-undef", "js", "/* global my_global */\nexport const c = my_global;\n"],
    [
        "import/newline-after-import",
        "js",
        "import {\n    a,\n    b\n} from \"./a\";\nexport const c = [a, b];\n",
        [4]
    ],
    [
        "no-constant-condition",
        "js",
        "export function a() {\n    while (true) {\n        break;\n    }\n    if (true) {\n        return 1;\n    }\n"
        + "}\n",
        [5]
    ],
    [
        "node/handle-callback-err",
        "ts",
        "export function a(error: Error): string;\nexport function a(error: Error, b?: string): string {\n"
        + "    return error.message + b;\n}\n"
    ],
    [
        "no-fallthrough",
        "js",
        "export function a(b, c) {\n    switch (b) {\n        case 1:\n            c();\n"
        + "            // fallthrough: because\n        case 2:\n            return 3;\n        default:\n"
        + "            return 4;\n    }\n}\n"
    ],
    ["@typescript-eslint/ban-ts-comment", "ts", "// // @ts-expect-error\nexport const a = 1;\n"],
    ["no-lone-blocks", "js", "export function a(b) {\n    if (b) {\n    } else {\n        b();\n    }\n}\n"],
    ["unicorn/prefer-string-starts-ends-with", "js", "export const a = (s) => /^\\t/.test(s);\n"],
    [
        "@typescript-eslint/no-unused-vars",
        "ts",
        "const schema = { a: 1 };\nexport type Schema = typeof schema;\n",
        [1]
    ],
    [
        "@typescript-eslint/no-empty-object-type",
        "ts",
        "export interface A<T extends string = string>\n    extends Array<T> {}\n",
        [1]
    ],
    ["unicorn/prefer-array-flat", "js", "export const a = (x) => [].concat(x);\n", [1]],
    ["unicorn/no-useless-spread", "ts", "export const a = (l: number[]) => [...l.map((x) => x)];\n"],
    ["@stylistic/no-trailing-spaces", "ts", "namespace N {\n    export const a = 1; \n}\n", [2]],
    ["@stylistic/no-trailing-spaces", "ts", "declare module \"m\" {\n    const a: number; \n}\n", [2]],
    ["@stylistic/no-trailing-spaces", "ts", "declare global {\n    var a: number; \n}\n", [2]],
    ["@stylistic/object-curly-spacing", "ts", "namespace N {\n    export const a = {b: 1};\n}\n", [2]],
    ["react/jsx-curly-brace-presence", "jsx", "export const a = (t) => <div>{\"a\"}{t}</div>;\n"],
    [
        "no-useless-return",
        "js",
        "export function a(b) {\n    switch (b.type) {\n        case \"x\":\n            b.f();\n            return;\n"
        + "        case \"y\":\n            return;\n        default:\n            b.g();\n    }\n}\n"
    ],
    [
        "unicorn/prefer-array-some",
        "js",
        "export function a(b) {\n    const found = b.list.find((c) => c.d);\n\n    if (found) {\n"
        + "        return 1;\n    }\n\n    return 2;\n}\n",
        [2]
    ],
    [
        "unicorn/no-await-in-promise-methods",
        "js",
        "export async function a(b) {\n    return Promise.all([(await b).c, b]);\n}\n"
        + "export async function d(b, e) {\n    return Promise.all([...await b, e]);\n}\n"
    ],
    ["constructor-super", "js", "export class A extends B {\n    constructor() {\n        return a;\n    }\n}\n"],
    ["constructor-super", "js", "export class A extends B {\n    constructor() {\n        throw a;\n    }\n}\n"],
    ["no-unused-vars", "js", "export function a(c) {\n    let r = 0;\n    if (c) {\n        r = 1;\n    }\n}\n", [4]],
    ["no-unused-vars", "js", "export function a(b, c) {\n    b = 1;\n}\n", [1, 2]],
    ["unicorn/prefer-array-flat-map", "js", "export const a = (l) => l\n    .map((x) => [x])\n    .flat();\n", [2]],
    [
        "react/jsx-fragments",
        "jsx",
        "import { Fragment as F } from \"react\";\n\nexport const a = <F><i /><i /></F>;\n",
        [3]
    ],
    [
        "react/jsx-fragments",
        "jsx",
        "import { Fragment } from \"./mine\";\n\nexport const a = <Fragment><i /><i /></Fragment>;\n"
    ],
    ["unicorn/no-negation-in-equality-check", "js", "export const a = (b, c) => (!b) === c;\n", [1]],
    ["no-self-assign", "js", "export function a(b) {\n    b[0] = b[0];\n}\n", [2]],
    ["promise/param-names", "js", "export const a = new Promise(((resolve, reject) => {\n    resolve(reject);\n}));\n"],
    ["no-array-constructor", "js", "export const a = new (Array)(1, 2);\n", [1]],
    ["no-implied-eval", "js", "export const a = (b) => setTimeout(String(b));\n"],
    ["no-template-curly-in-string", "js", "export const a = '${}';\n"],
    ["no-control-regex", "js", "export const a = /(?:a)\\1/;\n"],
];

const optionCases = optionSnippets.map(([rule, ext, code, lines = []], index) => ({
    fixture: `style/__code__/opt-${rule.replace(/^@/, "").replace("/", "-")}-${index}.${ext}`,
    code: code,
    rule: rule,
    expected: { [rule]: lines }
}));

const fixed = {
    "unicode-bom": "export const a = 1;\n",
    "curly": "export function a(b) {\n    if (b) {\n        return 1;\n    }\n    return 2;\n}\n",
    "no-unneeded-ternary": "export const a = (b) => (!!b);\n",
    "no-extra-boolean-cast": "export const a = (b) => (b ? 1 : 2);\n",
    "operator-assignment": "let a = 1;\na += 1;\nexport { a };\n",
    "eqeqeq": "export const a = (b) => typeof b === \"string\";\n",
    "yoda": "export const a = (b) => b === 1;\n",
    "unicorn/no-instanceof-builtins": "export const a = (b) => Array.isArray(b);\n",
    "no-var": "const a = 1;\nexport { a };\n",
    "prefer-const": "const a = 1;\nexport { a };\n",
    "one-var": "export function a() {\n    let b = 1; let c = 2;\n    b = 3;\n    c = 4;\n    return b + c;\n}\n",
    "no-undef-init": "export function a() {\n    let b;\n    b = 1;\n    return b;\n}\n",
    "no-useless-computed-key": "export const a = { \"b\": 1 };\n",
    "no-array-constructor": "export const a = [1, 2];\n",
    "dot-notation": "export const a = (b) => b.c;\n",
    "unicorn/prefer-array-some": "export const a = (l) => l.some((x) => x > 1);\n",
    "unicorn/no-useless-fallback-in-spread": "export const a = (x) => ({ ...x });\n",
    "unicorn/no-useless-spread": "export const a = [1, 2];\n",
    "prefer-object-spread": "export const a = { b: 1 };\n",
    "prefer-object-has-own": "export const a = Object.hasOwn({}, \"b\");\n",
    "unicorn/prefer-array-flat": "export const a = (l) => l.flat();\n",
    "unicorn/prefer-array-flat-map": "export const a = (l) => l.flatMap((x) => [x]);\n",
    "no-extra-bind": "export const a = function () {\n    return 1;\n};\n",
    "no-useless-return": "export function a() {\n    b();\n}\n",
    "prefer-arrow-callback": "[1].map((x) => {\n    return x;\n});\n",
    "unicorn/no-for-each": "export const a = (l) => {\n    for (const x of l) {\n        x;\n    }\n};\n",
    "no-lonely-if": "if (a) {\n    f();\n} else if (b) {\n    g();\n}\n",
    "unicorn/throw-new-error": "throw new Error(\"x\");\n",
    "unicorn/prefer-string-slice": "export const a = (s) => s.slice(1);\n",
    "unicorn/prefer-number-properties": "export const a = Number.parseInt(\"1\", 10);\n",
    "unicorn/no-zero-fractions": "export const a = 1;\n",
    "prefer-template": `export const a = (b) => \`a${dollar}{b}\`;\n`,
    "no-regex-spaces": "export const a = /a {2}b/;\n",
    "unicorn/prefer-string-starts-ends-with": "export const a = (s) => s.startsWith(\"a\");\n",
    "unicorn/prefer-regexp-test": "export const a = (s) => (/a/.test(s) ? 1 : 2);\n",
    "unicorn/no-unnecessary-await": "export const a = async () => 1;\n",
    "import/first": "import { b } from \"./b\";\n\nexport const a = 1;\n\nexport { b };\n",
    "import/no-absolute-path": "export { a } from \"../mod.js\";\n",
    "import/newline-after-import": "import { a } from \"./a\";\n\nexport const b = a;\n",
    "import/no-duplicates": "import { a, b } from \"./a\";\n\nexport { a, b };\n",
    "import/no-useless-path-segments": "export { a } from \"./mod\";\n",
    "no-useless-rename": "const o = { a: 1 };\nexport const { a } = o;\n",
    "node/prefer-node-protocol": "import fs from \"node:fs\";\n\nexport { fs };\n",
    "@stylistic/spaced-comment": "// comment\nexport const a = 1;\n",
    "@stylistic/multiline-ternary": "export const a = (c) => (c\n    ? 1\n    : 2);\n",
    "@stylistic/brace-style": "if (a) {\n    f();\n} else {\n    g();\n}\n",
    "@stylistic/no-extra-parens": "export const a = function () {\n    return 1;\n};\n",
    "@stylistic/lines-between-class-members":
        "export class A {\n    a() {\n        return 1;\n    }\n\n    b() {\n        return 2;\n    }\n}\n",
    "@stylistic/no-floating-decimal": "export const a = 0.5;\n",
    "import-helpers/order-imports": "import { a } from \"./a\";\nimport { b } from \"./b\";\n\nexport { a, b };\n",
    "@stylistic/array-bracket-spacing": "export const a = [1, 2];\n",
    "@stylistic/arrow-spacing": "export const a = () => 1;\n",
    "@stylistic/block-spacing": "export function a() {\n    return 1;\n}\n",
    "@stylistic/computed-property-spacing": "export const a = (b, c) => b[c];\n",
    "@stylistic/function-call-spacing": "export const a = (f) => f(1);\n",
    "@stylistic/generator-star-spacing": "export function* a() {}\n",
    "@stylistic/key-spacing": "export const a = { b: 1 };\n",
    "@stylistic/keyword-spacing": "export function a() {\n    if (1) {\n        return 1;\n    }\n}\n",
    "@stylistic/no-multi-spaces": "export const a = 1;\n",
    "@stylistic/no-whitespace-before-property": "export const a = (b) => b.c;\n",
    "@stylistic/object-curly-spacing": "export const a = { b: 1 };\n",
    "@stylistic/rest-spread-spacing": "const b = [1];\nexport const a = [...b];\n",
    "@stylistic/space-before-blocks": "export function a() {\n    return 1;\n}\n",
    "@stylistic/space-before-function-paren": "export function a() {\n    return 1;\n}\n",
    "@stylistic/space-in-parens": "export const a = (1 + 2);\n",
    "@stylistic/space-infix-ops": "export const a = 1 + 2;\n",
    "@stylistic/space-unary-ops": "export const a = (b) => !b;\n",
    "@stylistic/template-curly-spacing": `export const a = (b) => \`${dollar}{b}\`;\n`,
    "@stylistic/template-tag-spacing": "export const a = (t) => t`x`;\n",
    "@stylistic/yield-star-spacing": "export function* a() {\n    yield* [1];\n}\n",
    "@stylistic/switch-colon-spacing": "switch (1) {\n    case 1:\n        break;\n}\n",
    "@stylistic/indent": "export function a() {\n    return 1;\n}\n",
    "@stylistic/no-trailing-spaces": "export const a = 1;\n",
    "@stylistic/no-multiple-empty-lines": "export const a = 1;\n\nexport const b = 2;\n",
    "@stylistic/padded-blocks": "export function a() {\n    return 1;\n}\n",
    "@stylistic/indent-binary-ops": "export const a = 1\n    + 2;\n",
    "@stylistic/eol-last": "export const a = 1;\n",
    "@stylistic/dot-location": "export const a = (b) => b\n    .c;\n",
    "@stylistic/object-curly-newline": "export const a = {\n    b: 1,\n    c: 2\n};\n",
    "@stylistic/object-property-newline": "export const a = {\n    b: 1,\n    c: 2,\n    d: 3\n};\n",
    "@stylistic/function-call-argument-newline": "export const a = (f) => f(\n    1,\n    2,\n    3\n);\n",
    "@stylistic/function-paren-newline": "export const a = (f) => f(1, 2);\n",
    "@stylistic/array-bracket-newline": "export const a = [1, 2];\n",
    "@stylistic/operator-linebreak": "export const a = 1\n    + 2;\n",
    "@stylistic/exp-list-style": "export const a = {\n    b: 1,\n    c: 2\n};\n",
    "@stylistic/comma-dangle": "export const a = [1, 2];\n",
    "@stylistic/comma-spacing": "export const a = [1, 2];\n",
    "@stylistic/comma-style": "export const a = [\n    1,\n    2\n];\n",
    "@stylistic/quotes": "export const a = \"b\";\n",
    "@stylistic/semi": "export const a = 1;\n",
    "@stylistic/no-extra-semi": "export const a = 1;\n",
    "@stylistic/semi-spacing": "export const a = 1;\n",
    "unicorn/empty-brace-spaces": "export function a() {}\n",
    "@stylistic/arrow-parens": "export const a = (b) => b;\n",
    "@stylistic/new-parens": "export const a = new Date();\n",
    "@stylistic/wrap-iife": "export const a = (function () {\n    return 1;\n}());\n",
    "@stylistic/member-delimiter-style": "export interface A {\n    a: 1;\n    b: 2;\n}\n",
    "@stylistic/type-annotation-spacing": "export const a: number = 1;\n",
    "@stylistic/type-generic-spacing": "export type A = Map<string, number>;\n",
    "@stylistic/type-named-tuple-spacing": "export type A = [a: string];\n",
    "@stylistic/jsx-quotes": "export const a = <div className=\"a\" />;\n",
    "@stylistic/jsx-closing-bracket-location":
        "export const a = (\n    <div\n        className=\"a\"\n        id=\"b\"\n    />\n);\n",
    "@stylistic/jsx-closing-tag-location": "export const a = (\n    <div>\n        text\n    </div>\n);\n",
    "@stylistic/jsx-curly-spacing": "const c = true;\n\nexport const a = <div>{c}</div>;\n",
    "@stylistic/jsx-equals-spacing": "export const a = <div className=\"a\" />;\n",
    "@stylistic/jsx-first-prop-new-line":
        "export const a = (\n    <div\n        className=\"a\"\n        id=\"b\"\n    />\n);\n",
    "@stylistic/jsx-indent-props":
        "export const a = (\n    <div\n        className=\"a\"\n        id=\"b\"\n    />\n);\n",
    "@stylistic/jsx-max-props-per-line":
        "export const a = (\n    <div\n        className=\"a\"\n        id=\"b\"\n    />\n);\n",
    "@stylistic/jsx-tag-spacing": "export const a = <div className=\"a\" />;\n",
    "@stylistic/jsx-wrap-multilines": "export const a = (\n    <div>\n        <span />\n    </div>\n);\n",
    "@typescript-eslint/no-array-constructor": "export const a = [1, 2];\n",
    "@typescript-eslint/no-extra-non-null-assertion": "export const a = (b?: { c: number }) => b!.c;\n",
    "@typescript-eslint/no-wrapper-object-types": "export const a = (b: string) => b;\n",
    "@typescript-eslint/prefer-as-const": "export const a = \"x\" as const;\n",
    "@typescript-eslint/prefer-namespace-keyword": "export namespace A {\n    export const b = 1;\n}\n",
    "@typescript-eslint/explicit-member-accessibility": "export class A {\n    constructor() {}\n}\n",
    "@typescript-eslint/consistent-generic-constructors": "export const a = new Map<string, number>();\n",
    "@typescript-eslint/consistent-type-definitions": "export interface A { a: 1 }\n",
    "@typescript-eslint/array-type": "export type A = number[];\n",
    "@typescript-eslint/consistent-type-imports":
        "import type { A } from \"./a\";\n\nexport const a: A = 1;\n",
    "react/function-component-definition": "export function A() {\n    return <div />;\n}\n",
    "react/jsx-boolean-value": "export const a = <input disabled />;\n",
    "react/jsx-curly-brace-presence": "export const a = <div title=\"a\" />;\n",
    "react/jsx-fragments": "import React from \"react\";\n\nexport const a = <><i /><i /></>;\n",
    "react/jsx-no-useless-fragment": "export const a = <div />;\n",
    "react/jsx-no-target-blank":
        "export const a = <a href=\"https://x.test\" target=\"_blank\" rel=\"noreferrer\">x</a>;\n",
    "react/no-unknown-property": "export const a = <div className=\"a\" />;\n",
    "react/self-closing-comp": "export const a = <div />;\n",
    "jest/no-alias-methods": "test(\"a\", () => {\n    expect(fn).toHaveBeenCalled();\n});\n",
    "jest/no-deprecated-functions": "jest.resetModules();\n",
    "jest/no-jasmine-globals": "test(\"a\", () => {\n    expect(1).toEqual(expect.any(Number));\n});\n",
    "jest/no-test-prefixes": "it.only(\"a\", () => {\n    expect(1).toBe(1);\n});\n",
    "jest/valid-expect": "test(\"a\", async () => {\n    await expect(Promise.resolve(1)).resolves.toBe(1);\n});\n",
    "jest/valid-title": "test(\"a\", () => {\n    expect(1).toBe(1);\n});\n"
};

const fixLines = {
    "curly": [2],
    "operator-assignment": [2],
    "one-var": [2],
    "no-undef-init": [2],
    "no-extra-bind": [3],
    "no-useless-return": [3],
    "no-lonely-if": [4],
    "import/first": [2],
    "import/no-duplicates": [1, 2],
    "@stylistic/exp-list-style": [2],
    "no-useless-rename": [2],
    "@stylistic/brace-style": [3],
    "@stylistic/lines-between-class-members": [5],
    "import-helpers/order-imports": [2],
    "@stylistic/keyword-spacing": [2],
    "@stylistic/rest-spread-spacing": [2],
    "@stylistic/yield-star-spacing": [2],
    "@stylistic/switch-colon-spacing": [2],
    "@stylistic/indent": [2],
    "@stylistic/no-multiple-empty-lines": [3],
    "@stylistic/indent-binary-ops": [2],
    "@stylistic/object-curly-newline": [3],
    "@stylistic/object-property-newline": [2],
    "@stylistic/function-call-argument-newline": [2],
    "@stylistic/array-bracket-newline": [3],
    "@stylistic/comma-style": [3],
    "@stylistic/member-delimiter-style": [2, 3],
    "@typescript-eslint/explicit-member-accessibility": [2],
    "@stylistic/jsx-closing-bracket-location": [5],
    "@stylistic/jsx-closing-tag-location": [4],
    "@stylistic/jsx-curly-spacing": [3],
    "@stylistic/jsx-first-prop-new-line": [2],
    "@stylistic/jsx-indent-props": [3, 4],
    "@stylistic/jsx-max-props-per-line": [3],
    "react/jsx-fragments": [3],
    "jest/no-alias-methods": [2],
    "jest/no-jasmine-globals": [2],
    "jest/valid-expect": [2]
};

const fixCases = Object.entries(fixes).map(([rule, [ext, code]]) => ({
    fixture: `${ext.startsWith("spec") ? "jest" : "style"}/__code__/fix-${rule.replace(/^@/, "").replace("/", "-")}.${ext}`,
    code: code,
    rule: rule,
    expected: { [rule]: fixLines[rule] ?? [1] },
    fix: fixed[rule]
}));

const codeCases = [
    ...unicornCases,
    ...ruleCases,
    ...fixCases,
    ...optionCases,
    {
        fixture: "style/__code__/fix-prefer-object-spread-identifier.js",
        code: "export const a = (b) => Object.assign({}, b);\n",
        rule: "prefer-object-spread",
        expected: { "prefer-object-spread": [1] },
        fix: "export const a = (b) => ({ ...b });\n"
    },
    {
        fixture: "style/__code__/fix-prefer-template-concat.ts",
        code: "export const a = (b: string, c: string, d: string) => \"a\" + b + c + d;\n",
        rule: "prefer-template",
        expected: { "prefer-template": [1] },
        fix: "export const a = (b: string, c: string, d: string) => `a$" + "{b}$" + "{c}$" + "{d}`;\n"
    },
    {
        fixture: "style/__code__/fix-prefer-string-slice-computed.ts",
        code: "export const a = (s: string) => s.substring(0, s.lastIndexOf(\".\"));\n",
        rule: "unicorn/prefer-string-slice",
        expected: { "unicorn/prefer-string-slice": [1] },
        fix: "export const a = (s: string) => s.slice(0, Math.max(0, s.lastIndexOf(\".\")));\n"
    },
    {
        fixture: "style/__code__/fix-prefer-string-slice-undefined.ts",
        code: "export const a = (s: string, b?: number) => s.substring(0, b);\n",
        rule: "unicorn/prefer-string-slice",
        expected: { "unicorn/prefer-string-slice": [1] },
        fix: "export const a = (s: string, b?: number) => s.slice(0, Math.max(0, b === undefined ? Infinity : b));\n"
    },
    {
        fixture: "style/__code__/fix-no-var-script.js",
        code: "var a = 1;\n\nconsole.log(a);\n",
        rule: "no-var",
        expected: { "no-var": [1] },
        fix: "const a = 1;\n\nconsole.log(a);\n"
    },
    {
        fixture: "style/__code__/consistent-type-imports-line.ts",
        code: "import {\n    a,\n    A\n} from \"./a\";\n\nexport const b: A = a;\n",
        rule: "@typescript-eslint/consistent-type-imports",
        expected: { "@typescript-eslint/consistent-type-imports": [3] }
    },
    {
        fixture: "style/__code__/eol-last.js",
        code: "export const a = 1;",
        expected: { "@stylistic/eol-last": [1] }
    },
    {
        fixture: "style/__code__/bof.js",
        code: "\nexport const a = 1;\n",
        expected: { "@stylistic/no-multiple-empty-lines": [1] }
    },
    {
        fixture: "style/__code__/eof.js",
        code: "export const a = 1;\n\n",
        expected: { "@stylistic/no-multiple-empty-lines": [2] }
    },
    {
        fixture: "style/__code__/middle.js",
        code: "export const a = 1;\n\n\nexport const b = 2;\n",
        expected: { "@stylistic/no-multiple-empty-lines": [3] }
    },
    {
        fixture: "style/__code__/trailing-code.js",
        code: "export const a = 1; \n",
        expected: { "@stylistic/no-trailing-spaces": [1] }
    },
    {
        fixture: "style/__code__/trailing-comment.js",
        code: "// comment \nexport const a = 1;\n",
        expected: { "@stylistic/no-trailing-spaces": [1] }
    },
    {
        fixture: "style/__code__/trailing-blank.js",
        code: "export const a = 1;\n    \nexport const b = 2;\n",
        expected: { "@stylistic/no-trailing-spaces": [2] }
    },
    {
        fixture: "style/__code__/tabs.js",
        code: "export function a() {\n\treturn 1;\n}\n",
        expected: { "@stylistic/no-tabs": [2], "@stylistic/indent": [2] }
    },
    {
        fixture: "style/__code__/mixed.js",
        code: "export function a() {\n    \treturn 1;\n}\n",
        expected: { "@stylistic/no-mixed-spaces-and-tabs": [2], "@stylistic/no-tabs": [2], "@stylistic/indent": [2] }
    },
    {
        fixture: "style/__code__/max-len-trailing-comment.js",
        code: `export const a = 1; // ${longComment}\n`,
        expected: { "@stylistic/max-len": [1] }
    },
    {
        fixture: "style/__code__/max-len-trailing-comment-ok.js",
        code: `export const a = 1; // ${"x".repeat(70)}\n`,
        expected: {}
    },
    {
        fixture: "style/__code__/max-len-line-comment-ok.js",
        code: `// ${"x".repeat(80)}\n/* ${"x".repeat(80)} */\n// ${"x".repeat(117)}\nexport const a = 1;\n`,
        expected: {}
    },
    {
        fixture: "style/__code__/max-len-line-comment.js",
        code: `// ${"x".repeat(118)}\n/* ${"x".repeat(116)} */\nexport const a = 1;\n`,
        expected: { "@stylistic/max-len": [1, 2] }
    },
    {
        fixture: "style/__code__/max-len-banner.js",
        code: `/*!${"*".repeat(117)}\n * banner\n ${"*".repeat(117)}*/\nexport const a = 1;\n`,
        expected: {}
    },
    {
        fixture: "style/__code__/max-len-decorator.ts",
        code: `export class A {\n    @Column({ name: "${"x".repeat(130)}" })\n    public b = 1;\n}\n`,
        expected: {}
    },
    {
        fixture: "style/__code__/max-len-jsdoc.ts",
        code: `/**\n * @param a ${"x".repeat(120)}\n */\nexport function f(a: string): string {\n    return a;\n}\n`,
        expected: { "@stylistic/max-len": [2] }
    },
    {
        fixture: "style/__code__/max-len-code.js",
        code: `${longCode} // ok\n`,
        expected: { "@stylistic/max-len": [1] }
    },
    {
        fixture: "style/__code__/padded.js",
        code: "export function a() {\n\n    return 1;\n}\nexport class B {\n\n    c = 1;\n\n}\n"
            + "export function d(v) {\n    switch (v) {\n\n        case 1:\n            return 1;\n    }\n}\n",
        expected: { "@stylistic/padded-blocks": [1, 5, 7, 11] }
    },
    {
        fixture: "style/__code__/padded-valid.js",
        code: "export function a() {\n    return 1;\n}\n",
        expected: {}
    },
    {
        fixture: "style/__code__/empty-brace.js",
        code: "export function a() {\n}\nexport function b() { }\nexport class C { }\nexport const d = { };\n",
        expected: { "unicorn/empty-brace-spaces": [1, 3, 4, 5] }
    },
    {
        fixture: "style/__code__/empty-brace-valid.js",
        code: "export function a() {\n    // comment\n}\n"
            + "export function b() {}\nexport class C {}\nexport const d = {};\n",
        expected: {}
    },
    {
        fixture: "style/__code__/members.js",
        code: "export class A {\n    a = 1;\n    b() {\n        return 1;\n    }\n    c() {\n        return 2;\n    }\n"
            + "    d = 2;\n}\n",
        expected: { "@stylistic/lines-between-class-members": [6, 9] }
    },
    {
        fixture: "style/__code__/multi-str.js",
        code: "export const a = \"a\\\nb\";\n",
        expected: { "no-multi-str": [1] }
    },
    {
        fixture: "style/__code__/members-valid.js",
        code: "export class A {\n    a = 1;\n    b = 2;\n\n    c() {\n        return 1;\n    }\n\n    d = 2;\n}\n",
        expected: {}
    },
    ...Object.entries({
        declaration: [1, "export const a = <div>\n    <span />\n</div>;\n"],
        return: [2, "export function a() {\n    return <div>\n        <span />\n    </div>;\n}\n"],
        arrow: [1, "export const a = () => <div>\n    <span />\n</div>;\n"],
        logical: [2, "const c = true;\nexport const a = c && <div>\n    <span />\n</div>;\n"],
        condition: [3, "const c = true;\nexport const a = c\n    ? <div>\n        <span />\n    </div>\n    : null;\n"]
    }).map(([name, [line, code]]) => ({
        fixture: `style/__code__/wrap-${name}.jsx`,
        code: code,
        rule: "@stylistic/jsx-wrap-multilines",
        expected: { "@stylistic/jsx-wrap-multilines": [line] }
    }))
];

const fixtureCases = [
    {
        fixture: "common/common.js",
        expected: {
            "prefer-const": [1],
            "no-unused-vars": [8],
            "no-empty": [13],
            "no-use-before-define": [19],
            "getter-return": [29],
            "no-setter-return": [36],
            "no-var": [51, 66, 67],
            "no-array-constructor": [52],
            "no-undef": [55],
            "no-dupe-class-members": [63],
            "no-redeclare": [67],
            "no-unused-expressions": [69],
            "prefer-rest-params": [73],
            "prefer-spread": [76],
            "func-style": [76],
            "curly": [80]
        }
    },
    {
        fixture: "common/common.ts",
        expected: { "prefer-const": [1], "no-var": [10], "@typescript-eslint/no-array-constructor": [11] }
    },
    {
        fixture: "common/options.js",
        expected: {
            "prefer-const": [5, 9],
            "func-style": [12, 13],
            "no-unused-vars": [13, 15, 18],
            "no-empty": [18],
            "no-use-before-define": [20],
            "no-unused-expressions": [46, 47]
        }
    },
    {
        fixture: "common/options.ts",
        expected: {
            "prefer-const": [5],
            "func-style": [8, 9],
            "@typescript-eslint/no-unused-vars": [9, 11, 14],
            "no-empty": [14],
            "@typescript-eslint/no-use-before-define": [16],
            "@typescript-eslint/no-unused-expressions": [42, 43],
            "getter-return": [50],
            "no-setter-return": [57]
        }
    },
    { fixture: "import/export.ts", expected: { "import/export": [4, 5] } },
    { fixture: "import/star/a.js", expected: {} },
    { fixture: "import/star/b.js", expected: {} },
    { fixture: "import/star/index.js", rule: "import/export", expected: { "import/export": [1, 2] } },
    { fixture: "import/star/reexport.js", expected: {} },
    { fixture: "jest/vitest.spec.ts", expected: {} },
    {
        fixture: "jest/standalone-expect.spec.js",
        rule: "jest/no-standalone-expect",
        expected: { "jest/no-standalone-expect": [] }
    },
    {
        fixture: "jest/expect-in-promise.spec.js",
        rule: "jest/valid-expect-in-promise",
        expected: { "jest/valid-expect-in-promise": [] }
    },
    {
        fixture: "jest/describe-callback.spec.js",
        rule: "jest/valid-describe-callback",
        expected: { "jest/valid-describe-callback": [1] }
    },
    {
        fixture: "jest/identical-title.spec.js",
        rule: "jest/no-identical-title",
        expected: { "jest/no-identical-title": [2] }
    },
    ...["a.ts", "b.tsx", "c.jsx", "d.jsx"].map((name) => ({
        fixture: `import/ext/${name}`,
        rule: "import/export",
        expected: { "import/export": [] }
    })),
    { fixture: "import/ext/star.ts", rule: "import/export", expected: { "import/export": [1, 2] } },
    { fixture: "import/ext/star-jsx.js", rule: "import/export", expected: { "import/export": [1, 2] } },
    { fixture: "import/ext/duplicates.ts", rule: "import/no-duplicates", expected: { "import/no-duplicates": [1, 2] } },
    {
        fixture: "import/ext/duplicates-jsx.js",
        rule: "import/no-duplicates",
        expected: { "import/no-duplicates": [1, 2] }
    },
    {
        fixture: "import/ext/sub/deep.ts",
        rule: "import/no-useless-path-segments",
        expected: { "import/no-useless-path-segments": [1] }
    },
    {
        fixture: "import/ext/sub/deep-jsx.js",
        rule: "import/no-useless-path-segments",
        expected: { "import/no-useless-path-segments": [1] }
    },
    { fixture: "import/first-valid.js", expected: {} },
    { fixture: "import/first.js", expected: { "import/first": [5] } },
    { fixture: "import/first.ts", expected: { "import/first": [5] } },
    {
        fixture: "import/imports-rules.ts",
        expected: {
            "import/no-webpack-loader-syntax": [1],
            "import-helpers/order-imports": [1, 2, 11],
            "import/no-absolute-path": [2, 11],
            "import/no-duplicates": [3, 4],
            "import/no-named-default": [5],
            "import/newline-after-import": [7],
            "import/first": [9],
            "import/export": [15, 16]
        }
    },
    { fixture: "import/imports.ts", expected: { "import-helpers/order-imports": [5] } },
    { fixture: "import/newline-after-import-valid.js", expected: {} },
    { fixture: "import/newline-after-import.js", expected: { "import/newline-after-import": [3] } },
    { fixture: "import/newline-after-import.ts", expected: { "import/newline-after-import": [3] } },
    { fixture: "import/no-absolute-path.js", expected: { "import/no-absolute-path": [1] } },
    { fixture: "import/no-absolute-path.ts", expected: { "import/no-absolute-path": [1] } },
    { fixture: "import/no-duplicates.js", expected: { "import/no-duplicates": [1, 2] } },
    { fixture: "import/no-duplicates.ts", expected: { "import/no-duplicates": [1, 2] } },
    { fixture: "import/no-named-default.js", expected: { "import/no-named-default": [1] } },
    { fixture: "import/no-named-default.ts", expected: { "import/no-named-default": [1] } },
    { fixture: "import/no-webpack-loader-syntax.js", expected: { "import/no-webpack-loader-syntax": [1] } },
    { fixture: "import/no-webpack-loader-syntax.ts", expected: { "import/no-webpack-loader-syntax": [1] } },
    { fixture: "import/order-alphabetize.js", expected: { "import-helpers/order-imports": [2, 3] } },
    { fixture: "import/order-groups.js", expected: { "import-helpers/order-imports": [2, 3, 4, 5] } },
    { fixture: "import/order-groups.ts", expected: { "import-helpers/order-imports": [1, 2, 3, 4] } },
    { fixture: "import/order-newlines-within-group.js", expected: { "import-helpers/order-imports": [1] } },
    { fixture: "import/order-newlines.js", expected: { "import-helpers/order-imports": [1, 2] } },
    { fixture: "import/order-valid.js", expected: {} },
    { fixture: "import/order-valid.ts", expected: {} },
    { fixture: "jest/__tests__/glob.js", expected: { "jest/no-focused-tests": [2] } },
    {
        fixture: "jest/jest.spec.ts",
        expected: {
            "jest/no-focused-tests": [6],
            "jest/no-identical-title": [14],
            "jest/no-alias-methods": [20],
            "jest/no-test-prefixes": [23],
            "jest/no-disabled-tests": [23]
        }
    },
    { fixture: "jest/outside.js", expected: { "no-undef": [1] } },
    {
        fixture: "jest/rules.spec.ts",
        expected: {
            "jest/no-mocks-import": [1],
            "jest/no-export": [3],
            "jest/no-commented-out-tests": [5],
            "jest/no-standalone-expect": [7],
            "jest/valid-describe-callback": [9],
            "jest/valid-title": [10],
            "jest/expect-expect": [14],
            "jest/no-done-callback": [18],
            "jest/no-conditional-expect": [25],
            "jest/valid-expect": [30],
            "jest/valid-expect-in-promise": [34],
            "jest/no-interpolation-in-snapshots": [40],
            "jest/no-jasmine-globals": [44],
            "jest/no-deprecated-functions": [48]
        }
    },
    {
        fixture: "react/components.jsx",
        expected: {
            "react/display-name": [5],
            "react-hooks/rules-of-hooks": [17],
            "react/jsx-no-useless-fragment": [30]
        }
    },
    {
        fixture: "react/components.tsx",
        expected: {
            "react/display-name": [5],
            "react-hooks/rules-of-hooks": [17],
            "react/jsx-no-useless-fragment": [30]
        }
    },
    {
        fixture: "react/elements.jsx",
        expected: {
            "react/jsx-key": [1],
            "react/jsx-no-comment-textnodes": [4],
            "react/jsx-no-duplicate-props": [7],
            "react/jsx-no-target-blank": [10],
            "react/jsx-no-undef": [13],
            "no-undef": [13],
            "react/no-children-prop": [16],
            "react/no-danger-with-children": [19],
            "react/no-unescaped-entities": [22],
            "react/no-unknown-property": [25]
        }
    },
    {
        fixture: "react/elements.tsx",
        expected: {
            "react/jsx-key": [1],
            "react/jsx-no-comment-textnodes": [4],
            "react/jsx-no-duplicate-props": [7],
            "react/jsx-no-target-blank": [10],
            "react/jsx-no-undef": [13],
            "react/no-children-prop": [16],
            "react/no-danger-with-children": [19],
            "react/no-unescaped-entities": [22],
            "react/no-unknown-property": [25]
        }
    },
    { fixture: "react/jsx-uses-vars.jsx", expected: {} },
    {
        fixture: "react/legacy.jsx",
        expected: {
            "react/no-direct-mutation-state": [10],
            "react/no-find-dom-node": [12],
            "react/no-is-mounted": [13],
            "react/no-render-return-value": [14],
            "react/no-deprecated": [14, 15],
            "react/no-string-refs": [21],
            "react/require-render-return": [26]
        }
    },
    {
        fixture: "react/legacy.tsx",
        expected: {
            "react/no-direct-mutation-state": [10],
            "react/no-find-dom-node": [12],
            "react/no-is-mounted": [13],
            "react/no-render-return-value": [14],
            "react/no-deprecated": [14, 15],
            "react/no-string-refs": [21],
            "react/require-render-return": [26]
        }
    },
    {
        fixture: "react/react.jsx",
        expected: {
            "react/jsx-key": [10, 12, 13],
            "react/jsx-no-useless-fragment": [12],
            "react-hooks/rules-of-hooks": [28]
        }
    },
    {
        fixture: "react/react.tsx",
        expected: {
            "react/jsx-key": [10, 12, 13],
            "react/jsx-no-useless-fragment": [12],
            "react-hooks/rules-of-hooks": [28]
        }
    },
    {
        fixture: "scope/js-no-typescript.js",
        expected: {
            "func-style": [4],
            "prefer-const": [14],
            "no-use-before-define": [17],
            "no-unused-vars": [20],
            "no-array-constructor": [22],
            "no-unused-expressions": [24],
            "no-var": [26, 27],
            "no-redeclare": [27],
            "no-dupe-class-members": [31],
            "no-undef": [34]
        }
    },
    {
        fixture: "scope/jsx-no-typescript.jsx",
        expected: {
            "func-style": [4],
            "react/function-component-definition": [4],
            "no-unused-vars": [6],
            "prefer-const": [7],
            "no-undef": [9]
        }
    },
    {
        fixture: "scope/ts-variants.ts",
        expected: {
            "@typescript-eslint/explicit-function-return-type": [1],
            "func-style": [1],
            "prefer-const": [4],
            "@typescript-eslint/no-use-before-define": [7],
            "@typescript-eslint/no-unused-vars": [10],
            "@typescript-eslint/no-array-constructor": [12],
            "@typescript-eslint/no-unused-expressions": [14],
            "no-var": [16, 17]
        }
    },
    {
        fixture: "scope/tsx-variants.tsx",
        expected: {
            "@typescript-eslint/explicit-function-return-type": [1],
            "@typescript-eslint/no-unused-vars": [8],
            "prefer-const": [9]
        }
    },
    {
        fixture: "standard/classes.js",
        expected: { "constructor-super": [4], "no-this-before-super": [9], "accessor-pairs": [26] }
    },
    {
        fixture: "standard/comparisons.js",
        expected: {
            "eqeqeq": [4],
            "yoda": [6, 21],
            "no-compare-neg-zero": [7],
            "no-self-compare": [8],
            "use-isnan": [9, 12],
            "no-unsafe-negation": [22]
        }
    },
    {
        fixture: "standard/control-flow.js",
        expected: {
            "no-fallthrough": [5],
            "no-case-declarations": [17],
            "no-duplicate-case": [19],
            "no-unreachable-loop": [27],
            "no-unmodified-loop-condition": [45, 56],
            "no-sequences": [56],
            "func-style": [61, 109, 110],
            "no-labels": [62],
            "no-unsafe-finally": [69],
            "no-useless-catch": [74],
            "no-empty": [88, 91],
            "no-lone-blocks": [99],
            "no-cond-assign": [108],
            "no-return-assign": [111],
            "no-unneeded-ternary": [117, 118],
            "no-extra-boolean-cast": [124, 127],
            "no-useless-return": [137],
            "no-sparse-arrays": [146],
            "no-empty-pattern": [148, 149],
            "curly": [156, 157],
            "no-unexpected-multiline": [165]
        }
    },
    {
        fixture: "standard/core-in-ts.ts",
        expected: {
            "no-import-assign": [5],
            "constructor-super": [8],
            "no-this-before-super": [13],
            "no-unreachable": [22],
            "no-const-assign": [26],
            "no-func-assign": [29],
            "no-class-assign": [32],
            "no-dupe-keys": [34],
            "no-new-native-nonconstructor": [36],
            "no-obj-calls": [37],
            "no-unsafe-negation": [38],
            "getter-return": [41],
            "no-setter-return": [48]
        }
    },
    { fixture: "standard/core-in-ts-dupe-args.ts", expected: { "no-dupe-args": [1] } },
    { fixture: "standard/core-in-ts-delete-var.ts", expected: { "no-delete-var": [2] } },
    { fixture: "standard/core-in-ts-with.ts", expected: { "no-with": [2] } },
    {
        fixture: "standard/functions-objects.js",
        expected: {
            "no-useless-call": [5, 7],
            "prefer-spread": [9],
            "prefer-rest-params": [12],
            "no-extra-bind": [17],
            "no-new-func": [21, 22],
            "no-eval": [23],
            "no-implied-eval": [24],
            "no-new-wrappers": [26],
            "no-caller": [29],
            "no-proto": [31],
            "no-iterator": [32],
            "no-extend-native": [33],
            "no-void": [36],
            "no-dupe-keys": [37],
            "no-useless-computed-key": [39, 42],
            "dot-notation": [44],
            "no-array-constructor": [46],
            "no-object-constructor": [47],
            "no-useless-rename": [59],
            "no-obj-calls": [61, 62]
        }
    },
    {
        fixture: "standard/node.js",
        expected: {
            "node/no-callback-literal": [22],
            "node/prefer-node-protocol": [29],
            "no-import-assign": [31],
            "node/no-exports-assign": [34]
        }
    },
    {
        fixture: "standard/promises.js",
        expected: {
            "no-async-promise-executor": [1],
            "prefer-promise-reject-errors": [5, 7],
            "promise/param-names": [8]
        }
    },
    {
        fixture: "standard/regex.js",
        expected: {
            "no-control-regex": [1],
            "no-empty-character-class": [3],
            "no-invalid-regexp": [5],
            "prefer-regex-literals": [5, 16],
            "no-misleading-character-class": [7],
            "no-regex-spaces": [8],
            "no-useless-backreference": [10],
            "no-useless-escape": [12, 13]
        }
    },
    {
        fixture: "standard/standard.js",
        expected: {
            "eqeqeq": [5],
            "yoda": [7],
            "no-debugger": [9],
            "no-eval": [10],
            "no-loss-of-precision": [11],
            "camelcase": [12],
            "no-throw-literal": [16],
            "no-unreachable": [20],
            "new-cap": [23, 64],
            "no-new": [25],
            "one-var": [27],
            "no-prototype-builtins": [29],
            "no-void": [31],
            "symbol-description": [32],
            "use-isnan": [33],
            "valid-typeof": [34],
            "prefer-promise-reject-errors": [35],
            "prefer-regex-literals": [36],
            "no-template-curly-in-string": [37],
            "no-constant-condition": [39],
            "default-case-last": [44],
            "accessor-pairs": [52],
            "no-empty": [57],
            "node/handle-callback-err": [59],
            "no-unused-vars": [59],
            "node/no-callback-literal": [61],
            "node/no-deprecated-api": [63],
            "node/no-new-require": [64],
            "node/no-path-concat": [65],
            "prefer-template": [65],
            "promise/param-names": [66],
            "dot-notation": [69],
            "no-object-constructor": [71],
            "no-new-native-nonconstructor": [72]
        }
    },
    { fixture: "standard/unicode.js", expected: { "unicode-bom": [1], "no-irregular-whitespace": [3] } },
    {
        fixture: "standard/variables.js",
        expected: {
            "no-var": [1],
            "no-undef": [4],
            "no-undef-init": [7],
            "no-shadow-restricted-names": [14],
            "func-style": [14],
            "no-const-assign": [20],
            "no-global-assign": [22],
            "no-func-assign": [26],
            "no-class-assign": [29],
            "no-ex-assign": [34],
            "no-self-assign": [39, 42],
            "one-var": [45]
        }
    },
    {
        fixture: "style/braces-parens.js",
        expected: {
            "@stylistic/brace-style": [9, 17, 23],
            "@stylistic/max-statements-per-line": [9],
            "func-style": [13, 27, 28, 35],
            "@stylistic/arrow-parens": [28],
            "@stylistic/new-parens": [31],
            "@stylistic/no-extra-parens": [35, 48],
            "@stylistic/wrap-iife": [45],
            "@stylistic/no-mixed-operators": [54, 55],
            "@stylistic/no-floating-decimal": [60, 61],
            "unicorn/no-zero-fractions": [61]
        }
    },
    {
        fixture: "style/commas.js",
        expected: {
            "@stylistic/comma-dangle": [7, 15, 25, 31],
            "@stylistic/comma-spacing": [35, 36],
            "@stylistic/comma-style": [44, 48],
            "@stylistic/exp-list-style": [44, 48]
        }
    },
    {
        fixture: "style/indentation.js",
        expected: {
            "@stylistic/indent": [8, 11, 24, 26, 33, 43, 46, 53, 63, 80, 88, 109, 110, 115],
            "no-nested-ternary": [55, 60]
        }
    },
    { fixture: "style/indentation.ts", expected: { "@stylistic/indent": [16, 25, 29, 53, 60] } },
    {
        fixture: "style/jsx.jsx",
        expected: {
            "@stylistic/jsx-quotes": [5],
            "@stylistic/jsx-closing-bracket-location": [18, 23],
            "@stylistic/indent": [18, 44, 75, 76, 159],
            "@stylistic/jsx-closing-tag-location": [44],
            "@stylistic/jsx-curly-spacing": [48, 49],
            "@stylistic/jsx-equals-spacing": [52],
            "@stylistic/jsx-first-prop-new-line": [62],
            "@stylistic/jsx-indent-props": [75, 76],
            "@stylistic/jsx-max-props-per-line": [83],
            "@stylistic/jsx-tag-spacing": [88, 89, 90, 91],
            "react/self-closing-comp": [91],
            "func-style": [105],
            "no-nested-ternary": [124],
            "@stylistic/multiline-ternary": [137]
        }
    },
    {
        fixture: "style/jsx.tsx",
        expected: {
            "@stylistic/jsx-quotes": [5],
            "@stylistic/jsx-closing-bracket-location": [10],
            "@stylistic/jsx-closing-tag-location": [16],
            "@stylistic/indent": [16, 32],
            "@stylistic/jsx-curly-spacing": [20],
            "@stylistic/jsx-equals-spacing": [22],
            "@stylistic/jsx-first-prop-new-line": [25],
            "@stylistic/jsx-indent-props": [32],
            "@stylistic/jsx-max-props-per-line": [38],
            "@stylistic/jsx-tag-spacing": [42],
            "@stylistic/multiline-ternary": [70]
        }
    },
    {
        fixture: "style/line-breaks.js",
        expected: {
            "@stylistic/dot-location": [6],
            "@stylistic/object-curly-newline": [14, 19],
            "@stylistic/exp-list-style": [14, 15, 19, 23, 97, 98, 99, 102],
            "@stylistic/object-property-newline": [23],
            "@stylistic/operator-linebreak": [29, 34, 38, 42, 46],
            "@stylistic/function-call-argument-newline": [66],
            "@stylistic/function-paren-newline": [66, 67, 81, 89],
            "@stylistic/array-bracket-newline": [100]
        }
    },
    { fixture: "style/max-len.js", expected: { "@stylistic/max-len": [6, 7, 9, 11, 18, 19, 20] } },
    {
        fixture: "style/quotes-semi.js",
        expected: {
            "@stylistic/quotes": [2],
            "@stylistic/semi": [12],
            "@stylistic/semi-spacing": [18, 21],
            "@stylistic/max-statements-per-line": [21]
        }
    },
    {
        fixture: "style/spacing.js",
        expected: {
            "@stylistic/array-bracket-spacing": [2],
            "@stylistic/exp-list-style": [2, 73],
            "func-style": [4, 5, 98, 101, 104, 105],
            "@stylistic/arrow-spacing": [5],
            "@stylistic/block-spacing": [10],
            "@stylistic/brace-style": [10],
            "@stylistic/max-statements-per-line": [10],
            "@stylistic/computed-property-spacing": [13, 20],
            "@stylistic/function-call-spacing": [26],
            "@stylistic/generator-star-spacing": [31, 34, 43],
            "@stylistic/key-spacing": [49, 50],
            "@stylistic/keyword-spacing": [59, 61],
            "@stylistic/no-multi-spaces": [67],
            "@stylistic/no-whitespace-before-property": [70],
            "@stylistic/object-curly-spacing": [73],
            "@stylistic/rest-spread-spacing": [76, 77],
            "@stylistic/space-before-blocks": [86],
            "@stylistic/space-before-function-paren": [95, 101, 105, 112, 119, 125],
            "@stylistic/space-in-parens": [130],
            "@stylistic/space-infix-ops": [133],
            "@stylistic/space-unary-ops": [136, 138],
            "@stylistic/spaced-comment": [141, 143],
            "@stylistic/template-curly-spacing": [152],
            "@stylistic/template-tag-spacing": [154],
            "@stylistic/yield-star-spacing": [160, 163, 166]
        }
    },
    {
        fixture: "style/typescript.ts",
        expected: {
            "@stylistic/member-delimiter-style": [6, 11, 14, 15],
            "@stylistic/type-annotation-spacing": [23, 26, 31, 34],
            "@stylistic/key-spacing": [23, 26],
            "@stylistic/arrow-spacing": [38],
            "@stylistic/type-generic-spacing": [41],
            "@stylistic/comma-spacing": [42],
            "@stylistic/type-named-tuple-spacing": [48, 49],
            "@stylistic/operator-linebreak": [57, 60, 64]
        }
    },
    {
        fixture: "typescript/directives.ts",
        expected: { "@typescript-eslint/ban-ts-comment": [1, 6], "@typescript-eslint/triple-slash-reference": [2] }
    },
    {
        fixture: "typescript/types.ts",
        expected: {
            "@typescript-eslint/no-empty-object-type": [1, 2],
            "@typescript-eslint/no-wrapper-object-types": [8],
            "@typescript-eslint/no-unnecessary-type-constraint": [11],
            "@typescript-eslint/no-duplicate-enum-values": [20],
            "@typescript-eslint/prefer-as-const": [27],
            "@typescript-eslint/no-misused-new": [32, 35],
            "@typescript-eslint/no-unsafe-declaration-merging": [41, 45],
            "@typescript-eslint/no-extra-non-null-assertion": [48],
            "@typescript-eslint/no-non-null-asserted-optional-chain": [55],
            "@typescript-eslint/no-this-alias": [65],
            "@typescript-eslint/no-array-constructor": [75],
            "@typescript-eslint/no-namespace": [79, 80],
            "@typescript-eslint/prefer-namespace-keyword": [80]
        }
    },
    {
        fixture: "typescript/typescript.ts",
        expected: {
            "@typescript-eslint/explicit-function-return-type": [1],
            "no-empty": [9],
            "@typescript-eslint/no-unused-vars": [15],
            "@typescript-eslint/no-use-before-define": [19],
            "no-var": [32, 33],
            "@typescript-eslint/no-unused-expressions": [38],
            "@typescript-eslint/ban-ts-comment": [41],
            "@typescript-eslint/no-unsafe-function-type": [43],
            "func-style": [43, 80, 81],
            "no-dupe-keys": [46],
            "no-const-assign": [49],
            "no-unreachable": [54],
            "getter-return": [57],
            "no-setter-return": [64],
            "prefer-rest-params": [73],
            "prefer-spread": [80],
            "curly": [85],
            "no-unexpected-multiline": [99]
        }
    },
    { fixture: "typescript/dupe-class-members.ts", expected: { "@typescript-eslint/no-dupe-class-members": [3] } }
];

const withoutPositive = {
    "no-octal": "the parser reports it as a module syntax error before the rule runs",
    "no-octal-escape": "the parser reports it as a module syntax error before the rule runs",
    "react/jsx-uses-vars": "only marks the variable as used for no-unused-vars; never reports"
};

module.exports = { cases: [...fixtureCases, ...codeCases], withoutPositive };
