let { x, y } = { x: 1, y: 2 };
y = 3;
export { x, y };

let { p, q } = { p: 1, q: 2 };
export { p, q };

let single;
single = 1;
export { single };

export const ignoredArg = (a, _b) => a;
export const unusedArg = (a, b) => a;
const _unusedPrefixed = 1;
const unusedPlain = 2;
try {
    console.log(1);
} catch (error) {}

export const beforeClass = new Late();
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
x + 1;
x ? 1 : 2;
