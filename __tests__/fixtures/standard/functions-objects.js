export function fn(value) {
    return value;
}

export const called = fn.call(undefined, 1);
export const calledOk = fn.call(fn, 1);
export const applied = fn.apply(undefined, [1]);
export const dupeArray = [1, 2];
export const spread = Math.max.apply(Math, dupeArray);
export const spreadOk = Math.max(...dupeArray);
export function usesArguments() {
    return arguments[0];
}
export function usesRest(...args) {
    return args[0];
}
export const bound = (() => 1).bind(this);
export const boundOk = function () {
    return this;
}.bind(fn);
export const dynamicFn = new Function("a", "return a");
export const callFn = Function("a", "return a");
export const indirectEval = (0, eval)("1");
export const implied = setTimeout("1", 0);
export const impliedOk = setTimeout(() => 1, 0);
export const wrapper = new String("a");
export const wrapperOk = String(1);
export function caller() {
    return arguments.callee;
}
export const proto = {}.__proto__;
export const iterator = {}.__iterator__;
Object.prototype.extra = 1;
export class Local {}
Local.prototype.extra = 1;
export const statementVoid = [void fn()];
export const dupeKeys = { a: 1, a: 2 };
export const dupeOk = { a: 1, b: 2 };
export const computed = { ["a"]: 1 };
export const computedOk = { [fn]: 1 };
export class ComputedMember {
    ["method"]() {}
}
export const dotted = dupeOk["b"];
export const bracketed = dupeOk["a-b"];
export const array = Array(1, 2);
export const wrapped = Object();
export const getterOnly = {
    get value() {
        return 1;
    }
};
export const pair = {
    get value() {
        return 1;
    },
    set value(_v) {}
};
export const { a: a } = dupeOk;
export const { b: renamedB } = dupeOk;
export const math = Math();
export const json = JSON();
