"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import styles from "./detail.module.css";

export function CopyButton({
    label = "Copy",
    value,
}: {
    label?: string;
    value: string | (() => string);
}) {
    const [status, setStatus] = useState("");

    async function copy() {
        try {
            await navigator.clipboard.writeText(
                typeof value === "function" ? value() : value,
            );
            setStatus("Copied");
        } catch {
            setStatus("Copy unavailable");
        }
    }

    return (
        <button
            type="button"
            className={styles.control}
            onClick={copy}
            onBlur={() => setStatus("")}
        >
            <span
                className={styles.copyIcon}
                data-copied={status === "Copied"}
                aria-hidden="true"
            >
                <Copy size={14} />
                <Check size={14} />
            </span>
            <span aria-live="polite">{status || label}</span>
        </button>
    );
}
