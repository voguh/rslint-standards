import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test, { after } from "node:test";
import { fileURLToPath } from "node:url";

import { Rslint } from "@rslint/core";
import standards from "@voguh/rslint-standards";
import standardsFormatter from "@voguh/rslint-standards/formatter";
import standardsJest from "@voguh/rslint-standards/jest";
import standardsReact from "@voguh/rslint-standards/react";
import standardsTypescript from "@voguh/rslint-standards/typescript";

import { runSuite } from "../../../__tests__/suite.mjs";
import divergences from "./divergences.js";

const cwd = fileURLToPath(new URL("../../../", import.meta.url));
const overrideConfigFile = fileURLToPath(new URL("./test.config.js", import.meta.url));
const rslint = new Rslint({ cwd, overrideConfigFile });
const fixer = new Rslint({ cwd, overrideConfigFile, fix: true });

after(() => Promise.all([rslint.close(), fixer.close()]));

function activeRules(...configs) {
    return Object.fromEntries(
        configs.flat().flatMap((entry) => Object.entries(entry.rules ?? {}))
            .filter(([, value]) => (Array.isArray(value) ? value[0] : value) !== "off")
    );
}

const allConfigs = [standards, standardsTypescript, standardsReact, standardsFormatter, standardsJest];

await runSuite({
    async lint(fixtures) {
        const onDisk = fixtures.filter(({ code, path }) => existsSync(path) && readFileSync(path, "utf8") === code);
        const virtual = fixtures.filter((fixture) => !onDisk.includes(fixture));
        /* Cross-file rules only see the other files when they are linted in the same run */
        const [diskResults, ...virtualResults] = await Promise.all([
            rslint.lintFiles(onDisk.map(({ path }) => path)),
            ...virtual.map(({ code, path }) => rslint.lintText(code, { filePath: path }))
        ]);
        const byPath = new Map(diskResults.map((result) => [result.filePath, result]));
        const results = new Map([
            ...onDisk.map((fixture) => [fixture, byPath.get(fixture.path)]),
            ...virtual.map((fixture, index) => [fixture, virtualResults[index][0]])
        ]);

        return Object.fromEntries(
            fixtures.map((fixture) => [
                fixture.fixture,
                results.get(fixture).messages.map((message) => ({ line: message.line, rule: message.ruleId }))
            ])
        );
    },
    async fix({ code, path }) {
        const [result] = await fixer.lintText(code, { filePath: path });

        return result.output ?? code;
    },
    activeRules() {
        return Object.keys(activeRules(...allConfigs));
    },
    canonicalName(rule) {
        return rule;
    },
    divergences
});

test("every active rule exists", () => {
    const declarations = readFileSync(
        fileURLToPath(import.meta.resolve("@rslint/core")).replace(/js$/, "d.ts"),
        "utf8"
    );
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
        Object.keys(activeRules(...allConfigs)).filter((rule) => !exists(rule)),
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
    const rules = activeRules(...allConfigs);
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
        cwd,
        overrideConfigFile: fileURLToPath(new URL("./common.config.js", import.meta.url))
    });
    try {
        const code = "export  const a = {b:1,\n  c:2};;\nexport function f(){\n}\n";
        const [result] = await standalone.lintText(code, {
            filePath: fileURLToPath(
                new URL("../../../__tests__/fixtures/style/__code__/standalone.js", import.meta.url)
            )
        });
        assert.deepEqual(result.messages, []);
    } finally {
        await standalone.close();
    }
});
