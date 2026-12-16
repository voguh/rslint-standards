import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test, { after } from "node:test";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

import standards from "@voguh/oxlint-standards";
import standardsFormatter from "@voguh/oxlint-standards/formatter";
import standardsJest from "@voguh/oxlint-standards/jest";
import standardsReact from "@voguh/oxlint-standards/react";
import standardsTypescript from "@voguh/oxlint-standards/typescript";

import { runSuite } from "../../../__tests__/suite.mjs";
import divergences from "./divergences.js";

const require = createRequire(import.meta.url);
const { rules } = require("@voguh/standards-common");

const exec = promisify(execFile);
const oxlintBin = fileURLToPath(new URL("../node_modules/oxlint/bin/oxlint", import.meta.url));
const fixturesRoot = fileURLToPath(new URL("../../../__tests__/fixtures", import.meta.url));
const configFile = fileURLToPath(new URL("./oxlint.config.ts", import.meta.url));

const workDirs = [];

after(() => Promise.all(workDirs.map((dir) => rm(dir, { recursive: true, force: true }))));

let running = Promise.resolve();

function oxlint(config, items, ...flags) {
    const result = running.then(() => run(config, items, flags));
    running = result.catch(() => undefined);

    return result;
}

async function run(config, items, flags) {
    const cwd = await mkdtemp(join(tmpdir(), "oxlint-standards-"));
    workDirs.push(cwd);
    await Promise.all(items.map(async ({ fixture, code }) => {
        await mkdir(dirname(join(cwd, fixture)), { recursive: true });
        await writeFile(join(cwd, fixture), code.replaceAll(fixturesRoot, cwd));
    }));

    const args = [oxlintBin, "-c", config, "--disable-nested-config", "--threads", "2", "-f", "json", ...flags, "."];
    const { stdout } = await exec(process.execPath, args, { cwd, maxBuffer: 1 << 28 }).catch((error) => error);
    try {
        return { cwd: cwd, diagnostics: JSON.parse(stdout).diagnostics };
    } catch {
        throw new Error(`oxlint did not produce a report: ${stdout}`);
    }
}

const oxlintPlugins = {
    "": ["eslint", "eslint-js"],
    unicorn: ["unicorn", "unicorn-js"],
    import: ["import", "import-js"],
    node: ["node", "node-js"],
    promise: ["promise"],
    "@typescript-eslint": ["typescript", "typescript-js"],
    react: ["react", "react-js"],
    "react-hooks": ["react-hooks"],
    jest: ["jest", "jest-js"],
    "@stylistic": ["@stylistic"],
    "import-helpers": ["import-helpers"]
};

const canonicalPlugins = Object.fromEntries(
    Object.entries(oxlintPlugins).flatMap(([canonical, names]) => names.map((name) => [name, canonical]))
);

const canonicalRenames = {
    "react/rules-of-hooks": "react-hooks/rules-of-hooks",
    "unicorn/no-array-for-each": "unicorn/no-for-each"
};

const typescriptPrefix = "@typescript-eslint/";
const replacedByTypescript = new Set(
    Object.keys(rules.typescript).filter((name) => {
        return name.startsWith(typescriptPrefix) && name.slice(typescriptPrefix.length) in rules.typescript;
    }).map((name) => name.slice(typescriptPrefix.length))
);
const typescriptFile = /\.tsx?$/;

function ownId(key, fixture) {
    const [plugin, rule] = [key.slice(0, key.lastIndexOf("/")), key.slice(key.lastIndexOf("/") + 1)];
    const core = oxlintPlugins[""].includes(plugin);

    return core && replacedByTypescript.has(rule) && typescriptFile.test(fixture) ? `typescript/${rule}` : key;
}

function isOff(value) {
    return (Array.isArray(value) ? value[0] : value) === "off";
}

function activeRules(config) {
    const ts = config === standardsTypescript;
    const tables = [config.rules, ...(config.overrides ?? []).map((override) => override.rules)];

    return tables.flatMap((table) => Object.entries(table ?? {}))
        .filter(([, value]) => !isOff(value))
        .map(([key]) => ownId(key, ts ? "x.ts" : "x.js"));
}

const parserRejects = new Set([
    "no-dupe-args",
    "no-delete-var",
    "no-with",
    "@typescript-eslint/no-dupe-class-members"
]);

const everything = [standards, standardsTypescript, standardsReact, standardsFormatter, standardsJest];

let pendingFixes = [];
let flushScheduled = false;

async function flushFixes() {
    const batch = pendingFixes;
    pendingFixes = [];
    flushScheduled = false;
    try {
        const { cwd } = await oxlint(configFile, batch.map(({ item }) => item), "--fix");
        const outputs = await Promise.all(batch.map(({ item }) => readFile(join(cwd, item.fixture), "utf8")));
        for (const [index, { resolve }] of batch.entries()) {
            resolve(outputs[index]);
        }
    } catch (error) {
        for (const { reject } of batch) {
            reject(error);
        }
    }
}

await runSuite({
    async lint(fixtures) {
        const { diagnostics } = await oxlint(configFile, fixtures);
        const expectedSyntaxErrors = new Set(
            divergences.filter(({ rule }) => parserRejects.has(rule)).map((divergence) => divergence.case)
        );
        const unexpected = diagnostics.filter((item) => !item.code && !expectedSyntaxErrors.has(item.filename));
        assert.deepEqual(unexpected.map((item) => `${item.filename}: ${item.message}`), []);

        const reports = Object.fromEntries(fixtures.map(({ fixture }) => [fixture, []]));
        for (const item of diagnostics.filter((entry) => entry.code)) {
            const [, plugin, rule] = item.code.match(/^(.+?)\((.+)\)$/);
            reports[item.filename].push({
                line: item.labels[0].span.line,
                rule: ownId(`${plugin}/${rule}`, item.filename)
            });
        }

        return reports;
    },
    fix({ fixture, code }) {
        return new Promise((resolve, reject) => {
            pendingFixes.push({ item: { fixture, code }, resolve, reject });
            if (!flushScheduled) {
                flushScheduled = true;
                setImmediate(flushFixes);
            }
        });
    },
    activeRules() {
        return everything.flatMap(activeRules);
    },
    canonicalName(id) {
        const slash = id.lastIndexOf("/");
        const plugin = id.slice(0, slash);
        const rule = id.slice(slash + 1);
        if (plugin === "typescript" && replacedByTypescript.has(rule)) {
            return `${typescriptPrefix}${rule}`;
        }
        const name = `${canonicalPlugins[plugin]}/${rule}`.replace(/^\//, "");

        return canonicalRenames[name] ?? name;
    },
    divergences
});

async function reported(config, items) {
    const { diagnostics } = await oxlint(fileURLToPath(new URL(config, import.meta.url)), items);

    return diagnostics.map((item) => `${item.filename}: ${item.code}`).sort();
}

const unformatted = "export  const a = {b:1,\n  c:2};;\nexport function f(){\n}\n";
const layout = [{ fixture: "style.js", code: unformatted }];

test("import rules load the consumer's resolvers by path and by name", async () => {
    const importPlugin = standards.jsPlugins.find(({ name }) => name === "import-js");
    const resolver = 'const { join } = require("node:path");\n'
        + "module.exports = { interfaceVersion: 2, resolve(source) {\n"
        + '    const found = ["alias", "./real"].includes(source);\n'
        + '    return found ? { found, path: join(__dirname, "real.js") } : { found };\n} };\n';
    const items = [
        { fixture: "resolver-by-path.cjs", code: resolver },
        { fixture: "node_modules/eslint-import-resolver-by-name/index.js", code: resolver },
        { fixture: "real.js", code: "export const a = 1;\n" },
        { fixture: "a.js", code: 'import { a } from "./real";\nimport { a as b } from "alias";\nexport { a, b };\n' }
    ];
    function configFor(resolvers) {
        return {
            fixture: "oxlint.json",
            code: JSON.stringify({
                categories: { correctness: "off" },
                jsPlugins: [importPlugin],
                settings: { "import/resolver": resolvers },
                rules: { "import-js/no-duplicates": "error" }
            })
        };
    }
    const counts = [];
    for (const resolvers of [{ "./resolver-by-path.cjs": {} }, { "by-name": {} }, { node: {} }]) {
        const { diagnostics } = await oxlint("oxlint.json", [...items, configFor(resolvers)]);
        counts.push(diagnostics.filter(({ filename }) => filename === "a.js").length);
    }

    assert.deepEqual(counts, [2, 2, 0]);
});

test("principal alone keeps only the rules that coexist with a formatter", async () => {
    assert.deepEqual(await reported("./oxlint.common.config.ts", layout), []);
});

test("principal with formatter reports layout and nothing from typescript, react or jest", async () => {
    const items = [
        ...layout,
        { fixture: "types.ts", code: "export namespace N {}\n" },
        { fixture: "view.jsx", code: "export const a = <React.Fragment><b /><i /></React.Fragment>;\n" },
        { fixture: "x.spec.js", code: 'test.skip("a", () => {});\n' }
    ];
    const codes = (await reported("./oxlint.formatter.config.ts", items)).map((entry) => entry.split(": ")[1]);

    assert.ok(codes.includes("@stylistic(indent)"));
    assert.deepEqual(
        codes.filter((code) => /^(typescript|react|jest)/.test(code)),
        []
    );
});

test("consumer overrides a rule of each subpath", async () => {
    const items = [
        {
            fixture: "a.ts",
            code: "export namespace N {}\nexport function f(a: number): number {\n    const unused = 1;\n"
                + "    if (a) a++;\n    return a;\n}\n"
        },
        { fixture: "b.js", code: "if (a) {\n    f();\n} else {\n    if (b) {\n        g();\n    }\n}\n" },
        { fixture: "c.jsx", code: "export const c = <React.Fragment><b /><i /></React.Fragment>;\n" },
        { fixture: "d.js", code: "export const d = {\n  a: 1\n};\n" },
        { fixture: "e.spec.js", code: 'test.skip("a", () => {});\n' }
    ];
    const overridden = [
        "a.ts: typescript(no-namespace)",
        "a.ts: typescript-js(no-unused-vars)",
        "a.ts: eslint(curly)",
        "b.js: eslint(no-lonely-if)",
        "c.jsx: react-js(jsx-fragments)",
        "d.js: @stylistic(indent)",
        "e.spec.js: jest(no-disabled-tests)"
    ];
    const before = await reported("./oxlint.config.ts", items);
    const after = await reported("./oxlint.override.config.ts", items);

    assert.deepEqual(overridden.filter((entry) => !before.includes(entry)), []);
    assert.deepEqual(overridden.filter((entry) => after.includes(entry)), []);
});

test("bundled plugins hold exactly the rules the configs use", () => {
    const used = {};
    for (const config of everything) {
        const tables = [config.rules, ...(config.overrides ?? []).map((override) => override.rules)];
        for (const key of tables.flatMap((table) => Object.keys(table ?? {}))) {
            const [plugin, rule] = [key.slice(0, key.lastIndexOf("/")), key.slice(key.lastIndexOf("/") + 1)];
            (used[plugin] ??= new Set()).add(rule);
        }
    }

    const bundled = everything.flatMap((config) => config.jsPlugins ?? [])
        .filter(({ name }) => name.endsWith("-js") && name !== "eslint-js");
    assert.deepEqual(
        bundled.map(({ name }) => name).sort(),
        ["import-js", "jest-js", "node-js", "react-js", "typescript-js", "unicorn-js"]
    );
    for (const { name, specifier } of bundled) {
        assert.deepEqual(Object.keys(require(specifier).rules).sort(), [...used[name]].sort(), name);
    }
});

test("each subpath only resolves the plugins it uses", () => {
    function names(config) {
        return (config.jsPlugins ?? []).map(({ name }) => name).sort();
    }

    assert.deepEqual(
        names(standards),
        ["@stylistic", "eslint-js", "import-helpers", "import-js", "node-js", "unicorn-js"]
    );
    assert.deepEqual(names(standardsFormatter), ["@stylistic"]);
    assert.deepEqual(names(standardsJest), ["jest-js"]);
    assert.deepEqual(names(standardsReact), ["react-js"]);
    assert.deepEqual(names(standardsTypescript), ["eslint-js", "typescript-js"]);
});
