"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import styles from "./experiment-stage.module.css";

import type { MigratedExperiment } from "./migrated-experiments";

export function ExperimentStage({
    name,
    detail,
    children,
}: {
    name: MigratedExperiment;
    detail: boolean;
    children: ReactNode;
}) {
    const stage = useRef<HTMLDivElement>(null);
    useLayoutEffect(() => {
        const element = stage.current;
        if (!element) return;

        function measure() {
            if (element) {
                element.style.setProperty(
                    "--experiment-width",
                    `${element.clientWidth}px`,
                );
            }
        }

        const observer = new ResizeObserver(measure);
        measure();
        observer.observe(element);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={stage}
            className={styles.stage}
            data-experiment={name}
            data-detail={detail || undefined}
        >
            {children}
        </div>
    );
}
