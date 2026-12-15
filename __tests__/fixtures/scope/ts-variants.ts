export const noReturnType = (a: number) => a; // expect: @typescript-eslint/explicit-function-return-type, func-style
export const expression = [1].map((n) => n);

let counter = 1; // expect: prefer-const
export const doubled = counter * 2;

export const early = later; // expect: @typescript-eslint/no-use-before-define
export const later = 1;

const unused = 1; // expect: @typescript-eslint/no-unused-vars

export const arrayCtor = new Array(1, 2); // expect: @typescript-eslint/no-array-constructor

1 + 1; // expect: @typescript-eslint/no-unused-expressions

export var dupVar = 1; // expect: no-var
var dupVar = 2; // expect: no-var

export class Dup {
    public method(): void {}
    public method(): void {} // expect: @typescript-eslint/no-dupe-class-members
}

export const undef = missingGlobal;
