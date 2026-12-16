const { files, rules } = require("@voguh/standards-common");
const importHelpers = require("@voguh/standards-common/plugins/import-helpers");
const stylistic = require("@voguh/standards-common/plugins/stylistic");
const importPlugin = require("eslint-plugin-import");
const node = require("eslint-plugin-n");
const promise = require("eslint-plugin-promise");
const unicorn = require("eslint-plugin-unicorn").default;
const globals = require("globals");

const jsxParser = require("./jsx-parser");
const rename = require("./rename");

const extensions = [".mjs", ".js", ".cjs", ".jsx"];

module.exports = [
    {
        name: "voguh/common",
        files: files.all,
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "module",
            globals: {
                ...globals.es2023,
                ...globals.node
            }
        },
        settings: {
            "import/extensions": extensions,
            "import/resolver": { node: { extensions: [...extensions, ".json"] } }
        },
        plugins: {
            import: importPlugin,
            node: node,
            promise: promise,
            unicorn: unicorn
        },
        rules: rename(rules.common)
    },
    {
        name: "voguh/common/jsx",
        files: ["**/*.{js,cjs,mjs,jsx}"],
        languageOptions: {
            parser: jsxParser,
            parserOptions: { ecmaFeatures: { jsx: true } }
        }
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
];
