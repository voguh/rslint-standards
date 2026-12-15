export interface Empty {} // expect: @typescript-eslint/no-empty-object-type
export type EmptyLiteral = {}[]; // expect: @typescript-eslint/no-empty-object-type
export interface WithMember {
    a: number;
}
export type Mapped = Record<string, never>;

export const wrapped: String = "a"; // expect: @typescript-eslint/no-wrapper-object-types
export const primitive: string = "a";

export function loose<T extends any>(v: T): T { // expect: @typescript-eslint/no-unnecessary-type-constraint
    return v;
}
export function narrowed<T extends string>(v: T): T {
    return v;
}

export enum Duplicated {
    A = 1,
    B = 1 // expect: @typescript-eslint/no-duplicate-enum-values
}
export enum Distinct {
    A = 1,
    B = 2
}

export const literalCast = "a" as "a"; // expect: @typescript-eslint/prefer-as-const
export const constCast = "a" as const;
export const widerCast = "a" as string;

export interface Misused {
    new (): Misused; // expect: @typescript-eslint/no-misused-new
}
export declare class MisusedClass {
    public new(): MisusedClass; // expect: @typescript-eslint/no-misused-new
}
export class Constructed {
    constructor() {}
}

export interface Merged extends WithMember, Mapped2 {} // expect: @typescript-eslint/no-unsafe-declaration-merging
export interface Mapped2 {
    b: number;
}
export class Merged {} // expect: @typescript-eslint/no-unsafe-declaration-merging

export function bang(v?: { a: number }): number {
    return v!!.a; // expect: @typescript-eslint/no-extra-non-null-assertion
}
export function singleBang(value?: { a: number }): number {
    return value!.a;
}

export function bangB(v?: { a: 1 }): 1 {
    return v?.a!; // expect: @typescript-eslint/no-non-null-asserted-optional-chain
}
export function chainOnly(value?: { a: number }): number | undefined {
    return value?.a;
}

export class Aliasing {
    public value = 1;

    public run(): () => Aliasing {
        const self = this; // expect: @typescript-eslint/no-this-alias
        return () => self;
    }

    public runDestructured(): number {
        const { value } = this;
        return value;
    }
}

export const arrayCtor = new Array(1, 2, 3); // expect: @typescript-eslint/no-array-constructor
export const arrayLiteral = [1, 2, 3];
export const sizedArray = new Array(3);

export namespace Named {} // expect: @typescript-eslint/no-namespace
export declare module Legacy {} // expect: @typescript-eslint/no-namespace, @typescript-eslint/prefer-namespace-keyword
declare global {
    interface Window {
        custom: number;
    }
}
declare module "node:fs" {
    export const custom: number;
}
