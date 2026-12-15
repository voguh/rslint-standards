const { defineConfig } = require("@rslint/core");

const stylistic = require("./plugins/stylistic/index.js");

module.exports = defineConfig([
    /* ====[ FORMATTER ] ==================================================== */
    {
        name: "voguh/formatter",
        files: ["**/*.{js,cjs,mjs,jsx,ts,tsx}"],
        plugins: {
            "@stylistic": stylistic
        },
        rules: {
            /* ====[ SPACING ] ============================================== */
            "@stylistic/array-bracket-spacing": ["warn", "never"],
            "@stylistic/arrow-spacing": ["warn", { before: true, after: true }],
            "@stylistic/block-spacing": ["warn", "always"],
            "@stylistic/computed-property-spacing": ["warn", "never", { enforceForClassMembers: true }],
            "@stylistic/function-call-spacing": ["warn", "never"],
            "@stylistic/generator-star-spacing": [
                "warn",
                { before: false, after: true, method: { before: true, after: false } }
            ],
            "@stylistic/key-spacing": [
                "warn",
                {
                    beforeColon: false,
                    afterColon: true,
                    ignoredNodes: ["ImportDeclaration", "ExportNamedDeclaration", "ExportAllDeclaration"]
                }
            ],
            "@stylistic/keyword-spacing": ["warn", { before: true, after: true }],
            "@stylistic/no-multi-spaces": ["warn", { exceptions: { ImportAttribute: false }, includeTabs: false }],
            "@stylistic/no-whitespace-before-property": "warn",
            "@stylistic/object-curly-spacing": ["warn", "always"],
            "@stylistic/rest-spread-spacing": ["warn", "never"],
            "@stylistic/space-before-blocks": ["warn", "always"],
            "@stylistic/space-before-function-paren": [
                "warn",
                { named: "never", anonymous: "always", asyncArrow: "always" }
            ],
            "@stylistic/space-in-parens": ["warn", "never"],
            "@stylistic/space-infix-ops": "warn",
            "@stylistic/space-unary-ops": ["warn", { words: true, nonwords: false }],
            "@stylistic/template-curly-spacing": ["warn", "never"],
            "@stylistic/template-tag-spacing": ["warn", "never"],
            "@stylistic/yield-star-spacing": ["warn", { before: false, after: true }],
            "@stylistic/switch-colon-spacing": ["warn", { before: false, after: true }],
            /* ====[ END SPACING ] ========================================== */

            /* ====[ INDENTATION AND WHITESPACE ] =========================== */
            "@stylistic/indent": [
                "warn",
                4,
                {
                    SwitchCase: 1,
                    VariableDeclarator: 1,
                    outerIIFEBody: 1,
                    MemberExpression: 1,
                    FunctionDeclaration: { parameters: 1, body: 1 },
                    FunctionExpression: { parameters: 1, body: 1 },
                    CallExpression: { arguments: 1 },
                    ArrayExpression: 1,
                    ObjectExpression: 1,
                    ImportDeclaration: 1,
                    flatTernaryExpressions: false,
                    ignoreComments: false,
                    ignoredNodes: ["TemplateLiteral :not(TemplateElement:first-child)"],
                    offsetTernaryExpressions: false,
                    assignmentOperator: "off"
                }
            ],
            "@stylistic/no-mixed-spaces-and-tabs": "warn",
            "@stylistic/no-tabs": "warn",
            "@stylistic/no-trailing-spaces": "warn",
            "@stylistic/no-multiple-empty-lines": ["warn", { max: 1, maxBOF: 0, maxEOF: 0 }],
            "@stylistic/padded-blocks": ["warn", { blocks: "never", switches: "never", classes: "never" }],
            "@stylistic/indent-binary-ops": ["warn", 4],
            "@stylistic/eol-last": "warn",
            /* ====[ END INDENTATION AND WHITESPACE ] ======================= */

            /* ====[ LINE BREAKS ] ========================================== */
            "@stylistic/dot-location": ["warn", "property"],
            "@stylistic/object-curly-newline": ["warn", { multiline: true, consistent: true }],
            "@stylistic/object-property-newline": ["warn", { allowAllPropertiesOnSameLine: true }],
            "@stylistic/function-call-argument-newline": ["warn", "consistent"],
            "@stylistic/function-paren-newline": ["warn", "multiline-arguments"],
            "@stylistic/array-bracket-newline": ["warn", "consistent"],
            "@stylistic/operator-linebreak": [
                "warn",
                "before",
                {
                    overrides: {
                        "=": "after",
                        "+=": "after",
                        "-=": "after",
                        "*=": "after",
                        "/=": "after",
                        "%=": "after",
                        "**=": "after",
                        "<<=": "after",
                        ">>=": "after",
                        ">>>=": "after",
                        "&=": "after",
                        "|=": "after",
                        "^=": "after",
                        "&&=": "after",
                        "||=": "after",
                        "??=": "after"
                    }
                }
            ],
            "@stylistic/max-statements-per-line": ["warn", { max: 1 }],
            "@stylistic/exp-list-style": [
                "warn",
                { overrides: { "()": "off", "<>": "off", ImportAttributes: "off", TSEnumBody: "off" } }
            ],
            /* ====[ END LINE BREAKS ] ====================================== */

            /* ====[ COMMAS ] =============================================== */
            "@stylistic/comma-dangle": [
                "warn",
                {
                    arrays: "never",
                    objects: "never",
                    imports: "never",
                    exports: "never",
                    functions: "never",
                    generics: "ignore",
                    importAttributes: "ignore",
                    dynamicImports: "ignore"
                }
            ],
            "@stylistic/comma-spacing": ["warn", { before: false, after: true }],
            "@stylistic/comma-style": [
                "warn",
                "last",
                {
                    exceptions: {
                        ArrayPattern: true,
                        ArrowFunctionExpression: true,
                        CallExpression: true,
                        FunctionDeclaration: true,
                        FunctionExpression: true,
                        ImportDeclaration: true,
                        ObjectPattern: true,
                        NewExpression: true,
                        SequenceExpression: true,
                        ExportNamedDeclaration: true,
                        ExportAllDeclaration: true,
                        ImportExpression: true,
                        ClassDeclaration: true,
                        ClassExpression: true
                    }
                }
            ],
            /* ====[ END COMMAS ] =========================================== */

            /* ====[ QUOTES AND SEMICOLONS ] ================================ */
            "@stylistic/quotes": ["warn", "double", { avoidEscape: true, allowTemplateLiterals: "always" }],
            "@stylistic/semi": ["warn", "always"],
            "@stylistic/no-extra-semi": "warn",
            "@stylistic/semi-spacing": ["warn", { before: false, after: true }],
            /* ====[ END QUOTES AND SEMICOLONS ] ============================ */

            /* ====[ BRACES AND BLOCKS ] ==================================== */
            "unicorn/empty-brace-spaces": "warn",
            /* ====[ END BRACES AND BLOCKS ] ================================ */

            /* ====[ PARENTHESES AND OPERATORS ] ============================ */
            "@stylistic/arrow-parens": ["warn", "always"],
            "@stylistic/new-parens": "warn",
            "@stylistic/wrap-iife": ["warn", "any", { functionPrototypeMethods: true }],
            /* ====[ END PARENTHESES AND OPERATORS ] ======================== */

            /* ====[ TYPESCRIPT ] =========================================== */
            "@stylistic/member-delimiter-style": [
                "warn",
                {
                    multiline: { delimiter: "semi", requireLast: true },
                    singleline: { delimiter: "semi", requireLast: false }
                }
            ],
            "@stylistic/type-annotation-spacing": [
                "warn",
                { before: false, after: true, overrides: { arrow: "ignore" } }
            ],
            "@stylistic/type-generic-spacing": "warn",
            "@stylistic/type-named-tuple-spacing": "warn",
            /* ====[ END TYPESCRIPT ] ======================================= */

            /* ====[ JSX ] ================================================== */
            "@stylistic/jsx-quotes": ["warn", "prefer-double"],
            "@stylistic/jsx-closing-bracket-location": ["warn", "line-aligned"],
            "@stylistic/jsx-closing-tag-location": ["warn", "line-aligned"],
            "@stylistic/jsx-curly-spacing": ["warn", { when: "never", children: true }],
            "@stylistic/jsx-equals-spacing": ["warn", "never"],
            "@stylistic/jsx-first-prop-new-line": ["warn", "multiline-multiprop"],
            "@stylistic/jsx-indent-props": ["warn", 4],
            "@stylistic/jsx-max-props-per-line": ["warn", { maximum: 1, when: "multiline" }],
            "@stylistic/jsx-tag-spacing": [
                "warn",
                { closingSlash: "never", beforeSelfClosing: "always", afterOpening: "never", beforeClosing: "never" }
            ],
            "@stylistic/jsx-wrap-multilines": [
                "warn",
                {
                    declaration: "parens-new-line",
                    assignment: "parens-new-line",
                    return: "parens-new-line",
                    arrow: "parens-new-line",
                    condition: "parens-new-line",
                    logical: "parens-new-line",
                    prop: "ignore"
                }
            ]
            /* ====[ END JSX ] ============================================== */
        }
    }
]);
