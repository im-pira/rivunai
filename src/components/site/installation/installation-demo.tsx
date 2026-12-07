import { useEffect, useRef, type CSSProperties } from "react";
import { HighlightedSource } from "../highlighted-source";
import { MakingTag } from "../making-tag";
import DeleteButton from "@/registry/delete-button/delete-button";
import {
    installationStages,
    type InstallationContent,
} from "./installation-stages";
import styles from "./installation.module.css";

type Stage = (typeof installationStages)[number];
const cycleMs = 7600;

function WorkflowDetails({
    stage,
    content,
}: {
    stage: Exclude<Stage, { kind: "mcp" }>;
    content: InstallationContent;
}) {
    const {
        source,
        sourcePath,
        filename,
        exportName,
        dependencies,
        files,
        prompt,
    } = content;
    const file = <code title={sourcePath}>{filename}</code>;

    switch (stage.kind) {
        case "assistant":
            return (
                <>
                    <p>
                        <strong>Copy Prompt</strong> Find it on every component
                        page.
                    </p>
                    <p>
                        <strong>Tested with</strong> Claude Code.
                    </p>
                    <HighlightedSource
                        className={`${styles.source} ${styles.wrapped}`}
                        source={prompt}
                    />
                </>
            );
        case "terminal":
            return (
                <>
                    <p>
                        <strong>Files</strong> {files.join(", ")}
                    </p>
                    <p>
                        <strong>Dependencies</strong> {dependencies.join(", ")}
                    </p>
                    <HighlightedSource
                        className={styles.source}
                        source={source}
                    />
                </>
            );
        case "editor":
            return (
                <>
                    <p>
                        <strong>Copy source</strong> Add {files.join(" and ")}{" "}
                        to your project.
                    </p>
                    <p>
                        <strong>Dependencies</strong> {dependencies.join(", ")}
                    </p>
                    <p>
                        <strong>Import and render</strong> Import the default
                        export <code>{exportName}</code> from {file}.
                    </p>
                    <HighlightedSource
                        className={styles.source}
                        source={source}
                    />
                </>
            );
    }
}

function DemoScene({
    stage,
    active,
    playing,
    content,
}: {
    stage: Stage;
    active: boolean;
    playing: boolean;
    content: InstallationContent;
}) {
    const input = {
        assistant: `Add Rivunai’s ${content.componentName} to my app.`,
        terminal: content.command,
        editor: `Copy ${content.filename} into your app.`,
        mcp: "",
    }[stage.kind];
    const preview = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!playing) return;
        const panel = preview.current;
        function demonstrate() {
            if (panel?.matches(":hover, :focus-within")) return;
            panel
                ?.querySelector<HTMLButtonElement>("button:not(:disabled)")
                ?.click();
        }
        let loop: number | undefined;
        const firstClick = window.setTimeout(() => {
            demonstrate();
            loop = window.setInterval(demonstrate, cycleMs);
        }, 3500);

        return () => {
            window.clearTimeout(firstClick);
            window.clearInterval(loop);
        };
    }, [playing]);

    return (
        <div
            className={styles.scene}
            data-active={active}
            data-playing={playing}
            data-workflow={stage.kind}
            aria-hidden={!active}
            inert={!active}
        >
            <div className={styles.windowBar}>
                <span className={styles.windowTitle}>
                    <span aria-hidden="true" className={styles.fileIcon}>
                        {stage.kind === "terminal"
                            ? "›_"
                            : stage.kind === "mcp"
                              ? "{}"
                              : "TSX"}
                    </span>
                    {stage.window}
                </span>
                {stage.kind !== "mcp" && (
                    <span className={styles.windowLabel}>Simulation</span>
                )}
            </div>
            {stage.kind === "mcp" ? (
                <div className={styles.making}>
                    <MakingTag />
                    <p>MCP support for Rivunai is not available yet.</p>
                </div>
            ) : (
                <div
                    className={styles.windowBody}
                    style={{ "--cycle": `${cycleMs}ms` } as CSSProperties}
                >
                    <div className={styles.prompt}>
                        <code className={styles.input}>
                            <span
                                aria-hidden="true"
                                className={styles.promptMark}
                            >
                                {stage.kind === "terminal" ? "$" : "›"}
                            </span>
                            <span
                                className={styles.typed}
                                style={
                                    {
                                        "--characters": input.length,
                                    } as CSSProperties
                                }
                            >
                                {input}
                            </span>
                        </code>
                        <span className={styles.action}>
                            {stage.action} <span aria-hidden="true">↵</span>
                        </span>
                    </div>
                    <div className={styles.output}>
                        <WorkflowDetails stage={stage} content={content} />
                    </div>
                    {active && (
                        <div className={styles.result} ref={preview}>
                            <span className={styles.resultLabel}>
                                {content.componentName} · Local preview
                            </span>
                            <div className={styles.previewViewport}>
                                <div className={styles.previewStage}>
                                    <DeleteButton />
                                </div>
                                <svg
                                    aria-hidden="true"
                                    className={styles.cursor}
                                    viewBox="0 0 24 24"
                                    width="20"
                                    height="20"
                                    fill="#fff"
                                    stroke="#111"
                                    strokeWidth="1.25"
                                    strokeLinejoin="round"
                                >
                                    <path d="m5 3 13 10-6 1-3 6z" />
                                </svg>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

export function InstallationDemo({
    active,
    playing,
    content,
}: {
    active: number;
    playing: boolean;
    content: InstallationContent;
}) {
    return (
        <div className={styles.demo}>
            {installationStages.map((stage, index) => (
                <DemoScene
                    key={stage.title}
                    stage={stage}
                    active={active === index}
                    playing={playing && active === index}
                    content={content}
                />
            ))}
        </div>
    );
}
