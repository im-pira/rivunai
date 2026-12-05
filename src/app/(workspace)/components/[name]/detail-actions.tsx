"use client";

import { CopyButton } from "./copy-button";
import styles from "./detail.module.css";

export function DetailActions({
    name,
    title,
    description,
}: {
    name: string;
    title: string;
    description: string;
}) {
    const prompt = () =>
        `Add Rivunai’s ${title} to my React project. ${description} Inspect the registry item at ${window.location.origin}/r/${name}.json, follow its setup requirements, and use the listed source files and dependencies. Ask where the component belongs if the integration point is unclear.`;

    return (
        <div className={styles.actions}>
            <CopyButton label="Copy Prompt" value={prompt} />
        </div>
    );
}
