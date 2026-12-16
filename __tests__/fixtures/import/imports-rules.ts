import foo from "!!raw-loader!./foo";
import { b } from "/abs/b";
import { a } from "a";
import { a as a2 } from "a";
import { default as bar } from "bar";
import { baz } from "baz";
import { c } from "c";
console.log(a, a2, b, foo, bar, baz, c);
import { d } from "d";

export const absRequire = require("/abs/c");
export const relRequire = require("./c");

const other = 1;
export const dupe = 1;
export { other as dupe };
export const used = d;
