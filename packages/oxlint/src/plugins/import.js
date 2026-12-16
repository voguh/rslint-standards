const { parse } = require("@babel/parser");

/* oxlint does not expose `languageOptions.parser`, which ExportMap needs to read the other files */
const parser = {
    parse(code, { filePath }) {
        const typescript = /\.[cm]?tsx?$/.test(filePath);
        const jsx = !/\.[cm]?ts$/.test(filePath);

        const { program, comments } = parse(code, {
            sourceType: "module",
            plugins: ["estree", "decorators", ...(typescript ? ["typescript"] : []), ...(jsx ? ["jsx"] : [])]
        });

        return { ...program, comments };
    }
};

const javascript = [".mjs", ".js", ".cjs", ".jsx"];
const typescript = [...javascript, ".ts", ".tsx", ".d.ts"];

/* `extends` drops `settings`, so these defaults live here; the consumer's `settings` win */
function resolving(rule, languageOptions) {
    return {
        ...rule,
        create(context) {
            const extensions = /\.[cm]?tsx?$/.test(context.filename) ? typescript : javascript;
            const settings = {
                "import/extensions": extensions,
                "import/resolver": { node: { extensions: [...extensions, ".json"] } },
                ...context.settings
            };

            return rule.create(Object.create(context, {
                settings: { value: settings },
                languageOptions: { value: { ...context.languageOptions, ...languageOptions } }
            }));
        }
    };
}

module.exports = {
    rules: {
        export: resolving(require("eslint-plugin-import/lib/rules/export"), { parser }),
        "newline-after-import": require("eslint-plugin-import/lib/rules/newline-after-import"),
        "no-absolute-path": require("eslint-plugin-import/lib/rules/no-absolute-path"),
        "no-duplicates": resolving(require("eslint-plugin-import/lib/rules/no-duplicates")),
        "no-useless-path-segments": resolving(require("eslint-plugin-import/lib/rules/no-useless-path-segments"))
    }
};
