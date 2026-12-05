import { execFileSync } from "node:child_process";
import { mkdir, readFile, realpath, rename, rm, stat } from "node:fs/promises";
import { join, relative, resolve } from "node:path";
import { registryItemSchema, registrySchema } from "shadcn/schema";

const output = "public/r";
const staging = ".registry-build";
const generated = join(staging, "output");
const backup = join(staging, "previous");

async function readJson(path) {
    return JSON.parse(await readFile(path, "utf8"));
}

async function validateManifest() {
    const manifest = registrySchema.parse(await readJson("registry.json"));
    const sourceRoot = await realpath("src/registry");
    const names = new Set();

    for (const item of manifest.items) {
        if (
            !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.name) ||
            item.name === "registry" ||
            names.has(item.name)
        ) {
            throw new Error(
                `Invalid or duplicate registry item name: ${item.name}`,
            );
        }
        names.add(item.name);

        const paths = new Set();
        const targets = new Set();
        for (const file of item.files ?? []) {
            const path = await realpath(file.path);
            const itemDirectory = resolve(sourceRoot, item.name);
            if (
                relative(itemDirectory, path).startsWith("..") ||
                !(await stat(path)).isFile() ||
                paths.has(path)
            ) {
                throw new Error(
                    `Invalid or duplicate source for ${item.name}: ${file.path}`,
                );
            }
            paths.add(path);

            if (file.target) {
                if (targets.has(file.target)) {
                    throw new Error(
                        `Duplicate target for ${item.name}: ${file.target}`,
                    );
                }
                targets.add(file.target);
            }
        }
    }

    return manifest;
}

const manifest = await validateManifest();
await mkdir(staging);

try {
    execFileSync("pnpm", ["exec", "shadcn", "build", "--output", generated], {
        stdio: "inherit",
    });
    const catalog = registrySchema.parse(
        await readJson(join(generated, "registry.json")),
    );
    if (
        catalog.items.map(({ name }) => name).join(",") !==
        manifest.items.map(({ name }) => name).join(",")
    ) {
        throw new Error(
            "Generated registry catalog does not match the source manifest.",
        );
    }
    for (const item of manifest.items) {
        const payload = registryItemSchema.parse(
            await readJson(join(generated, `${item.name}.json`)),
        );
        if (
            payload.name !== item.name ||
            payload.files?.length !== item.files?.length ||
            payload.files?.some(({ content }) => typeof content !== "string")
        ) {
            throw new Error(`Incomplete registry payload for ${item.name}`);
        }
    }

    try {
        await rename(output, backup);
    } catch (error) {
        if (error.code !== "ENOENT") throw error;
    }
    try {
        await rename(generated, output);
    } catch (error) {
        try {
            await rename(backup, output);
        } catch (restoreError) {
            if (restoreError.code !== "ENOENT") {
                throw new AggregateError(
                    [error, restoreError],
                    `Registry backup remains at ${backup}`,
                );
            }
        }
        throw error;
    }
} catch (error) {
    if (error instanceof AggregateError) throw error;
    await rm(staging, { recursive: true, force: true });
    throw error;
}

await rm(staging, { recursive: true, force: true });
