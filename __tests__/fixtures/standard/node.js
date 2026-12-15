import * as fs from "node:fs";

export function handled(err) {
    if (err) {
        throw err;
    }
}
export function handledError(error) {
    if (error) {
        throw error;
    }
}
export function otherName(failure) {
    console.log(failure);
}

export function callbackOk(callback) {
    callback(null, 1);
    callback(new Error("failure"));
}
export function callbackError(callback) {
    callback("failure", 1); // expect: node/no-callback-literal
}

export const allocated = Buffer.alloc(1);
export const resolved = [__dirname, "x"].join("/");
export const required = require("node:path");

export const requiredBare = require("path"); // expect: node/prefer-node-protocol

fs.readFileSync = null; // expect: no-import-assign
export const read = fs.readFileSync;

exports = {}; // expect: node/no-exports-assign
module.exports = exports = {};
