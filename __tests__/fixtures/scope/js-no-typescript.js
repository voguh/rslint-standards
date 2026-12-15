export function noReturnType(a) {
    return a;
}
export const arrow = (a) => a; // expect: func-style
export class WithMethod {
    method() {
        return 1;
    }
}

export const anyLike = JSON.parse("1");
export function emptyFn() {}

let counter = 1; // expect: prefer-const
export const doubled = counter * 2;

export const early = later; // expect: no-use-before-define
export const later = 1;

const unused = 1; // expect: no-unused-vars

export const arrayCtor = new Array(1, 2); // expect: no-array-constructor

1 + 1; // expect: no-unused-expressions

export var dupVar = 1; // expect: no-var
var dupVar = 2; // expect: no-redeclare, no-var

export class Dup {
    method() {}
    method() {} // expect: no-dupe-class-members
}

export const undef = missingGlobal; // expect: no-undef
