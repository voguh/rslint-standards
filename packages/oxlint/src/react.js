const { files, rules } = require("@voguh/standards-common");

const { build } = require("./shared");

const { plugins, jsPlugins, rules: oxlintRules } = build(Object.entries(rules.react));

module.exports = {
    plugins: plugins,
    jsPlugins: jsPlugins,
    rules: oxlintRules,
    overrides: [{ files: files.all, env: { browser: true } }]
};
