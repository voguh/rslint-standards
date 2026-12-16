export interface Empty {}
export type EmptyLiteral = {}[];
export interface WithMember {
    a: number;
}
export type Mapped = Record<string, never>;

export const wrapped: String = "a";
export const primitive: string = "a";

export function loose<T extends any>(v: T): T {
    return v;
}
export function narrowed<T extends string>(v: T): T {
    return v;
}

export enum Duplicated {
    A = 1,
    B = 1
}
export enum Distinct {
    A = 1,
    B = 2
}

export const literalCast = "a" as "a";
export const constCast = "a" as const;
export const widerCast = "a" as string;

export interface Misused {
    new (): Misused;
}
export declare class MisusedClass {
    public new(): MisusedClass;
}
export class Constructed {
    constructor() {}
}

export interface Merged extends WithMember, Mapped2 {}
export interface Mapped2 {
    b: number;
}
export class Merged {}

export function bang(v?: { a: number }): number {
    return v!!.a;
}
export function singleBang(value?: { a: number }): number {
    return value!.a;
}

export function bangB(v?: { a: 1 }): 1 {
    return v?.a!;
}
export function chainOnly(value?: { a: number }): number | undefined {
    return value?.a;
}

export class Aliasing {
    public value = 1;

    public run(): () => Aliasing {
        const self = this;
        return () => self;
    }

    public runDestructured(): number {
        const { value } = this;
        return value;
    }
}

export const arrayCtor = new Array(1, 2, 3);
export const arrayLiteral = [1, 2, 3];
export const sizedArray = new Array(3);

export namespace Named {}
export declare module Legacy {}
declare global {
    interface Window {
        custom: number;
    }
}
declare module "node:fs" {
    export const custom: number;
}
