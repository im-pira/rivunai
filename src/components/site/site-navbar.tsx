"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./logo";
import registry from "../../../registry.json";
import { ComponentSearch } from "./component-search";
import styles from "./site-navbar.module.css";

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
                            className={`${styles.leading} flex min-h-11 w-fit touch-manipulation items-center gap-2 rounded-control text-base font-normal tracking-tight focus-visible:outline-2 focus-visible:outline-focus-ring`}
                        >
                            <Logo
                                size={22}
                                className="shrink-0 invert dark:invert-0"
                            />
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
                            className={`${styles.trailing} col-start-2 row-start-1 flex items-center gap-2 sm:col-start-3`}
                        >
                            <ComponentSearch items={registry.items} compact />
                        </div>
                    </nav>
                </div>
            </header>
        </>
    );
}
