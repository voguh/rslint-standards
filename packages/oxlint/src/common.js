const { files, rules } = require("@voguh/standards-common");

const { build } = require("./shared");

const { plugins, jsPlugins, rules: oxlintRules } = build(Object.entries({ ...rules.common, ...rules.style }));

module.exports = {
    categories: { correctness: "off" },
    plugins: plugins,
    jsPlugins: jsPlugins,
    rules: oxlintRules,
    overrides: [{ files: files.all, env: { es2023: true, node: true } }]
};
