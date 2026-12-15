"use client";

import { CodeBlock } from "../components/[name]/code-block";
import {
    PackageManagerSelect,
    usePackageManager,
} from "@/components/site/installation/package-manager-select";
import styles from "./docs.module.css";

/** `{run}`, `{add}`, and `{dev}` follow the chosen package manager. */
export function PackageCommands({ command }: { command: string }) {
    const [manager, setManager] = usePackageManager();

    return (
        <div className={styles.commands}>
            <PackageManagerSelect value={manager} onChange={setManager} />
            <CodeBlock
                label={manager.id}
                source={command
                    .replaceAll("{run}", manager.run)
                    .replaceAll("{add}", manager.add)
                    .replaceAll("{dev}", manager.dev)}
            />
        </div>
    );
}
