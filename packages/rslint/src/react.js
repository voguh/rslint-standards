const { defineConfig, globals } = require("@rslint/core");
const { files, rules } = require("@voguh/standards-common");

module.exports = defineConfig([
    {
        name: "voguh/react",
        files: files.all,
        languageOptions: {
            globals: {
                ...globals.browser
            }
        },
        plugins: ["react", "react-hooks"],
        rules: rules.react,
        settings: {
            react: {
                version: "detect"
            }
        }
    }
]);
