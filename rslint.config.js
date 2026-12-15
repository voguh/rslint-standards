const { defineConfig, globalIgnores } = require("@rslint/core");

const standards = require("./dist/common.js");

module.exports = defineConfig([
    globalIgnores(["dist/**", "__tests__/fixtures/**"]),
    standards
]);
