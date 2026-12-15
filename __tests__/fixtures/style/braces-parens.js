export function braceOk(cond) {
    if (cond) {
        return 1;
    } else {
        return 2;
    }
}
export function braceSingleLineBad(cond) {
    if (cond) { return 1; } // expect: @stylistic/brace-style, @stylistic/max-statements-per-line
    return 2;
}
export function braceEmptyOk() {}
export const braceEmptyArrowOk = () => {}; // expect: func-style
export function braceElseBad(cond) {
    if (cond) {
        return 1;
    } // expect: @stylistic/brace-style
    else {
        return 2;
    }
}
export function braceOpenBad(cond)
{ // expect: @stylistic/brace-style
    return cond;
}

export const arrowParensOk = (a) => a; // expect: func-style
export const arrowParensBad = a => a; // expect: @stylistic/arrow-parens, func-style

export const newOk = new Map();
export const newBad = new Map; // expect: @stylistic/new-parens

export const extraParensOk = (1 + 2) * 3;
export const extraParensValueOk = ((1));
export const extraParensFunctionBad = ((function () { // expect: @stylistic/no-extra-parens, func-style
    return 1;
}));

export const iifeInsideOk = (function () {
    return 1;
}());
export const iifeOutsideOk = (function () {
    return 1;
})();
export const iifeCallBad = function () { // expect: @stylistic/wrap-iife
    return this;
}.call({});
export const iifeCallWrappedBad = (function () { // expect: @stylistic/no-extra-parens
    return this;
}).call({});

export const mixedOk = (1 < 2) && (2 < 3);
export const mixedSamePrecedenceOk = 1 < 2 > 0;
export const mixedLogicalBad = true && false || true; // expect: @stylistic/no-mixed-operators
export const mixedComparisonBad = 1 < 2 === true; // expect: @stylistic/no-mixed-operators
export const mixedOtherGroupsOk = 1 < 2 && 2 < 3;
export const mixedArithmeticOk = 1 + 2 * 3;

export const floatOk = 0.5;
export const floatLeadingBad = .5; // expect: @stylistic/no-floating-decimal
export const floatTrailingBad = 5.; // expect: @stylistic/no-floating-decimal, unicorn/no-zero-fractions
