let { x, y } = { x: 1, y: 2 };
y = 3;
export { x, y };

let { p, q } = { p: 1, q: 2 };
export { p, q };

export const ignoredArg = (a: number, _b: number): number => a;
export const unusedArg = (a: number, b: number): number => a;
const _unusedPrefixed = 1;
const unusedPlain = 2;
try {
    console.log(1);
} catch (error) {}

export const beforeClass = new Late();
class Late {}
export const afterFn = fnLater();
function fnLater(): number {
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

function tag(s: TemplateStringsArray): TemplateStringsArray {
    return s;
}
function sideEffect(): void {}
tag`a`;
sideEffect() ? sideEffect() : sideEffect();
sideEffect && sideEffect();
x + 1;
x ? 1 : 2;

export const getter = {
    get a(): number {
        return 1;
    }
};
export const noGetterReturn = { get a() {} };
export class NoSetterReturn {
    public get a(): number {
        return 1;
    }

    public set a(v: number) {
        return v;
    }
}
