"use client";

import { useState, type ReactNode, type RefObject } from "react";
import { createPortal } from "react-dom";
import styles from "./detail.module.css";

const markup =
    '<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width, initial-scale=1"></head><body><div id="preview-root"></div></body></html>';

export function MobileViewport({
    width,
    canvas,
    children,
}: {
    width: number;
    canvas: RefObject<HTMLDivElement | null>;
    children: ReactNode;
}) {
    const [mount, setMount] = useState<HTMLElement | null>(null);

    return (
        <div className={styles.mobilePreview}>
            <iframe
                srcDoc={markup}
                className={styles.mobileFrame}
                title={`Mobile component preview at ${width} pixels`}
                style={{ width }}
                onLoad={(event) => {
                    const page = event.currentTarget.contentDocument;
                    const root = page?.getElementById("preview-root");
                    if (!page || !root || root.dataset.ready) return;

                    page.documentElement.className =
                        document.documentElement.className;
                    page.documentElement.style.background = "var(--background)";
                    for (const stylesheet of document.head.querySelectorAll(
                        'link[rel="stylesheet"], style',
                    )) {
                        page.head.append(stylesheet.cloneNode(true));
                    }

                    root.dataset.ready = "true";
                    setMount(root);
                }}
            />
            {mount &&
                createPortal(
                    <div
                        className={`${styles.canvas} ${styles.mobileCanvas}`}
                        ref={canvas}
                    >
                        {children}
                    </div>,
                    mount,
                )}
        </div>
    );
}
