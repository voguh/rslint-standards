import { fileURLToPath } from "node:url";

import standards from "@voguh/eslint-standards";
import standardsFormatter from "@voguh/eslint-standards/formatter";
import standardsJest from "@voguh/eslint-standards/jest";
import standardsReact from "@voguh/eslint-standards/react";
import standardsTypescript from "@voguh/eslint-standards/typescript";
import { ESLint } from "eslint";

import { runSuite } from "../../../__tests__/suite.mjs";
import divergences from "./divergences.js";

const cwd = fileURLToPath(new URL("../../../", import.meta.url));

const jestOnlyInJestFixtures = standardsJest.map((entry) => ({
    ...entry,
    ignores: ["**/fixtures/{common,import,react,scope,standard,style,typescript}/**", "**/fixtures/jest/outside.js"],
    settings: { jest: { version: 29 } }
}));

const allConfigs = [standards, standardsTypescript, standardsReact, standardsFormatter, jestOnlyInJestFixtures];

const overrideConfig = [...allConfigs.flat(), { linterOptions: { reportUnusedDisableDirectives: "off" } }];
const eslint = new ESLint({ cwd, overrideConfigFile: true, overrideConfig });
const fixer = new ESLint({ cwd, overrideConfigFile: true, overrideConfig, fix: true });

const renamed = { "unicorn/no-array-for-each": "unicorn/no-for-each" };

await runSuite({
    async lint(fixtures) {
        const results = await Promise.all(
            fixtures.map(({ code, path }) => eslint.lintText(code, { filePath: path }))
        );

        return Object.fromEntries(
            fixtures.map(({ fixture }, index) => [
                fixture,
                results[index][0].messages.map((message) => ({ line: message.line, rule: message.ruleId }))
            ])
        );
    },
    async fix({ code, path }) {
        const [result] = await fixer.lintText(code, { filePath: path });

        return result.output ?? code;
    },
    activeRules() {
        return allConfigs.flat().flatMap((entry) => Object.entries(entry.rules ?? {}))
            .filter(([, value]) => (Array.isArray(value) ? value[0] : value) !== "off")
            .map(([rule]) => rule);
    },
    canonicalName(rule) {
        return renamed[rule] ?? rule;
    },
    divergences
});
