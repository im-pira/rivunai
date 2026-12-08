"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { HighlightedSource } from "./highlighted-source";
import demoStyles from "./installation/installation.module.css";
import SwitchButton from "@/registry/switch-button/switch-button";
import styles from "./developer-principles.module.css";

const finishes = [
    // Silver is the original finish, so it adds no tint.
    { name: "Silver", color: "#d8d9dd", tint: "transparent" },
    { name: "Amber", color: "#ffc461", tint: "#ffc461" },
    { name: "Violet", color: "#b991ff", tint: "#b991ff" },
] as const;

const frameworks = [
    { name: "Next.js", asset: "next.png" },
    { name: "React", asset: "react.svg" },
    { name: "Vite", asset: "vite.svg" },
];

export function DeveloperBento({
    source,
    filename,
    commands,
}: {
    source: string;
    filename: string;
    commands: { manager: string; script: string }[];
}) {
    const grid = useRef<HTMLDivElement>(null);
    const customization = useRef<HTMLElement>(null);
    const [finish, setFinish] = useState(0);
    const [manual, setManual] = useState(false);
    const [customizationVisible, setCustomizationVisible] = useState(false);
    const [motionAllowed, setMotionAllowed] = useState(false);

    useEffect(() => {
        const element = grid.current;
        if (!element) return;

        const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
        function syncMotion() {
            const allowed = !motion.matches && !document.hidden;
            setMotionAllowed(allowed);
            if (element) element.dataset.motion = String(allowed);
        }

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    const card = entry.target as HTMLElement;
                    card.dataset.visible = String(entry.isIntersecting);
                    if (card === customization.current)
                        setCustomizationVisible(entry.isIntersecting);
                }
            },
            { threshold: 0.2 },
        );

        element
            .querySelectorAll("article")
            .forEach((card) => observer.observe(card));
        syncMotion();
        motion.addEventListener("change", syncMotion);
        document.addEventListener("visibilitychange", syncMotion);
        return () => {
            observer.disconnect();
            motion.removeEventListener("change", syncMotion);
            document.removeEventListener("visibilitychange", syncMotion);
        };
    }, []);

    useEffect(() => {
        if (manual || !customizationVisible || !motionAllowed) return;
        const timer = window.setInterval(() => {
            if (!customization.current?.matches(":hover, :focus-within")) {
                setFinish((current) => (current + 1) % finishes.length);
            }
        }, 3000);
        return () => window.clearInterval(timer);
    }, [customizationVisible, manual, motionAllowed]);

    return (
        <div className={styles.bento} ref={grid}>
            <article className={styles.ownership}>
                <h3>Source you can keep.</h3>
                <p>
                    Read, adapt, and maintain your own copy of Rivunai’s
                    MIT-licensed source.
                </p>
                <div className={styles.editor}>
                    <div className={styles.bar}>
                        <span className={styles.fileType}>TSX</span>
                        <code>{filename}</code>
                        <Link href="/components/delete-button#installation">
                            MIT · View source
                            <ArrowUpRight
                                size={14}
                                strokeWidth={1.75}
                                aria-hidden="true"
                            />
                        </Link>
                    </div>
                    <div className={styles.editorCode}>
                        <HighlightedSource
                            className={demoStyles.source}
                            source={source}
                        />
                    </div>
                </div>
            </article>

            <article className={styles.compatibility}>
                <h3>Fits your React setup.</h3>
                <p>
                    Every component installs with the CLI and builds in fresh
                    Next.js and Vite projects.
                </p>
                <div className={styles.topology}>
                    {frameworks.map(({ name, asset }) => (
                        <div className={styles.framework} key={name}>
                            <span>
                                <Image
                                    alt=""
                                    src={`/frameworks/${asset}`}
                                    width={26}
                                    height={26}
                                />
                            </span>
                            {name}
                        </div>
                    ))}
                    <div aria-hidden="true" className={styles.connections}>
                        <i />
                        <i />
                    </div>
                </div>
            </article>

            <article className={styles.customization} ref={customization}>
                <h3>Make it feel at home.</h3>
                <p>
                    Edit the styling to fit your product. Try a finish on the
                    original Switch Button.
                </p>
                <div className={styles.workbench}>
                    <div
                        className={styles.switchPreview}
                        style={
                            {
                                "--finish": finishes[finish].tint,
                            } as CSSProperties
                        }
                    >
                        <SwitchButton />
                    </div>
                    <div
                        className={styles.finishes}
                        role="group"
                        aria-label="Switch finish"
                    >
                        {finishes.map(({ name, color }, index) => (
                            <button
                                key={name}
                                type="button"
                                aria-label={name}
                                aria-pressed={finish === index}
                                style={{ "--swatch": color } as CSSProperties}
                                onClick={() => {
                                    setFinish(index);
                                    setManual(true);
                                }}
                            />
                        ))}
                    </div>
                </div>
            </article>

            <article className={styles.developer}>
                <h3>Work the way you already do.</h3>
                <p>
                    Set up with npm, pnpm, Bun, or Yarn 2+, then add the
                    components you need.
                </p>
                <div className={styles.terminal}>
                    <div className={styles.bar}>
                        Project terminal <span>Demo</span>
                    </div>
                    <div className={styles.commandLog}>
                        {commands.map(({ manager, script }, index) => (
                            <code
                                key={manager}
                                style={
                                    {
                                        "--command-index": index,
                                        "--command-length":
                                            manager.length + script.length + 3,
                                    } as CSSProperties
                                }
                            >
                                <span aria-hidden="true">$</span>{" "}
                                <span>{manager}</span> <span>{script}</span>
                            </code>
                        ))}
                    </div>
                </div>
            </article>
        </div>
    );
}
