function Thing() {}
function thing() {}
const obj = {};

export const loose = 1 == 2; // expect: eqeqeq
export const nullable = loose == null;
export const yoda = 1 === loose; // expect: yoda

debugger; // expect: no-debugger
export const evaluated = eval("1"); // expect: no-eval
export const big = 9007199254740993; // expect: no-loss-of-precision
export const snake_case = 1; // expect: camelcase
export const props = { snake_prop: 1 };

export function thrower() {
    throw "failure"; // expect: no-throw-literal
}
export function unreachable() {
    return 1;
    console.log(1); // expect: no-unreachable
}

export const lowerNew = new thing(); // expect: new-cap
export const upperCall = Thing();
new Thing(); // expect: no-new

export const first = 1, // expect: one-var
    second = 2;
export const builtin = obj.hasOwnProperty("a"); // expect: no-prototype-builtins
export const sequence = (1, 2);
export const voided = void 0; // expect: no-void
export const symbol = Symbol(); // expect: symbol-description
export const nan = loose === NaN; // expect: use-isnan
export const typeofCheck = typeof loose === "strnig"; // expect: valid-typeof
export const rejected = Promise.reject("failure"); // expect: prefer-promise-reject-errors
export const regex = new RegExp("a+"); // expect: prefer-regex-literals
export const template = "${loose}"; // expect: no-template-curly-in-string

if (true) { // expect: no-constant-condition
    console.log(1);
}

switch (loose) {
    default: // expect: default-case-last
        console.log(1);
        break;
    case 1:
        console.log(2);
}

export const setOnly = {
    set value(_v) {} // expect: accessor-pairs
};

try {
    console.log(1);
} catch {} // expect: no-empty

export function handleCallback(err) {} // expect: node/handle-callback-err, no-unused-vars
export function callbackLiteral(callback) {
    callback("failure"); // expect: node/no-callback-literal
}
export const deprecated = new Buffer(1); // expect: node/no-deprecated-api
export const newRequire = new require("x"); // expect: node/no-new-require, new-cap
export const pathConcat = __dirname + "/x"; // expect: node/no-path-concat, prefer-template
export const badNames = new Promise((ok) => ok(1)); // expect: promise/param-names
export const goodNames = new Promise((resolve) => resolve(1));

export const bracket = obj["a"]; // expect: dot-notation
export const keyword = obj.class;
export const objectCtor = new Object(); // expect: no-object-constructor
export const symbolNew = new Symbol("a"); // expect: no-new-native-nonconstructor
// spaced

export class Members {
    first() {
        return 1;
    }

    second = 2;

    third() {}

    fourth() {}
}
