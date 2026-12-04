"use client";

import { useEffect, useRef, useState } from "react";
import { InstallationDemo } from "./installation-demo";
import { installationStages } from "./installation-stages";
import styles from "./installation.module.css";

export function InstallationSection() {
    const track = useRef<HTMLDivElement>(null);
    const timeline = useRef<HTMLDivElement>(null);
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
            scheduleUpdate();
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
            const lastStep = installationStages.length - 1;
            const progress = Math.min(
                lastStep,
                Math.max(0, distance / stepHeight),
            );
            const index = Math.min(
                lastStep,
                Math.floor(progress + 1 / stepHeight),
            );

            timeline.current?.style.setProperty(
                "--timeline-position",
                String(reducedMotion.matches ? index : progress),
            );
            setActive(index);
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
        } else {
            timeline.current?.style.setProperty(
                "--timeline-position",
                String(index),
            );
        }
        setActive(index);
    }

    return (
        <section
            className={styles.section}
            aria-labelledby="installation-heading"
        >
            <header className={styles.intro}>
                <h2 id="installation-heading" className="text-heading-compact">
                    Install your way.
                </h2>
                <p>
                    Explore four simulated workflows. The public component
                    catalog is planned.
                </p>
            </header>
            <div className={styles.story}>
                <div className={styles.track} ref={track} aria-hidden="true">
                    {installationStages.map((stage) => (
                        <div key={stage.title} />
                    ))}
                </div>

                <div className={styles.workspace} ref={workspace}>
                    <div className={styles.steps}>
                        <div className={styles.progressNav} ref={timeline}>
                            <ol
                                className={styles.stepList}
                                aria-label="Installation steps"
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
                            <svg
                                className={styles.airplane}
                                aria-hidden="true"
                                viewBox="0 0 24 24"
                                width="18"
                                height="18"
                            >
                                <path
                                    fill="currentColor"
                                    d="M12 22 9 16l-6-4v-2l7 2V5L8 3V2l4 1 4-1v1l-2 2v7l7-2v2l-6 4z"
                                />
                            </svg>
                        </div>

                        <div className={styles.descriptions}>
                            {installationStages.map((stage, index) => (
                                <div
                                    key={stage.title}
                                    data-active={active === index}
                                    aria-hidden={active !== index}
                                >
                                    <h3>{stage.title}</h3>
                                    <p>{stage.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <InstallationDemo
                        active={active}
                        playing={visible && motionAllowed}
                    />
                </div>
            </div>
        </section>
    );
}
