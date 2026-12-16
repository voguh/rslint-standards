let counter = 1;
export const doubled = counter * 2;

let reassigned = 1;
reassigned = 2;
export { reassigned };

const unused = 1;
const _ignored = 1;
export function ignoredArg(_arg) {}
try {
    console.log(1);
} catch (_e) {}

let { a, b } = { a: 1, b: 2 };
b = 3;
export { a, b };

export const early = later;
export const later = 1;
export const called = hoisted();
function hoisted() {
    return 1;
}

export const mapped = [1].map((n) => {
    console.log(n);
});
export const noGetterReturn = { get a() {} };
export class NoSetterReturn {
    get a() {
        return 1;
    }

    set a(v) {
        return v;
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

export var legacy = 1;
export const arrayCtor = new Array(1, 2);
export const sized = new Array(3);

export const undefinedGlobal = missingGlobal;

export function noReturnType(a) {
    return a;
}

export class Dup {
    method() {}
    method() {}
}

export var dup = 1;
var dup = 2;

1 + 1;
true && console.log("short-circuit");

export function restParams() {
    return arguments[0];
}

export const spread = (a) => Math.max.apply(Math, a);

export function curlyMultiLine(a) {
    if (a)
        return 1;
    return 2;
}
