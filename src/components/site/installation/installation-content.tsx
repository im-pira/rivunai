import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import registry from "../../../../registry.json";
import { InstallationSection } from "./installation-section";

export async function InstallationContent() {
    const source = await readFile(
        resolve(
            process.cwd(),
            "src/components/site/showcase/experiments/pixel-button/pixel-button.tsx",
        ),
        "utf8",
    );

    return (
        <InstallationSection
            source={source}
            manifest={JSON.stringify(
                { name: registry.name, items: registry.items },
                null,
                4,
            )}
            itemCount={registry.items.length}
        />
    );
}
