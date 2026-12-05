"use client";

import { Code2, Eye } from "lucide-react";
import { useState } from "react";
import { ComponentExample } from "../component-example";
import styles from "../../workspace.module.css";

const tabs = [
    { id: "preview", title: "Preview", Icon: Eye },
    { id: "code", title: "Code", Icon: Code2 },
] as const;

export function PreviewTabs({
    name,
    files,
}: {
    name: string;
    files: { filename: string; source: string }[];
}) {
    const [active, setActive] =
        useState<(typeof tabs)[number]["id"]>("preview");

    return (
        <div className={styles.card}>
            <div
                role="tablist"
                aria-label="Component example"
                className={styles.tabs}
                onKeyDown={(event) => {
                    const next =
                        event.key === "Home"
                            ? "preview"
                            : event.key === "End"
                              ? "code"
                              : event.key === "ArrowLeft" ||
                                  event.key === "ArrowRight"
                                ? active === "preview"
                                    ? "code"
                                    : "preview"
                                : undefined;
                    if (!next) return;
                    event.preventDefault();
                    setActive(next);
                    event.currentTarget
                        .querySelector<HTMLButtonElement>(`#tab-${next}`)
                        ?.focus();
                }}
            >
                {tabs.map(({ id, title, Icon }) => (
                    <button
                        key={id}
                        type="button"
                        role="tab"
                        id={`tab-${id}`}
                        aria-controls={`panel-${id}`}
                        aria-selected={active === id}
                        tabIndex={active === id ? 0 : -1}
                        onClick={() => setActive(id)}
                    >
                        <Icon size={15} aria-hidden="true" />
                        {title}
                    </button>
                ))}
            </div>
            <div
                role="tabpanel"
                id="panel-preview"
                aria-labelledby="tab-preview"
                hidden={active !== "preview"}
            >
                <div className={`${styles.canvas} ${styles.detailCanvas}`}>
                    <ComponentExample name={name} />
                </div>
            </div>
            <div
                role="tabpanel"
                id="panel-code"
                aria-labelledby="tab-code"
                hidden={active !== "code"}
                tabIndex={0}
            >
                {files.map(({ filename, source }) => (
                    <figure key={filename} className={styles.source}>
                        <figcaption>{filename}</figcaption>
                        <pre tabIndex={0}>
                            <code>{source}</code>
                        </pre>
                    </figure>
                ))}
            </div>
        </div>
    );
}
