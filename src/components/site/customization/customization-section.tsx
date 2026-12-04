"use client";

import { useState, type CSSProperties } from "react";
import {
    defaultSignalSettings,
    SignalConsole,
    type SignalSettings,
} from "./signal-console";
import styles from "./customization.module.css";

const colors = [
    { name: "Sage", hex: defaultSignalSettings.accent },
    { name: "Amber", hex: "#dfbd88" },
    { name: "Ice", hex: "#a4bce2" },
] as const;

function ValueControl({
    label,
    value,
    onChange,
}: {
    label: string;
    value: number;
    onChange: (value: number) => void;
}) {
    const [draft, setDraft] = useState<string | null>(null);

    return (
        <div className={styles.valueControl}>
            <label>
                <span>{label}</span>
                <input
                    type="range"
                    min={0}
                    max={100}
                    value={value}
                    onChange={(event) => onChange(event.target.valueAsNumber)}
                    style={{ "--value": `${value}%` } as CSSProperties}
                />
            </label>
            <label className={styles.number}>
                <input
                    type="number"
                    aria-label={`${label} value`}
                    min={0}
                    max={100}
                    value={draft ?? value}
                    onChange={(event) => {
                        const { value, valueAsNumber } = event.currentTarget;
                        setDraft(value);
                        if (Number.isFinite(valueAsNumber)) {
                            onChange(
                                Math.round(
                                    Math.min(100, Math.max(0, valueAsNumber)),
                                ),
                            );
                        }
                    }}
                    onBlur={() => setDraft(null)}
                    onKeyDown={(event) => {
                        if (event.key === "Enter") event.currentTarget.blur();
                    }}
                />
                <span aria-hidden="true">%</span>
            </label>
        </div>
    );
}

export function CustomizationSection() {
    const [settings, setSettings] = useState(defaultSignalSettings);
    const [resetVersion, setResetVersion] = useState(0);

    function update(changes: Partial<SignalSettings>) {
        setSettings((current) => ({ ...current, ...changes }));
    }

    return (
        <section
            className={styles.section}
            aria-labelledby="customization-heading"
        >
            <header className={styles.intro}>
                <h2 id="customization-heading" className="text-heading-compact">
                    Designed to be yours.
                </h2>
                <p>
                    Fine-tune every detail. Make every component feel native to
                    your product.
                </p>
            </header>
            <div className={styles.workbench}>
                <div className={styles.canvas}>
                    <SignalConsole settings={settings} onChange={update} />
                </div>
                <aside
                    className={styles.inspector}
                    aria-label="Signal Console properties"
                >
                    <div className={styles.inspectorHeader}>
                        <h3>Properties</h3>
                        <button
                            type="button"
                            className={styles.reset}
                            onClick={() => {
                                setSettings(defaultSignalSettings);
                                setResetVersion((version) => version + 1);
                            }}
                        >
                            <svg
                                aria-hidden="true"
                                width="12"
                                height="12"
                                viewBox="0 0 16 16"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M3 8a5 5 0 1 0 1.5-3.5L2 7m0-4v4h4" />
                            </svg>
                            Reset
                        </button>
                    </div>
                    <fieldset className={styles.group} key={resetVersion}>
                        <legend>Signal</legend>
                        <ValueControl
                            label="Level"
                            value={settings.level}
                            onChange={(level) => update({ level })}
                        />
                        <ValueControl
                            label="Tone"
                            value={settings.tone}
                            onChange={(tone) => update({ tone })}
                        />
                    </fieldset>
                    <fieldset className={styles.group}>
                        <legend>Monitor</legend>
                        <div className={styles.propertyRow}>
                            <span>Channels</span>
                            <div
                                className={styles.segment}
                                role="group"
                                aria-label="Channels"
                            >
                                {(["Mono", "Stereo"] as const).map((mode) => (
                                    <button
                                        key={mode}
                                        type="button"
                                        aria-pressed={settings.mode === mode}
                                        onClick={() => update({ mode })}
                                    >
                                        {mode}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className={styles.propertyRow}>
                            <span>Accent</span>
                            <div className={styles.colors}>
                                {colors.map(({ name, hex }) => (
                                    <button
                                        key={name}
                                        type="button"
                                        aria-label={name}
                                        aria-pressed={settings.accent === hex}
                                        onClick={() => update({ accent: hex })}
                                        style={
                                            { "--swatch": hex } as CSSProperties
                                        }
                                    />
                                ))}
                                <label className={styles.colorPicker}>
                                    <span>{settings.accent.toUpperCase()}</span>
                                    <input
                                        type="color"
                                        value={settings.accent}
                                        aria-label="Custom accent color"
                                        onChange={(event) =>
                                            update({
                                                accent: event.target.value,
                                            })
                                        }
                                    />
                                </label>
                            </div>
                        </div>
                    </fieldset>
                </aside>
            </div>
        </section>
    );
}
