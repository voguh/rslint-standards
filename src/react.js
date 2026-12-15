const { defineConfig, globals } = require("@rslint/core");

module.exports = defineConfig([
    /* ====[ REACT ] ======================================================== */
    {
        name: "voguh/react",
        files: ["**/*.{js,cjs,mjs,jsx,ts,tsx}"],
        languageOptions: {
            globals: {
                ...globals.browser
            }
        },
        plugins: ["react", "react-hooks"],
        rules: {
            "react/display-name": "warn",
            "react/function-component-definition": [
                "warn",
                { namedComponents: "function-declaration", unnamedComponents: "arrow-function" }
            ],
            "react/jsx-boolean-value": ["warn", "never"],
            "react/jsx-curly-brace-presence": ["warn", { props: "never", children: "never" }],
            "react/jsx-fragments": ["warn", "syntax"],
            "react/jsx-key": ["error", { checkFragmentShorthand: true, warnOnDuplicates: true }],
            "react/jsx-no-useless-fragment": "warn",
            "react/jsx-no-comment-textnodes": "error",
            "react/jsx-no-duplicate-props": "error",
            "react/jsx-no-target-blank": "error",
            "react/jsx-no-undef": "error",
            "react/jsx-uses-vars": "error",
            "react/no-children-prop": "warn",
            "react/no-danger-with-children": "error",
            "react/no-deprecated": "error",
            "react/no-direct-mutation-state": "error",
            "react/no-find-dom-node": "error",
            "react/no-is-mounted": "error",
            "react/no-render-return-value": "error",
            "react/no-string-refs": "error",
            "react/no-unescaped-entities": "warn",
            "react/no-unknown-property": "error",
            "react/require-render-return": "error",
            "react/self-closing-comp": "warn",
            "react-hooks/rules-of-hooks": "error"
        },
        settings: {
            react: {
                version: "detect"
            }
        }
    }
]);
