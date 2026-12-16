module.exports = {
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
};
