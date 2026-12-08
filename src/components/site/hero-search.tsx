"use client";

import { ArrowUpRight, Search } from "lucide-react";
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
const resultDelay = 300;
const panelWidth = "w-[min(520px,calc(100vw-2rem))]";

export function HeroSearch({ items }: { items: CatalogItem[] }) {
    const id = useId();
    const button = useRef<HTMLButtonElement>(null);
    const input = useRef<HTMLInputElement>(null);
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [settledQuery, setSettledQuery] = useState("");
    const [selected, setSelected] = useState(-1);

    const showResults =
        open &&
        query.trim().length >= minimumQueryLength &&
        settledQuery.trim().length >= minimumQueryLength;
    const results = showResults
        ? searchComponents(items, settledQuery).slice(0, resultLimit)
        : [];
    const listId = `${id}-results`;

    useEffect(() => {
        const timer = setTimeout(() => setSettledQuery(query), resultDelay);
        return () => clearTimeout(timer);
    }, [query]);

    useEffect(() => {
        function openWithShortcut(event: KeyboardEvent) {
            if (
                !(event.metaKey || event.ctrlKey) ||
                event.key.toLowerCase() !== "k"
            )
                return;
            event.preventDefault();
            setOpen(true);
            input.current?.focus({ preventScroll: true });
        }

        window.addEventListener("keydown", openWithShortcut);
        return () => window.removeEventListener("keydown", openWithShortcut);
    }, []);

    function navigateResults(event: ReactKeyboardEvent<HTMLInputElement>) {
        if (event.nativeEvent.isComposing) return;

        if (event.key === "Escape") {
            event.preventDefault();
            setOpen(false);
            button.current?.focus({ preventScroll: true });
        } else if (event.key === "Enter" && results.length) {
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
        // The 48px box keeps its own height out of the navbar's 44px row.
        <div className="relative -my-0.5 size-12 font-[ui-sans-serif,system-ui,sans-serif]">
            <div
                className={`absolute top-0 right-0 z-10 flex h-12 items-center overflow-hidden rounded-full bg-[#1d1d1d] text-white shadow-[0_12px_28px_rgba(0,0,0,.55)] transition-[width,padding,background-color,color,box-shadow] duration-500 ease-in-out motion-reduce:transition-none ${
                    open ? "w-[min(20rem,calc(100vw-2rem))] px-3" : "w-12 px-0"
                }`}
            >
                <button
                    ref={button}
                    type="button"
                    aria-label="Search components"
                    aria-expanded={open}
                    aria-keyshortcuts="Meta+K Control+K"
                    onClick={() => setOpen(!open)}
                    className="flex h-12 min-w-12 cursor-pointer items-center justify-center rounded-full outline-none focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-focus-ring"
                >
                    <Search size={20} aria-hidden="true" />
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
                    value={query}
                    onChange={(event) => {
                        setQuery(event.target.value);
                        setSelected(-1);
                    }}
                    onKeyDown={navigateResults}
                    placeholder="Search..."
                    className={`min-w-0 border-none bg-transparent text-white outline-none transition-[opacity,width,margin,color] duration-500 placeholder:text-[#777] motion-reduce:transition-none ${
                        open
                            ? "ml-1 w-full opacity-100 delay-150"
                            : "pointer-events-none ml-0 w-0 opacity-0"
                    }`}
                />
            </div>

            {showResults && (
                <div
                    className={`absolute top-[66px] right-0 z-30 rounded-[20px] border border-white/[0.05] bg-[#181818] p-2 text-left shadow-[0_18px_40px_rgba(0,0,0,.4)] ${panelWidth}`}
                >
                    <ul
                        id={listId}
                        role="listbox"
                        aria-label="Matching components"
                    >
                        {results.map((item, index) => (
                            <li
                                key={item.name}
                                role="presentation"
                                className="mb-1.5 last:mb-0"
                            >
                                <Link
                                    id={`${id}-${item.name}`}
                                    href={`/components/${item.name}`}
                                    role="option"
                                    aria-selected={index === selected}
                                    onNavigate={() => {
                                        setOpen(false);
                                        setQuery("");
                                    }}
                                    className="flex h-16 items-center gap-3 rounded-[15px] border border-white/[0.05] bg-[#222] px-3 outline-none focus-visible:border-focus-ring aria-selected:bg-[#2b2b2b]"
                                >
                                    <span
                                        aria-hidden="true"
                                        className="size-[46px] shrink-0 rounded-[12px] border border-white/[0.05] bg-[#2b2b2b]"
                                    />
                                    <span className="min-w-0 flex-1">
                                        <span className="block truncate text-[15px] font-semibold text-[#f1f1f1]">
                                            {item.title}
                                        </span>
                                        <span className="mt-0.5 block truncate text-[12px] text-[#777]">
                                            {item.description}
                                        </span>
                                    </span>
                                    <ArrowUpRight
                                        size={17}
                                        strokeWidth={1.6}
                                        aria-hidden="true"
                                        className="mr-1 shrink-0 text-[#777]"
                                    />
                                </Link>
                            </li>
                        ))}
                    </ul>
                    {!results.length && (
                        <p
                            role="status"
                            className="flex h-[58px] items-center px-3 text-sm text-[#777]"
                        >
                            No components found.
                        </p>
                    )}
                </div>
            )}
        </div>
    );
}
