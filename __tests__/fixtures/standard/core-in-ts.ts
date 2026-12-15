import * as fs from "node:fs";

export class Base {}

fs.readFileSync = fs.readFileSync.bind(fs); // expect: no-import-assign

export class MissingSuper extends Base {
    constructor() {} // expect: constructor-super
}

export class ThisBeforeSuper extends Base {
    constructor() {
        this.a = 1; // expect: no-this-before-super
        super();
    }

    public a: number;
}

export function unreachable(): number {
    return 1;
    console.log(1); // expect: no-unreachable
}

export const fixed = 1;
fixed = 2; // expect: no-const-assign

export function fn(): void {}
fn = () => {}; // expect: no-func-assign

export class Klass {}
Klass = Base; // expect: no-class-assign

export const dupeKeys = { a: 1, a: 2 }; // expect: no-dupe-keys

export const symbol = new Symbol("a"); // expect: no-new-native-nonconstructor
export const math = Math(); // expect: no-obj-calls
export const negated = !fn in dupeKeys; // expect: no-unsafe-negation

export function dupeArgs(_a: number, _a: number): number { // expect: no-dupe-args
    return _a;
}

export function deleteVar(v: number): void {
    delete v; // expect: no-delete-var
}

export function withStatement(o: object): void {
    with (o) { // expect: no-with
        fn();
    }
}

export const getter = {
    get value(): number {} // expect: getter-return
};
export const setter = {
    get value(): number {
        return 1;
    },
    set value(_v: number) {
        return 1; // expect: no-setter-return
    }
};
