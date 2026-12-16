export const arrayOk = [
    1,
    2
];
export const arrayTrailingBad = [
    1,
    2,
];
export const objectOk = {
    a: 1,
    b: 2
};
export const objectTrailingBad = {
    a: 1,
    b: 2,
};
export function functionOk(
    a,
    b
) {
    return [a, b];
}
export function functionTrailingBad(
    a,
    b,
) {
    return [a, b];
}
export const callTrailingBad = functionOk(
    1,
    2,
);

export const spacingOk = [1, 2];
export const spacingBeforeBad = [1 , 2];
export const spacingAfterBad = [1,2];

export const styleLastOk = [
    1,
    2
];
export const styleFirstBad = [
    1
    , 2
];
export const styleFirstObjectBad = {
    a: 1
    , b: 2
};
export const styleFirstCallOk = functionOk(
    1
    , 2
);
