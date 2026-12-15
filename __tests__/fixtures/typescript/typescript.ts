export function noReturnType() {} // expect: @typescript-eslint/explicit-function-return-type
export function withReturnType(a: number): number {
    return a;
}
export const handlers = { run: () => 1 };

try {
    console.log(1);
} catch (_e) {} // expect: no-empty

export const anyValue: any = 1;
export function empty(): void {}
export const fsModule = require("node:fs");

const unused = 1; // expect: @typescript-eslint/no-unused-vars
const _ignored = 1;
export function ignoredArg(_arg: number): void {}

export const early: number = later; // expect: @typescript-eslint/no-use-before-define
export const later = 1;
export const called = hoisted();
function hoisted(): number {
    return 1;
}

export class Dup {
    public method(): void {}
    public method(): void {} // expect: @typescript-eslint/no-dupe-class-members
}
export class Overloaded {
    public method(a: string): void;
    public method(a: number): void;
    public method(_a: string | number): void {}
}

export var dup = 1; // expect: no-var
var dup = 2; // expect: no-var

export const Merged = 1;
export type Merged = number;

1 + 1; // expect: @typescript-eslint/no-unused-expressions
true && console.log("short-circuit");

// @ts-ignore // expect: @typescript-eslint/ban-ts-comment
export const ignored: number = "a";
export const fn: Function = () => 1; // expect: @typescript-eslint/no-unsafe-function-type, func-style
export const asConst = "a" as const;

export const dupKeys = { a: 1, a: 2 }; // expect: no-dupe-keys

const fixed = 1;
fixed = 2; // expect: no-const-assign
export { fixed };

export function unreachable(): number {
    return 1;
    console.log("dead"); // expect: no-unreachable
}

export const noGetterReturn = { get value(): number {} }; // expect: getter-return
export class NoSetterReturn {
    public get value(): number {
        return 1;
    }

    public set value(v: number) {
        return v; // expect: no-setter-return
    }
}

let timer: NodeJS.Timeout | undefined;
export { timer };
export const element: HTMLElement | null = null;

export function restParams(): unknown {
    return arguments[0]; // expect: prefer-rest-params
}

export function argumentsLength(): number {
    return arguments.length;
}

export const spread = (a: number[]): number => Math.max.apply(Math, a); // expect: prefer-spread, func-style
export const spreadOk = (a: number[]): number => Math.max(...a); // expect: func-style

export function curlyMultiLine(a: number): number {
    if (a)
        return Math.max( // expect: curly
            a,
            1
        );

    if (a) {
        return 1;
    }

    return 0;
}

export function unexpectedMultiline(values: number[]): number[] {
    const copy = values
        [0]; // expect: no-unexpected-multiline

    return [copy];
}
