import type { CSSProperties } from "react";
import {
    installationStages,
    type InstallationStage,
} from "./installation-stages";
import styles from "./installation.module.css";

function DemoScene({
    stage,
    active,
    playing,
}: {
    stage: InstallationStage;
    active: boolean;
    playing: boolean;
}) {
    return (
        <div
            className={styles.scene}
            data-active={active}
            data-playing={playing}
            data-workflow={stage.kind}
            aria-hidden={!active}
        >
            <div className={styles.windowBar}>
                <span className={styles.windowTitle}>
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 16 16"
                        width="14"
                        height="14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <rect x="1.5" y="2.5" width="13" height="11" rx="2" />
                        <path d="m4.5 6 2 2-2 2m4 0h3" />
                    </svg>
                    {stage.window}
                </span>
                <span className={styles.windowLabel}>Simulation</span>
            </div>
            <div className={styles.windowBody}>
                <div className={styles.prompt}>
                    <code className={styles.input}>
                        <span aria-hidden="true" className={styles.promptMark}>
                            {stage.kind === "terminal"
                                ? "$"
                                : stage.kind === "editor"
                                  ? "1"
                                  : "›"}
                        </span>
                        <span
                            className={styles.typed}
                            style={
                                {
                                    "--characters": stage.input.length,
                                } as CSSProperties
                            }
                        >
                            {stage.input}
                        </span>
                    </code>
                    <span className={styles.action}>
                        {stage.action}
                        <span aria-hidden="true">↵</span>
                        <svg
                            aria-hidden="true"
                            className={styles.cursor}
                            viewBox="0 0 24 24"
                            width="20"
                            height="20"
                            fill="currentColor"
                            stroke="#111"
                            strokeWidth="1.25"
                            strokeLinejoin="round"
                        >
                            <path d="m5 3 13 10-6 1-3 6z" />
                        </svg>
                    </span>
                </div>
                <div className={styles.output}>
                    {stage.output.map((line) => (
                        <p key={line}>{line}</p>
                    ))}
                </div>
                <div className={styles.result}>
                    <span className={styles.resultLabel}>
                        Component preview
                    </span>
                    <span className={styles.indicator}>
                        <span className={styles.indicatorLight} />
                        Systems online
                    </span>
                </div>
            </div>
        </div>
    );
}

export function InstallationDemo({
    active,
    playing,
}: {
    active: number;
    playing: boolean;
}) {
    return (
        <div className={styles.demo}>
            {installationStages.map((stage, index) => (
                <DemoScene
                    key={stage.title}
                    stage={stage}
                    active={active === index}
                    playing={playing && active === index}
                />
            ))}
        </div>
    );
}
