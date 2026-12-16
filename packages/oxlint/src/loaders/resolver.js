/* eslint-module-utils loads resolvers by a computed path, which the bundler would replace with its own require */
const edits = [
    ["require.resolve(target)", "__non_webpack_require__.resolve(target)"],
    ["return require(resolved);", "return __non_webpack_require__(resolved);"],
    [
        "|| tryRequire(path.resolve(getBaseDir(sourceFile), name));",
        "|| tryRequire(path.resolve(getBaseDir(sourceFile), name))\n"
        + "    || (name === 'node' ? require('eslint-import-resolver-node') : undefined);"
    ]
];

module.exports = function resolverLoader(source) {
    return edits.reduce((code, [from, to]) => {
        if (!code.includes(from)) {
            throw new Error(`eslint-module-utils changed (${from}): update the resolver loader`);
        }

        return code.replaceAll(from, to);
    }, source);
};
