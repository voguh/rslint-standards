import { readFile } from "node:fs";

import { useState } from "react";
import { zeta } from "zeta";
import { alpha } from "alpha"; // expect: import-helpers/order-imports

import { local } from "~/local";

import { parent } from "../parent";
import { sibling } from "./sibling";

export const used = [readFile, useState, alpha, zeta, local, sibling, parent];
