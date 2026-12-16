export function braceOk(cond) {
    if (cond) {
        return 1;
    } else {
        return 2;
    }
}
export function braceSingleLineBad(cond) {
    if (cond) { return 1; }
    return 2;
}
export function braceEmptyOk() {}
export const braceEmptyArrowOk = () => {};
export function braceElseBad(cond) {
    if (cond) {
        return 1;
    }
    else {
        return 2;
    }
}
export function braceOpenBad(cond)
{
    return cond;
}

export const arrowParensOk = (a) => a;
export const arrowParensBad = a => a;

export const newOk = new Map();
export const newBad = new Map;

export const extraParensOk = (1 + 2) * 3;
export const extraParensValueOk = ((1));
export const extraParensFunctionBad = ((function () {
    return 1;
}));

export const iifeInsideOk = (function () {
    return 1;
}());
export const iifeOutsideOk = (function () {
    return 1;
})();
export const iifeCallBad = function () {
    return this;
}.call({});
export const iifeCallWrappedBad = (function () {
    return this;
}).call({});

export const mixedOk = (1 < 2) && (2 < 3);
export const mixedSamePrecedenceOk = 1 < 2 > 0;
export const mixedLogicalBad = true && false || true;
export const mixedComparisonBad = 1 < 2 === true;
export const mixedOtherGroupsOk = 1 < 2 && 2 < 3;
export const mixedArithmeticOk = 1 + 2 * 3;

export const floatOk = 0.5;
export const floatLeadingBad = .5;
export const floatTrailingBad = 5.;
