const stylistic = require("@voguh/standards-common/plugins/stylistic");

const skipped = new Set(["parent", "loc", "range", "tokens", "comments"]);

function nodeAt(node, index) {
    for (const [key, value] of Object.entries(node)) {
        if (skipped.has(key)) {
            continue;
        }
        for (const child of Array.isArray(value) ? value : [value]) {
            if (typeof child?.type === "string" && child.range[0] <= index && index < child.range[1]) {
                return nodeAt(child, index);
            }
        }
    }

    return node;
}

/* oxlint 1.97 throws in `getNodeByRangeIndex` for a position inside a TS `namespace` or `declare` block */
function guarded(rule) {
    return {
        ...rule,
        create(context) {
            const { sourceCode } = context;
            const safe = Object.create(sourceCode, {
                getNodeByRangeIndex: {
                    value(index) {
                        try {
                            return sourceCode.getNodeByRangeIndex(index);
                        } catch {
                            return nodeAt(sourceCode.ast, index);
                        }
                    }
                }
            });

            return rule.create(Object.create(context, { sourceCode: { value: safe } }));
        }
    };
}

module.exports = {
    ...stylistic,
    rules: Object.fromEntries(Object.entries(stylistic.rules).map(([name, rule]) => [name, guarded(rule)]))
};
