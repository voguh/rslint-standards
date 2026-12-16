const { files, rules } = require("@voguh/standards-common");
const jest = require("eslint-plugin-jest");
const globals = require("globals");

module.exports = [
    {
        name: "voguh/jest",
        files: files.jest,
        languageOptions: {
            globals: globals.jest
        },
        plugins: { jest: jest },
        rules: rules.jest
    }
];
