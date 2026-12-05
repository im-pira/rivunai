import { HighlightedSource } from "@/components/site/highlighted-source";
import { CopyButton } from "./copy-button";
import styles from "./detail.module.css";

export function CodeBlock({
    label,
    source,
}: {
    label: string;
    source: string;
}) {
    return (
        <figure className={styles.codeBlock}>
            <figcaption>
                <span>{label}</span>
                <CopyButton value={source} />
            </figcaption>
            <HighlightedSource source={source} className={styles.code} />
        </figure>
    );
}
