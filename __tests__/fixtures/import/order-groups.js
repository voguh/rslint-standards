import { sibling } from "./sibling";
import { parent } from "../parent"; // expect: import-helpers/order-imports
import { local } from "~/local"; // expect: import-helpers/order-imports
import { zeta } from "zeta"; // expect: import-helpers/order-imports
import fs from "node:fs"; // expect: import-helpers/order-imports

export const used = [sibling, parent, local, zeta, fs];
