let { x, y } = { x: 1, y: 2 };
y = 3;
export { x, y };

let { p, q } = { p: 1, q: 2 }; // expect: prefer-const
export { p, q };

let single;
single = 1; // expect: prefer-const
export { single };

export const ignoredArg = (a, _b) => a; // expect: func-style
export const unusedArg = (a, b) => a; // expect: no-unused-vars, func-style
const _unusedPrefixed = 1;
const unusedPlain = 2; // expect: no-unused-vars
try {
    console.log(1);
} catch (error) {} // expect: no-empty, no-unused-vars

export const beforeClass = new Late(); // expect: no-use-before-define
class Late {}
export const afterFn = fnLater();
function fnLater() {
    return 1;
}
export { Late };

export const noReturnArrayCb = [1].map((n) => {
    if (n) {
        return n;
    }
});
export const shorthandOff = { n: noReturnArrayCb };

export class EmptyCtor {
    constructor() {}
}

function tag(s) {
    return s;
}
function sideEffect() {}
tag`a`;
sideEffect() ? sideEffect() : sideEffect();
sideEffect && sideEffect();
x + 1; // expect: no-unused-expressions
x ? 1 : 2; // expect: no-unused-expressions
