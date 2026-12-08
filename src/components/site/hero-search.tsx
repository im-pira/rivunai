"use client";

import {
    ArrowUpRight,
    Component,
    CreditCard,
    MousePointerClick,
    Search,
    SlidersHorizontal,
} from "lucide-react";
import Link from "next/link";
import {
    useEffect,
    useId,
    useRef,
    useState,
    type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { searchComponents, type CatalogItem } from "@/lib/catalog";

const minimumQueryLength = 2;
const resultLimit = 3;
const categoryIcons: Partial<Record<string, typeof Component>> = {
    buttons: MousePointerClick,
    cards: CreditCard,
    interactive: SlidersHorizontal,
};

export function HeroSearch({ items }: { items: CatalogItem[] }) {
    const id = useId();
    const root = useRef<HTMLDivElement>(null);
    const button = useRef<HTMLButtonElement>(null);
    const input = useRef<HTMLInputElement>(null);
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [selected, setSelected] = useState(-1);
    // Pointer toggles widen smoothly; keyboard toggles are instant.
    const [animate, setAnimate] = useState(false);

    const showResults = open && query.trim().length >= minimumQueryLength;
    const results = showResults
        ? searchComponents(items, query).slice(0, resultLimit)
        : [];
    const listId = `${id}-results`;

    useEffect(() => {
        function handleShortcut(event: KeyboardEvent) {
            if (
                (event.metaKey || event.ctrlKey) &&
                event.key.toLowerCase() === "k"
            ) {
                event.preventDefault();
                setAnimate(false);
                setOpen(true);
                input.current?.focus({ preventScroll: true });
            } else if (event.key === "Escape" && !event.isComposing && open) {
                event.preventDefault();
                setAnimate(false);
                setOpen(false);
                if (root.current?.contains(document.activeElement))
                    button.current?.focus({ preventScroll: true });
            }
        }

        window.addEventListener("keydown", handleShortcut);
        return () => window.removeEventListener("keydown", handleShortcut);
    }, [open]);

    function navigateResults(event: ReactKeyboardEvent<HTMLInputElement>) {
        if (event.nativeEvent.isComposing) return;

        if (event.key === "Enter" && results.length) {
            event.preventDefault();
            const result = results[Math.max(selected, 0)];
            document.getElementById(`${id}-${result.name}`)?.click();
        } else if (
            (event.key === "ArrowDown" || event.key === "ArrowUp") &&
            results.length
        ) {
            event.preventDefault();
            const step = event.key === "ArrowDown" ? 1 : -1;
            const from = selected < 0 && step < 0 ? 0 : selected;
            setSelected((from + step + results.length) % results.length);
        }
    }

    return (
        <div ref={root} className="relative size-[34px] sm:w-[180px]">
            <div
                className={`absolute top-0 right-0 z-10 flex h-[34px] items-center overflow-hidden rounded-[10px] border border-border bg-surface text-foreground has-[button:focus-visible]:outline-2 has-[button:focus-visible]:outline-focus-ring ${
                    animate
                        ? "transition-[width] duration-200 ease-out motion-reduce:transition-none"
                        : ""
                } ${
                    open
                        ? "w-[min(20rem,calc(100vw-8.75rem))] sm:w-80"
                        : "w-[34px] hover:bg-surface-hover sm:w-[180px]"
                }`}
            >
                <button
                    ref={button}
                    type="button"
                    aria-label="Search components"
                    aria-expanded={open}
                    aria-keyshortcuts="Meta+K Control+K"
                    onClick={(event) => {
                        setAnimate(event.detail > 0);
                        setOpen(!open);
                    }}
                    // While closed, the whole pill is the button's click area.
                    className={`flex size-8 shrink-0 cursor-pointer items-center justify-center outline-none ${
                        open ? "" : "after:absolute after:inset-0"
                    }`}
                >
                    <Search
                        size={14}
                        aria-hidden="true"
                        className="text-muted-foreground"
                    />
                </button>

                <input
                    ref={input}
                    role="combobox"
                    aria-label="Find a component"
                    aria-autocomplete="list"
                    aria-expanded={results.length > 0}
                    aria-controls={listId}
                    aria-activedescendant={
                        results[selected]
                            ? `${id}-${results[selected].name}`
                            : undefined
                    }
                    tabIndex={open ? 0 : -1}
                    value={open ? query : ""}
                    onChange={(event) => {
                        setQuery(event.target.value);
                        setSelected(-1);
                    }}
                    onKeyDown={navigateResults}
                    placeholder="Search"
                    // 16px on phones stops iOS from zooming in on focus.
                    className={`w-0 min-w-0 flex-1 bg-transparent text-base font-medium outline-none sm:text-[13px] ${
                        open
                            ? "placeholder:text-muted-foreground"
                            : "placeholder:text-foreground"
                    }`}
                />

                {!open && (
                    <kbd
                        aria-hidden="true"
                        className="mr-1.5 hidden shrink-0 rounded-[5px] border border-border px-1 font-mono text-[11px]/4 text-muted-foreground sm:block"
                    >
                        ⌘K
                    </kbd>
                )}
            </div>

            {showResults && (
                <div className="absolute top-10 right-0 z-30 w-[min(20rem,calc(100vw-2rem))] rounded-[10px] border border-border bg-surface p-1 text-left text-foreground">
                    <ul
                        id={listId}
                        role="listbox"
                        aria-label="Matching components"
                    >
                        {results.map((item, index) => {
                            const Icon =
                                categoryIcons[item.categories[0]] ?? Component;

                            return (
                                <li key={item.name} role="presentation">
                                    <Link
                                        id={`${id}-${item.name}`}
                                        href={`/components/${item.name}`}
                                        role="option"
                                        aria-selected={index === selected}
                                        onNavigate={() => {
                                            setOpen(false);
                                            setQuery("");
                                        }}
                                        className="flex h-12 items-center gap-2.5 rounded-[6px] px-2.5 outline-none hover:bg-surface-hover focus-visible:bg-surface-hover aria-selected:bg-surface-hover"
                                    >
                                        <Icon
                                            size={15}
                                            aria-hidden="true"
                                            className="shrink-0 text-muted-foreground"
                                        />
                                        <span className="min-w-0 flex-1">
                                            <span className="block truncate text-[13px] font-medium">
                                                {item.title}
                                            </span>
                                            <span className="block truncate text-xs text-muted-foreground">
                                                {item.description}
                                            </span>
                                        </span>
                                        <ArrowUpRight
                                            size={14}
                                            aria-hidden="true"
                                            className="shrink-0 text-muted-foreground"
                                        />
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                    {!results.length && (
                        <p
                            role="status"
                            className="flex h-10 items-center px-2.5 text-[13px] text-muted-foreground"
                        >
                            No components found.
                        </p>
                    )}
                </div>
            )}
        </div>
    );
}
