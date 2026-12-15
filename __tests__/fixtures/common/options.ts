let { x, y } = { x: 1, y: 2 };
y = 3;
export { x, y };

let { p, q } = { p: 1, q: 2 }; // expect: prefer-const
export { p, q };

export const ignoredArg = (a: number, _b: number): number => a; // expect: func-style
export const unusedArg = (a: number, b: number): number => a; // expect: @typescript-eslint/no-unused-vars, func-style
const _unusedPrefixed = 1;
const unusedPlain = 2; // expect: @typescript-eslint/no-unused-vars
try {
    console.log(1);
} catch (error) {} // expect: @typescript-eslint/no-unused-vars, no-empty

export const beforeClass = new Late(); // expect: @typescript-eslint/no-use-before-define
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
x + 1; // expect: @typescript-eslint/no-unused-expressions
x ? 1 : 2; // expect: @typescript-eslint/no-unused-expressions

export const getter = {
    get a(): number {
        return 1;
    }
};
export const noGetterReturn = { get a() {} }; // expect: getter-return
export class NoSetterReturn {
    public get a(): number {
        return 1;
    }

    public set a(v: number) {
        return v; // expect: no-setter-return
    }
}

export class Dup {
    public method(): void {}
    public method(): void {} // expect: @typescript-eslint/no-dupe-class-members
}
