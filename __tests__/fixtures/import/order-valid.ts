import fs from "node:fs";

import { Alpha } from "alpha";
import { useState } from "react";
import { zeta } from "zeta";

import { local } from "~/local";

import { parent } from "../parent";
import { sibling } from "./sibling";

export const used = [fs, Alpha, useState, zeta, local, parent, sibling];
