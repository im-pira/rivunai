import type { Metadata } from "next";
import Link from "next/link";
import registry from "../../../../registry.json";
import { Workspace } from "../components/workspace";
import styles from "../workspace.module.css";

export const metadata: Metadata = { title: "Documentation · Rivunai" };

export default function DocsPage() {
    return (
        <Workspace
            items={registry.items}
            sections={[{ id: "installation", title: "Installation" }]}
        >
            <div className={styles.heading}>
                <h1>Documentation</h1>
                <p>
                    Install Rivunai components into your React project and
                    customize the source in your own codebase.
                </p>
            </div>
            <section id="installation" className={styles.section}>
                <h2>Installation</h2>
                <p>
                    Open a component to find its setup requirements, shadcn CLI
                    command, source, and usage example.
                </p>
                <ul className={styles.docsLinks}>
                    {registry.items.map(({ name, title }) => (
                        <li key={name}>
                            <Link href={`/components/${name}#installation`}>
                                {title}
                            </Link>
                        </li>
                    ))}
                </ul>
            </section>
        </Workspace>
    );
}
