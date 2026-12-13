"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { searchComponents, type CatalogItem } from "@/lib/catalog";
import { canHandleShortcut, matchesCommand } from "@/lib/keyboard-shortcuts";
import { cn } from "@/lib/utils";

export function NavbarSearch({ items }: { items: CatalogItem[] }) {
    const [expanded, setExpanded] = useState(false);
    const [animate, setAnimate] = useState(false);
    const inputId = useId();
    const trigger = useRef<HTMLButtonElement>(null);
    const input = useRef<HTMLInputElement>(null);

    const root = useRef<HTMLDivElement>(null);
    const [query, setQuery] = useState("");
    const [selected, setSelected] = useState(0);
    const results = query.trim() ? searchComponents(items, query) : [];
    const current = results[selected];
    const listId = `${inputId}-results`;

    function open(withAnimation: boolean) {
        // Render now, so focus happens inside the user's tap or key press.
        flushSync(() => {
            setAnimate(withAnimation);
            if (!expanded) {
                setQuery("");
                setSelected(0);
            }
            setExpanded(true);
        });
        input.current?.focus({ preventScroll: true });
    }

    function close() {
        setAnimate(true);
        setExpanded(false);
    }

    useEffect(() => {
        function openWithShortcut(event: KeyboardEvent) {
            if (!matchesCommand(event, "k") || !canHandleShortcut(event))
                return;

            event.preventDefault();
            if (event.repeat) return;

            if (expanded) {
                close();
                trigger.current?.focus();
            } else {
                open(true);
            }
        }

        window.addEventListener("keydown", openWithShortcut);
        return () => window.removeEventListener("keydown", openWithShortcut);
    });

    useEffect(() => {
        if (!expanded) return;

        // Not every browser blurs the input on a click or tap elsewhere.
        function closeOnOutsidePress(event: PointerEvent) {
            if (!root.current?.contains(event.target as Node)) close();
        }

        document.addEventListener("pointerdown", closeOnOutsidePress);
        return () =>
            document.removeEventListener("pointerdown", closeOnOutsidePress);
    }, [expanded]);

    function navigateResults(event: React.KeyboardEvent<HTMLInputElement>) {
        if (event.nativeEvent.isComposing || !current) return;

        if (event.key === "Enter") {
            event.preventDefault();
            document.getElementById(`${inputId}-${current.name}`)?.click();
        } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            const step = event.key === "ArrowDown" ? 1 : -1;
            const next = (selected + step + results.length) % results.length;
            setSelected(next);
            document
                .getElementById(`${inputId}-${results[next].name}`)
                ?.scrollIntoView({ block: "nearest" });
        }
    }

    return (
        <div
            ref={root}
            className="relative flex min-w-0"
            onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                    close();
                }
            }}
            onKeyDown={(event) => {
                if (event.key !== "Escape" || !expanded) return;

                event.preventDefault();
                close();
                trigger.current?.focus();
            }}
        >
            <div
                className={cn(
                    "relative flex h-9 max-w-full shrink-0 items-center overflow-hidden rounded-full bg-surface text-muted-foreground has-[:focus-visible]:bg-surface-hover",
                    expanded
                        ? "w-[clamp(7.5rem,34vw,9rem)] sm:w-[clamp(7.5rem,calc(100vw_-_31rem),var(--navbar-search-width,15rem))]"
                        : "w-[6.5rem]",
                    animate &&
                        "motion-safe:transition-[width] motion-safe:duration-500 motion-safe:ease-in-out",
                )}
            >
                <button
                    ref={trigger}
                    type="button"
                    aria-label={expanded ? "Close search" : "Open search"}
                    aria-expanded={expanded}
                    aria-controls={inputId}
                    aria-keyshortcuts="Meta+K Control+K"
                    // Keeps focus in the input, so this click is not also a blur.
                    onMouseDown={(event) => event.preventDefault()}
                    className={cn(
                        "flex h-9 cursor-pointer touch-manipulation items-center rounded-full hover:text-foreground focus-visible:outline-none active:bg-surface-active",
                        expanded
                            ? "w-8 shrink-0 justify-center"
                            : "absolute inset-0 gap-1.5 pl-2",
                    )}
                    onClick={(event) => {
                        if (expanded) close();
                        else open(event.detail > 0);
                    }}
                >
                    <svg
                        aria-hidden="true"
                        className="size-3.5 shrink-0"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                    >
                        <circle cx="11" cy="11" r="6" />
                        <path d="m16 16 3.5 3.5" />
                    </svg>
                    {!expanded && (
                        <span className="text-xs font-normal">Search</span>
                    )}
                </button>
                <input
                    ref={input}
                    id={inputId}
                    type="text"
                    inputMode="search"
                    role="combobox"
                    aria-label="Search Rivunai"
                    aria-autocomplete="list"
                    aria-expanded={expanded && results.length > 0}
                    aria-controls={listId}
                    aria-activedescendant={
                        expanded && current
                            ? `${inputId}-${current.name}`
                            : undefined
                    }
                    value={query}
                    onChange={(event) => {
                        setQuery(event.target.value);
                        setSelected(0);
                    }}
                    onKeyDown={navigateResults}
                    placeholder="Search…"
                    autoComplete="off"
                    disabled={!expanded}
                    className={cn(
                        "min-w-0 flex-1 bg-transparent pr-2 text-base text-foreground outline-none placeholder:text-muted-foreground sm:text-xs",
                        expanded
                            ? "opacity-100"
                            : "pointer-events-none opacity-0",
                        animate &&
                            expanded &&
                            "motion-safe:transition-opacity motion-safe:delay-150 motion-safe:duration-300",
                    )}
                />
                <kbd
                    aria-hidden="true"
                    className={cn(
                        "pointer-events-none rounded-sm bg-surface-raised px-1 py-0.5 font-mono text-[10px]/3 font-normal",
                        expanded
                            ? "mr-2 hidden sm:block"
                            : "absolute right-1.5",
                    )}
                >
                    ⌘K
                </kbd>
            </div>

            {query.trim() && (
                <div
                    // On phones the panel reaches past the GitHub button.
                    className={cn(
                        "absolute top-full -right-11 z-30 mt-2 w-[min(20rem,calc(100vw-2rem))] rounded-2xl border border-border bg-surface p-1 text-xs sm:right-0",
                        expanded
                            ? "visible opacity-100"
                            : "invisible opacity-0 motion-safe:transition-[opacity,visibility] motion-safe:duration-200",
                    )}
                    onMouseDown={(event) => event.preventDefault()}
                >
                    <ul
                        id={listId}
                        role="listbox"
                        aria-label="Matching components"
                        className="max-h-[min(20rem,55dvh)] overflow-y-auto overscroll-contain"
                    >
                        {results.map((item, index) => (
                            <li key={item.name} role="presentation">
                                <Link
                                    id={`${inputId}-${item.name}`}
                                    href={`/components/${item.name}`}
                                    role="option"
                                    tabIndex={-1}
                                    aria-selected={index === selected}
                                    className="block rounded-xl px-2.5 py-2 aria-selected:bg-surface-hover"
                                    onPointerMove={(event) => {
                                        if (event.pointerType === "mouse")
                                            setSelected(index);
                                    }}
                                    onNavigate={close}
                                >
                                    <span className="block text-foreground">
                                        {item.title}
                                    </span>
                                    <span className="block truncate text-[11px] text-muted-foreground">
                                        {item.description}
                                    </span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                    {!results.length && (
                        <p
                            role="status"
                            className="px-2.5 py-2 text-muted-foreground"
                        >
                            No components found
                        </p>
                    )}
                </div>
            )}
        </div>
    );
}
