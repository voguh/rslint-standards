import fs from "node:fs";
import { alpha } from "alpha";

import { zeta } from "zeta";

import { local } from "~/local";

import { sibling } from "./sibling";

export const used = [fs, alpha, zeta, local, sibling];
