import foo from "!!raw-loader!./foo"; // expect: import/no-webpack-loader-syntax, import-helpers/order-imports
import { b } from "/abs/b"; // expect: import/no-absolute-path, import-helpers/order-imports
import { a } from "a"; // expect: import/no-duplicates
import { a as a2 } from "a"; // expect: import/no-duplicates
import { default as bar } from "bar"; // expect: import/no-named-default
import { baz } from "baz";
import { c } from "c"; // expect: import/newline-after-import
console.log(a, a2, b, foo, bar, baz, c);
import { d } from "d"; // expect: import/first

export const absRequire = require("/abs/c"); // expect: import/no-absolute-path, import-helpers/order-imports
export const relRequire = require("./c");

const other = 1;
export const dupe = 1; // expect: import/export
export { other as dupe }; // expect: import/export
export const used = d;
