const { defineConfig } = require("@rslint/core");
const { files, rules } = require("@voguh/standards-common");

module.exports = defineConfig([
    {
        name: "voguh/typescript",
        files: files.typescript,

        /* `no-unsafe-function-type` and `no-wrapper-object-types` only run in files covered by a tsconfig */
        languageOptions: { parserOptions: { projectService: true } },
        plugins: ["@typescript-eslint"],
        rules: rules.typescript
    }
]);
