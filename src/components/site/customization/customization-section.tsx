"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import SwitchButton from "../showcase/experiments/switch-button/switch-button";
import styles from "./customization.module.css";

const finishes = [
    { name: "Ivory", swatch: "#ebe7e1", filter: undefined },
    {
        name: "Slate",
        swatch: "#85878b",
        filter: "grayscale(1) brightness(0.66)",
    },
    { name: "Sand", swatch: "#d3b79d", filter: "sepia(0.36) brightness(0.94)" },
] as const;

const demoActions = ["Slate", "Power", "Sand", "Power", "Ivory"];

type Cursor = { x: number; y: number; pressed: boolean };

export function CustomizationSection() {
    const workbench = useRef<HTMLDivElement>(null);
    const nextAction = useRef(0);
    const [finish, setFinish] = useState<(typeof finishes)[number]>(
        finishes[0],
    );
    const [size, setSize] = useState(88);
    const [speed, setSpeed] = useState(650);
    const [checked, setChecked] = useState(true);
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
                <div className={styles.preview}>
                    <div
                        className={styles.stage}
                        style={{ "--size": size / 100 } as CSSProperties}
                    >
                        <SwitchButton
                            checked={checked}
                            onCheckedChange={setChecked}
                            travelMs={speed}
                            finish={finish.filter}
                        />
                    </div>
                </div>

                <div className={styles.controls}>
                    <div className={styles.controlHeader}>
                        <h3>Switch Button</h3>
                        <button
                            type="button"
                            className={styles.power}
                            role="switch"
                            aria-label="Preview power"
                            aria-checked={checked}
                            data-demo-control="Power"
                            onClick={() => setChecked((value) => !value)}
                        >
                            <span />
                        </button>
                    </div>

                    <fieldset className={styles.finishRow}>
                        <legend>Finish</legend>
                        <div className={styles.options}>
                            {finishes.map((option) => (
                                <button
                                    key={option.name}
                                    type="button"
                                    aria-label={option.name}
                                    aria-pressed={finish === option}
                                    data-demo-control={option.name}
                                    onClick={() => setFinish(option)}
                                >
                                    <span
                                        className={styles.swatch}
                                        style={{
                                            backgroundColor: option.swatch,
                                        }}
                                        aria-hidden="true"
                                    />
                                </button>
                            ))}
                        </div>
                    </fieldset>

                    <label className={styles.slider}>
                        <span>
                            Size <output>{size}%</output>
                        </span>
                        <input
                            type="range"
                            min={60}
                            max={100}
                            value={size}
                            onChange={(event) => {
                                setSize(event.target.valueAsNumber);
                                setCustomized(true);
                            }}
                        />
                    </label>

                    <label className={styles.slider}>
                        <span>
                            Travel time <output>{speed} ms</output>
                        </span>
                        <input
                            type="range"
                            min={200}
                            max={950}
                            step={50}
                            value={speed}
                            onChange={(event) => {
                                setSpeed(event.target.valueAsNumber);
                                setCustomized(true);
                            }}
                        />
                    </label>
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
