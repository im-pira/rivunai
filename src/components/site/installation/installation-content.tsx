import { readFile } from "node:fs/promises";
import { basename, resolve } from "node:path";
import { cache } from "react";
import { assistantPrompt, registryItemUrl, shadcnPackage } from "@/lib/site";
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

        return {
            source,
            sourcePath,
            filename,
            componentName: item.title,
            exportName,
            dependencies: item.dependencies,
            files: item.files.map(({ path }) => basename(path)),
            command: `npx ${shadcnPackage} add ${registryItemUrl(item.name)}`,
            prompt: assistantPrompt(item),
        };
    },
);

export async function InstallationContent() {
    return <InstallationSection content={await getInstallationContent()} />;
}
