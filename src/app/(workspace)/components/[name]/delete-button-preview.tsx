"use client";

import {
    Check,
    CircleAlert,
    Heart,
    Maximize,
    Minimize,
    Monitor,
    RotateCcw,
    Share2,
    Smartphone,
} from "lucide-react";
import {
    useEffect,
    useRef,
    useState,
    type CSSProperties,
    type ReactNode,
} from "react";
import DeleteButtonExample from "@/examples/delete-button";
import { deleteButtonDefaults } from "@/registry/delete-button/delete-button-defaults";
import { setFavourite, useFavourites } from "../favourites";
import { AccentPicker } from "./accent-picker";
import { DetailTabs } from "./detail-tabs";
import styles from "./detail.module.css";

const devices = [
    { name: "Desktop", width: "100%", Icon: Monitor },
    { name: "Mobile", width: "375px", Icon: Smartphone },
] as const;

export function DeleteButtonPreview({
    name,
    code,
}: {
    name: string;
    code: ReactNode;
}) {
    const [device, setDevice] = useState<{ name: string; width: string }>(
        devices[0],
    );
    const [settings, setSettings] = useState(deleteButtonDefaults);
    const [replay, setReplay] = useState(0);
    const [expanded, setExpanded] = useState(false);
    const favourite = useFavourites().includes(name);
    const [shareStatus, setShareStatus] = useState<"copied" | "failed" | null>(
        null,
    );
    const stage = useRef<HTMLDialogElement>(null);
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
        if (!replay) return;
        const preview = stage.current;
        const open = window.setTimeout(
            () =>
                preview
                    ?.querySelector<HTMLButtonElement>(
                        'button[aria-label="Open delete confirmation"]',
                    )
                    ?.click(),
            100,
        );
        const confirm = window.setTimeout(
            () =>
                preview
                    ?.querySelector<HTMLButtonElement>(
                        'button[aria-label="Confirm deletion"]',
                    )
                    ?.click(),
            820,
        );
        return () => {
            window.clearTimeout(open);
            window.clearTimeout(confirm);
        };
    }, [replay]);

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
                            {devices.map(({ name, width, Icon }) => (
                                <button
                                    key={name}
                                    type="button"
                                    className={styles.iconButton}
                                    aria-label={`${name} preview`}
                                    title={`${name} preview (${width})`}
                                    aria-pressed={device.name === name}
                                    disabled={active !== 0}
                                    onClick={() => setDevice({ name, width })}
                                >
                                    <Icon size={15} aria-hidden="true" />
                                </button>
                            ))}
                        </div>
                        <button
                            type="button"
                            className={styles.iconButton}
                            aria-label="Favourite component"
                            aria-pressed={favourite}
                            title={
                                favourite
                                    ? "Remove from favourites"
                                    : "Add to favourites"
                            }
                            onClick={() => setFavourite(name, !favourite)}
                        >
                            <Heart
                                size={15}
                                fill={favourite ? "currentColor" : "none"}
                                aria-hidden="true"
                            />
                        </button>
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
                                <div
                                    className={styles.canvas}
                                    style={{ width: device.width }}
                                >
                                    <DeleteButtonExample
                                        key={replay}
                                        {...settings}
                                    />
                                </div>
                                <fieldset className={styles.customize}>
                                    <legend className="sr-only">
                                        Customize preview
                                    </legend>
                                    <div className={styles.customizeHeader}>
                                        <span>Customize</span>
                                        <button
                                            type="button"
                                            className={styles.reset}
                                            onClick={() =>
                                                setSettings(
                                                    deleteButtonDefaults,
                                                )
                                            }
                                        >
                                            Reset
                                        </button>
                                    </div>
                                    <div className={styles.properties}>
                                        <AccentPicker
                                            value={settings.accentColor}
                                            onChange={(accentColor) =>
                                                setSettings({
                                                    ...settings,
                                                    accentColor,
                                                })
                                            }
                                        />
                                        <label>
                                            Corner radius{" "}
                                            <output>
                                                {settings.borderRadius}px
                                            </output>
                                            <input
                                                type="range"
                                                min={0}
                                                max={28}
                                                value={settings.borderRadius}
                                                style={
                                                    {
                                                        "--range-fill": `${(settings.borderRadius / 28) * 100}%`,
                                                    } as CSSProperties
                                                }
                                                onChange={(event) =>
                                                    setSettings({
                                                        ...settings,
                                                        borderRadius:
                                                            event.target
                                                                .valueAsNumber,
                                                    })
                                                }
                                            />
                                        </label>
                                        <label>
                                            Success duration{" "}
                                            <output>
                                                {settings.successDuration}ms
                                            </output>
                                            <input
                                                type="range"
                                                min={500}
                                                max={3000}
                                                step={100}
                                                value={settings.successDuration}
                                                style={
                                                    {
                                                        "--range-fill": `${(settings.successDuration - 500) / 25}%`,
                                                    } as CSSProperties
                                                }
                                                onChange={(event) =>
                                                    setSettings({
                                                        ...settings,
                                                        successDuration:
                                                            event.target
                                                                .valueAsNumber,
                                                    })
                                                }
                                            />
                                        </label>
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
