module.exports = function requireLoader(source) {
    return source.replaceAll("__require(", "require(");
};
