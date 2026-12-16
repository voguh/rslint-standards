const { files, rules } = require("@voguh/standards-common");
const stylistic = require("@voguh/standards-common/plugins/stylistic");
const unicorn = require("eslint-plugin-unicorn").default;

const rename = require("./rename");

module.exports = [
    {
        name: "voguh/formatter",
        files: files.all,
        plugins: {
            "@stylistic": stylistic,
            unicorn: unicorn
        },
        rules: rename(rules.formatter)
    }
];
