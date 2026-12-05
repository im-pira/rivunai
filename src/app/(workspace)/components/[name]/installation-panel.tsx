"use client";

import { useState, useSyncExternalStore } from "react";
import { CodeBlock } from "./code-block";
import { DetailTabs } from "./detail-tabs";
import {
    PackageManagerSelect,
    packageManagers,
} from "./package-manager-select";
import styles from "./detail.module.css";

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
    const [manager, setManager] = useState<(typeof packageManagers)[number]>(
        packageManagers[1],
    );
    const origin = useSyncExternalStore(subscribe, browserOrigin, serverOrigin);
    const path = `/r/${name}.json`;

    return (
        <div className={styles.installation}>
            <PackageManagerSelect value={manager} onChange={setManager} />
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
                                    label={manager.id}
                                    source={`${manager.run} shadcn@${cli} add ${origin}${path}`}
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
                                        source={`${manager.add} ${dependencies.join(" ")}`}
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
