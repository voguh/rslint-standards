const { files, rules } = require("@voguh/standards-common");

const { build } = require("./shared");

const prefix = "@typescript-eslint/";

/* A `@typescript-eslint` rule with a core counterpart takes the core rule's key; the turned-off core rules go first */
const entries = Object.entries(rules.typescript)
    .map(([name, value]) => {
        const core = name.startsWith(prefix) ? name.slice(prefix.length) : undefined;

        return core !== undefined && core in rules.typescript ? [name, value, core] : [name, value];
    })
    .sort(([, a], [, b]) => (b === "off") - (a === "off"));

const { plugins, jsPlugins, rules: oxlintRules } = build(entries);

module.exports = {
    plugins: plugins,
    jsPlugins: jsPlugins,
    overrides: [{ files: files.typescript, rules: oxlintRules }]
};
