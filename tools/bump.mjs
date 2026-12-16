import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = new URL("../", import.meta.url);
const [target] = process.argv.slice(2);

if (!target) {
    console.error("uso: pnpm bump <versão | major | minor | patch | prerelease>");
    process.exit(1);
}

try {
    execFileSync("npm", ["version", target, "--no-git-tag-version", "--loglevel=error"], {
        cwd: fileURLToPath(root),
        stdio: "inherit"
    });
} catch {
    process.exit(1);
}

const { version } = JSON.parse(readFileSync(new URL("package.json", root), "utf8"));

for (const name of readdirSync(new URL("packages/", root))) {
    const manifest = new URL(`packages/${name}/package.json`, root);
    const content = JSON.parse(readFileSync(manifest, "utf8"));

    writeFileSync(manifest, `${JSON.stringify({ ...content, version: version }, null, 2)}\n`);
}
