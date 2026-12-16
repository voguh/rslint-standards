function Thing() {}
function thing() {}
const obj = {};

export const loose = 1 == 2;
export const nullable = loose == null;
export const yoda = 1 === loose;

debugger;
export const evaluated = eval("1");
export const big = 9007199254740993;
export const snake_case = 1;
export const props = { snake_prop: 1 };

export function thrower() {
    throw "failure";
}
export function unreachable() {
    return 1;
    console.log(1);
}

export const lowerNew = new thing();
export const upperCall = Thing();
new Thing();

export const first = 1,
    second = 2;
export const builtin = obj.hasOwnProperty("a");
export const sequence = (1, 2);
export const voided = void 0;
export const symbol = Symbol();
export const nan = loose === NaN;
export const typeofCheck = typeof loose === "strnig";
export const rejected = Promise.reject("failure");
export const regex = new RegExp("a+");
export const template = "${loose}";

if (true) {
    console.log(1);
}

switch (loose) {
    default:
        console.log(1);
        break;
    case 1:
        console.log(2);
}

export const setOnly = {
    set value(_v) {}
};

try {
    console.log(1);
} catch {}

export function handleCallback(err) {}
export function callbackLiteral(callback) {
    callback("failure");
}
export const deprecated = new Buffer(1);
export const newRequire = new require("x");
export const pathConcat = __dirname + "/x";
export const badNames = new Promise((ok) => ok(1));
export const goodNames = new Promise((resolve) => resolve(1));

export const bracket = obj["a"];
export const keyword = obj.class;
export const objectCtor = new Object();
export const symbolNew = new Symbol("a");
// spaced

export class Members {
    first() {
        return 1;
    }

    second = 2;

    third() {}

    fourth() {}
}
