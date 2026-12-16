module.exports = {
    rules: {
        "handle-callback-err": require("eslint-plugin-n/lib/rules/handle-callback-err").default,
        "no-callback-literal": require("eslint-plugin-n/lib/rules/no-callback-literal").default,
        "no-deprecated-api": require("eslint-plugin-n/lib/rules/no-deprecated-api").default,
        "prefer-node-protocol": require("eslint-plugin-n/lib/rules/prefer-node-protocol").default
    }
};
