"use client";

import { Sparkles } from "lucide-react";
import { useRef } from "react";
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
    const dialog = useRef<HTMLDialogElement>(null);
    const prompt = () =>
        `Add Rivunai’s ${title} to my React project. ${description} Inspect the registry item at ${window.location.origin}/r/${name}.json, follow its setup requirements, and use the listed source files and dependencies. Ask where the component belongs if the integration point is unclear.`;

    return (
        <div className={styles.actions}>
            <CopyButton label="Copy Prompt" value={prompt} />
            <button
                type="button"
                className={styles.control}
                aria-haspopup="dialog"
                onClick={() => dialog.current?.showModal()}
            >
                <Sparkles size={14} aria-hidden="true" />
                Use with AI
            </button>
            <dialog
                ref={dialog}
                className={styles.dialog}
                aria-label="Use with AI"
            >
                <h2>Use with AI</h2>
                <p>
                    Copy the installation prompt and paste it into your coding
                    assistant.
                </p>
                <div className={styles.actions}>
                    <CopyButton label="Copy Prompt" value={prompt} />
                    <button
                        type="button"
                        className={styles.control}
                        onClick={() => dialog.current?.close()}
                    >
                        Close
                    </button>
                </div>
            </dialog>
        </div>
    );
}
