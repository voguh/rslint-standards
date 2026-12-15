const { defineConfig, globals } = require("@rslint/core");

module.exports = defineConfig([
    /* ====[ JEST ] ========================================================= */
    {
        name: "voguh/jest",
        files: ["**/*.{test,spec}.{js,cjs,mjs,jsx,ts,tsx}", "**/__tests__/**/*.{js,cjs,mjs,jsx,ts,tsx}"],
        languageOptions: {
            globals: {
                ...globals.jest
            }
        },
        plugins: ["jest"],
        rules: {
            "jest/expect-expect": "warn",
            "jest/no-alias-methods": "error",
            "jest/no-commented-out-tests": "warn",
            "jest/no-conditional-expect": "error",
            "jest/no-deprecated-functions": "error",
            "jest/no-disabled-tests": "warn",
            "jest/no-done-callback": "error",
            "jest/no-export": "error",
            "jest/no-focused-tests": "error",
            "jest/no-identical-title": "warn",
            "jest/no-interpolation-in-snapshots": "error",
            "jest/no-jasmine-globals": "error",
            "jest/no-mocks-import": "error",
            "jest/no-standalone-expect": "error",
            "jest/no-test-prefixes": "warn",
            "jest/valid-describe-callback": "error",
            "jest/valid-expect": "error",
            "jest/valid-expect-in-promise": "error",
            "jest/valid-title": "error"
        }
    }
]);
