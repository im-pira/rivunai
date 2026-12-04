import { useEffect, useRef, type CSSProperties } from "react";
import PixelButton from "../showcase/experiments/pixel-button/pixel-button";
import { installationStages, pixelButtonSource } from "./installation-stages";
import styles from "./installation.module.css";

type Stage = (typeof installationStages)[number];
const cycleMs = 7600;

function HighlightedSource({ source }: { source: string }) {
    const tokens = source.split(
        /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b(?:import|from|export|default|function|const|return|null)\b|\b\d+\b|\b(?:PixelButton|useRef|useState)\b)/g,
    );
    return (
        <pre className={styles.source} tabIndex={0} aria-label="Source code">
            <code>
                {tokens.map((token, index) => {
                    const kind = /^["']/.test(token)
                        ? "string"
                        : /^(import|from|export|default|function|const|return|null)$/.test(
                                token,
                            )
                          ? "keyword"
                          : /^\d+$/.test(token)
                            ? "number"
                            : /^(PixelButton|useRef|useState)$/.test(token)
                              ? "symbol"
                              : undefined;
                    return (
                        <span key={index} data-token={kind}>
                            {token}
                        </span>
                    );
                })}
            </code>
        </pre>
    );
}

function WorkflowDetails({
    stage,
    source,
    manifest,
    itemCount,
}: {
    stage: Stage;
    source: string;
    manifest: string;
    itemCount: number;
}) {
    switch (stage.kind) {
        case "assistant":
            return (
                <>
                    <p>
                        <strong>Found source</strong>{" "}
                        <span title={pixelButtonSource}>pixel-button.tsx</span>
                    </p>
                    <p>
                        <strong>Checked dependencies</strong> React hooks and
                        Tailwind CSS v4. No extra packages.
                    </p>
                    <p>
                        <strong>Added in demo</strong> Copied the local source
                        and rendered <code>&lt;PixelButton /&gt;</code>.
                    </p>
                    <HighlightedSource source={source} />
                </>
            );
        case "terminal":
            return (
                <>
                    <p>
                        <strong>Build complete</strong>{" "}
                        <code>✔ Building registry.</code>
                    </p>
                    <p>
                        <strong>Generated</strong>{" "}
                        <code>public/r/registry.json</code> · {itemCount} items
                    </p>
                    <p>
                        <strong data-state="unavailable">
                            Install unavailable
                        </strong>{" "}
                        Pixel Button has no published registry entry. The
                        preview renders from local source.
                    </p>
                    <HighlightedSource source={manifest} />
                </>
            );
        case "editor":
            return (
                <>
                    <p>
                        <strong>Copy source</strong>{" "}
                        <span title={pixelButtonSource}>pixel-button.tsx</span>{" "}
                        into a React project with Tailwind CSS v4.
                    </p>
                    <p>
                        <strong>Import and render</strong> Use its default
                        export, <code>PixelButton</code>.
                    </p>
                    <HighlightedSource source={source} />
                </>
            );
        case "mcp":
            return (
                <>
                    <p>
                        <strong>Inspected manifest</strong>{" "}
                        <code>registry.json</code> · {itemCount} items
                    </p>
                    <p>
                        <strong data-state="unavailable">
                            Planned integration
                        </strong>{" "}
                        A future MCP client could browse published Rivunai
                        items. No server is connected and no tool call runs in
                        this demo.
                    </p>
                    <HighlightedSource source={manifest} />
                </>
            );
    }
}

function DemoScene({
    stage,
    active,
    playing,
    source,
    manifest,
    itemCount,
}: {
    stage: Stage;
    active: boolean;
    playing: boolean;
    source: string;
    manifest: string;
    itemCount: number;
}) {
    const preview = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!playing) return;
        const panel = preview.current;
        function demonstrate() {
            if (panel?.matches(":hover, :focus-within")) return;
            panel?.querySelector("button")?.click();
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
                <span className={styles.windowLabel}>Simulation</span>
            </div>
            <div
                className={styles.windowBody}
                style={{ "--cycle": `${cycleMs}ms` } as CSSProperties}
            >
                <div className={styles.prompt}>
                    <code className={styles.input}>
                        <span aria-hidden="true" className={styles.promptMark}>
                            {stage.kind === "terminal" ? "$" : "›"}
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
                        {stage.action} <span aria-hidden="true">↵</span>
                    </span>
                </div>
                <div className={styles.output}>
                    <WorkflowDetails
                        stage={stage}
                        source={source}
                        manifest={manifest}
                        itemCount={itemCount}
                    />
                </div>
                {active && (
                    <div className={styles.result} ref={preview}>
                        <span className={styles.resultLabel}>
                            Pixel Button · Local preview
                        </span>
                        <div className={styles.previewViewport}>
                            <div className={styles.pixelStage}>
                                <PixelButton />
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
        </div>
    );
}

export function InstallationDemo({
    active,
    playing,
    source,
    manifest,
    itemCount,
}: {
    active: number;
    playing: boolean;
    source: string;
    manifest: string;
    itemCount: number;
}) {
    return (
        <div className={styles.demo}>
            {installationStages.map((stage, index) => (
                <DemoScene
                    key={stage.title}
                    stage={stage}
                    active={active === index}
                    playing={playing && active === index}
                    source={source}
                    manifest={manifest}
                    itemCount={itemCount}
                />
            ))}
        </div>
    );
}
