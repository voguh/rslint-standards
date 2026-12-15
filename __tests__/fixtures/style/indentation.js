const items = [1, 2];
const cond = items.length > 1;

export function indentOk() {
    return 1;
}
export function indentTwoBad() {
  return 1; // expect: @stylistic/indent
}
export function indentEightBad() {
        return 1; // expect: @stylistic/indent
}

export function switchOk(value) {
    switch (value) {
        case 1:
            return "a";
        default:
            return "b";
    }
}
export function switchCaseBad(value) {
    switch (value) {
    case 1: // expect: @stylistic/indent
            return "a";
    default: // expect: @stylistic/indent
            return "b";
    }
}
export function switchBodyBad(value) {
    switch (value) {
        case 1:
        return "a"; // expect: @stylistic/indent
        default:
            return "b";
    }
}

export const chainOk = items
    .map((item) => item)
    .filter(Boolean);
export const chainBad = items
.map((item) => item) // expect: @stylistic/indent
    .filter(Boolean);
export const chainDeepBad = items
        .map((item) => item) // expect: @stylistic/indent
    .filter(Boolean);

export const ternaryOk = cond
    ? 1
    : 2;
export const ternaryBad = cond
? 1 // expect: @stylistic/indent
    : 2;
export const ternaryNestedOk = cond // expect: no-nested-ternary
    ? 1
    : cond
        ? 2
        : 3;
export const ternaryNestedBad = cond // expect: no-nested-ternary
    ? 1
    : cond
    ? 2 // expect: @stylistic/indent
        : 3;
export const ternaryCallOk = Math.max(
    1,
    cond
        ? 2
        : 3
);

export const objectOk = {
    a: 1,
    b: [
        1,
        2
    ]
};
export const objectBad = {
  a: 1, // expect: @stylistic/indent
    b: 2
};
export const callOk = Math.max(
    1,
    2
);
export const callBad = Math.max(
  1, // expect: @stylistic/indent
    2
);
export const iifeOk = (function () {
    return 1;
}());
export const templateOk = `
a
    ${items.map((item) => `
 ${item}`)}
`;
export const templateInterpolationOk = `a ${
  items.length
        } b`;
export const listTemplateOk = [
    "a",
    `b ${items.length}`,
    "c"
];
export const listTemplateBad = [
    "a",
  `b ${items.length}`, // expect: @stylistic/indent
        "c" // expect: @stylistic/indent
];
export const memberOk = Math
    .max(1, 2);
export const memberBad = Math
        .max(1, 2); // expect: @stylistic/indent
