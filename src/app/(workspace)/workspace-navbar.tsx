"use client";

import { ArrowUpRight, Search } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/site/logo";
import { searchComponents, type CatalogItem } from "./components/catalog";
import styles from "./workspace.module.css";

const links = [
    { href: "/components", label: "Components" },
    { href: "/docs", label: "Docs" },
];

export function WorkspaceNavbar({
    items,
    repository,
}: {
    items: CatalogItem[];
    repository: string;
}) {
    const pathname = usePathname();
    const dialog = useRef<HTMLDialogElement>(null);
    const [query, setQuery] = useState("");
    const results = searchComponents(items, query);

    useEffect(() => {
        function openSearch(event: KeyboardEvent) {
            if (
                !(event.metaKey || event.ctrlKey) ||
                event.key.toLowerCase() !== "k"
            )
                return;

            event.preventDefault();
            if (!dialog.current?.open) dialog.current?.showModal();
        }

        window.addEventListener("keydown", openSearch);
        return () => window.removeEventListener("keydown", openSearch);
    }, []);

    return (
        <header className={styles.header}>
            <Link
                href="/"
                prefetch
                className={styles.brand}
                aria-label="Rivunai home"
            >
                <Logo size={20} />
                <span>Rivunai</span>
            </Link>
            <nav aria-label="Workspace navigation" className={styles.headerNav}>
                {links.map(({ href, label }) => (
                    <Link
                        key={href}
                        href={href}
                        prefetch
                        aria-current={
                            pathname === href || pathname.startsWith(`${href}/`)
                                ? "page"
                                : undefined
                        }
                    >
                        {label}
                    </Link>
                ))}
            </nav>
            <div className={styles.headerActions}>
                <button
                    type="button"
                    className={styles.searchTrigger}
                    aria-label="Search components"
                    aria-haspopup="dialog"
                    aria-keyshortcuts="Meta+K Control+K"
                    onClick={() => dialog.current?.showModal()}
                >
                    <Search size={15} aria-hidden="true" />
                    <span>Search components</span>
                    <kbd aria-hidden="true">⌘K</kbd>
                </button>
                <a
                    href={repository}
                    className={styles.action}
                    aria-label="Star Rivunai on GitHub"
                >
                    <svg
                        aria-hidden="true"
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                    >
                        <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.6-3.37-1.18-3.37-1.18-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.82.09-.65.35-1.08.64-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
                    </svg>
                    <span>Star</span>
                </a>
                <button
                    type="button"
                    disabled
                    title="Sign in is unavailable"
                    className={styles.action}
                >
                    Sign in
                </button>
                <button
                    type="button"
                    disabled
                    title="Pro access is unavailable"
                    className={`${styles.action} ${styles.pro}`}
                >
                    Get Pro
                </button>
            </div>
            <dialog
                ref={dialog}
                className={styles.searchDialog}
                aria-label="Search components"
                onClose={() => setQuery("")}
            >
                <div className={styles.dialogField}>
                    <Search size={16} aria-hidden="true" />
                    <input
                        type="search"
                        aria-label="Find a component"
                        placeholder="Search components"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                    />
                    <button
                        type="button"
                        className={styles.action}
                        onClick={() => dialog.current?.close()}
                    >
                        Close
                    </button>
                </div>
                {results.length ? (
                    <ul className={styles.searchResults}>
                        {results.map((item) => (
                            <li key={item.name}>
                                <Link
                                    href={`/components/${item.name}`}
                                    onNavigate={() => dialog.current?.close()}
                                >
                                    <span>
                                        {item.title}
                                        <small>{item.description}</small>
                                    </span>
                                    <ArrowUpRight
                                        size={15}
                                        aria-hidden="true"
                                    />
                                </Link>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className={styles.noResults} role="status">
                        No components found.
                    </p>
                )}
            </dialog>
        </header>
    );
}
