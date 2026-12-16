const { dirname, join } = require("node:path");

const { defineConfig } = require("@rspack/cli");
const { CopyRspackPlugin } = require("@rspack/core");

const LicensesPlugin = require("../../tools/licenses-plugin");

function shims(name) {
    return join(__dirname, "src/shims", `${name}.js`);
}

module.exports = defineConfig({
    entry: Object.fromEntries(
        ["import", "jest", "node", "react", "typescript", "unicorn"].map((name) => [name, `./src/plugins/${name}.js`])
    ),
    target: "node20",
    externalsType: "commonjs",
    /* Read from the linted project, as the original plugin does */
    externals: [/^jest\/package\.json$/],
    module: {
        rules: [
            { test: /eslint-module-utils[\\/]resolve\.js$/, loader: "./src/loaders/resolver.js" },
            { test: /eslint-module-utils[\\/]module-require\.js$/, loader: "./src/loaders/parser.js" }
        ]
    },
    resolve: {
        alias: {
            /* Their `exports` hide the rule files */
            "eslint-plugin-unicorn": dirname(require.resolve("eslint-plugin-unicorn")),
            "@typescript-eslint/eslint-plugin": dirname(
                require.resolve("@typescript-eslint/eslint-plugin/package.json")
            ),
            "eslint-import-resolver-node": dirname(
                require.resolve("eslint-import-resolver-node", {
                    paths: [dirname(require.resolve("eslint-plugin-import"))]
                })
            ),
            /* Loaded by the packages above, used by no bundled rule */
            eslint$: shims("eslint"),
            "eslint/use-at-your-own-risk": shims("eslint"),
            typescript$: shims("typescript"),
            "typescript/lib/tsserverlibrary": shims("typescript")
        }
    },
    output: {
        filename: "plugins/[name]/index.js",
        library: { type: "commonjs2" }
    },
    plugins: [
        new LicensesPlugin(),
        new CopyRspackPlugin({
            patterns: [{ from: "*.js", context: "src", info: { minimized: true } }]
        })
    ]
});
