const { defineConfig } = require("@rslint/core");

module.exports = defineConfig([
    /* ====[ TYPESCRIPT ] =================================================== */
    {
        name: "voguh/typescript",
        files: ["**/*.{ts,tsx}"],

        /* `no-unsafe-function-type` and `no-wrapper-object-types` only run in files covered by a tsconfig */
        languageOptions: { parserOptions: { projectService: true } },
        plugins: ["@typescript-eslint"],
        rules: {
            "@typescript-eslint/ban-ts-comment": "error",
            "@typescript-eslint/no-array-constructor": "warn",
            "@typescript-eslint/no-duplicate-enum-values": "error",
            "@typescript-eslint/no-empty-object-type": "warn",
            "@typescript-eslint/no-extra-non-null-assertion": "warn",
            "@typescript-eslint/no-misused-new": "error",
            "@typescript-eslint/no-namespace": "warn",
            "@typescript-eslint/no-non-null-asserted-optional-chain": "error",
            "@typescript-eslint/no-this-alias": "warn",
            "@typescript-eslint/no-unnecessary-type-constraint": "warn",
            "@typescript-eslint/no-unsafe-declaration-merging": "error",
            "@typescript-eslint/no-unsafe-function-type": "error",
            "@typescript-eslint/no-wrapper-object-types": "error",
            "@typescript-eslint/prefer-as-const": "warn",
            "@typescript-eslint/prefer-namespace-keyword": "warn",
            "@typescript-eslint/triple-slash-reference": "warn",

            /* Replaced by the typescript version */
            "no-array-constructor": "off",
            "no-unused-expressions": "off",
            "no-unused-vars": "off",
            "no-use-before-define": "off",
            "no-redeclare": "off",
            "no-dupe-class-members": "off",

            /* Handled by the TypeScript compiler */
            "no-undef": "off",

            "@typescript-eslint/explicit-function-return-type": ["warn", { allowExpressions: true }],
            "@typescript-eslint/explicit-member-accessibility": [
                "warn",
                { accessibility: "explicit", overrides: { constructors: "no-public" } }
            ],
            "@typescript-eslint/consistent-generic-constructors": ["warn", "constructor"],
            "@typescript-eslint/consistent-type-definitions": ["warn", "interface"],
            "@typescript-eslint/array-type": ["warn", { default: "array" }],
            "@typescript-eslint/consistent-type-imports": [
                "warn",
                { prefer: "type-imports", fixStyle: "separate-type-imports" }
            ],
            "@typescript-eslint/no-dupe-class-members": "error",
            "@typescript-eslint/no-unused-expressions": [
                "error",
                { allowShortCircuit: true, allowTernary: true, allowTaggedTemplates: true }
            ],
            "@typescript-eslint/no-unused-vars": [
                "warn",
                { argsIgnorePattern: "^_", varsIgnorePattern: "^_", caughtErrorsIgnorePattern: "^_" }
            ],
            "@typescript-eslint/no-use-before-define": ["error", { functions: false }]
        }
    }
]);
