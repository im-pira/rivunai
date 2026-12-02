"use client";

import { useRef, type PointerEvent } from "react";
import styles from "./hero-background.module.css";

export function HeroBackground() {
    const field = useRef<HTMLDivElement>(null);

    function followPointer(event: PointerEvent<HTMLDivElement>) {
        if (
            event.pointerType !== "mouse" ||
            !window.matchMedia("(prefers-reduced-motion: no-preference)")
                .matches
        ) {
            return;
        }

        const bounds = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;

        field.current?.style.setProperty(
            "--pointer-translate",
            `${x * 8}% ${y * 6}%`,
        );
    }

    return (
        <div
            aria-hidden="true"
            data-theme="dark"
            className={styles.background}
            onPointerMove={followPointer}
            onPointerLeave={() =>
                field.current?.style.removeProperty("--pointer-translate")
            }
        >
            <div ref={field} className={styles.field}>
                <div className={styles.folds} />
            </div>
        </div>
    );
}
