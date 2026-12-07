import type { Metadata } from "next";
import Link from "next/link";
import registry from "../../../../../registry.json";
import styles from "../../workspace.module.css";
import { DocsPage } from "../docs-page";

export const metadata: Metadata = {
    title: "Manual installation",
    description: "Copy Rivunai component source into your project by hand.",
    alternates: { canonical: "/docs/manual" },
};

export default function ManualPage() {
    return (
        <DocsPage
            path="/docs/manual"
            title="Manual"
            intro="Copy the source yourself. No shadcn setup is needed."
            sections={[
                {
                    id: "before",
                    title: "Before you start",
                    content: (
                        <p>
                            Set up React, Tailwind CSS v4, and the{" "}
                            <code>@/</code> alias as described in{" "}
                            <Link href="/docs">Getting Started</Link>. You can
                            skip the shadcn step.
                        </p>
                    ),
                },
                {
                    id: "steps",
                    title: "Steps",
                    content: (
                        <ol>
                            <li>
                                Open a component page and choose the{" "}
                                <strong>Manual</strong> tab under Installation.
                            </li>
                            <li>
                                Run the dependency command, if one is shown.
                                Some components have none.
                            </li>
                            <li>
                                Create every file at the path above its code
                                block, using the Copy button. Include them all,
                                or imports will fail.
                            </li>
                            <li>
                                Copy the example from the <strong>Usage</strong>{" "}
                                section into your app, for instance as{" "}
                                <code>src/components/example.tsx</code>, and
                                render it.
                            </li>
                        </ol>
                    ),
                },
                {
                    id: "components",
                    title: "Choose a component",
                    content: (
                        <ul className={styles.dependencies}>
                            {registry.items.map(({ name, title }) => (
                                <li key={name}>
                                    <Link
                                        href={`/components/${name}#installation`}
                                    >
                                        {title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    ),
                },
            ]}
        />
    );
}
