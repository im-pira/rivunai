"use client";

import { Check, CircleAlert, Copy, Share2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import styles from "./detail.module.css";

type CopyStatus = "idle" | "copied" | "failed";

export function CopyButton({
    label = "Copy",
    value,
    share = false,
}: {
    label?: string;
    value: string | (() => string);
    share?: boolean;
}) {
    const [status, setStatus] = useState<CopyStatus>("idle");
    const request = useRef(0);
    const resetTimer = useRef<number>(undefined);

    useEffect(() => {
        return () => {
            request.current = request.current + 1;
            window.clearTimeout(resetTimer.current);
        };
    }, []);

    async function copy() {
        const attempt = ++request.current;
        let result: CopyStatus;

        try {
            await navigator.clipboard.writeText(
                typeof value === "function" ? value() : value,
            );
            result = "copied";
        } catch {
            result = "failed";
        }

        if (attempt !== request.current) return;

        window.clearTimeout(resetTimer.current);
        setStatus(result);
        resetTimer.current = window.setTimeout(() => setStatus("idle"), 2000);
    }

    const Icon = share ? Share2 : Copy;
    const size = share ? 15 : 14;
    const failure = share
        ? "Could not copy the component link"
        : "Copy unavailable";
    const success = share ? "Component link copied" : "Copied";

    return (
        <>
            <button
                type="button"
                className={`${styles.copyControl} ${share ? styles.iconButton : styles.control}`}
                aria-label={share ? "Share component" : label}
                title={
                    status === "failed"
                        ? failure
                        : share
                          ? "Copy component link"
                          : undefined
                }
                data-copy-state={status}
                onClick={copy}
            >
                <span
                    className={styles.copyIcon}
                    data-share={share || undefined}
                    aria-hidden="true"
                >
                    <Icon size={size} data-copy-layer="idle" />
                    <Check size={size} data-copy-layer="copied" />
                    <CircleAlert size={size} data-copy-layer="failed" />
                </span>
                {!share && (
                    <span className={styles.copyLabel} aria-hidden="true">
                        <span data-copy-layer="idle">{label}</span>
                        <span data-copy-layer="copied">Copied</span>
                        <span data-copy-layer="failed">Failed</span>
                    </span>
                )}
            </button>
            <span className="sr-only" role="status">
                {status === "copied"
                    ? success
                    : status === "failed"
                      ? failure
                      : ""}
            </span>
        </>
    );
}
