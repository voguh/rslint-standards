const { defineConfig } = require("@rspack/cli");
const { CopyRspackPlugin } = require("@rspack/core");

const LicensesPlugin = require("../../tools/licenses-plugin");

module.exports = defineConfig({
    entry: {
        "import-helpers": "./src/plugins/import-helpers.js",
        stylistic: "./src/plugins/stylistic.js"
    },
    target: "node22",
    module: {
        rules: [
            {
                // vendor.js calls __require(...) (runtime createRequire), which the bundler cannot follow.
                test: /@stylistic[\\/]eslint-plugin[\\/]dist[\\/]vendor\.js$/,
                type: "javascript/auto",
                loader: "../../tools/require-loader.js"
            }
        ]
    },
    output: {
        filename: "plugins/[name]/index.js",
        library: { type: "commonjs2" }
    },
    plugins: [
        new LicensesPlugin(),
        new CopyRspackPlugin({
            patterns: [
                {
                    from: "**/*.js",
                    context: "src",
                    globOptions: { ignore: ["**/plugins/**"] },
                    info: { minimized: true }
                }
            ]
        })
    ]
});
