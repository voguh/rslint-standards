export function noReturnType(a) {
    return a;
}
export const arrow = (a) => a;
export class WithMethod {
    method() {
        return 1;
    }
}

export const anyLike = JSON.parse("1");
export function emptyFn() {}

let counter = 1;
export const doubled = counter * 2;

export const early = later;
export const later = 1;

const unused = 1;

export const arrayCtor = new Array(1, 2);

1 + 1;

export var dupVar = 1;
var dupVar = 2;

export class Dup {
    method() {}
    method() {}
}

export const undef = missingGlobal;
