"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { InstallationDemo } from "./installation-demo";
import { installationStages } from "./installation-stages";
import styles from "./installation.module.css";

export function InstallationSection({
    source,
    manifest,
    itemCount,
}: {
    source: string;
    manifest: string;
    itemCount: number;
}) {
    const track = useRef<HTMLDivElement>(null);
    const workspace = useRef<HTMLDivElement>(null);
    const [active, setActive] = useState(0);
    const [visible, setVisible] = useState(false);
    const [motionAllowed, setMotionAllowed] = useState(false);

    useEffect(() => {
        const rail = track.current;
        const panel = workspace.current;
        if (!rail || !panel) return;

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        );
        let frame = 0;
        let inView = false;

        function syncMotion() {
            setMotionAllowed(!reducedMotion.matches && !document.hidden);
        }

        function updateStage() {
            if (!rail || !panel) return;

            const firstStep = rail.firstElementChild;
            if (!firstStep || !rail.clientHeight) return;

            const stepHeight = firstStep.getBoundingClientRect().height;
            if (!stepHeight) return;

            const distance =
                panel.getBoundingClientRect().top -
                rail.getBoundingClientRect().top;
            setActive(
                Math.min(
                    installationStages.length - 1,
                    Math.max(0, Math.floor((distance + 1) / stepHeight)),
                ),
            );
        }

        function scheduleUpdate() {
            if (frame) return;

            frame = requestAnimationFrame(() => {
                frame = 0;
                updateStage();
            });
        }

        function onScroll() {
            if (inView) scheduleUpdate();
        }

        const visibility = new IntersectionObserver(
            ([entry]) => {
                inView = entry.isIntersecting;
                setVisible(entry.intersectionRatio >= 0.15);
                if (inView) scheduleUpdate();
            },
            { threshold: [0, 0.15] },
        );
        visibility.observe(panel);

        syncMotion();
        updateStage();
        reducedMotion.addEventListener("change", syncMotion);
        document.addEventListener("visibilitychange", syncMotion);
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", scheduleUpdate);
        return () => {
            cancelAnimationFrame(frame);
            visibility.disconnect();
            reducedMotion.removeEventListener("change", syncMotion);
            document.removeEventListener("visibilitychange", syncMotion);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", scheduleUpdate);
        };
    }, []);

    function selectStage(index: number) {
        const marker = track.current?.children[index];
        if (marker && track.current?.clientHeight) {
            marker.scrollIntoView({ block: "start", behavior: "instant" });
        }
        setActive(index);
    }

    return (
        <section
            className={styles.section}
            aria-labelledby="installation-heading"
        >
            <div className={styles.story}>
                <div className={styles.track} ref={track} aria-hidden="true">
                    {installationStages.map((stage) => (
                        <div key={stage.title} />
                    ))}
                </div>

                <div className={styles.workspace} ref={workspace}>
                    <header className={styles.intro}>
                        <h2
                            id="installation-heading"
                            className="text-heading-compact"
                        >
                            Install your way.
                        </h2>
                        <p>
                            Explore four simulated workflows. The public
                            component catalog is planned.
                        </p>
                    </header>
                    <div className={styles.stageLayout}>
                        <div className={styles.steps}>
                            <ol
                                className={styles.stepList}
                                aria-label="Installation steps"
                                style={
                                    { "--active-step": active } as CSSProperties
                                }
                            >
                                {installationStages.map((stage, index) => (
                                    <li key={stage.title}>
                                        <button
                                            type="button"
                                            className={styles.step}
                                            aria-label={stage.title}
                                            aria-current={
                                                active === index
                                                    ? "step"
                                                    : undefined
                                            }
                                            onClick={() => selectStage(index)}
                                        >
                                            <span
                                                className={styles.stepDot}
                                                aria-hidden="true"
                                            />
                                        </button>
                                    </li>
                                ))}
                            </ol>

                            <div className={styles.headings}>
                                {installationStages.map((stage, index) => (
                                    <div
                                        key={stage.title}
                                        data-active={active === index}
                                        aria-hidden={active !== index}
                                    >
                                        <h3>{stage.headline}</h3>
                                        <p>{stage.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <InstallationDemo
                            active={active}
                            source={source}
                            manifest={manifest}
                            itemCount={itemCount}
                            playing={visible && motionAllowed}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
