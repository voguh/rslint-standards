// @ts-nocheck
/// <reference path="a" />
/// <reference types="node" />
/// <reference lib="es2015" />

// @ts-ignore
export const ignoreError: number = "a";
// @ts-expect-error: descricao suficientemente longa
export const described: number = "a";
// @ts-check
export const checked: number = 1;
