const { defineConfig, globalIgnores } = require("@rslint/core");
const standards = require("@voguh/rslint-standards");

module.exports = defineConfig([
    globalIgnores(["**/dist/**", "__tests__/fixtures/**"]),
    standards
]);
