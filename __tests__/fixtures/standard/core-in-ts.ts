import * as fs from "node:fs";

export class Base {}

fs.readFileSync = fs.readFileSync.bind(fs);

export class MissingSuper extends Base {
    constructor() {}
}

export class ThisBeforeSuper extends Base {
    constructor() {
        this.a = 1;
        super();
    }

    public a: number;
}

export function unreachable(): number {
    return 1;
    console.log(1);
}

export const fixed = 1;
fixed = 2;

export function fn(): void {}
fn = () => {};

export class Klass {}
Klass = Base;

export const dupeKeys = { a: 1, a: 2 };

export const symbol = new Symbol("a");
export const math = Math();
export const negated = !fn in dupeKeys;

export const getter = {
    get value(): number {}
};
export const setter = {
    get value(): number {
        return 1;
    },
    set value(_v: number) {
        return 1;
    }
};
