/* `@typescript-eslint/utils` extends these `eslint` classes at load time; no bundled rule uses them. */
class Unused {}

module.exports = {
    ESLint: Unused,
    FlatESLint: Unused,
    LegacyESLint: Unused,
    Linter: Unused,
    RuleTester: Unused,
    SourceCode: Unused
};
