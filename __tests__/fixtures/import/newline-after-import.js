import fs from "node:fs";

import { alpha } from "alpha"; // expect: import/newline-after-import
export const used = [fs, alpha];
