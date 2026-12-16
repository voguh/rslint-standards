const { files, rules } = require("@voguh/standards-common");

const { build } = require("./shared");

const { plugins, jsPlugins, rules: oxlintRules } = build(Object.entries(rules.jest));

module.exports = {
    plugins: plugins,
    jsPlugins: jsPlugins,
    overrides: [{ files: files.jest, env: { jest: true }, rules: oxlintRules }]
};
