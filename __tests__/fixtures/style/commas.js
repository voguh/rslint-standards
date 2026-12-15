export const arrayOk = [
    1,
    2
];
export const arrayTrailingBad = [
    1,
    2, // expect: @stylistic/comma-dangle
];
export const objectOk = {
    a: 1,
    b: 2
};
export const objectTrailingBad = {
    a: 1,
    b: 2, // expect: @stylistic/comma-dangle
};
export function functionOk(
    a,
    b
) {
    return [a, b];
}
export function functionTrailingBad(
    a,
    b, // expect: @stylistic/comma-dangle
) {
    return [a, b];
}
export const callTrailingBad = functionOk(
    1,
    2, // expect: @stylistic/comma-dangle
);

export const spacingOk = [1, 2];
export const spacingBeforeBad = [1 , 2]; // expect: @stylistic/comma-spacing
export const spacingAfterBad = [1,2]; // expect: @stylistic/comma-spacing

export const styleLastOk = [
    1,
    2
];
export const styleFirstBad = [
    1
    , 2 // expect: @stylistic/comma-style, @stylistic/exp-list-style
];
export const styleFirstObjectBad = {
    a: 1
    , b: 2 // expect: @stylistic/comma-style, @stylistic/exp-list-style
};
export const styleFirstCallOk = functionOk(
    1
    , 2
);
