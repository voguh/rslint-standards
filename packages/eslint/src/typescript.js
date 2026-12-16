const { files, rules } = require("@voguh/standards-common");
const tseslint = require("typescript-eslint");

const extensions = [".mjs", ".js", ".cjs", ".jsx", ".ts", ".tsx", ".d.ts"];

module.exports = [
    {
        name: "voguh/typescript",
        files: files.typescript,
        languageOptions: { parser: tseslint.parser },
        settings: {
            "import/extensions": extensions,
            "import/resolver": { node: { extensions: [...extensions, ".json"] } }
        },
        plugins: { "@typescript-eslint": tseslint.plugin },
        rules: rules.typescript
    }
];
