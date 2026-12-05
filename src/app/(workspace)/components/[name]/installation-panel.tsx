"use client";

import { useState, useSyncExternalStore } from "react";
import { CodeBlock } from "./code-block";
import { DetailTabs } from "./detail-tabs";
import styles from "./detail.module.css";

const managers = {
    npm: { run: "npx", add: "npm install" },
    pnpm: { run: "pnpm dlx", add: "pnpm add" },
    yarn: { run: "yarn dlx", add: "yarn add" },
    bun: { run: "bunx", add: "bun add" },
};

const subscribe = () => () => {};
const browserOrigin = () => window.location.origin;
const serverOrigin = () => "";

export function InstallationPanel({
    name,
    cli,
    dependencies,
    files,
}: {
    name: string;
    cli: string;
    dependencies: string[];
    files: { filename: string; target: string; source: string }[];
}) {
    const [manager, setManager] = useState<keyof typeof managers>("pnpm");
    const origin = useSyncExternalStore(subscribe, browserOrigin, serverOrigin);
    const path = `/r/${name}.json`;

    return (
        <div className={styles.installation}>
            <label className={styles.manager}>
                Package manager
                <select
                    value={manager}
                    onChange={(event) =>
                        setManager(event.target.value as keyof typeof managers)
                    }
                >
                    {Object.keys(managers).map((key) => (
                        <option key={key}>{key}</option>
                    ))}
                </select>
            </label>
            <DetailTabs
                label="Installation method"
                tabs={[
                    {
                        title: "CLI",
                        content: (
                            <div className={styles.panelBody}>
                                <p>
                                    Run this in a project configured with
                                    shadcn.
                                </p>
                                <CodeBlock
                                    label={manager}
                                    source={`${managers[manager].run} shadcn@${cli} add ${origin}${path}`}
                                />
                            </div>
                        ),
                    },
                    {
                        title: "Manual",
                        content: (
                            <div className={styles.panelBody}>
                                {dependencies.length > 0 && (
                                    <CodeBlock
                                        label="Install dependencies"
                                        source={`${managers[manager].add} ${dependencies.join(" ")}`}
                                    />
                                )}
                                <p>
                                    Copy the source into your project. Resolve
                                    the target directory using your configured
                                    alias.
                                </p>
                                {files.map(({ filename, target, source }) => (
                                    <CodeBlock
                                        key={filename}
                                        label={target || filename}
                                        source={source}
                                    />
                                ))}
                            </div>
                        ),
                    },
                ]}
            />
        </div>
    );
}
