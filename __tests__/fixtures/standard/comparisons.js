export function comparisons(value, list) {
    const eq = value === 1;
    const nullEq = value == null; // allowed by `null: ignore`
    const neq = value != 1;
    const yodaOk = value === 1;
    const yodaBad = 1 < value;
    const negZero = value === -0;
    const self = value === value;
    const nan = list.indexOf(NaN);
    const nanOk = Number.isNaN(value);
    switch (value) {
        case NaN:
            return 1;
        default:
            return [eq, nullEq, neq, yodaOk, yodaBad, negZero, self, nan, nanOk];
    }
}

export const typeofOk = typeof comparisons === "function";
export const typeofComparedToTypeof = typeof comparisons === typeof typeofOk;
export const typeofSwapped = "undefined" === typeof comparisons;
export const negation = !typeofOk in comparisons;
export const negationOk = !(typeofOk in comparisons);
export const negationOrdering = !typeofOk < 1;
