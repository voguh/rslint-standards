export function comparisons(value, list) {
    const eq = value === 1;
    const nullEq = value == null; // allowed by `null: ignore`
    const neq = value != 1; // expect: eqeqeq
    const yodaOk = value === 1;
    const yodaBad = 1 < value; // expect: yoda
    const negZero = value === -0; // expect: no-compare-neg-zero
    const self = value === value; // expect: no-self-compare
    const nan = list.indexOf(NaN); // expect: use-isnan
    const nanOk = Number.isNaN(value);
    switch (value) {
        case NaN: // expect: use-isnan
            return 1;
        default:
            return [eq, nullEq, neq, yodaOk, yodaBad, negZero, self, nan, nanOk];
    }
}

export const typeofOk = typeof comparisons === "function";
export const typeofComparedToTypeof = typeof comparisons === typeof typeofOk;
export const typeofSwapped = "undefined" === typeof comparisons; // expect: yoda
export const negation = !typeofOk in comparisons; // expect: no-unsafe-negation
export const negationOk = !(typeofOk in comparisons);
export const negationOrdering = !typeofOk < 1;
