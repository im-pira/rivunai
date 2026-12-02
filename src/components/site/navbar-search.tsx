"use client";

import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export function NavbarSearch() {
    const [expanded, setExpanded] = useState(false);
    const [animate, setAnimate] = useState(false);
    const inputId = useId();
    const trigger = useRef<HTMLButtonElement>(null);
    const input = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (expanded) input.current?.focus({ preventScroll: true });
    }, [expanded]);

    useEffect(() => {
        function openWithShortcut(event: KeyboardEvent) {
            if (!event.metaKey || event.key.toLowerCase() !== "k") return;

            event.preventDefault();
            setAnimate(false);
            setExpanded(true);
            input.current?.focus({ preventScroll: true });
        }

        window.addEventListener("keydown", openWithShortcut);
        return () => window.removeEventListener("keydown", openWithShortcut);
    }, []);

    return (
        <div
            className={cn(
                "relative flex h-11 shrink-0 items-center overflow-hidden rounded-full bg-surface text-muted-foreground focus-within:outline-2 focus-within:outline-focus-ring",
                expanded
                    ? "w-[34vw] sm:w-[clamp(9rem,calc(100vw-30rem),20rem)]"
                    : "w-[4.5rem]",
                animate &&
                    "motion-safe:transition-[width] motion-safe:duration-500 motion-safe:ease-in-out",
            )}
            onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                    setExpanded(false);
                }
            }}
            onKeyDown={(event) => {
                if (event.key !== "Escape" || !expanded) return;

                event.preventDefault();
                setAnimate(false);
                setExpanded(false);
                trigger.current?.focus();
            }}
        >
            <button
                ref={trigger}
                type="button"
                aria-label={expanded ? "Close search" : "Open search"}
                aria-expanded={expanded}
                aria-controls={inputId}
                aria-keyshortcuts="Meta+K"
                className={cn(
                    "grid h-11 cursor-pointer touch-manipulation place-items-center rounded-full hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-focus-ring active:bg-surface-active",
                    expanded
                        ? "w-10 shrink-0"
                        : "absolute inset-0 justify-items-start pl-3",
                )}
                onClick={(event) => {
                    setAnimate(event.detail > 0);
                    setExpanded(!expanded);
                }}
            >
                <svg
                    aria-hidden="true"
                    className="size-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                >
                    <circle cx="11" cy="11" r="6" />
                    <path d="m16 16 3.5 3.5" />
                </svg>
            </button>
            <input
                ref={input}
                id={inputId}
                type="text"
                inputMode="search"
                aria-label="Search Rivunai"
                placeholder="Search…"
                autoComplete="off"
                disabled={!expanded}
                className={cn(
                    "min-w-0 flex-1 bg-transparent pr-2 text-base text-foreground outline-none placeholder:text-muted-foreground sm:text-sm",
                    expanded ? "opacity-100" : "pointer-events-none opacity-0",
                    animate &&
                        "motion-safe:transition-opacity motion-safe:duration-300",
                    animate && expanded && "motion-safe:delay-150",
                )}
            />
            <kbd
                aria-hidden="true"
                className={cn(
                    "pointer-events-none font-mono text-xs",
                    expanded ? "mr-3 hidden sm:block" : "absolute right-2.5",
                )}
            >
                ⌘K
            </kbd>
        </div>
    );
}
