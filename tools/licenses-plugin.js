const fs = require("node:fs");
const path = require("node:path");

const LICENSE_FILE = /^(licen[cs]e|copying)(\.|-|$)/i;

function findPackage(file) {
    for (let dir = path.dirname(file); dir !== path.dirname(dir); dir = path.dirname(dir)) {
        const manifest = path.join(dir, "package.json");

        if (fs.existsSync(manifest)) {
            const pkg = JSON.parse(fs.readFileSync(manifest, "utf8"));

            if (pkg.name) {
                return { dir, name: pkg.name, version: pkg.version, license: pkg.license };
            }
        }
    }

    throw new Error(`No package.json with a name above ${file}`);
}

function licenseFile(pkg) {
    const name = fs.readdirSync(pkg.dir).find((entry) => LICENSE_FILE.test(entry));

    return name ? path.join(pkg.dir, name) : path.join(__dirname, "licenses", `${pkg.name.replace("/", "__")}.txt`);
}

function hasLicense(pkg) {
    return fs.existsSync(licenseFile(pkg));
}

function readLicense(pkg) {
    return fs.readFileSync(licenseFile(pkg), "utf8").trim();
}

function collectFiles(modules, files) {
    for (const mod of modules) {
        const file = mod.nameForCondition?.();

        if (file?.includes("node_modules")) {
            files.add(file);
        }

        collectFiles(mod.modules ?? [], files);
    }
}

module.exports = class LicensesPlugin {
    apply(compiler) {
        const { Compilation, sources } = compiler.webpack;

        compiler.hooks.thisCompilation.tap("LicensesPlugin", (compilation) => {
            compilation.hooks.processAssets.tap(
                { name: "LicensesPlugin", stage: Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL },
                () => {
                    for (const chunk of compilation.chunks) {
                        const files = new Set();
                        collectFiles(compilation.chunkGraph.getChunkModules(chunk), files);

                        const packages = new Map();
                        for (const file of files) {
                            const pkg = findPackage(file);
                            packages.set(pkg.dir, pkg);
                        }

                        const sorted = [...packages.values()]
                            .sort((a, b) => a.name.localeCompare(b.name) || a.version.localeCompare(b.version));
                        const missing = sorted.filter((pkg) => !hasLicense(pkg)).map((pkg) => pkg.name);
                        if (missing.length > 0) {
                            throw new Error(`No license text for ${chunk.name}: ${missing.join(", ")}`);
                        }

                        const entries = sorted
                            .map((pkg) => `${pkg.name} ${pkg.version} (${pkg.license})\n\n${readLicense(pkg)}\n`);

                        compilation.emitAsset(
                            `plugins/${chunk.name}/LICENSE`,
                            new sources.RawSource(entries.join("\n\n"))
                        );
                    }
                }
            );
        });
    }
};
