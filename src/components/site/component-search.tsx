"use client";

import { CornerDownLeft, Search } from "lucide-react";
import Link from "next/link";
import {
    useEffect,
    useId,
    useRef,
    useState,
    type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { searchComponents, type CatalogItem } from "@/lib/catalog";
import styles from "./component-search.module.css";

export function ComponentSearch({
    items,
    compact = false,
}: {
    items: CatalogItem[];
    /** The shorter trigger used in the landing page navbar. */
    compact?: boolean;
}) {
    const id = useId();
    const dialog = useRef<HTMLDialogElement>(null);
    const input = useRef<HTMLInputElement>(null);
    const [query, setQuery] = useState("");
    const [selected, setSelected] = useState(0);
    const results = searchComponents(items, query);
    const current = results[selected];
    const listId = `${id}-results`;

    function openSearch(animate: boolean) {
        const modal = dialog.current;
        if (!modal || modal.open) return;

        setQuery("");
        setSelected(0);
        modal.toggleAttribute("data-animate", animate);
        modal.showModal();
        input.current?.focus({ preventScroll: true });
    }

    useEffect(() => {
        function openWithShortcut(event: KeyboardEvent) {
            if (
                !(event.metaKey || event.ctrlKey) ||
                event.key.toLowerCase() !== "k"
            )
                return;
            event.preventDefault();
            openSearch(false);
        }

        window.addEventListener("keydown", openWithShortcut);
        return () => window.removeEventListener("keydown", openWithShortcut);
    }, []);

    function navigateResults(event: ReactKeyboardEvent<HTMLInputElement>) {
        if (event.nativeEvent.isComposing || !results.length) return;

        if (event.key === "Enter" && current) {
            event.preventDefault();
            document.getElementById(`${id}-${current.name}`)?.click();
        } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            const direction = event.key === "ArrowDown" ? 1 : -1;
            const next =
                (selected + direction + results.length) % results.length;
            setSelected(next);
            document
                .getElementById(`${id}-${results[next].name}`)
                ?.scrollIntoView({ block: "nearest" });
        }
    }

    return (
        <>
            <button
                type="button"
                className={
                    compact
                        ? `${styles.trigger} ${styles.compact}`
                        : styles.trigger
                }
                aria-label="Search components"
                aria-haspopup="dialog"
                aria-keyshortcuts="Meta+K Control+K"
                onClick={(event) => openSearch(event.detail > 0)}
            >
                <Search size={15} aria-hidden="true" />
                <span>{compact ? "Search" : "Search components"}</span>
                <kbd aria-hidden="true">⌘K</kbd>
            </button>
            <dialog
                ref={dialog}
                className={styles.searchDialog}
                aria-label="Search components"
                onCancel={() => dialog.current?.removeAttribute("data-animate")}
                onClick={(event) => {
                    if (event.target === event.currentTarget)
                        dialog.current?.close();
                }}
            >
                <div className={styles.searchPalette}>
                    <div className={styles.dialogField}>
                        <Search size={17} aria-hidden="true" />
                        <input
                            ref={input}
                            type="search"
                            role="combobox"
                            aria-label="Find a component"
                            aria-autocomplete="list"
                            aria-expanded={results.length > 0}
                            aria-controls={listId}
                            aria-activedescendant={
                                current ? `${id}-${current.name}` : undefined
                            }
                            placeholder="Search components"
                            value={query}
                            onKeyDown={navigateResults}
                            onChange={(event) => {
                                setQuery(event.target.value);
                                setSelected(0);
                            }}
                        />
                        <button
                            type="button"
                            className={styles.searchEscape}
                            aria-label="Close search"
                            onClick={() => dialog.current?.close()}
                        >
                            <kbd>Esc</kbd>
                        </button>
                    </div>
                    <ul
                        id={listId}
                        role="listbox"
                        aria-label="Matching components"
                        className={styles.searchResults}
                        hidden={!results.length}
                    >
                        {results.map((item, index) => (
                            <li key={item.name} role="presentation">
                                <Link
                                    id={`${id}-${item.name}`}
                                    href={`/components/${item.name}`}
                                    role="option"
                                    tabIndex={-1}
                                    aria-selected={index === selected}
                                    onPointerMove={(event) => {
                                        if (event.pointerType === "mouse")
                                            setSelected(index);
                                    }}
                                    onNavigate={() => dialog.current?.close()}
                                >
                                    <span>
                                        {item.title}
                                        <small>{item.description}</small>
                                    </span>
                                    {index === selected && (
                                        <CornerDownLeft
                                            size={14}
                                            aria-hidden="true"
                                        />
                                    )}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    {!results.length && (
                        <p className={styles.noResults} role="status">
                            No components found.
                        </p>
                    )}
                </div>
            </dialog>
        </>
    );
}
