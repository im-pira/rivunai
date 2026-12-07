import { HighlightedSource } from "@/components/site/highlighted-source";
import { CopyButton } from "./copy-button";
import styles from "./detail.module.css";

export function CodeBlock({
    label,
    source,
    prose = false,
}: {
    label: string;
    source: string;
    /** Wrapped, unhighlighted text such as a prompt. */
    prose?: boolean;
}) {
    return (
        <figure className={styles.codeBlock}>
            <figcaption>
                <span>{label}</span>
                <CopyButton value={source} />
            </figcaption>
            {prose ? (
                <pre className={`${styles.code} ${styles.prose}`}>
                    <code>{source}</code>
                </pre>
            ) : (
                <HighlightedSource source={source} className={styles.code} />
            )}
        </figure>
    );
}
