import { default as bar } from "bar"; // expect: import/no-named-default
import baz from "baz";
import { named } from "qux";

export const used = [bar, baz, named];
