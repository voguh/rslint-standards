let counter = 1; // expect: prefer-const
export const doubled = counter * 2;

let reassigned = 1;
reassigned = 2;
export { reassigned };

const unused = 1; // expect: no-unused-vars
const _ignored = 1;
export function ignoredArg(_arg) {}
try {
    console.log(1);
} catch (_e) {} // expect: no-empty

let { a, b } = { a: 1, b: 2 };
b = 3;
export { a, b };

export const early = later; // expect: no-use-before-define
export const later = 1;
export const called = hoisted();
function hoisted() {
    return 1;
}

export const mapped = [1].map((n) => {
    console.log(n);
});
export const noGetterReturn = { get a() {} }; // expect: getter-return
export class NoSetterReturn {
    get a() {
        return 1;
    }

    set a(v) {
        return v; // expect: no-setter-return
    }
}
const value = 1;
export const shorthand = { value: value };

export class Base {
    constructor() {}
}
export class Child extends Base {
    constructor(...args) {
        super(...args);
    }
}

export var legacy = 1; // expect: no-var
export const arrayCtor = new Array(1, 2); // expect: no-array-constructor
export const sized = new Array(3);

export const undefinedGlobal = missingGlobal; // expect: no-undef

export function noReturnType(a) {
    return a;
}

export class Dup {
    method() {}
    method() {} // expect: no-dupe-class-members
}

export var dup = 1; // expect: no-var
var dup = 2; // expect: no-redeclare, no-var

1 + 1; // expect: no-unused-expressions
true && console.log("short-circuit");

export function restParams() {
    return arguments[0]; // expect: prefer-rest-params
}

export const spread = (a) => Math.max.apply(Math, a); // expect: prefer-spread, func-style

export function curlyMultiLine(a) {
    if (a)
        return 1; // expect: curly
    return 2;
}
