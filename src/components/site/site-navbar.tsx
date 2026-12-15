"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AccountControl } from "./account/account-control";
import { GitHubStar } from "./github-star/github-star";
import { Logo } from "./logo";
import registry from "../../../registry.json";
import { NavbarSearch } from "./navbar-search";
import { PreferencesButton } from "./preferences/preferences";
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
                        className={`${styles.navigation} grid w-full grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 py-1 ps-1 pe-2 sm:grid-cols-[auto_auto_minmax(0,1fr)] sm:gap-x-3 sm:py-2 sm:ps-2 sm:pe-3 lg:gap-x-10 lg:px-12`}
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
                            className={`${styles.trailing} relative col-start-2 row-start-1 flex min-w-0 items-center justify-end gap-2 sm:col-start-3`}
                        >
                            <NavbarSearch items={registry.items} />
                            <PreferencesButton
                                className={`${actionPillClass} inline-flex w-9 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring motion-safe:transition-colors motion-safe:duration-150`}
                            />
                            <GitHubStar />
                            {/* On phones it sits under the search, beside the links. */}
                            <div
                                className={`${styles.account} flex items-center max-sm:absolute max-sm:top-[calc(100%+0.375rem)] max-sm:right-0 max-sm:h-9`}
                            >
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
