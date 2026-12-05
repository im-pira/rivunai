"use client";

import {
    Check,
    Heart,
    Maximize,
    Minimize,
    Monitor,
    RotateCcw,
    Share2,
    Smartphone,
    Tablet,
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
import { DetailTabs } from "./detail-tabs";
import styles from "./detail.module.css";

const devices = [
    { name: "Desktop", width: "100%", Icon: Monitor },
    { name: "Tablet", width: "768px", Icon: Tablet },
    { name: "Mobile", width: "375px", Icon: Smartphone },
] as const;

export function DeleteButtonPreview({ code }: { code: ReactNode }) {
    const [device, setDevice] = useState<{ name: string; width: string }>(
        devices[0],
    );
    const [settings, setSettings] = useState(deleteButtonDefaults);
    const [replay, setReplay] = useState(0);
    const [fullscreen, setFullscreen] = useState(false);
    const [fullscreenError, setFullscreenError] = useState(false);
    const [liked, setLiked] = useState(false);
    const [shareStatus, setShareStatus] = useState("");
    const stage = useRef<HTMLDivElement>(null);

    async function share() {
        try {
            await navigator.clipboard.writeText(
                window.location.origin + window.location.pathname,
            );
            setShareStatus("Component link copied");
        } catch {
            setShareStatus("Could not copy the component link");
        }
    }

    useEffect(() => {
        const update = () =>
            setFullscreen(document.fullscreenElement === stage.current);
        document.addEventListener("fullscreenchange", update);
        return () => document.removeEventListener("fullscreenchange", update);
    }, []);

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

    async function toggleFullscreen() {
        try {
            if (document.fullscreenElement === stage.current)
                await document.exitFullscreen();
            else if (stage.current?.requestFullscreen)
                await stage.current.requestFullscreen();
            else throw new Error("Fullscreen unavailable");
            setFullscreenError(false);
        } catch {
            setFullscreenError(true);
        }
    }

    return (
        <div ref={stage} className={styles.stage}>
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
                            aria-label="Like component"
                            aria-pressed={liked}
                            title={
                                liked ? "Remove local like" : "Like component"
                            }
                            onClick={() => setLiked((value) => !value)}
                        >
                            <Heart
                                size={15}
                                fill={liked ? "currentColor" : "none"}
                                aria-hidden="true"
                            />
                        </button>
                        <button
                            type="button"
                            className={styles.iconButton}
                            aria-label="Share component"
                            title={shareStatus || "Copy component link"}
                            onClick={share}
                            onBlur={() => setShareStatus("")}
                        >
                            {shareStatus === "Component link copied" ? (
                                <Check size={15} aria-hidden="true" />
                            ) : (
                                <Share2 size={15} aria-hidden="true" />
                            )}
                        </button>
                        <span className="sr-only" role="status">
                            {shareStatus}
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
                            className={styles.iconButton}
                            aria-label={
                                fullscreen ? "Exit fullscreen" : "Fullscreen"
                            }
                            title={
                                fullscreen ? "Exit fullscreen" : "Fullscreen"
                            }
                            onClick={toggleFullscreen}
                        >
                            {fullscreen ? (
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
                                        <label>
                                            Accent color
                                            <span
                                                className={styles.colorControl}
                                            >
                                                <span
                                                    className={styles.swatch}
                                                    style={{
                                                        backgroundColor:
                                                            settings.accentColor,
                                                    }}
                                                    aria-hidden="true"
                                                />
                                                <output>
                                                    {settings.accentColor.toUpperCase()}
                                                </output>
                                                <input
                                                    type="color"
                                                    value={settings.accentColor}
                                                    onChange={(event) =>
                                                        setSettings({
                                                            ...settings,
                                                            accentColor:
                                                                event.target
                                                                    .value,
                                                        })
                                                    }
                                                />
                                            </span>
                                        </label>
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
            {fullscreenError && (
                <p role="status" className={styles.notice}>
                    Fullscreen is unavailable in this browser.
                </p>
            )}
        </div>
    );
}
