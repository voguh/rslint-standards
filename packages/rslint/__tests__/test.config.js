const { defineConfig } = require("@rslint/core");
const standards = require("@voguh/rslint-standards");
const standardsFormatter = require("@voguh/rslint-standards/formatter");
const standardsJest = require("@voguh/rslint-standards/jest");
const standardsReact = require("@voguh/rslint-standards/react");
const standardsTypescript = require("@voguh/rslint-standards/typescript");

const fixtures = "../../../__tests__/fixtures";
const jestOnlyInJestFixtures = standardsJest.map((entry) => ({
    ...entry,
    ignores: [`${fixtures}/{common,import,react,scope,standard,style,typescript}/**`, `${fixtures}/jest/outside.js`]
}));

module.exports = defineConfig([
    standards,
    standardsTypescript,
    standardsReact,
    standardsFormatter,
    jestOnlyInJestFixtures
]);
