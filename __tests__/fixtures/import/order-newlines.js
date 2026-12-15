import fs from "node:fs"; // expect: import-helpers/order-imports
import { alpha } from "alpha"; // expect: import-helpers/order-imports

import { zeta } from "zeta";

import { local } from "~/local";

import { sibling } from "./sibling";

export const used = [fs, alpha, zeta, local, sibling];
