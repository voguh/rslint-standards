/* `@typescript-eslint/utils` reads `typescript` while loading; no bundled rule uses type information. */
const values = {
    version: "5.9.0",
    versionMajorMinor: "5.9",
    Extension: { Dts: ".d.ts", Dcts: ".d.cts", Dmts: ".d.mts" }
};

const stub = new Proxy(class {}, {
    get: (_target, key) => (key === Symbol.toPrimitive ? () => 0 : (values[key] ?? stub)),
    apply: () => stub,
    construct: () => stub
});

module.exports = stub;
