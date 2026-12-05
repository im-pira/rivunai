"use client";

import { ArrowUpRight, Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { categoryTitle, groupComponents, type CatalogItem } from "./catalog";
import { ComponentExample } from "./component-example";
import { Workspace } from "./workspace";
import styles from "./workspace.module.css";

export function Gallery({ items }: { items: CatalogItem[] }) {
    const [query, setQuery] = useState("");
    const search = query.trim().toLowerCase();
    const matches = items.filter((item) =>
        search
            .split(/\s+/)
            .every((word) =>
                [item.name, item.title, item.description, ...item.categories]
                    .join(" ")
                    .toLowerCase()
                    .includes(word),
            ),
    );
    const groups = groupComponents(matches);

    return (
        <Workspace
            items={items}
            sections={groups.map(([category]) => ({
                id: `category-${category}`,
                title: categoryTitle(category),
            }))}
        >
            <div className={styles.heading}>
                <h1>All Components</h1>
                <p>Browse the collection and try each component live.</p>
            </div>
            <label className={styles.search}>
                <Search size={16} aria-hidden="true" />
                <input
                    type="search"
                    aria-label="Search components"
                    placeholder="Search components"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                />
            </label>
            <p className="sr-only" role="status">
                {matches.length}{" "}
                {matches.length === 1 ? "component" : "components"}
            </p>
            {groups.length === 0 && (
                <p className={styles.empty}>No components found.</p>
            )}
            {groups.map(([category, entries]) => (
                <section
                    key={category}
                    id={`category-${category}`}
                    className={styles.section}
                >
                    <h2>
                        {categoryTitle(category)}{" "}
                        <span className={styles.count}>{entries.length}</span>
                    </h2>
                    <div className={styles.gallery}>
                        {entries.map((item) => (
                            <article key={item.name} className={styles.card}>
                                <div className={styles.canvas}>
                                    <ComponentExample name={item.name} />
                                </div>
                                <Link
                                    href={`/components/${item.name}`}
                                    className={styles.cardLink}
                                >
                                    <div>
                                        <h3>{item.title}</h3>
                                        <p>{item.description}</p>
                                    </div>
                                    <ArrowUpRight
                                        size={16}
                                        aria-hidden="true"
                                    />
                                </Link>
                            </article>
                        ))}
                    </div>
                </section>
            ))}
        </Workspace>
    );
}
