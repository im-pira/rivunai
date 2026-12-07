import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { MakingTag } from "@/components/site/making-tag";
import registry from "../../../../registry.json";
import { Workspace } from "../components/workspace";
import styles from "../workspace.module.css";
import docs from "./docs.module.css";

export type DocsSection = { id: string; title: string; content: ReactNode };

export function DocsPage({
    path,
    title,
    making = false,
    intro,
    sections,
}: {
    path: string;
    title: string;
    making?: boolean;
    intro: ReactNode;
    sections: DocsSection[];
}) {
    return (
        <Workspace
            items={registry.items}
            docs={path}
            sections={sections.map(({ id, title }) => ({ id, title }))}
            trackSections
        >
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <Link href="/docs">Documentation</Link>
                <ChevronRight size={13} aria-hidden="true" />
                <span aria-current="page">{title}</span>
            </nav>
            <div className={styles.heading}>
                <h1>
                    {title} {making && <MakingTag />}
                </h1>
                <p>{intro}</p>
            </div>
            {sections.map(({ id, title, content }) => (
                <section
                    key={id}
                    id={id}
                    className={`${styles.section} ${docs.section}`}
                >
                    <h2>{title}</h2>
                    {content}
                </section>
            ))}
        </Workspace>
    );
}
