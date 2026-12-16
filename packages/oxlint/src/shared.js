const plugins = {
    "": { native: "eslint", js: "eslint-js", specifier: "oxlint-plugin-eslint" },
    unicorn: { native: "unicorn", js: "unicorn-js", specifier: "./plugins/unicorn" },
    import: { native: "import", js: "import-js", specifier: "./plugins/import" },
    node: { native: "node", js: "node-js", specifier: "./plugins/node" },
    promise: { native: "promise" },
    "@typescript-eslint": { native: "typescript", js: "typescript-js", specifier: "./plugins/typescript" },
    react: { native: "react", js: "react-js", specifier: "./plugins/react" },
    "react-hooks": { native: "react" },
    jest: { native: "jest", js: "jest-js", specifier: "./plugins/jest" },
    "@stylistic": { js: "@stylistic", specifier: "./stylistic" },
    "import-helpers": { js: "import-helpers", specifier: "@voguh/standards-common/plugins/import-helpers" }
};

const renamed = { "unicorn/no-for-each": "no-array-for-each" };

/* Canonical names of the rules that run as the original ESLint rule instead of the oxlint native one */
const viaJsPlugin = new Set([
    /* No native rule */
    "camelcase",
    "dot-notation",
    "import/no-useless-path-segments",
    "no-dupe-args",
    "no-octal",
    "no-octal-escape",
    "no-undef-init",
    "node/no-callback-literal",
    "node/no-deprecated-api",
    "node/prefer-node-protocol",
    "react/jsx-uses-vars",
    "react/no-deprecated",

    /* The native rule reports another line than ESLint, misses a report or adds one */
    "@typescript-eslint/ban-ts-comment",
    "@typescript-eslint/no-duplicate-enum-values",
    "@typescript-eslint/no-empty-object-type",
    "@typescript-eslint/no-unused-vars",
    "constructor-super",
    "func-style",
    "getter-return",
    "import/export",
    "import/newline-after-import",
    "import/no-absolute-path",
    "import/no-duplicates",
    "jest/expect-expect",
    "jest/no-alias-methods",
    "jest/no-conditional-expect",
    "jest/no-export",
    "jest/no-identical-title",
    "jest/no-standalone-expect",
    "jest/valid-describe-callback",
    "jest/valid-expect",
    "jest/valid-expect-in-promise",
    "jest/valid-title",
    "no-array-constructor",
    "no-class-assign",
    "no-const-assign",
    "no-control-regex",
    "no-dupe-class-members",
    "no-duplicate-case",
    "no-fallthrough",
    "no-implied-eval",
    "no-lone-blocks",
    "no-new-wrappers",
    "no-redeclare",
    "no-self-assign",
    "no-template-curly-in-string",
    "no-this-before-super",
    "no-unused-vars",
    "no-useless-catch",
    "no-useless-return",
    "node/handle-callback-err",
    "prefer-const",
    "react/function-component-definition",
    "react/jsx-curly-brace-presence",
    "react/jsx-fragments",
    "unicorn/no-await-in-promise-methods",
    "unicorn/no-negation-in-equality-check",
    "unicorn/no-useless-spread",
    "unicorn/prefer-array-flat",
    "unicorn/prefer-array-flat-map",
    "unicorn/prefer-array-some",
    "unicorn/prefer-string-starts-ends-with"
]);

function split(rule) {
    const index = rule.lastIndexOf("/");

    return index === -1 ? ["", rule] : [rule.slice(0, index), rule.slice(index + 1)];
}

/**
 * `entries`: `[canonical name, value, as?][]`; `as` is the canonical name whose native plugin and rule name the entry
 * takes; an entry run as the original ESLint rule always uses its own canonical name.
 */
function build(entries) {
    const rules = {};
    const native = new Set();
    const js = new Map();

    for (const [name, value, nativeName = name] of entries) {
        const forced = viaJsPlugin.has(name);
        const as = forced ? name : nativeName;
        const [prefix, rule] = split(as);
        const plugin = plugins[prefix];
        const external = !plugin.native || forced;

        if (external) {
            js.set(plugin.js, require.resolve(plugin.specifier));
        } else {
            native.add(plugin.native);
        }
        rules[`${external ? plugin.js : plugin.native}/${renamed[as] ?? rule}`] = value;
    }

    return {
        plugins: [...native],
        jsPlugins: [...js].map(([name, specifier]) => ({ name: name, specifier: specifier })),
        rules: rules
    };
}

module.exports = { build };
