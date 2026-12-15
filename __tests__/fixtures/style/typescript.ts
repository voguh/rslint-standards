export interface MemberOk {
    a: string;
    b: number;
}
export interface MemberCommaBad {
    a: string, // expect: @stylistic/member-delimiter-style
    b: number;
}
export interface MemberLastMissingBad {
    a: string;
    b: number // expect: @stylistic/member-delimiter-style
}
export interface SingleLineOk { a: string; b: number }
export interface SingleLineCommaBad { a: string, b: number } // expect: @stylistic/member-delimiter-style
export interface SingleLineLastBad { a: string; b: number; } // expect: @stylistic/member-delimiter-style

export interface AnnotationOk {
    a: string;
    b?: number;
    c: () => void;
}
export interface AnnotationBeforeBad {
    a : string; // expect: @stylistic/type-annotation-spacing, @stylistic/key-spacing
}
export interface AnnotationAfterBad {
    a:string; // expect: @stylistic/type-annotation-spacing, @stylistic/key-spacing
}
export function annotationParamOk(a: string): number {
    return a.length;
}
export function annotationParamBad(a : string): number { // expect: @stylistic/type-annotation-spacing
    return a.length;
}
export function annotationReturnBad(a: string) : number { // expect: @stylistic/type-annotation-spacing
    return a.length;
}
export type ArrowOk = (a: string) => void;
export type ArrowBad = (a: string)=> void; // expect: @stylistic/arrow-spacing

export type GenericOk = Map<string, number>;
export type GenericInsideBad = Map< string, number >; // expect: @stylistic/type-generic-spacing
export type GenericCommaBad = Map<string,number>; // expect: @stylistic/comma-spacing
export function genericCallOk<T>(value: T): T {
    return value;
}

export type TupleOk = [first: string, second: number];
export type TupleBeforeBad = [first : string, second: number]; // expect: @stylistic/type-named-tuple-spacing
export type TupleAfterBad = [first:string, second: number]; // expect: @stylistic/type-named-tuple-spacing

export type UnionOk = "a" | "b";
export type UnionBeforeOk = "a"
    | "b";
export type UnionPrettierOk =
    | "a"
    | "b";
export type UnionAfterBad = "a" | // expect: @stylistic/operator-linebreak
    "b";
export type UnionPrettierAfterBad =
    "a" | // expect: @stylistic/operator-linebreak
    "b";
export type IntersectionOk = { a: string }
    & { b: number };
export type IntersectionAfterBad = { a: string } & // expect: @stylistic/operator-linebreak
    { b: number };
