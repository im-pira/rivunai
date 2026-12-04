"use client";

import { useEffect, useRef, useState } from "react";
import PixelButton, {
    pixelButtonDefaults,
} from "../showcase/experiments/pixel-button/pixel-button";
import styles from "./customization.module.css";

const tones = [
    { name: "Blue", hue: 0, swatch: "#4c83e6" },
    { name: "Violet", hue: 45, swatch: "#9c65e7" },
    { name: "Teal", hue: -55, swatch: "#24a3a3" },
] as const;

const shapes = [
    { name: "Square", radius: 8 },
    { name: "Rounded", radius: pixelButtonDefaults.radius },
    { name: "Pill", radius: 65 },
] as const;

const demoActions = ["Violet", "Pill", "Teal", "Square", "Blue", "Rounded"];

type Cursor = { x: number; y: number; pressed: boolean };

export function CustomizationSection() {
    const workbench = useRef<HTMLDivElement>(null);
    const preview = useRef<HTMLDivElement>(null);
    const nextAction = useRef(0);
    const [label, setLabel] = useState(pixelButtonDefaults.label);
    const [hue, setHue] = useState(pixelButtonDefaults.hue);
    const [radius, setRadius] = useState(pixelButtonDefaults.radius);
    const [cursor, setCursor] = useState<Cursor>();
    const [visible, setVisible] = useState(false);
    const [motionAllowed, setMotionAllowed] = useState(false);
    const [hovered, setHovered] = useState(false);
    const [focused, setFocused] = useState(false);
    const [customized, setCustomized] = useState(false);
    const running =
        visible && motionAllowed && !hovered && !focused && !customized;

    useEffect(() => {
        const element = workbench.current;
        if (!element) return;

        const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
        function syncMotion() {
            setMotionAllowed(!motion.matches && !document.hidden);
        }

        const observer = new IntersectionObserver(
            ([entry]) => setVisible(entry.intersectionRatio >= 0.25),
            { threshold: [0, 0.25] },
        );
        observer.observe(element);
        motion.addEventListener("change", syncMotion);
        document.addEventListener("visibilitychange", syncMotion);
        syncMotion();

        return () => {
            observer.disconnect();
            motion.removeEventListener("change", syncMotion);
            document.removeEventListener("visibilitychange", syncMotion);
        };
    }, []);

    useEffect(() => {
        if (!running) return;

        let timer: ReturnType<typeof setTimeout>;

        function demonstrate() {
            const element = workbench.current;
            const name = demoActions[nextAction.current % demoActions.length];
            const control = element?.querySelector<HTMLButtonElement>(
                `[data-demo-control="${name}"]`,
            );
            if (!element || !control) return;

            const bounds = element.getBoundingClientRect();
            const target = control.getBoundingClientRect();
            const x = target.left - bounds.left + target.width * 0.65;
            const y = target.top - bounds.top + target.height * 0.63;
            setCursor({ x, y, pressed: false });

            timer = setTimeout(() => {
                control.click();
                preview.current?.querySelector("button")?.click();
                setCursor({ x, y, pressed: true });
                nextAction.current += 1;
                timer = setTimeout(demonstrate, 2600);
            }, 450);
        }

        timer = setTimeout(demonstrate, 1100);
        return () => clearTimeout(timer);
    }, [running]);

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

            <div
                className={styles.workbench}
                ref={workbench}
                onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") setHovered(true);
                }}
                onPointerLeave={() => setHovered(false)}
                onFocus={() => setFocused(true)}
                onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget))
                        setFocused(false);
                }}
                onClickCapture={(event) => {
                    if (event.nativeEvent.isTrusted) setCustomized(true);
                }}
            >
                <div className={styles.preview} ref={preview}>
                    <div className={styles.stage}>
                        <PixelButton
                            label={label.trim() || pixelButtonDefaults.label}
                            radius={
                                radius === pixelButtonDefaults.radius
                                    ? undefined
                                    : radius
                            }
                            hue={hue}
                        />
                    </div>
                </div>

                <div className={styles.controls}>
                    <h3>Pixel Button</h3>
                    <label className={styles.label}>
                        Button label
                        <input
                            value={label}
                            maxLength={22}
                            onChange={(event) => {
                                setLabel(event.target.value);
                                setCustomized(true);
                            }}
                        />
                    </label>

                    <fieldset>
                        <legend>Color</legend>
                        <div className={styles.options}>
                            {tones.map((tone) => (
                                <button
                                    key={tone.name}
                                    type="button"
                                    aria-pressed={hue === tone.hue}
                                    data-demo-control={tone.name}
                                    onClick={() => setHue(tone.hue)}
                                >
                                    <span
                                        className={styles.swatch}
                                        style={{ backgroundColor: tone.swatch }}
                                        aria-hidden="true"
                                    />
                                    {tone.name}
                                </button>
                            ))}
                        </div>
                    </fieldset>

                    <fieldset>
                        <legend>Corners</legend>
                        <div className={styles.options}>
                            {shapes.map((shape) => (
                                <button
                                    key={shape.name}
                                    type="button"
                                    aria-pressed={radius === shape.radius}
                                    data-demo-control={shape.name}
                                    onClick={() => setRadius(shape.radius)}
                                >
                                    {shape.name}
                                </button>
                            ))}
                        </div>
                    </fieldset>
                </div>

                <span
                    aria-hidden="true"
                    className={styles.cursor}
                    data-visible={running && Boolean(cursor)}
                    data-pressed={cursor?.pressed}
                    style={{
                        transform: `translate(${cursor?.x ?? 0}px, ${cursor?.y ?? 0}px)`,
                    }}
                >
                    <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        stroke="#111"
                        strokeWidth="1.25"
                        strokeLinejoin="round"
                    >
                        <path d="m5 3 13 10-6 1-3 6z" />
                    </svg>
                </span>
            </div>
        </section>
    );
}
