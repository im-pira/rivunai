"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/site/logo";
import type { CatalogItem } from "@/lib/catalog";
import { ComponentSearch } from "@/components/site/component-search";
import styles from "./workspace.module.css";

const links = [
    { href: "/components", label: "Components" },
    { href: "/docs", label: "Docs" },
];

export function WorkspaceNavbar({ items }: { items: CatalogItem[] }) {
    const pathname = usePathname();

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
                <ComponentSearch items={items} />
            </div>
        </header>
    );
}
