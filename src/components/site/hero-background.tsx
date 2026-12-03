import type { ReactNode } from "react";
import styles from "./hero-background.module.css";

export function HeroBackground({
    children,
    className,
}: {
    children: ReactNode;
    className: string;
}) {
    return (
        <div className={className}>
            <div
                aria-hidden="true"
                data-theme="dark"
                className={styles.background}
            >
                <div className={styles.field}>
                    <div className={styles.folds} />
                </div>
            </div>
            {children}
        </div>
    );
}
