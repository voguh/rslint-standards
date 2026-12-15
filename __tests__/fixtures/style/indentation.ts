function decorate(_options: unknown) {
    return (_target: unknown) => undefined;
}

@decorate({
    a: 1
})
export class DecoratorOk {
    @decorate({
        b: 2
    })
    public field = 1;
}

@decorate({
  a: 1 // expect: @stylistic/indent
})
export class DecoratorBad {}

export type GenericsOk = Record<
    string,
    number
>;
export type GenericsBad = Record<
string, // expect: @stylistic/indent
    number
>;
export type GenericsDeepBad = Record<
        string, // expect: @stylistic/indent
    number
>;
export const genericCallOk = new Map<
    string,
    number
>();

export type UnionOk = "a"
    | "b"
    | "c";
export type UnionPrettierOk =
    | "a"
    | "b";
export type UnionObjectOk =
    | { kind: "a" }
    | {
        kind: "b";
    };

export interface InterfaceOk {
    a: string;
}
export interface InterfaceBad {
  a: string; // expect: @stylistic/indent
}
export enum EnumOk {
    A,
    B
}
export enum EnumBad {
  A, // expect: @stylistic/indent
    B
}
