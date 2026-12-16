import standards from "@voguh/oxlint-standards";
import standardsFormatter from "@voguh/oxlint-standards/formatter";
import standardsJest from "@voguh/oxlint-standards/jest";
import standardsReact from "@voguh/oxlint-standards/react";
import standardsTypescript from "@voguh/oxlint-standards/typescript";
import { files } from "@voguh/standards-common";
import { defineConfig } from "oxlint";

export default defineConfig({
    extends: [standards, standardsTypescript, standardsReact, standardsFormatter, standardsJest],
    settings: { react: { version: "19" } },
    rules: {
        "eslint/curly": "off",
        "eslint/no-lonely-if": "off",
        "react-js/jsx-fragments": "off",
        "@stylistic/indent": "off"
    },
    overrides: [
        { files: files.typescript, rules: { "typescript/no-namespace": "off", "typescript-js/no-unused-vars": "off" } },
        { files: files.jest, rules: { "jest/no-disabled-tests": "off" } }
    ]
});
