import fs from "node:fs";
import path from "node:path";

import { Alpha } from "alpha";
import { Beta } from "Beta";
import { useState } from "react";
import { createRoot } from "react-dom";
import { zeta } from "zeta";

import { local } from "~/local";
import { other } from "~/other";

import { parent } from "../parent";
import { index } from "./index";
import { sibling } from "./sibling";

export const used = [fs, path, Alpha, Beta, useState, createRoot, zeta, local, other, parent, sibling, index];
