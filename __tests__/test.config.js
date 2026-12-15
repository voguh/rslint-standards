const { defineConfig } = require("@rslint/core");

const standards = require("../dist/common.js");
const standardsFormatter = require("../dist/formatter.js");
const standardsJest = require("../dist/jest.js");
const standardsReact = require("../dist/react.js");
const standardsTypescript = require("../dist/typescript.js");

const jestOnlyInJestFixtures = standardsJest.map((entry) => ({
    ...entry,
    ignores: ["fixtures/{common,import,react,scope,standard,style,typescript}/**", "fixtures/jest/outside.js"]
}));

module.exports = defineConfig([
    standards,
    standardsTypescript,
    standardsReact,
    standardsFormatter,
    jestOnlyInJestFixtures
]);
