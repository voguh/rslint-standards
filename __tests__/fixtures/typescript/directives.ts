// @ts-nocheck // expect: @typescript-eslint/ban-ts-comment
/// <reference path="a" /> // expect: @typescript-eslint/triple-slash-reference
/// <reference types="node" />
/// <reference lib="es2015" />

// @ts-ignore // expect: @typescript-eslint/ban-ts-comment
export const ignoreError: number = "a";
// @ts-expect-error: descricao suficientemente longa
export const described: number = "a";
// @ts-check
export const checked: number = 1;
