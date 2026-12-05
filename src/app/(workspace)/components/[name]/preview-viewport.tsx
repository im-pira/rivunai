"use client";

import {
    useEffect,
    useRef,
    useState,
    type ReactNode,
    type RefObject,
} from "react";
import { createPortal } from "react-dom";
import styles from "./detail.module.css";

const markup =
    '<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width, initial-scale=1"></head><body><div id="preview-root"></div></body></html>';

export function PreviewViewport({
    mobile,
    canvas,
    children,
}: {
    mobile: boolean;
    canvas: RefObject<HTMLDivElement | null>;
    children: ReactNode;
}) {
    const [mount, setMount] = useState<HTMLElement | null>(null);

    const iframe = useRef<HTMLIFrameElement>(null);

    useEffect(() => {
        const element = iframe.current;
        if (!element) return;

        function initialize() {
            const page = element?.contentDocument;
            const root = page?.getElementById("preview-root");
            if (!page || !root || root.dataset.ready) return;

            page.documentElement.className = document.documentElement.className;
            page.documentElement.style.background = "var(--background)";
            for (const stylesheet of document.head.querySelectorAll(
                'link[rel="stylesheet"], style',
            )) {
                page.head.append(stylesheet.cloneNode(true));
            }

            root.dataset.ready = "true";
            setMount(root);
        }

        element.addEventListener("load", initialize);
        initialize();
        return () => element.removeEventListener("load", initialize);
    }, []);

    return (
        <div className={styles.previewViewport}>
            <iframe
                ref={iframe}
                srcDoc={markup}
                className={styles.previewFrame}
                title="Interactive component preview"
                data-mobile={mobile}
            />
            {mount &&
                createPortal(
                    <div
                        className={`${styles.canvas} ${styles.frameCanvas}`}
                        ref={canvas}
                    >
                        {children}
                    </div>,
                    mount,
                )}
        </div>
    );
}
