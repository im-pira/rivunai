"use client";

import { useEffect, useRef, useState, type FocusEvent } from "react";
import { PreviewScene, type Scene } from "./preview-scene";
import styles from "./component-showcase.module.css";

export type Preview = {
    scene: Scene;
    name: string;
    options: readonly [string, string, string];
    height: "short" | "medium" | "tall";
};

type Playback = { target: number; phase: "move" | "click" };

export function ComponentPreview({
    preview,
    autoplay,
    index,
}: {
    preview: Preview;
    autoplay: boolean;
    index: number;
}) {
    const target = useRef<HTMLDivElement>(null);
    const selected = useRef(0);
    const interactionTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
        undefined,
    );
    const [value, setValue] = useState(0);
    const [playback, setPlayback] = useState<Playback>();
    const [visible, setVisible] = useState(false);
    const [motionAllowed, setMotionAllowed] = useState(false);
    const [hovered, setHovered] = useState(false);
    const [focused, setFocused] = useState(false);
    const [interacting, setInteracting] = useState(false);
    const id = `preview-${preview.scene}`;
    const running =
        autoplay &&
        visible &&
        motionAllowed &&
        !hovered &&
        !focused &&
        !interacting;

    useEffect(() => {
        const element = target.current;
        if (!element) return;
        const media = window.matchMedia("(prefers-reduced-motion: reduce)");
        const observer = new IntersectionObserver(
            ([entry]) =>
                setVisible(
                    entry.isIntersecting && entry.intersectionRatio >= 0.35,
                ),
            { threshold: [0, 0.35] },
        );

        function syncMotion() {
            setMotionAllowed(!media.matches && !document.hidden);
        }

        observer.observe(element);
        syncMotion();
        media.addEventListener("change", syncMotion);
        document.addEventListener("visibilitychange", syncMotion);
        return () => {
            clearTimeout(interactionTimer.current);
            observer.disconnect();
            media.removeEventListener("change", syncMotion);
            document.removeEventListener("visibilitychange", syncMotion);
        };
    }, []);

    useEffect(() => {
        if (!running) return;

        let timer: ReturnType<typeof setTimeout>;
        function demonstrate() {
            const next = (selected.current + 1) % preview.options.length;
            setPlayback({ target: next, phase: "move" });
            timer = setTimeout(() => {
                selected.current = next;
                setValue(next);
                setPlayback({ target: next, phase: "click" });
                timer = setTimeout(demonstrate, 1700 + index * 130);
            }, 420);
        }

        timer = setTimeout(demonstrate, 850 + index * 170);
        return () => clearTimeout(timer);
    }, [index, preview.options.length, running]);

    function handleBlur(event: FocusEvent<HTMLDivElement>) {
        if (!event.currentTarget.contains(event.relatedTarget)) {
            setFocused(false);
        }
    }

    return (
        <article className={`${styles.card} mb-5 break-inside-avoid sm:mb-7`}>
            <div
                ref={target}
                id={id}
                tabIndex={-1}
                aria-label={`${preview.name} interactive preview`}
                role="group"
                className={styles.preview}
                data-height={preview.height}
                data-running={running}
                data-visible={visible}
                onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") setHovered(true);
                }}
                onPointerLeave={() => setHovered(false)}
                onFocus={(event) =>
                    setFocused(event.target.matches(":focus-visible"))
                }
                onBlur={handleBlur}
            >
                <PreviewScene scene={preview.scene} value={value} />

                <div
                    className={styles.controls}
                    role="group"
                    aria-label={`${preview.name} states`}
                >
                    {preview.options.map((option, optionIndex) => (
                        <button
                            key={option}
                            type="button"
                            aria-pressed={optionIndex === value}
                            onClick={() => {
                                clearTimeout(interactionTimer.current);
                                setInteracting(true);
                                interactionTimer.current = setTimeout(
                                    () => setInteracting(false),
                                    1400,
                                );
                                selected.current = optionIndex;
                                setValue(optionIndex);
                            }}
                        >
                            {option}
                        </button>
                    ))}
                    <span
                        aria-hidden="true"
                        className={styles.cursor}
                        data-show={running && Boolean(playback)}
                        data-phase={playback?.phase}
                        style={{
                            transform: `translateX(${(((playback?.target ?? 0) + 0.5) / preview.options.length) * 100}%)`,
                        }}
                    >
                        <svg
                            viewBox="0 0 24 24"
                            width="17"
                            height="17"
                            fill="currentColor"
                            stroke="#111"
                            strokeWidth="1.2"
                            strokeLinejoin="round"
                        >
                            <path d="m5 3 13 10-6 1-3 6z" />
                        </svg>
                    </span>
                </div>
            </div>
            <h3 className="text-sm font-medium">
                <a
                    href={`#${id}`}
                    aria-label={`Jump to ${preview.name} preview`}
                    className="flex min-h-12 items-center justify-between gap-3 rounded-control px-3 text-foreground focus-visible:outline-2 focus-visible:outline-focus-ring"
                >
                    {preview.name}
                    <span
                        aria-hidden="true"
                        className="text-base text-muted-foreground"
                    >
                        ↗
                    </span>
                </a>
            </h3>
        </article>
    );
}
