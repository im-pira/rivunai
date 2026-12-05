"use client";

import { useSyncExternalStore } from "react";
import styles from "../../workspace.module.css";

const subscribe = () => () => {};
const browserOrigin = () => window.location.origin;
const serverOrigin = () => "";

export function InstallCommand({ path, cli }: { path: string; cli: string }) {
    const origin = useSyncExternalStore(subscribe, browserOrigin, serverOrigin);

    return (
        <pre className={styles.command} tabIndex={0}>
            <code>
                {origin ? `npx shadcn@${cli} add ${origin}${path}` : path}
            </code>
        </pre>
    );
}
