"use client";

import {
    Maximize,
    Minimize,
    Monitor,
    RotateCcw,
    Smartphone,
    Tablet,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import DeleteButtonExample from "@/examples/delete-button";
import { deleteButtonDefaults } from "@/registry/delete-button/delete-button-defaults";
import styles from "./detail.module.css";

const devices = [
    { name: "Desktop", width: "100%", Icon: Monitor },
    { name: "Tablet", width: "768px", Icon: Tablet },
    { name: "Mobile", width: "375px", Icon: Smartphone },
] as const;

export function DeleteButtonPreview() {
    const [device, setDevice] = useState<{ name: string; width: string }>(
        devices[0],
    );
    const [settings, setSettings] = useState(deleteButtonDefaults);
    const [replay, setReplay] = useState(0);
    const [fullscreen, setFullscreen] = useState(false);
    const [fullscreenError, setFullscreenError] = useState(false);
    const stage = useRef<HTMLDivElement>(null);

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
        <>
            <div ref={stage} className={styles.stage}>
                <div className={styles.toolbar}>
                    <div
                        className={styles.actions}
                        aria-label="Preview width"
                        role="group"
                    >
                        {devices.map(({ name, width, Icon }) => (
                            <button
                                key={name}
                                type="button"
                                className={styles.control}
                                aria-label={`${name} preview`}
                                title={`${name} preview (${width})`}
                                aria-pressed={device.name === name}
                                onClick={() => setDevice({ name, width })}
                            >
                                <Icon size={16} aria-hidden="true" />
                            </button>
                        ))}
                    </div>
                    <div className={styles.actions}>
                        <button
                            type="button"
                            className={styles.control}
                            onClick={() => setReplay((value) => value + 1)}
                        >
                            <RotateCcw size={15} aria-hidden="true" /> Replay
                        </button>
                        <button
                            type="button"
                            className={styles.control}
                            onClick={toggleFullscreen}
                        >
                            {fullscreen ? (
                                <Minimize size={15} aria-hidden="true" />
                            ) : (
                                <Maximize size={15} aria-hidden="true" />
                            )}
                            {fullscreen ? "Exit fullscreen" : "Fullscreen"}
                        </button>
                    </div>
                </div>
                {fullscreenError && (
                    <p role="status" className={styles.notice}>
                        Fullscreen is unavailable in this browser.
                    </p>
                )}
                <div className={styles.canvas} style={{ width: device.width }}>
                    <DeleteButtonExample key={replay} {...settings} />
                </div>
            </div>
            <fieldset className={styles.customize}>
                <legend className="sr-only">Customize preview</legend>
                <div className={styles.toolbar}>
                    <span>Customize</span>
                    <button
                        type="button"
                        className={styles.control}
                        onClick={() => setSettings(deleteButtonDefaults)}
                    >
                        Reset
                    </button>
                </div>
                <div className={styles.properties}>
                    <label>
                        Accent color
                        <input
                            type="color"
                            value={settings.accentColor}
                            onChange={(event) =>
                                setSettings({
                                    ...settings,
                                    accentColor: event.target.value,
                                })
                            }
                        />
                    </label>
                    <label>
                        Corner radius <output>{settings.borderRadius}px</output>
                        <input
                            type="range"
                            min={0}
                            max={28}
                            value={settings.borderRadius}
                            onChange={(event) =>
                                setSettings({
                                    ...settings,
                                    borderRadius: event.target.valueAsNumber,
                                })
                            }
                        />
                    </label>
                    <label>
                        Success duration{" "}
                        <output>{settings.successDuration}ms</output>
                        <input
                            type="range"
                            min={500}
                            max={3000}
                            step={100}
                            value={settings.successDuration}
                            onChange={(event) =>
                                setSettings({
                                    ...settings,
                                    successDuration: event.target.valueAsNumber,
                                })
                            }
                        />
                    </label>
                </div>
            </fieldset>
        </>
    );
}
