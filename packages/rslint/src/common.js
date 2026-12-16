const { defineConfig, globals } = require("@rslint/core");
const { files, rules } = require("@voguh/standards-common");
const importHelpers = require("@voguh/standards-common/plugins/import-helpers");
const stylistic = require("@voguh/standards-common/plugins/stylistic");

module.exports = defineConfig([
    {
        name: "voguh/common",
        files: files.all,
        languageOptions: {
            ecmaVersion: 2023,
            sourceType: "module",
            globals: {
                ...globals.es2023,
                ...globals.node
            }
        },
        plugins: ["import", "node", "promise", "unicorn"],
        rules: rules.common
    },
    {
        name: "voguh/style",
        files: files.all,
        plugins: {
            "@stylistic": stylistic,
            "import-helpers": importHelpers
        },
        rules: rules.style
    }
]);
