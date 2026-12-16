const { toEslintRules } = require("eslint-plugin-unicorn/rules/rule/index.js");

const rule = {
    noAwaitInPromiseMethods: require("eslint-plugin-unicorn/rules/no-await-in-promise-methods.js"),
    noNegationInEqualityCheck: require("eslint-plugin-unicorn/rules/no-negation-in-equality-check.js"),
    noUselessSpread: require("eslint-plugin-unicorn/rules/no-useless-spread.js"),
    preferArrayFlat: require("eslint-plugin-unicorn/rules/prefer-array-flat.js"),
    preferArrayFlatMap: require("eslint-plugin-unicorn/rules/prefer-array-flat-map.js"),
    preferArraySome: require("eslint-plugin-unicorn/rules/prefer-array-some.js"),
    preferStringStartsEndsWith: require("eslint-plugin-unicorn/rules/prefer-string-starts-ends-with.js")
};

module.exports = {
    rules: toEslintRules({
        "no-await-in-promise-methods": rule.noAwaitInPromiseMethods.default,
        "no-negation-in-equality-check": rule.noNegationInEqualityCheck.default,
        "no-useless-spread": rule.noUselessSpread.default,
        "prefer-array-flat": rule.preferArrayFlat.default,
        "prefer-array-flat-map": rule.preferArrayFlatMap.default,
        "prefer-array-some": rule.preferArraySome.default,
        "prefer-string-starts-ends-with": rule.preferStringStartsEndsWith.default
    })
};
