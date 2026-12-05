import { readFile } from "node:fs/promises";
import { relative, resolve } from "node:path";
import { ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import config from "../../../../../components.json";
import project from "../../../../../package.json";
import registry from "../../../../../registry.json";
import { Workspace } from "../workspace";
import styles from "../../workspace.module.css";
import { InstallCommand } from "./install-command";
import { PreviewTabs } from "./preview-tabs";

const sections = [
    { id: "example", title: "Example" },
    { id: "installation", title: "Installation" },
    { id: "usage", title: "Usage" },
    { id: "dependencies", title: "Dependencies" },
];

type Props = { params: Promise<{ name: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
    return registry.items.map(({ name }) => ({ name }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { name } = await params;
    const item = registry.items.find((entry) => entry.name === name);
    if (!item) notFound();

    return { title: `${item.title} · Rivunai`, description: item.description };
}

export default async function ComponentPage({ params }: Props) {
    const { name } = await params;
    const item = registry.items.find((entry) => entry.name === name);
    if (!item) notFound();

    const files = await Promise.all(
        item.files.map(async (file) => ({
            filename: relative(`src/registry/${name}`, file.path),
            source: await readFile(
                resolve(
                    process.cwd(),
                    "src/registry",
                    file.path.slice("src/registry/".length),
                ),
                "utf8",
            ),
        })),
    );
    const example = await readFile(
        resolve(process.cwd(), "src/examples", `${name}.tsx`),
        "utf8",
    );
    const entry = item.files.find(({ type }) => type === item.type);
    const usage =
        entry &&
        example.replace(
            `@/${entry.path.slice("src/".length).replace(/\.tsx$/, "")}`,
            entry.target
                .replace(/^@components\//, `${config.aliases.components}/`)
                .replace(/\.tsx$/, ""),
        );

    return (
        <Workspace
            items={registry.items}
            current={item.name}
            sections={sections}
        >
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <Link href="/components">All Components</Link>
                <ChevronRight size={13} aria-hidden="true" />
                <span aria-current="page">{item.title}</span>
            </nav>
            <div className={styles.heading}>
                <h1>{item.title}</h1>
                <p>{item.description}</p>
            </div>
            <section id="example" className={styles.section}>
                <h2 className="sr-only">Example</h2>
                <PreviewTabs name={item.name} files={files} />
            </section>
            <section id="installation" className={styles.section}>
                <h2>Installation</h2>
                <p>{item.docs}</p>
                <InstallCommand
                    path={`/r/${item.name}.json`}
                    cli={project.devDependencies.shadcn}
                />
            </section>
            <section id="usage" className={styles.section}>
                <h2>Usage</h2>
                <pre className={styles.command} tabIndex={0}>
                    <code>{usage}</code>
                </pre>
            </section>
            <section id="dependencies" className={styles.section}>
                <h2>Dependencies</h2>
                {item.dependencies.length ? (
                    <ul className={styles.dependencies}>
                        {item.dependencies.map((dependency) => (
                            <li key={dependency}>
                                <code>{dependency}</code>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p>No additional dependencies.</p>
                )}
            </section>
        </Workspace>
    );
}
