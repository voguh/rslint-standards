import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import test from "node:test";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const { rules } = require("@voguh/standards-common");

const { cases, withoutPositive } = require("./cases.js");

const fixturesDir = new URL("./fixtures/", import.meta.url);

const canonicalRules = [
    ...new Set(
        Object.values(rules).flatMap((group) => {
            return Object.entries(group)
                .filter(([, value]) => (Array.isArray(value) ? value[0] : value) !== "off")
                .map(([rule]) => rule);
        })
    )
];

function toFixture(item) {
    const path = fileURLToPath(new URL(item.fixture, fixturesDir));
    return { fixture: item.fixture, path: path, code: item.code ?? readFileSync(path, "utf8") };
}

function expectedEntries(item) {
    return Object.entries(item.expected).flatMap(([rule, lines]) => lines.map((line) => ({ line: line, rule: rule })));
}

function entryKey(entry) {
    return `${entry.line}: ${entry.rule}`;
}

const maxFixPasses = 10;
const levels = ["error", "warn", "info", "limitation"];

function isFix(divergence) {
    return divergence.kind === "fix";
}

/**
 * `adapter`: `{ lint(fixtures), fix(fixture), activeRules(), canonicalName(rule), divergences }`
 *
 * - `fixtures`: `{ fixture, path, code }[]`, `path` absolute;
 * - `lint` returns `{ [fixture]: { line, rule }[] }` with the linter's own rule ids;
 * - `fix` returns the source of one fixture after one fix pass; the suite repeats it until the source stops changing;
 * - `activeRules` returns the linter's own ids of the rules it has enabled;
 * - `divergences`: `{ rule, case?, kind?, level, reason }[]`, canonical rule names. `kind` is `"report"` (default) for
 *   a rule that does not report like the reference, `"fix"` for a rule whose fix output differs from the reference.
 *   `level` is `"error"` (wrong report or a fix that changes behavior), `"warn"` (small difference, such as the
 *   reported line), `"info"` (reports right; the fix is missing or formats differently) or `"limitation"` (nothing to
 *   do on our side).
 */
export async function runSuite(adapter) {
    const fixtures = cases.map(toFixture);
    const reports = await adapter.lint(fixtures);
    const reportDivergences = adapter.divergences.filter((d) => !isFix(d));
    const fixDivergences = adapter.divergences.filter(isFix);

    function covered(item, entry) {
        return reportDivergences.some((d) => d.rule === entry.rule && (!d.case || d.case === item.fixture));
    }

    function fixDiverges(item) {
        return fixDivergences.some((d) => d.rule === item.rule && (!d.case || d.case === item.fixture));
    }

    async function stabilize(item) {
        let current = toFixture(item);
        for (let pass = 0; pass < maxFixPasses; pass++) {
            const next = await adapter.fix(current);
            if (next === current.code) {
                break;
            }
            current = { ...current, code: next };
        }

        return current.code;
    }

    const fixCases = cases.filter((entry) => entry.fix !== undefined);
    const fixResults = new Map(
        await Promise.all(fixCases.map(async (item) => [item.fixture, await stabilize(item)]))
    );

    const diffs = new Map(
        cases.map((item) => {
            const actual = reports[item.fixture]
                .map((report) => ({ line: report.line, rule: adapter.canonicalName(report.rule) }))
                .filter((entry) => !item.rule || entry.rule === item.rule);
            const expected = expectedEntries(item);
            const actualKeys = new Set(actual.map(entryKey));
            const expectedKeys = new Set(expected.map(entryKey));

            return [
                item.fixture,
                [
                    ...expected.filter((entry) => !actualKeys.has(entryKey(entry))).map((entry) => ({
                        ...entry,
                        text: `missing ${entryKey(entry)}`
                    })),
                    ...actual.filter((entry) => !expectedKeys.has(entryKey(entry))).map((entry) => ({
                        ...entry,
                        text: `unexpected ${entryKey(entry)}`
                    }))
                ]
            ];
        })
    );

    for (const item of cases) {
        test(item.fixture, () => {
            const leftover = diffs.get(item.fixture).filter((entry) => !covered(item, entry));
            assert.deepEqual(leftover.map((entry) => entry.text), []);
        });
    }

    for (const item of fixCases) {
        test(`${item.fixture} fix`, () => {
            if (fixDiverges(item)) {
                assert.notEqual(fixResults.get(item.fixture), item.fix);
            } else {
                assert.equal(fixResults.get(item.fixture), item.fix);
            }
        });
    }

    test("every canonical rule is active or diverges", () => {
        const active = new Set(adapter.activeRules().map((rule) => adapter.canonicalName(rule)));
        assert.deepEqual(
            canonicalRules.filter((rule) => !active.has(rule) && !reportDivergences.some((d) => d.rule === rule)),
            []
        );
    });

    test("every canonical rule has a positive case", () => {
        const positive = new Set(cases.flatMap((item) => Object.keys(item.expected)));
        assert.deepEqual(
            canonicalRules.filter((rule) => !positive.has(rule) && !(rule in withoutPositive)),
            []
        );
        assert.deepEqual(
            Object.keys(withoutPositive).filter((rule) => positive.has(rule) || !canonicalRules.includes(rule)),
            []
        );
    });

    test("divergences cite canonical rules", () => {
        assert.deepEqual(
            adapter.divergences.filter((d) => !canonicalRules.includes(d.rule)).map((d) => d.rule),
            []
        );
    });

    test("divergences have a level", () => {
        assert.deepEqual(adapter.divergences.filter((d) => !levels.includes(d.level)).map((d) => d.rule), []);
    });

    test("divergences are current", () => {
        const active = new Set(adapter.activeRules().map((rule) => adapter.canonicalName(rule)));
        const stale = adapter.divergences.filter((d) => {
            const items = cases.filter((item) => !d.case || item.fixture === d.case);
            if (isFix(d)) {
                const fixItems = items.filter((item) => item.rule === d.rule && item.fix !== undefined);

                return !d.reason || fixItems.length === 0
                    || fixItems.every((item) => fixResults.get(item.fixture) === item.fix);
            }
            const failing = items.some((item) => diffs.get(item.fixture).some((entry) => entry.rule === d.rule));

            return !d.reason || (d.case && items.length === 0) || (active.has(d.rule) && !failing);
        });
        assert.deepEqual(stale, []);
    });
}
