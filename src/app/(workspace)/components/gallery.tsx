"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import {
    categoryTitle,
    groupComponents,
    type CatalogItem,
} from "@/lib/catalog";
import { FavouriteButton } from "./[name]/favourite-button";
import { ComponentExample } from "./component-example";
import { FitPreview } from "./fit-preview";
import { Workspace } from "./workspace";
import styles from "../workspace.module.css";

export function Gallery({ items }: { items: CatalogItem[] }) {
    const [filter, setFilter] = useState<string | null>(null);
    const allGroups = groupComponents(items);
    const groups = allGroups.filter(
        ([category]) => !filter || category === filter,
    );
    const shown = groups.reduce(
        (total, [, entries]) => total + entries.length,
        0,
    );

    return (
        <Workspace gallery items={items} sections={[]}>
            <div className={styles.galleryHeading}>
                <h1>Components</h1>
                <span className={styles.plainCount}>{items.length}</span>
            </div>
            <p className={styles.galleryIntro}>
                Browse the collection and try each component live.
            </p>
            <div
                role="group"
                aria-label="Filter components"
                className={styles.filters}
            >
                {[
                    [null, "All"],
                    ...allGroups.map(([category]) => [
                        category,
                        categoryTitle(category),
                    ]),
                ].map(([category, label]) => (
                    <button
                        key={category ?? "all"}
                        type="button"
                        aria-pressed={filter === category}
                        onClick={() => setFilter(category)}
                    >
                        {label}
                    </button>
                ))}
            </div>
            <p className="sr-only" role="status">
                {shown} {shown === 1 ? "component" : "components"}
            </p>
            {groups.map(([category, entries]) => (
                <section
                    key={category}
                    id={`category-${category}`}
                    className={styles.section}
                >
                    <h2>
                        {categoryTitle(category)}{" "}
                        <span className={styles.plainCount}>
                            {entries.length}
                        </span>
                    </h2>
                    <div className={styles.gallery}>
                        {entries.map((item) => (
                            <article key={item.name} className={styles.card}>
                                <FitPreview>
                                    <ComponentExample name={item.name} />
                                </FitPreview>
                                <div className={styles.cardFooter}>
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
                                    <FavouriteButton
                                        name={item.name}
                                        label={`Favourite ${item.title}`}
                                    />
                                </div>
                            </article>
                        ))}
                    </div>
                </section>
            ))}
        </Workspace>
    );
}
