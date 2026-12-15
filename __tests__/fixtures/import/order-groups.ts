import { sibling } from "./sibling"; // expect: import-helpers/order-imports
import { local } from "~/local"; // expect: import-helpers/order-imports
import { useState } from "react"; // expect: import-helpers/order-imports
import fs from "node:fs"; // expect: import-helpers/order-imports

export const used = [sibling, local, useState, fs];
