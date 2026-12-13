"use client";

import Link from "next/link";
import { registryItemUrl, shadcnPackage } from "@/lib/site";
import { CodeBlock } from "./code-block";
import { DetailTabs } from "./detail-tabs";
import {
    PackageManagerSelect,
    usePackageManager,
} from "@/components/site/installation/package-manager-select";
import styles from "./detail.module.css";

export function InstallationPanel({
    name,
    dependencies,
    files,
}: {
    name: string;
    dependencies: string[];
    files: { filename: string; target: string; source: string }[];
}) {
    const [manager, setManager] = usePackageManager();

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
                                    Run this in a project{" "}
                                    <Link href="/docs#shadcn">
                                        configured with shadcn
                                    </Link>
                                    .
                                </p>
                                <CodeBlock
                                    label={manager.id}
                                    source={`${manager.run} ${shadcnPackage} add ${registryItemUrl(name)}`}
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
                                        source={`${manager.add} ${dependencies.map((dependency) => `"${dependency}"`).join(" ")}`}
                                    />
                                )}
                                <p>
                                    Create each file at the path shown, then add
                                    the usage example. Without a src directory,
                                    drop the leading src/.
                                </p>
                                {files.map(({ filename, target, source }) => (
                                    <CodeBlock
                                        key={filename}
                                        label={
                                            target?.replace(
                                                /^@components\//,
                                                "src/components/",
                                            ) || filename
                                        }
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
