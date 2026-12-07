import type { Metadata } from "next";
import Link from "next/link";
import { registryItemUrl, shadcnPackage, siteUrl } from "@/lib/site";
import registry from "../../../../../registry.json";
import { CodeBlock } from "../../components/[name]/code-block";
import { DocsPage } from "../docs-page";
import { PackageCommands } from "../package-commands";

export const metadata: Metadata = {
    title: "CLI installation",
    description: "Add Rivunai components with the shadcn CLI.",
    alternates: { canonical: "/docs/cli" },
};

export default function CliPage() {
    return (
        <DocsPage
            path="/docs/cli"
            title="CLI"
            intro="The shadcn CLI downloads a component’s files from the Rivunai registry and installs its dependencies."
            sections={[
                {
                    id: "before",
                    title: "Before you start",
                    content: (
                        <p>
                            Your project needs the setup in{" "}
                            <Link href="/docs">Getting Started</Link>, including{" "}
                            <code>components.json</code>.
                        </p>
                    ),
                },
                {
                    id: "add",
                    title: "Add a component",
                    content: (
                        <>
                            <PackageCommands
                                command={`{run} ${shadcnPackage} add ${registryItemUrl("delete-button")}`}
                            />
                            <p>
                                Files land in{" "}
                                <code>components/rivunai/delete-button/</code>{" "}
                                inside your components directory. They are yours
                                to edit.
                            </p>
                        </>
                    ),
                },
                {
                    id: "commands",
                    title: "All components",
                    content: (
                        <>
                            <p>
                                Each component page also shows its command,
                                props, and usage.
                            </p>
                            <PackageCommands
                                command={registry.items
                                    .map(
                                        ({ name }) =>
                                            `{run} ${shadcnPackage} add ${registryItemUrl(name)}`,
                                    )
                                    .join("\n")}
                            />
                        </>
                    ),
                },
                {
                    id: "registry",
                    title: "Registry",
                    content: (
                        <>
                            <p>The catalog lists every item.</p>
                            <CodeBlock
                                label="Catalog URL"
                                source={`${siteUrl}/r/registry.json`}
                            />
                        </>
                    ),
                },
                {
                    id: "tested",
                    title: "What was tested",
                    content: (
                        <ul>
                            <li>
                                pnpm: all {registry.items.length} components in
                                fresh Next.js and Vite projects, followed by a
                                production build.
                            </li>
                            <li>
                                npm, Yarn 4, and Bun: Delete Button in a fresh
                                Vite project.
                            </li>
                        </ul>
                    ),
                },
            ]}
        />
    );
}
