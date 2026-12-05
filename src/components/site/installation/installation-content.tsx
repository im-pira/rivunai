import { readFile } from "node:fs/promises";
import { basename, join, resolve } from "node:path";
import { cache } from "react";
import project from "../../../../package.json";
import registry from "../../../../registry.json";
import { InstallationSection } from "./installation-section";

export const getInstallationContent = cache(
    async function getInstallationContent() {
        const sourcePath =
            "src/components/site/showcase/experiments/delete-button/delete-button.tsx";
        const source = await readFile(
            resolve(process.cwd(), sourcePath),
            "utf8",
        );
        const filename = basename(sourcePath);
        const exportName = source.match(/^export default function (\w+)/m)?.[1];

        if (!exportName)
            throw new Error(`Expected a named default export in ${sourcePath}`);

        const imports = [
            ...source.matchAll(/^import\s+.*?\s+from\s+["']([^"']+)["']/gm),
        ].map((match) => match[1]);
        const packages = {
            ...project.dependencies,
            ...project.devDependencies,
        };
        const dependencies = Object.entries(packages)
            .filter(
                ([name]) =>
                    imports.includes(name) ||
                    (name === "tailwindcss" && /className=/.test(source)),
            )
            .map(([name, version]) => `${name} ${version}`);

        const buildScript = "registry:build";
        const outputDirectory =
            project.scripts[buildScript].match(/--output\s+([^\s]+)/)?.[1];
        const manifestFilename = "registry.json";
        const items: { name: string }[] = registry.items;

        return {
            source,
            sourcePath,
            filename,
            componentName: exportName.replace(/([a-z])([A-Z])/g, "$1 $2"),
            exportName,
            dependencies,
            buildCommand: `${project.packageManager.split("@")[0]} ${buildScript}`,
            catalogPath:
                outputDirectory && join(outputDirectory, manifestFilename),
            registryName: registry.name,
            manifestFilename,
            manifest: JSON.stringify(registry, null, 4),
            itemCount: items.length,
            listed: items.some(
                (item) => item.name === basename(filename, ".tsx"),
            ),
        };
    },
);

export async function InstallationContent() {
    return <InstallationSection content={await getInstallationContent()} />;
}
