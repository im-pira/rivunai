"use client";

import { ChevronDown } from "lucide-react";
import { useId, useRef, useState } from "react";
import styles from "./detail.module.css";

const swatches = [
    "#ff633f",
    "#f2aa47",
    "#3ddba7",
    "#54baff",
    "#a98bff",
    "#e6e6e6",
];

export function AccentPicker({
    value,
    label = "Accent color",
    onChange,
}: {
    value: string;
    label?: string;
    onChange: (color: string) => void;
}) {
    const id = useId();
    const picker = useRef<HTMLDivElement>(null);
    const [error, setError] = useState(false);

    function apply(color: string) {
        onChange(color);
        picker.current?.hidePopover();
        setError(false);
    }

    return (
        <div className={styles.accentField}>
            <span>{label}</span>
            <button
                type="button"
                className={styles.colorControl}
                popoverTarget={id}
                aria-label={`${label} ${value.toUpperCase()}`}
                onClick={() => setError(false)}
            >
                <span
                    className={styles.swatch}
                    style={{ backgroundColor: value }}
                    aria-hidden="true"
                />
                <span className={styles.hexValue}>{value.toUpperCase()}</span>
                <ChevronDown size={13} aria-hidden="true" />
            </button>
            <div
                ref={picker}
                id={id}
                popover="auto"
                className={styles.colorPicker}
                role="group"
                aria-label={`${label} picker`}
            >
                <div className={styles.swatches}>
                    {swatches.map((color) => (
                        <button
                            key={color}
                            type="button"
                            aria-label={`Set accent to ${color}`}
                            aria-pressed={value.toLowerCase() === color}
                            style={{ backgroundColor: color }}
                            onClick={() => apply(color)}
                        />
                    ))}
                </div>
                <form
                    key={value}
                    onSubmit={(event) => {
                        event.preventDefault();
                        const hex = String(
                            new FormData(event.currentTarget).get("hex"),
                        )
                            .trim()
                            .replace(/^#/, "");
                        if (!/^[\da-f]{6}$/i.test(hex)) {
                            setError(true);
                            return;
                        }
                        apply(`#${hex.toLowerCase()}`);
                        event.currentTarget.reset();
                    }}
                >
                    <input
                        name="hex"
                        defaultValue={value.toUpperCase()}
                        aria-label="Hex color"
                        aria-invalid={error}
                        spellCheck={false}
                        maxLength={7}
                        onChange={() => setError(false)}
                    />
                    <button type="submit">Apply</button>
                </form>
                {error && <p role="alert">Enter a six-digit hex color.</p>}
            </div>
        </div>
    );
}
