export var legacy = 1;
export const modern = 1;

export const undef = missingGlobal;
export const typeofUndef = typeof missingGlobal;

export let initUndefined = undefined;
export let initValue = 1;
export function reassign() {
    initUndefined = 1;
    initValue = 2;
}

export const shadow = (undefined) => undefined;
export function noShadow(value) {
    return value;
}

export const fixed = 1;
fixed = 2;

Object = null;
export const keys = Object.keys({});

export function fn() {}
fn = 1;

export class Klass {}
Klass = 1;

try {
    console.log(1);
} catch (error) {
    error = 1;
    console.log(error);
}

export let selfAssigned = 1;
selfAssigned = selfAssigned;
selfAssigned = 2;
export const target = {};
target.a = target.a;
target.b = target.a;

export const key = "a",
    other = "b";
