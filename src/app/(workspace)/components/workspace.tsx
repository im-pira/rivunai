import { BookOpen, ChevronRight, Folder, LayoutGrid } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import {
    categoryTitle,
    groupComponents,
    type CatalogItem,
} from "@/lib/catalog";
import { docsPages } from "../docs/pages";
import { WorkspaceSidebar } from "../workspace-shell";
import { FavouriteComponents } from "./favourite-components";
import { SectionContents } from "./section-contents";
import styles from "../workspace.module.css";

// Changelog sits in the sidebar only: it is not a way to install.
const [gettingStarted, ...guides] = docsPages;
const sidebarPages = [
    gettingStarted,
    { href: "/changelog", title: "Changelog" },
    ...guides,
];

export function Workspace({
    items,
    current,
    gallery = false,
    trackSections = false,
    docs,
    sections,
    children,
}: {
    items: CatalogItem[];
    current?: string;
    gallery?: boolean;
    trackSections?: boolean;
    /** Path of the current documentation page. */
    docs?: string;
    sections: { id: string; title: string }[];
    children: ReactNode;
}) {
    return (
        <div className={styles.columns} data-wide={gallery || undefined}>
            <WorkspaceSidebar>
                <nav aria-label="Component library">
                    {docs && (
                        <details open>
                            <summary className={styles.category}>
                                <ChevronRight size={13} aria-hidden="true" />
                                <BookOpen size={15} aria-hidden="true" />
                                <span>Documentation</span>
                                <span className={styles.count}>
                                    {sidebarPages.length}
                                </span>
                            </summary>
                            <ul className={styles.tree}>
                                {sidebarPages.map(({ href, title }) => (
                                    <li key={href}>
                                        <Link
                                            href={href}
                                            aria-current={
                                                docs === href
                                                    ? "page"
                                                    : undefined
                                            }
                                        >
                                            {title}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </details>
                    )}
                    <Link
                        href="/components"
                        aria-current={gallery ? "page" : undefined}
                        className={styles.sideLink}
                    >
                        <LayoutGrid size={15} aria-hidden="true" />
                        <span>All Components</span>
                        <span className={styles.count}>{items.length}</span>
                    </Link>
                    <FavouriteComponents items={items} current={current} />
                    {groupComponents(items).map(([category, entries]) => (
                        <details key={category} open>
                            <summary className={styles.category}>
                                <ChevronRight size={13} aria-hidden="true" />
                                <Folder size={15} aria-hidden="true" />
                                <span>{categoryTitle(category)}</span>
                                <span className={styles.count}>
                                    {entries.length}
                                </span>
                            </summary>
                            <ul className={styles.tree}>
                                {entries.map((item) => (
                                    <li key={item.name}>
                                        <Link
                                            href={`/components/${item.name}`}
                                            aria-current={
                                                current === item.name
                                                    ? "page"
                                                    : undefined
                                            }
                                        >
                                            {item.title}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </details>
                    ))}
                </nav>
            </WorkspaceSidebar>
            <main
                className={styles.main}
                data-component-detail={trackSections || undefined}
                data-docs={Boolean(docs) || undefined}
            >
                {children}
            </main>
            {sections.length > 0 && (
                <aside className={styles.contents}>
                    {trackSections ? (
                        <SectionContents sections={sections} />
                    ) : (
                        <nav aria-label="On this page">
                            <p>On this page</p>
                            <ul>
                                {sections.map(({ id, title }) => (
                                    <li key={id}>
                                        <a href={`#${id}`}>{title}</a>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    )}
                </aside>
            )}
        </div>
    );
}
