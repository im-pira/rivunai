import type { ReactNode } from "react";
import styles from "./button-stage.module.css";

const stages = {
    "submit-button": styles.submit,
    "prismatic-glow-button": styles.prismatic,
    "morphing-music-button": styles.music,
};

export type FinalizedButton = keyof typeof stages;

export function isFinalizedButton(name: string): name is FinalizedButton {
    return Object.hasOwn(stages, name);
}

export function ButtonStage({
    name,
    children,
}: {
    name: FinalizedButton;
    children: ReactNode;
}) {
    return <div className={`${styles.stage} ${stages[name]}`}>{children}</div>;
}
