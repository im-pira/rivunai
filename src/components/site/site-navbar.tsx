"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AccountControl } from "./account/account-control";
import { Logo } from "./logo";
import registry from "../../../registry.json";
import { NavbarSearch } from "./navbar-search";
import { UnreadyAction } from "./unready-action";
import styles from "./site-navbar.module.css";

const actionClass =
    "shrink-0 items-center justify-center px-2.5 text-xs font-normal";
const actionPillClass = `${actionClass} h-9 rounded-full bg-surface text-foreground hover:bg-surface-hover`;

export function SiteNavbar() {
    const marker = useRef<HTMLDivElement>(null);
    const [floating, setFloating] = useState(false);

    useEffect(() => {
        const element = marker.current;
        if (!element) return;

        const observer = new IntersectionObserver(([entry]) => {
            setFloating(
                !entry.isIntersecting && entry.boundingClientRect.bottom <= 0,
            );
        });

        observer.observe(element);
        return () => observer.disconnect();
    }, []);

    return (
        <>
            <div ref={marker} aria-hidden="true" className={styles.marker} />
            <header className={styles.header} data-floating={floating}>
                <div className={styles.frame}>
                    <nav
                        aria-label="Main navigation"
                        className={`${styles.navigation} grid w-full grid-cols-[1fr_auto] items-center gap-x-4 py-1 ps-1 pe-2 sm:grid-cols-[auto_1fr_auto] sm:gap-x-3 sm:py-2 sm:ps-2 sm:pe-3 lg:gap-x-10 lg:px-12`}
                    >
                        <Link
                            href="/"
                            aria-label="Rivunai home"
                            className={`${styles.leading} ${styles.brand} flex min-h-11 w-fit touch-manipulation items-center gap-2 rounded-control text-base font-normal tracking-tight focus-visible:outline-2 focus-visible:outline-focus-ring`}
                        >
                            <Logo size={22} className="shrink-0" />
                            <span>Rivunai</span>
                        </Link>

                        <ul
                            className={`${styles.leading} col-span-2 row-start-2 flex items-center gap-4 text-sm text-muted-foreground sm:col-span-1 sm:col-start-2 sm:row-start-1 sm:gap-7`}
                        >
                            <li>
                                <Link
                                    href="/components"
                                    prefetch={true}
                                    className="inline-flex min-h-10 items-center"
                                >
                                    Components
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/docs"
                                    prefetch={true}
                                    className="inline-flex min-h-10 items-center"
                                >
                                    Docs
                                </Link>
                            </li>
                        </ul>

                        <div
                            className={`${styles.trailing} relative col-start-2 row-start-1 flex items-center gap-2 sm:col-start-3`}
                        >
                            <NavbarSearch items={registry.items} />
                            <a
                                href="https://github.com/im-pira/rivunai"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Star Rivunai on GitHub (opens in a new tab)"
                                className={`${actionPillClass} ${styles.starLink} flex min-w-9 touch-manipulation gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring active:bg-surface-active`}
                            >
                                <svg
                                    aria-hidden="true"
                                    className="size-3.5"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                >
                                    <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
                                </svg>
                                <span className="hidden sm:inline">Star</span>
                            </a>
                            {/* On phones it sits under the search, beside the links. */}
                            <div className="flex items-center max-sm:absolute max-sm:top-[calc(100%+0.375rem)] max-sm:right-0 max-sm:h-9">
                                <AccountControl
                                    items={registry.items}
                                    signInClassName={`${actionPillClass} inline-flex cursor-pointer touch-manipulation whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring motion-safe:transition-colors motion-safe:duration-150`}
                                />
                            </div>
                            <span
                                aria-hidden="true"
                                className="hidden h-4 w-px shrink-0 bg-border lg:block"
                            />
                            <UnreadyAction
                                wrapperClassName="hidden lg:flex"
                                className={`${actionClass} inline-flex cursor-pointer h-8 rounded-xl bg-white text-black whitespace-nowrap shadow-sm shadow-black/30 hover:bg-neutral-200 motion-safe:transition-[background-color,box-shadow] motion-safe:duration-150`}
                            >
                                Get Pro
                            </UnreadyAction>
                        </div>
                    </nav>
                </div>
            </header>
        </>
    );
}
