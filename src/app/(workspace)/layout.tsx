import type { ReactNode } from "react";
import registry from "../../../registry.json";
import { WorkspaceNavbar } from "./workspace-navbar";
import styles from "./workspace.module.css";

export default function WorkspaceLayout({ children }: { children: ReactNode }) {
    return (
        <div className={styles.workspace} data-route-fade>
            <WorkspaceNavbar
                items={registry.items}
                repository={registry.homepage}
            />
            {children}
        </div>
    );
}
