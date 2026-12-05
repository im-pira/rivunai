"use client";

import { useId, useState, type ReactNode } from "react";
import styles from "./detail.module.css";

export function DetailTabs({
    label,
    tabs,
    actions,
}: {
    label: string;
    actions?: (active: number) => ReactNode;
    tabs: [
        { title: string; content: ReactNode },
        { title: string; content: ReactNode },
    ];
}) {
    const id = useId();
    const [active, setActive] = useState(0);

    return (
        <div className={actions ? styles.previewPanel : styles.panel}>
            <div className={actions ? styles.previewToolbar : undefined}>
                <div
                    role="tablist"
                    aria-label={label}
                    className={styles.tabs}
                    onKeyDown={(event) => {
                        const next =
                            event.key === "Home"
                                ? 0
                                : event.key === "End"
                                  ? 1
                                  : event.key === "ArrowLeft" ||
                                      event.key === "ArrowRight"
                                    ? 1 - active
                                    : undefined;
                        if (next === undefined) return;
                        event.preventDefault();
                        setActive(next);
                        event.currentTarget
                            .querySelectorAll("button")
                            [next]?.focus();
                    }}
                >
                    {tabs.map(({ title }, index) => (
                        <button
                            key={title}
                            type="button"
                            role="tab"
                            id={`${id}-tab-${index}`}
                            aria-controls={`${id}-panel-${index}`}
                            aria-selected={active === index}
                            tabIndex={active === index ? 0 : -1}
                            onClick={() => setActive(index)}
                        >
                            {title}
                        </button>
                    ))}
                </div>
                {actions?.(active)}
            </div>
            {tabs.map(({ title, content }, index) => (
                <div
                    key={title}
                    role="tabpanel"
                    id={`${id}-panel-${index}`}
                    aria-labelledby={`${id}-tab-${index}`}
                    hidden={active !== index}
                >
                    {content}
                </div>
            ))}
        </div>
    );
}
