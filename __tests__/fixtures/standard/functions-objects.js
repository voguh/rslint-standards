export function fn(value) {
    return value;
}

export const called = fn.call(undefined, 1); // expect: no-useless-call
export const calledOk = fn.call(fn, 1);
export const applied = fn.apply(undefined, [1]); // expect: no-useless-call
export const dupeArray = [1, 2];
export const spread = Math.max.apply(Math, dupeArray); // expect: prefer-spread
export const spreadOk = Math.max(...dupeArray);
export function usesArguments() {
    return arguments[0]; // expect: prefer-rest-params
}
export function usesRest(...args) {
    return args[0];
}
export const bound = (() => 1).bind(this); // expect: no-extra-bind
export const boundOk = function () {
    return this;
}.bind(fn);
export const dynamicFn = new Function("a", "return a"); // expect: no-new-func
export const callFn = Function("a", "return a"); // expect: no-new-func
export const indirectEval = (0, eval)("1"); // expect: no-eval
export const implied = setTimeout("1", 0); // expect: no-implied-eval
export const impliedOk = setTimeout(() => 1, 0);
export const wrapper = new String("a"); // expect: no-new-wrappers
export const wrapperOk = String(1);
export function caller() {
    return arguments.callee; // expect: no-caller
}
export const proto = {}.__proto__; // expect: no-proto
export const iterator = {}.__iterator__; // expect: no-iterator
Object.prototype.extra = 1; // expect: no-extend-native
export class Local {}
Local.prototype.extra = 1;
export const statementVoid = [void fn()]; // expect: no-void
export const dupeKeys = { a: 1, a: 2 }; // expect: no-dupe-keys
export const dupeOk = { a: 1, b: 2 };
export const computed = { ["a"]: 1 }; // expect: no-useless-computed-key
export const computedOk = { [fn]: 1 };
export class ComputedMember {
    ["method"]() {} // expect: no-useless-computed-key
}
export const dotted = dupeOk["b"]; // expect: dot-notation
export const bracketed = dupeOk["a-b"];
export const array = Array(1, 2); // expect: no-array-constructor
export const wrapped = Object(); // expect: no-object-constructor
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
export const { a: a } = dupeOk; // expect: no-useless-rename
export const { b: renamedB } = dupeOk;
export const math = Math(); // expect: no-obj-calls
export const json = JSON(); // expect: no-obj-calls
