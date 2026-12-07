"use client";

import { CopyButton } from "./copy-button";
import styles from "./detail.module.css";

export function DetailActions({ prompt }: { prompt: string }) {
    return (
        <div className={styles.actions}>
            <CopyButton label="Copy Prompt" value={prompt} />
        </div>
    );
}
