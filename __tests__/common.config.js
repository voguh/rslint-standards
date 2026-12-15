const { defineConfig } = require("@rslint/core");

const standards = require("../dist/common.js");

module.exports = defineConfig([standards]);
