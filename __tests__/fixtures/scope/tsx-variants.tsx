export function A(p: { c: string }) {
    return <i>{p.c}</i>;
}
export function Arrow(): JSX.Element {
    return <span />;
}

const unused = 1;
let counter = 1;
export const doubled = counter * 2;
export const undef = missingGlobal;
