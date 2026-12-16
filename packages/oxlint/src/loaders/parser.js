/* The parser path comes from the consumer's settings: it must go through Node's require, not the bundler's */
const edits = [
    ["require.resolve('eslint')", "__non_webpack_require__.resolve('eslint')"],
    ["return require(Module._resolveFilename", "return __non_webpack_require__(Module._resolveFilename"],
    ["return require.main.require(p);", "return __non_webpack_require__.main.require(p);"],
    ["return require(p);", "return __non_webpack_require__(p);"]
];

module.exports = function parserLoader(source) {
    return edits.reduce((code, [from, to]) => {
        if (!code.includes(from)) {
            throw new Error(`eslint-module-utils changed (${from}): update the parser loader`);
        }

        return code.replaceAll(from, to);
    }, source);
};
