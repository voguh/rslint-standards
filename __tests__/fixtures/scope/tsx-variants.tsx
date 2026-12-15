export function A(p: { c: string }) { // expect: @typescript-eslint/explicit-function-return-type
    return <i>{p.c}</i>;
}
export function Arrow(): JSX.Element {
    return <span />;
}

const unused = 1; // expect: @typescript-eslint/no-unused-vars
let counter = 1; // expect: prefer-const
export const doubled = counter * 2;
export const undef = missingGlobal;
