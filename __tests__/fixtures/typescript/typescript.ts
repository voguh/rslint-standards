export function noReturnType() {}
export function withReturnType(a: number): number {
    return a;
}
export const handlers = { run: () => 1 };

try {
    console.log(1);
} catch (_e) {}

export const anyValue: any = 1;
export function empty(): void {}
export const fsModule = require("node:fs");

const unused = 1;
const _ignored = 1;
export function ignoredArg(_arg: number): void {}

export const early: number = later;
export const later = 1;
export const called = hoisted();
function hoisted(): number {
    return 1;
}

export class Overloaded {
    public method(a: string): void;
    public method(a: number): void;
    public method(_a: string | number): void {}
}

export var dup = 1;
var dup = 2;

export const Merged = 1;
export type Merged = number;

1 + 1;
true && console.log("short-circuit");

// @ts-ignore
export const ignored: number = "a";
export const fn: Function = () => 1;
export const asConst = "a" as const;

export const dupKeys = { a: 1, a: 2 };

const fixed = 1;
fixed = 2;
export { fixed };

export function unreachable(): number {
    return 1;
    console.log("dead");
}

export const noGetterReturn = { get value(): number {} };
export class NoSetterReturn {
    public get value(): number {
        return 1;
    }

    public set value(v: number) {
        return v;
    }
}

let timer: NodeJS.Timeout | undefined;
export { timer };
export const element: HTMLElement | null = null;

export function restParams(): unknown {
    return arguments[0];
}

export function argumentsLength(): number {
    return arguments.length;
}

export const spread = (a: number[]): number => Math.max.apply(Math, a);
export const spreadOk = (a: number[]): number => Math.max(...a);

export function curlyMultiLine(a: number): number {
    if (a)
        return Math.max(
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
        [0];

    return [copy];
}
