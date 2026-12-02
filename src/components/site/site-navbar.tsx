import Link from "next/link";
import { Logo } from "./logo";

export function SiteNavbar() {
    return (
        <header className="border-b border-border">
            <nav
                aria-label="Main navigation"
                className="mx-auto grid max-w-7xl grid-cols-[1fr_auto] items-center gap-x-4 px-3 py-1 sm:grid-cols-[auto_1fr_auto] sm:gap-x-6 sm:px-6 sm:py-2"
            >
                <Link
                    href="/"
                    aria-label="Rivunai home"
                    className="flex min-h-11 w-fit touch-manipulation items-center gap-2 rounded-control px-1 text-base font-semibold tracking-tight focus-visible:outline-2 focus-visible:outline-focus-ring"
                >
                    <Logo size={22} className="shrink-0 invert dark:invert-0" />
                    <span>Rivunai</span>
                </Link>

                <ul className="col-span-2 row-start-2 flex items-center gap-4 px-1 text-sm text-muted-foreground sm:col-span-1 sm:col-start-2 sm:row-start-1">
                    <li>
                        <span
                            aria-disabled="true"
                            className="inline-flex min-h-10 items-center"
                        >
                            Components
                        </span>
                    </li>
                    <li>
                        <span
                            aria-disabled="true"
                            className="inline-flex min-h-10 items-center"
                        >
                            Docs
                        </span>
                    </li>
                </ul>

                <div className="col-start-2 row-start-1 flex items-center gap-2 sm:col-start-3">
                    <button
                        type="button"
                        disabled
                        aria-label="Search"
                        className="flex h-11 select-none items-center gap-2 rounded-full border border-border bg-surface px-3 text-sm text-muted-foreground sm:min-w-36"
                    >
                        <svg
                            aria-hidden="true"
                            className="size-4 shrink-0"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                        >
                            <circle cx="11" cy="11" r="6" />
                            <path d="m16 16 3.5 3.5" />
                        </svg>
                        <span className="hidden sm:inline">Search</span>
                        <kbd className="font-mono text-xs sm:ml-auto">⌘K</kbd>
                    </button>
                    <a
                        href="https://github.com/im-pira/rivunai"
                        aria-label="Rivunai on GitHub"
                        className="grid size-11 touch-manipulation place-items-center rounded-full border border-border bg-surface text-foreground hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring active:bg-surface-active"
                    >
                        <svg
                            aria-hidden="true"
                            className="size-[18px]"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                        >
                            <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
                        </svg>
                    </a>
                </div>
            </nav>
        </header>
    );
}
