"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import styles from "../workspace.module.css";

/** Every preview is laid out at this width, then scaled down to fit its frame. */
const stageWidth = 320;
const framePadding = 12;

export function FitPreview({ children }: { children: ReactNode }) {
    const frame = useRef<HTMLDivElement>(null);
    const stage = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        const frameElement = frame.current;
        const stageElement = stage.current;
        if (!frameElement || !stageElement) return;

        function fit() {
            if (!frameElement || !stageElement) return;
            const scale = Math.min(
                1,
                (frameElement.clientWidth - framePadding * 2) / stageWidth,
                (frameElement.clientHeight - framePadding * 2) /
                    stageElement.offsetHeight,
            );
            frameElement.style.setProperty("--fit-scale", String(scale));
            frameElement.dataset.ready = "";
        }

        const observer = new ResizeObserver(fit);
        observer.observe(frameElement);
        observer.observe(stageElement);
        fit();
        return () => observer.disconnect();
    }, []);

    return (
        <div ref={frame} className={styles.canvas}>
            <div ref={stage} className={styles.stage}>
                {children}
            </div>
        </div>
    );
}
