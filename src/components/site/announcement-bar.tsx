"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./announcement-bar.module.css";

function animateWisp(wisp: Element) {
    const initial = getComputedStyle(wisp);
    let current = {
        transform: initial.transform,
        opacity: Number(initial.opacity),
    };
    let animation: Animation | undefined;

    function drift() {
        const x = Math.random() * 56 - 28;
        const y = Math.random() * 44 - 22;
        const angle = Math.random() * 18 - 9;
        const scale = 1 + Math.random() * 0.2;
        const next = {
            transform: `translate(${x}%, ${y}%) rotate(${angle}deg) scale(${scale})`,
            opacity: 0.52 + Math.random() * 0.34,
        };
        const previous = animation;

        animation = wisp.animate([current, next], {
            duration: 1400 + Math.random() * 1800,
            easing: "ease-in-out",
            fill: "forwards",
        });
        current = next;
        animation.onfinish = drift;
        previous?.cancel();
    }

    drift();
    return () => {
        if (animation) {
            animation.onfinish = null;
            animation.cancel();
        }
    };
}

export function AnnouncementBar({ children }: { children: ReactNode }) {
    const [dismissed, setDismissed] = useState(false);

    const smokeRef = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const smoke = smokeRef.current;
        if (!smoke) return;

        const wisps = Array.from(smoke.children);
        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        );
        let stopWisps: (() => void)[] = [];

        function syncMotion() {
            stopWisps.forEach((stop) => stop());
            stopWisps = reducedMotion.matches ? [] : wisps.map(animateWisp);
        }

        syncMotion();
        reducedMotion.addEventListener("change", syncMotion);

        return () => {
            reducedMotion.removeEventListener("change", syncMotion);
            stopWisps.forEach((stop) => stop());
        };
    }, [dismissed]);

    if (dismissed) {
        return null;
    }

    return (
        <aside
            aria-label="Announcement"
            data-theme="dark"
            className="relative isolate grid min-h-13 grid-cols-[2.75rem_minmax(0,1fr)_2.75rem] items-center overflow-hidden border-b border-border bg-surface text-foreground"
        >
            <span ref={smokeRef} className={styles.smoke} aria-hidden="true">
                <span className={styles.wisp} />
                <span className={styles.wisp} />
                <span className={styles.wisp} />
                <span className={styles.wisp} />
            </span>
            <p className="relative col-start-2 py-1.5 text-center text-[11px]/4 font-[350] sm:text-[13px]/5">
                {children}
            </p>
            <button
                type="button"
                aria-label="Dismiss announcement"
                onClick={() => setDismissed(true)}
                className="relative col-start-3 grid size-11 cursor-pointer touch-manipulation place-items-center rounded-control text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-focus-ring active:bg-surface-active"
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
                    <path d="m6 6 12 12M18 6 6 18" />
                </svg>
            </button>
        </aside>
    );
}
