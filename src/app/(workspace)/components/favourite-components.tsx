"use client";

import { ChevronRight, Heart, X } from "lucide-react";
import Link from "next/link";
import styles from "../workspace.module.css";
import type { CatalogItem } from "./catalog";
import { setFavourite, useFavourites } from "./favourites";

export function FavouriteComponents({
    items,
    current,
}: {
    items: CatalogItem[];
    current?: string;
}) {
    const names = useFavourites();
    const favourites = items.filter(({ name }) => names.includes(name));

    return (
        <details className={styles.favourites}>
            <summary className={styles.category}>
                <ChevronRight size={13} aria-hidden="true" />
                <Heart size={15} aria-hidden="true" />
                <span>Favourites</span>
            </summary>
            {favourites.length ? (
                <ul className={styles.tree}>
                    {favourites.map(({ name, title }) => (
                        <li key={name}>
                            <Link
                                href={`/components/${name}`}
                                aria-current={
                                    name === current ? "page" : undefined
                                }
                            >
                                {title}
                            </Link>
                            <button
                                type="button"
                                aria-label={`Remove ${title} from favourites`}
                                title="Remove from favourites"
                                onClick={() => setFavourite(name, false)}
                            >
                                <X size={14} aria-hidden="true" />
                            </button>
                        </li>
                    ))}
                </ul>
            ) : (
                <p>No favourites yet</p>
            )}
        </details>
    );
}
