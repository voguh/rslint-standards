const { rules } = require("@voguh/standards-common");

const { build } = require("./shared");

const { jsPlugins, rules: oxlintRules } = build(Object.entries(rules.formatter));

module.exports = { jsPlugins: jsPlugins, rules: oxlintRules };
