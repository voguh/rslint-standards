const eslintScope = require("eslint-scope");
const espree = require("espree");

exports.parse = function parse(code, options) {
    return espree.parse(code, options);
};

/*
 * ESLint's default parser leaves JSX identifiers out of the scope analysis, so `no-undef` and `no-unused-vars` miss
 * them in JavaScript files. Same parse and analysis as ESLint's, with eslint-scope's `jsx` reference support.
 */
exports.parseForESLint = function parseForESLint(code, options) {
    const ecmaFeatures = options.ecmaFeatures ?? {};
    const ast = espree.parse(code, options);

    return {
        ast,
        visitorKeys: espree.VisitorKeys,
        scopeManager: eslintScope.analyze(ast, {
            ignoreEval: true,
            nodejsScope: options.sourceType !== "module" && ecmaFeatures.globalReturn,
            impliedStrict: ecmaFeatures.impliedStrict,
            ecmaVersion: typeof options.ecmaVersion === "number" ? options.ecmaVersion : 6,
            sourceType: options.sourceType ?? "script",
            childVisitorKeys: espree.VisitorKeys,
            jsx: true
        })
    };
};
