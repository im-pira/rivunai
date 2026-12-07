"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { MakingTag } from "../making-tag";
import { InstallationDemo } from "./installation-demo";
import {
    installationStages,
    type InstallationContent,
} from "./installation-stages";
import styles from "./installation.module.css";

export function InstallationSection({
    content,
}: {
    content: InstallationContent;
}) {
    const track = useRef<HTMLDivElement>(null);
    const workspace = useRef<HTMLDivElement>(null);
    const stageLayout = useRef<HTMLDivElement>(null);
    const [active, setActive] = useState(0);
    const [visible, setVisible] = useState(false);
    const [motionAllowed, setMotionAllowed] = useState(false);

    useEffect(() => {
        const rail = track.current;
        const panel = workspace.current;
        const layout = stageLayout.current;
        if (!rail || !panel || !layout) return;

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        );
        let frame = 0;
        let inView = false;
        let stickyTop = 0;

        function syncMotion() {
            setMotionAllowed(!reducedMotion.matches && !document.hidden);
        }

        function updateStage() {
            if (!rail) return;

            const stepHeight =
                rail.firstElementChild?.getBoundingClientRect().height;
            if (!stepHeight) return;

            const distance = stickyTop - rail.getBoundingClientRect().top;
            setActive(
                Math.min(
                    installationStages.length - 1,
                    Math.max(0, Math.floor((distance + 1) / stepHeight)),
                ),
            );
        }

        function syncLayout() {
            if (!panel) return;
            stickyTop = Number.parseFloat(getComputedStyle(panel).top) || 0;
            scheduleUpdate();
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

        const trackVisibility = new IntersectionObserver(([entry]) => {
            inView = entry.isIntersecting;
            scheduleUpdate();
        });
        const demoVisibility = new IntersectionObserver(
            ([entry]) => setVisible(entry.intersectionRatio >= 0.15),
            { threshold: [0, 0.15] },
        );
        trackVisibility.observe(rail);
        demoVisibility.observe(layout);

        syncMotion();
        syncLayout();
        reducedMotion.addEventListener("change", syncMotion);
        document.addEventListener("visibilitychange", syncMotion);
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", syncLayout);
        return () => {
            cancelAnimationFrame(frame);
            trackVisibility.disconnect();
            demoVisibility.disconnect();
            reducedMotion.removeEventListener("change", syncMotion);
            document.removeEventListener("visibilitychange", syncMotion);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", syncLayout);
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
            id="installation-guide"
            className={styles.section}
            aria-labelledby="installation-heading"
        >
            <div className={styles.story}>
                <div className={styles.track} ref={track} aria-hidden="true">
                    {installationStages.map((stage) => (
                        <div
                            key={stage.title}
                            id={`installation-${stage.kind}`}
                        />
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
                            Simulated walkthroughs. The{" "}
                            <Link href="/docs">docs</Link> have the real steps.
                        </p>
                    </header>
                    <div className={styles.stageLayout} ref={stageLayout}>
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
                                        <h3>
                                            {stage.headline}{" "}
                                            {stage.kind === "mcp" && (
                                                <MakingTag />
                                            )}
                                        </h3>
                                        <p>{stage.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <InstallationDemo
                            active={active}
                            content={content}
                            playing={visible && motionAllowed}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
