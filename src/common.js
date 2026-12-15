const { defineConfig, globals } = require("@rslint/core");

const importHelpers = require("./plugins/import-helpers/index.js");
const stylistic = require("./plugins/stylistic/index.js");

module.exports = defineConfig([
    /* ====[ COMMON ] ======================================================= */
    {
        name: "voguh/common",
        files: ["**/*.{js,cjs,mjs,jsx,ts,tsx}"],
        languageOptions: {
            ecmaVersion: 2023,
            sourceType: "module",
            globals: {
                ...globals.es2023,
                ...globals.node
            }
        },
        plugins: ["import", "node", "promise", "unicorn"],
        rules: {
            /* ====[ WHITESPACE ] =========================================== */
            "unicode-bom": ["warn", "never"],
            "no-irregular-whitespace": "error",
            /* ====[ END WHITESPACE ] ======================================= */

            /* ====[ LINE BREAKS ] ========================================== */
            "no-unexpected-multiline": "error",
            /* ====[ END LINE BREAKS ] ====================================== */

            /* ====[ COMMAS ] =============================================== */
            "no-sequences": "error",
            /* ====[ END COMMAS ] =========================================== */

            /* ====[ QUOTES ] =============================================== */
            "no-multi-str": "error",
            "no-template-curly-in-string": "error",
            /* ====[ END QUOTES ] =========================================== */

            /* ====[ BRACES AND BLOCKS ] ==================================== */
            curly: ["warn", "all"],
            "no-empty": "error",
            "no-lone-blocks": "warn",
            /* ====[ END BRACES AND BLOCKS ] ================================ */

            /* ====[ OPERATORS ] ============================================ */
            "no-unneeded-ternary": ["warn", { defaultAssignment: false }],
            "no-extra-boolean-cast": "warn",
            "no-nested-ternary": "warn",
            "operator-assignment": ["warn", "always"],
            /* ====[ END OPERATORS ] ======================================== */

            /* ====[ COMPARISONS ] ========================================== */
            eqeqeq: ["error", "always", { null: "ignore" }],
            yoda: ["warn", "never"],
            "no-compare-neg-zero": "error",
            "no-self-compare": "error",
            "use-isnan": ["error", { enforceForSwitchCase: true, enforceForIndexOf: true }],
            "valid-typeof": ["error", { requireStringLiterals: true }],
            "no-unsafe-negation": "error",
            "unicorn/no-negation-in-equality-check": "error",
            "unicorn/no-instanceof-builtins": "error",
            /* ====[ END COMPARISONS ] ====================================== */

            /* ====[ VARIABLES AND SCOPE ] ================================== */
            "no-var": "error",
            "prefer-const": ["warn", { destructuring: "all" }],
            "one-var": ["warn", { initialized: "never" }],
            "no-undef": "error",
            "no-undef-init": "warn",
            "no-unused-vars": [
                "warn",
                {
                    argsIgnorePattern: "^_",
                    varsIgnorePattern: "^_",
                    caughtErrorsIgnorePattern: "^_"
                }
            ],
            "no-use-before-define": ["error", { functions: false }],
            "no-redeclare": ["error", { builtinGlobals: false }],
            "no-delete-var": "error",
            "no-shadow-restricted-names": "error",
            "no-const-assign": "error",
            "no-global-assign": "error",
            "no-func-assign": "error",
            "no-class-assign": "error",
            "no-ex-assign": "error",
            "no-self-assign": ["error", { props: true }],
            /* ====[ END VARIABLES AND SCOPE ] ============================== */

            /* ====[ NAMING ] =============================================== */
            camelcase: ["warn", { allow: ["^UNSAFE_"], properties: "never", ignoreGlobals: true }],
            "new-cap": ["warn", { newIsCap: true, capIsNew: false, properties: true }],
            /* ====[ END NAMING ] =========================================== */

            /* ====[ OBJECTS AND ARRAYS ] =================================== */
            "accessor-pairs": ["error", { setWithoutGet: true, enforceForClassMembers: true }],
            "getter-return": "error",
            "no-setter-return": "error",
            "no-dupe-keys": "error",
            "no-useless-computed-key": "warn",
            "no-sparse-arrays": "error",
            "no-array-constructor": "warn",
            "no-object-constructor": "warn",
            "no-prototype-builtins": "error",
            "dot-notation": ["warn", { allowKeywords: true }],
            "no-empty-pattern": "error",
            "unicorn/no-thenable": "error",
            "unicorn/no-array-fill-with-reference-type": "error",
            "unicorn/prefer-array-some": "warn",
            "unicorn/no-useless-fallback-in-spread": "warn",
            "unicorn/no-useless-spread": "warn",
            "prefer-object-spread": "warn",
            "prefer-object-has-own": "warn",
            "unicorn/prefer-array-flat": "warn",
            "unicorn/prefer-array-flat-map": "warn",
            /* ====[ END OBJECTS AND ARRAYS ] =============================== */

            /* ====[ CLASSES ] ============================================== */
            "constructor-super": "error",
            "no-this-before-super": "error",
            "no-dupe-class-members": "error",
            /* ====[ END CLASSES ] ========================================== */

            /* ====[ FUNCTIONS ] ============================================ */
            "no-dupe-args": "error",
            "no-useless-call": "warn",
            "no-extra-bind": "warn",
            "no-useless-return": "warn",
            "no-unused-expressions": [
                "error",
                { allowShortCircuit: true, allowTernary: true, allowTaggedTemplates: true }
            ],
            "prefer-rest-params": "warn",
            "prefer-spread": "warn",
            "unicorn/no-object-as-default-parameter": "error",
            "func-style": ["warn", "declaration"],
            "prefer-arrow-callback": ["warn", { allowNamedFunctions: true }],
            /* ====[ END FUNCTIONS ] ======================================== */

            /* ====[ NEW AND GLOBAL OBJECTS ] =============================== */
            "no-new": "warn",
            "no-new-wrappers": "error",
            "no-new-native-nonconstructor": "error",
            "no-obj-calls": "error",
            "no-extend-native": "error",
            /* ====[ END NEW AND GLOBAL OBJECTS ] =========================== */

            /* ====[ CONTROL FLOW ] ========================================= */
            "default-case-last": "warn",
            "no-case-declarations": "error",
            "no-duplicate-case": "error",
            "no-fallthrough": "error",
            "no-unreachable": "error",
            "no-unreachable-loop": "error",
            "no-unsafe-finally": "error",
            "no-labels": ["warn", { allowLoop: true, allowSwitch: true }],
            "no-constant-condition": ["error", { checkLoops: false }],
            "no-cond-assign": "error",
            "no-unmodified-loop-condition": "error",
            "no-return-assign": ["error", "except-parens"],
            "no-throw-literal": "error",
            "no-useless-catch": "warn",
            "unicorn/no-for-each": "warn",
            "no-lonely-if": "warn",
            "unicorn/throw-new-error": "warn",
            /* ====[ END CONTROL FLOW ] ===================================== */

            /* ====[ LITERALS ] ============================================= */
            "no-loss-of-precision": "error",
            "no-octal": "error",
            "no-octal-escape": "error",
            "symbol-description": "warn",
            "unicorn/prefer-string-slice": "warn",
            "unicorn/prefer-number-properties": ["warn", { checkNaN: false }],
            "unicorn/no-zero-fractions": "warn",
            "prefer-template": "warn",
            /* ====[ END LITERALS ] ========================================= */

            /* ====[ REGEX ] ================================================ */
            "no-control-regex": "error",
            "no-empty-character-class": "error",
            "no-invalid-regexp": "error",
            "no-misleading-character-class": "error",
            "no-regex-spaces": "warn",
            "no-useless-backreference": "error",
            "prefer-regex-literals": ["warn", { disallowRedundantWrapping: true }],
            "no-useless-escape": "error",
            "unicorn/prefer-string-starts-ends-with": "warn",
            "unicorn/prefer-regexp-test": "warn",
            /* ====[ END REGEX ] ============================================ */

            /* ====[ FORBIDDEN PRACTICES ] ================================== */
            "no-eval": "error",
            "no-implied-eval": "error",
            "no-new-func": "error",
            "no-caller": "error",
            "no-iterator": "error",
            "no-proto": "error",
            "no-with": "error",
            "no-debugger": "error",
            "no-void": "warn",
            "unicorn/no-invalid-fetch-options": "error",
            /* ====[ END FORBIDDEN PRACTICES ] ============================== */

            /* ====[ PROMISES ] ============================================= */
            "no-async-promise-executor": "error",
            "prefer-promise-reject-errors": "error",
            "promise/param-names": "error",
            "unicorn/no-await-in-promise-methods": "error",
            "unicorn/no-unnecessary-await": "warn",
            /* ====[ END PROMISES ] ========================================= */

            /* ====[ IMPORT ] =============================================== */
            "import/export": "error",
            "import/first": "error",
            "import/newline-after-import": "warn",
            "import/no-absolute-path": ["error", { esmodule: true, commonjs: true, amd: false }],
            "import/no-duplicates": "warn",
            "import/no-named-default": "warn",
            "import/no-useless-path-segments": "warn",
            "import/no-webpack-loader-syntax": "error",
            "no-import-assign": "error",
            "no-useless-rename": "warn",
            /* ====[ END IMPORT ] =========================================== */

            /* ====[ NODE ] ================================================= */
            "node/handle-callback-err": ["error", "^(err|error)$"],
            "node/no-callback-literal": "error",
            "node/no-deprecated-api": "error",
            "node/no-exports-assign": "error",
            "node/no-new-require": "error",
            "node/no-path-concat": "warn",
            "node/prefer-node-protocol": "warn"
            /* ====[ END NODE ] ============================================= */
        }
    },

    /* ====[ STYLE ] ======================================================== */
    {
        name: "voguh/style",
        files: ["**/*.{js,cjs,mjs,jsx,ts,tsx}"],
        plugins: {
            "@stylistic": stylistic,
            "import-helpers": importHelpers
        },
        rules: {
            /* ====[ SPACING ] ============================================== */
            "@stylistic/spaced-comment": [
                "warn",
                "always",
                {
                    line: { markers: ["*package", "!", "/", ",", "="] },
                    block: {
                        balanced: true,
                        markers: ["*package", "!", ",", ":", "::", "flow-include"],
                        exceptions: ["*"]
                    }
                }
            ],
            /* ====[ END SPACING ] ========================================== */

            /* ====[ INDENTATION AND WHITESPACE ] =========================== */
            "@stylistic/max-len": [
                "warn",
                {
                    code: 120,
                    ignoreTemplateLiterals: true,
                    ignoreRegExpLiterals: true,
                    ignoreUrls: true,
                    ignorePattern: "^\\s*@[\\w.]+\\("
                }
            ],
            /* ====[ END INDENTATION AND WHITESPACE ] ======================= */

            /* ====[ LINE BREAKS ] ========================================== */
            "@stylistic/multiline-ternary": ["warn", "always-multiline"],
            /* ====[ END LINE BREAKS ] ====================================== */

            /* ====[ BRACES AND BLOCKS ] ==================================== */
            "@stylistic/brace-style": ["warn", "1tbs", { allowSingleLine: false }],
            /* ====[ END BRACES AND BLOCKS ] ================================ */

            /* ====[ PARENTHESES AND OPERATORS ] ============================ */
            "@stylistic/no-extra-parens": ["warn", "functions"],
            "@stylistic/no-mixed-operators": [
                "error",
                {
                    groups: [
                        ["==", "!=", "===", "!==", ">", ">=", "<", "<="],
                        ["&&", "||"],
                        ["in", "instanceof"]
                    ],
                    allowSamePrecedence: true
                }
            ],
            /* ====[ END PARENTHESES AND OPERATORS ] ======================== */

            /* ====[ CLASSES ] ============================================== */
            "@stylistic/lines-between-class-members": [
                "warn",
                "always",
                { exceptAfterOverload: true, exceptAfterSingleLine: true }
            ],
            /* ====[ END CLASSES ] ========================================== */

            /* ====[ LITERALS ] ============================================= */
            "@stylistic/no-floating-decimal": "warn",
            /* ====[ END LITERALS ] ========================================= */

            /* ====[ IMPORT ] =============================================== */
            "import-helpers/order-imports": [
                "warn",
                {
                    newlinesBetween: "always",
                    groups: ["/^node:/", "module", "/^~/", ["parent", "sibling", "index"]],
                    alphabetize: { order: "asc", ignoreCase: true }
                }
            ]
            /* ====[ END IMPORT ] =========================================== */
        }
    }
]);
