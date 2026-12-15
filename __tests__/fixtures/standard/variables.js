export var legacy = 1; // expect: no-var
export const modern = 1;

export const undef = missingGlobal; // expect: no-undef
export const typeofUndef = typeof missingGlobal;

export let initUndefined = undefined; // expect: no-undef-init
export let initValue = 1;
export function reassign() {
    initUndefined = 1;
    initValue = 2;
}

export const shadow = (undefined) => undefined; // expect: no-shadow-restricted-names, func-style
export function noShadow(value) {
    return value;
}

export const fixed = 1;
fixed = 2; // expect: no-const-assign

Object = null; // expect: no-global-assign
export const keys = Object.keys({});

export function fn() {}
fn = 1; // expect: no-func-assign

export class Klass {}
Klass = 1; // expect: no-class-assign

try {
    console.log(1);
} catch (error) {
    error = 1; // expect: no-ex-assign
    console.log(error);
}

export let selfAssigned = 1;
selfAssigned = selfAssigned; // expect: no-self-assign
selfAssigned = 2;
export const target = {};
target.a = target.a; // expect: no-self-assign
target.b = target.a;

export const key = "a", // expect: one-var
    other = "b";
