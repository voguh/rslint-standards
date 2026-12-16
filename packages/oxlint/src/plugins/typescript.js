const banTsComment = require("@typescript-eslint/eslint-plugin/dist/rules/ban-ts-comment");
const noDuplicateEnumValues = require("@typescript-eslint/eslint-plugin/dist/rules/no-duplicate-enum-values");
const noEmptyObjectType = require("@typescript-eslint/eslint-plugin/dist/rules/no-empty-object-type");
const noUnusedVars = require("@typescript-eslint/eslint-plugin/dist/rules/no-unused-vars");

module.exports = {
    rules: {
        "ban-ts-comment": banTsComment.default,
        "no-duplicate-enum-values": noDuplicateEnumValues.default,
        "no-empty-object-type": noEmptyObjectType.default,
        "no-unused-vars": noUnusedVars.default
    }
};
