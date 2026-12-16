const { defineConfig, globals } = require("@rslint/core");
const { files, rules } = require("@voguh/standards-common");

module.exports = defineConfig([
    {
        name: "voguh/jest",
        files: files.jest,
        languageOptions: {
            globals: {
                ...globals.jest
            }
        },
        plugins: ["jest"],
        rules: rules.jest
    }
]);
