const { defineConfig } = require("@rslint/core");
const { files, rules } = require("@voguh/standards-common");
const stylistic = require("@voguh/standards-common/plugins/stylistic");

module.exports = defineConfig([
    {
        name: "voguh/formatter",
        files: files.all,
        plugins: {
            "@stylistic": stylistic
        },
        rules: rules.formatter
    }
]);
