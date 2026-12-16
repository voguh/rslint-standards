import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import eslint from "../packages/eslint/__tests__/divergences.js";
import oxlint from "../packages/oxlint/__tests__/divergences.js";
import rslint from "../packages/rslint/__tests__/divergences.js";

const output = fileURLToPath(new URL("../docs/parity.md", import.meta.url));
const linters = { eslint, oxlint, rslint };
const severity = ["error", "limitation", "warn", "info"];

function worst(divergences) {
    return divergences.toSorted((a, b) => {
        return severity.indexOf(a.level) - severity.indexOf(b.level) || (a.kind === "fix") - (b.kind === "fix");
    })[0];
}

function cell(divergences) {
    if (divergences.length === 0) {
        return "ok";
    }

    const { level, kind } = worst(divergences);

    return kind === "fix" ? `${level} (fix)` : level;
}

function reasons(divergences) {
    const lines = divergences
        .toSorted((a, b) => severity.indexOf(a.level) - severity.indexOf(b.level))
        .map(({ level, kind, reason }) => `${level}${kind === "fix" ? ", fix" : ""}: ${reason}`);

    return [...new Set(lines)];
}

function table(rows) {
    const widths = rows[0].map((_, index) => Math.max(...rows.map((row) => row[index].length)));
    function line(row) {
        return `| ${row.map((text, index) => text.padEnd(widths[index])).join(" | ")} |`;
    }

    return [
        line(rows[0]),
        `| ${widths.map((width) => "-".repeat(width)).join(" | ")} |`,
        ...rows.slice(1).map(line)
    ];
}

function render() {
    const names = Object.keys(linters);
    const rules = [...new Set(Object.values(linters).flat().map(({ rule }) => rule))].toSorted();

    function of(linter, rule) {
        return linters[linter].filter((divergence) => divergence.rule === rule);
    }

    const rows = [
        ["Regra", ...names],
        ...rules.map((rule) => [`\`${rule}\``, ...names.map((linter) => cell(of(linter, rule)))])
    ];
    const details = rules.flatMap((rule) => [
        `### \`${rule}\``,
        "",
        ...names.flatMap((linter) => reasons(of(linter, rule)).map((text) => `- ${linter}, ${text}`)),
        ""
    ]);

    const lines = [
        "# Paridade",
        "",
        "Gerado por `pnpm parity`.",
        "",
        ...table(rows),
        "",
        "- `error`: não reporta, reporta o que não devia ou a correção muda o comportamento",
        "- `warn`: reporta com diferença pequena, como a linha",
        "- `info`: reporta certo; a correção não existe ou formata diferente",
        "- `limitation`: depende do linter, sem solução nos pacotes",
        "- `(fix)`: a divergência é só na correção automática",
        "",
        "## Motivos",
        "",
        ...details
    ];

    return `${lines.join("\n").trimEnd()}\n`;
}

const expected = render();

if (process.argv.includes("--check")) {
    if (readFileSync(output, "utf8") !== expected) {
        console.error("docs/parity.md desatualizado: rode `pnpm parity`");
        process.exit(1);
    }
} else {
    writeFileSync(output, expected);
}
