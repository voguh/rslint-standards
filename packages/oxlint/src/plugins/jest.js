module.exports = {
    rules: {
        "expect-expect": require("eslint-plugin-jest/lib/rules/expect-expect").default,
        "no-alias-methods": require("eslint-plugin-jest/lib/rules/no-alias-methods").default,
        "no-conditional-expect": require("eslint-plugin-jest/lib/rules/no-conditional-expect").default,
        "no-export": require("eslint-plugin-jest/lib/rules/no-export").default,
        "no-identical-title": require("eslint-plugin-jest/lib/rules/no-identical-title").default,
        "no-standalone-expect": require("eslint-plugin-jest/lib/rules/no-standalone-expect").default,
        "valid-describe-callback": require("eslint-plugin-jest/lib/rules/valid-describe-callback").default,
        "valid-expect": require("eslint-plugin-jest/lib/rules/valid-expect").default,
        "valid-expect-in-promise": require("eslint-plugin-jest/lib/rules/valid-expect-in-promise").default,
        "valid-title": require("eslint-plugin-jest/lib/rules/valid-title").default
    }
};
