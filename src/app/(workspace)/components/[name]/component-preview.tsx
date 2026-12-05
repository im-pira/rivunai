"use client";

import {
    Check,
    CircleAlert,
    Maximize,
    Minimize,
    Monitor,
    RotateCcw,
    Share2,
    Smartphone,
} from "lucide-react";
import { useEffect, useRef, useState, Fragment, type ReactNode } from "react";
import { DetailTabs } from "./detail-tabs";
import { FavouriteButton } from "./favourite-button";
import { PreviewViewport } from "./preview-viewport";
import styles from "./detail.module.css";

export function ComponentPreview({
    name,
    code,
    replaySteps,
    customization,
    onReset,
    children,
}: {
    name: string;
    code: ReactNode;
    replaySteps: { selector: string; delay: number; pressDuration?: number }[];
    customization: ReactNode;
    onReset: () => void;
    children: ReactNode;
}) {
    const [mobile, setMobile] = useState(false);
    const [replay, setReplay] = useState(0);
    const [expanded, setExpanded] = useState(false);
    const [shareStatus, setShareStatus] = useState<"copied" | "failed" | null>(
        null,
    );
    const stage = useRef<HTMLDialogElement>(null);
    const canvas = useRef<HTMLDivElement>(null);
    const expandButton = useRef<HTMLButtonElement>(null);

    async function share() {
        try {
            await navigator.clipboard.writeText(
                window.location.origin + window.location.pathname,
            );
            setShareStatus("copied");
        } catch {
            setShareStatus("failed");
        }
    }

    useEffect(() => {
        if (!shareStatus) return;

        const timeout = window.setTimeout(() => setShareStatus(null), 2000);
        return () => window.clearTimeout(timeout);
    }, [shareStatus]);

    useEffect(() => {
        const preview = canvas.current;
        if (!replay || !preview || !replaySteps.length) return;

        let timer: number;
        const released: { control: HTMLButtonElement; timer: number }[] = [];

        function queueStep(index: number) {
            const step = replaySteps[index];
            if (!step) return;

            const delay = step.delay - (replaySteps[index - 1]?.delay ?? 0);
            let retries = 0;
            function playStep() {
                if (canvas.current !== preview) return;
                const control = preview?.querySelector<HTMLButtonElement>(
                    step.selector,
                );
                if (!control || control.disabled) {
                    if (retries++ < 20) timer = window.setTimeout(playStep, 50);
                    return;
                }

                if (step.pressDuration) {
                    control.setAttribute("data-demo-pressed", "");
                    const releaseTimer = window.setTimeout(
                        () => control.removeAttribute("data-demo-pressed"),
                        step.pressDuration,
                    );
                    released.push({ control, timer: releaseTimer });
                } else {
                    control.setAttribute("data-demo-active", "");
                    control.click();
                    control.removeAttribute("data-demo-active");
                }
                queueStep(index + 1);
            }

            timer = window.setTimeout(playStep, delay);
        }

        queueStep(0);
        return () => {
            window.clearTimeout(timer);
            released.forEach(({ control, timer }) => {
                window.clearTimeout(timer);
                control.removeAttribute("data-demo-pressed");
            });
        };
    }, [replay, replaySteps]);

    function closePreview() {
        const dialog = stage.current;
        if (!dialog) return;

        dialog.close();
        dialog.open = true;
        setExpanded(false);
        expandButton.current?.focus({ preventScroll: true });
    }

    function expandPreview() {
        const dialog = stage.current;
        if (!dialog) return;

        dialog.open = false;
        dialog.showModal();
        setExpanded(true);
        expandButton.current?.focus({ preventScroll: true });
    }

    return (
        <dialog
            ref={stage}
            open
            className={styles.stage}
            role={expanded ? "dialog" : "presentation"}
            aria-label={expanded ? "Expanded component preview" : undefined}
            onKeyDown={(event) => {
                if (
                    expanded &&
                    event.key === "Escape" &&
                    canvas.current?.ownerDocument ===
                        (event.target as Node).ownerDocument &&
                    canvas.current?.ownerDocument !== document
                ) {
                    event.preventDefault();
                    closePreview();
                }
            }}
            onCancel={(event) => {
                event.preventDefault();
                closePreview();
            }}
        >
            <DetailTabs
                label="Component example"
                actions={(active) => (
                    <div className={styles.previewActions}>
                        <div
                            className={styles.devices}
                            aria-label="Preview width"
                            role="group"
                        >
                            <button
                                type="button"
                                className={styles.iconButton}
                                aria-label="Desktop preview"
                                title="Desktop preview"
                                aria-pressed={!mobile}
                                disabled={active !== 0}
                                onClick={() => setMobile(false)}
                            >
                                <Monitor size={15} aria-hidden="true" />
                            </button>
                            <button
                                type="button"
                                className={styles.iconButton}
                                aria-label="Mobile preview"
                                title="Mobile preview"
                                aria-pressed={mobile}
                                disabled={active !== 0}
                                onClick={() => setMobile(true)}
                            >
                                <Smartphone size={15} aria-hidden="true" />
                            </button>
                        </div>
                        <FavouriteButton name={name} />
                        <button
                            type="button"
                            className={styles.iconButton}
                            aria-label="Share component"
                            title="Copy component link"
                            onClick={share}
                        >
                            {shareStatus === "copied" ? (
                                <Check size={15} aria-hidden="true" />
                            ) : shareStatus === "failed" ? (
                                <CircleAlert size={15} aria-hidden="true" />
                            ) : (
                                <Share2 size={15} aria-hidden="true" />
                            )}
                        </button>
                        <span className="sr-only" role="status">
                            {shareStatus === "copied" &&
                                "Component link copied"}
                            {shareStatus === "failed" &&
                                "Could not copy the component link"}
                        </span>
                        <button
                            type="button"
                            className={styles.iconButton}
                            aria-label="Replay"
                            title="Replay"
                            disabled={active !== 0}
                            onClick={() => setReplay((value) => value + 1)}
                        >
                            <RotateCcw size={15} aria-hidden="true" />
                        </button>
                        <button
                            type="button"
                            ref={expandButton}
                            className={styles.iconButton}
                            aria-label={
                                expanded
                                    ? "Close expanded preview"
                                    : "Expand preview"
                            }
                            title={
                                expanded
                                    ? "Close expanded preview"
                                    : "Expand preview"
                            }
                            onClick={expanded ? closePreview : expandPreview}
                        >
                            {expanded ? (
                                <Minimize size={15} aria-hidden="true" />
                            ) : (
                                <Maximize size={15} aria-hidden="true" />
                            )}
                        </button>
                    </div>
                )}
                tabs={[
                    {
                        title: "Preview",
                        content: (
                            <>
                                <PreviewViewport
                                    mobile={mobile}
                                    canvas={canvas}
                                >
                                    <Fragment key={replay}>{children}</Fragment>
                                </PreviewViewport>
                                <fieldset className={styles.customize}>
                                    <legend className="sr-only">
                                        Customize preview
                                    </legend>
                                    <div className={styles.customizeHeader}>
                                        <span>Customize</span>
                                        <button
                                            type="button"
                                            className={styles.reset}
                                            onClick={onReset}
                                        >
                                            Reset
                                        </button>
                                    </div>
                                    <div className={styles.properties}>
                                        {customization}
                                    </div>
                                </fieldset>
                            </>
                        ),
                    },
                    {
                        title: "Code",
                        content: <div className={styles.panelBody}>{code}</div>,
                    },
                ]}
            />
        </dialog>
    );
}
