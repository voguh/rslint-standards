export interface MemberOk {
    a: string;
    b: number;
}
export interface MemberCommaBad {
    a: string,
    b: number;
}
export interface MemberLastMissingBad {
    a: string;
    b: number
}
export interface SingleLineOk { a: string; b: number }
export interface SingleLineCommaBad { a: string, b: number }
export interface SingleLineLastBad { a: string; b: number; }

export interface AnnotationOk {
    a: string;
    b?: number;
    c: () => void;
}
export interface AnnotationBeforeBad {
    a : string;
}
export interface AnnotationAfterBad {
    a:string;
}
export function annotationParamOk(a: string): number {
    return a.length;
}
export function annotationParamBad(a : string): number {
    return a.length;
}
export function annotationReturnBad(a: string) : number {
    return a.length;
}
export type ArrowOk = (a: string) => void;
export type ArrowBad = (a: string)=> void;

export type GenericOk = Map<string, number>;
export type GenericInsideBad = Map< string, number >;
export type GenericCommaBad = Map<string,number>;
export function genericCallOk<T>(value: T): T {
    return value;
}

export type TupleOk = [first: string, second: number];
export type TupleBeforeBad = [first : string, second: number];
export type TupleAfterBad = [first:string, second: number];

export type UnionOk = "a" | "b";
export type UnionBeforeOk = "a"
    | "b";
export type UnionPrettierOk =
    | "a"
    | "b";
export type UnionAfterBad = "a" |
    "b";
export type UnionPrettierAfterBad =
    "a" |
    "b";
export type IntersectionOk = { a: string }
    & { b: number };
export type IntersectionAfterBad = { a: string } &
    { b: number };
