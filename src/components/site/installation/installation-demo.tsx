import { useEffect, useRef, type CSSProperties } from "react";
import DeleteButton from "../showcase/experiments/delete-button/delete-button";
import {
    installationStages,
    type InstallationContent,
} from "./installation-stages";
import styles from "./installation.module.css";

type Stage = (typeof installationStages)[number];
const cycleMs = 7600;

export function HighlightedSource({ source }: { source: string }) {
    const tokens = source.split(
        /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b(?:import|from|export|default|function|const|return|null)\b|\b\d+\b|\b[A-Za-z_$][\w$]*(?=\s*[(<]))/g,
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
                            : /^[A-Za-z_$][\w$]*$/.test(token)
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
    content,
}: {
    stage: Stage;
    content: InstallationContent;
}) {
    const {
        componentName,
        source,
        sourcePath,
        filename,
        exportName,
        dependencies,
        catalogPath,
        manifest,
        manifestFilename,
        itemCount,
        listed,
    } = content;
    const file = <code title={sourcePath}>{filename}</code>;

    switch (stage.kind) {
        case "assistant":
            return (
                <>
                    <p>
                        <strong data-state="unavailable">
                            Simulated assistant
                        </strong>{" "}
                        No Rivunai assistant integration is connected.
                    </p>
                    <p>
                        <strong>Local source</strong> {file}
                    </p>
                    <p>
                        <strong>Project dependencies</strong>{" "}
                        {dependencies.join(", ")}. The project already declares
                        them.
                    </p>
                    <p>
                        <strong>Local render</strong> The preview runs{" "}
                        <code>{`<${exportName} />`}</code> from the source
                        below.
                    </p>
                    <HighlightedSource source={source} />
                </>
            );
        case "terminal":
            return (
                <>
                    <p>
                        <strong>Registry build</strong> Run this project script
                        from the Rivunai checkout.
                    </p>
                    {catalogPath && (
                        <p>
                            <strong>Catalog output</strong>{" "}
                            <code>{catalogPath}</code> · {itemCount}{" "}
                            {itemCount === 1 ? "item" : "items"}
                        </p>
                    )}
                    {!listed && (
                        <p>
                            <strong data-state="unavailable">
                                Install unavailable
                            </strong>{" "}
                            {componentName} has no registry entry. The preview
                            runs from local source.
                        </p>
                    )}
                    <HighlightedSource source={manifest} />
                </>
            );
        case "editor":
            return (
                <>
                    <p>
                        <strong>Copy source</strong> Add {file} to your project.
                    </p>
                    <p>
                        <strong>Project dependencies</strong>{" "}
                        {dependencies.join(", ")}.
                    </p>
                    <p>
                        <strong>Import and render</strong> Import the default
                        export <code>{exportName}</code> from the copied file.
                    </p>
                    <HighlightedSource source={source} />
                </>
            );
        case "mcp":
            return (
                <>
                    <p>
                        <strong>Local manifest</strong>{" "}
                        <code>{manifestFilename}</code> · {itemCount}{" "}
                        {itemCount === 1 ? "item" : "items"}
                    </p>
                    <p>
                        <strong data-state="unavailable">
                            Planned integration
                        </strong>{" "}
                        Rivunai has no MCP server. This walkthrough displays the
                        local manifest without making a tool call.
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
    content,
}: {
    stage: Stage;
    active: boolean;
    playing: boolean;
    content: InstallationContent;
}) {
    const input = {
        assistant: `Find ${content.componentName} and add it to my app.`,
        terminal: content.buildCommand,
        editor: `Copy ${content.filename} into your app.`,
        mcp: `Inspect the ${content.registryName} registry manifest.`,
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
