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
import { canHandleShortcut, matchesCommand } from "@/lib/keyboard-shortcuts";
import dialogStyles from "./dialog.module.css";
import styles from "./component-search.module.css";

const SUGGESTION_COUNT = 4;

export function ComponentSearch({
    items,
    rectangular = false,
}: {
    items: CatalogItem[];
    rectangular?: boolean;
}) {
    const id = useId();
    const dialog = useRef<HTMLDialogElement>(null);
    const input = useRef<HTMLInputElement>(null);
    const [query, setQuery] = useState("");
    const [selected, setSelected] = useState(0);
    const suggesting = !query.trim();
    const results = suggesting
        ? items.slice(0, SUGGESTION_COUNT)
        : searchComponents(items, query);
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
                !matchesCommand(event, "k") ||
                !canHandleShortcut(event, dialog.current)
            )
                return;
            event.preventDefault();
            if (event.repeat) return;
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
                className={styles.trigger}
                data-rectangular={rectangular || undefined}
                aria-label="Search components"
                aria-haspopup="dialog"
                aria-keyshortcuts="Meta+K Control+K"
                onClick={(event) => openSearch(event.detail > 0)}
            >
                <Search size={15} aria-hidden="true" />
                <span>Search components</span>
                <kbd aria-hidden="true">⌘K</kbd>
            </button>
            <dialog
                ref={dialog}
                className={`${dialogStyles.dialog} ${styles.searchDialog}`}
                aria-label="Search components"
                onKeyDown={(event) => {
                    if (event.key !== "Escape" || event.nativeEvent.isComposing)
                        return;

                    // A search input can consume Escape to clear its value.
                    event.preventDefault();
                    event.currentTarget.removeAttribute("data-animate");
                    event.currentTarget.close();
                }}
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
                    <div
                        className={styles.resultsPanel}
                        hidden={!results.length}
                    >
                        {suggesting && (
                            <p className={styles.suggestionsLabel}>
                                Suggestions
                            </p>
                        )}
                        <ul
                            id={listId}
                            role="listbox"
                            aria-label={
                                suggesting
                                    ? "Suggested components"
                                    : "Matching components"
                            }
                            className={styles.searchResults}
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
                                        onNavigate={() =>
                                            dialog.current?.close()
                                        }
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
                    </div>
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
