import { readFile } from "node:fs/promises";
import { basename, resolve } from "node:path";
import { cache } from "react";
import project from "../../../../package.json";
import registry from "../../../../registry.json";
import { InstallationSection } from "./installation-section";

export const getInstallationContent = cache(
    async function getInstallationContent() {
        const item = registry.items.find(
            ({ name }) => name === "delete-button",
        );
        const sourcePath = item?.files.find(
            ({ type }) => type === item.type,
        )?.path;

        if (!item || !sourcePath)
            throw new Error(
                "Expected the Delete Button registry entry and source file.",
            );

        const source = await readFile(
            resolve(
                process.cwd(),
                "src/registry",
                sourcePath.slice("src/registry/".length),
            ),
            "utf8",
        );
        const filename = basename(sourcePath);
        const exportName = source.match(/^export default function (\w+)/m)?.[1];

        if (!exportName)
            throw new Error(`Expected a named default export in ${sourcePath}`);

        const manifestFilename = "registry.json";

        return {
            source,
            sourcePath,
            filename,
            componentName: item.title,
            exportName,
            dependencies: item.dependencies,
            buildCommand: `${project.packageManager.split("@")[0]} registry:build`,
            catalogPath: `public/r/${manifestFilename}`,
            registryName: registry.name,
            manifestFilename,
            manifest: JSON.stringify(registry, null, 4),
            itemCount: registry.items.length,
        };
    },
);

export async function InstallationContent() {
    return <InstallationSection content={await getInstallationContent()} />;
}
