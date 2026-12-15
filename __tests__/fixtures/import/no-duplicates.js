import { a } from "a"; // expect: import/no-duplicates
import { b } from "a"; // expect: import/no-duplicates
import { c } from "c";

export const used = [a, b, c];
