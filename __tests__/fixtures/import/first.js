import fs from "node:fs";

export const before = fs;

import { alpha } from "alpha"; // expect: import/first

export const after = alpha;
