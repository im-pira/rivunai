import type { CatalogItem } from "@/lib/catalog";
import { ComponentSearch } from "./component-search";

export function NavbarSearch({ items }: { items: CatalogItem[] }) {
    return (
        <ComponentSearch
            items={items}
            alwaysAnimate
            trigger={{
                className:
                    "relative flex h-9 w-[6.5rem] shrink-0 cursor-pointer touch-manipulation items-center gap-1.5 overflow-hidden rounded-full bg-surface pl-2 text-muted-foreground hover:text-foreground focus-visible:bg-surface-hover focus-visible:outline-none active:bg-surface-active",
                content: (
                    <>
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
                        <span className="text-xs font-normal">Search</span>
                        <kbd
                            aria-hidden="true"
                            className="pointer-events-none absolute right-1.5 rounded-sm bg-surface-raised px-1 py-0.5 font-mono text-[10px]/3 font-normal"
                        >
                            ⌘K
                        </kbd>
                    </>
                ),
            }}
        />
    );
}
