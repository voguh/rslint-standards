const { files, rules } = require("@voguh/standards-common");
const react = require("eslint-plugin-react");
const reactHooks = require("eslint-plugin-react-hooks");
const globals = require("globals");

module.exports = [
    {
        name: "voguh/react",
        files: files.all,
        languageOptions: {
            globals: globals.browser
        },
        plugins: {
            react: react,
            "react-hooks": reactHooks
        },
        rules: rules.react,
        settings: {
            react: {
                version: "detect"
            }
        }
    }
];
