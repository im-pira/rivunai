import project from "../../../package.json";
import { DeveloperBento } from "./developer-bento";
import { getInstallationContent } from "./installation/installation-content";
import styles from "./developer-principles.module.css";

export async function DeveloperPrinciples() {
    const { source, filename } = await getInstallationContent();
    const manager = project.packageManager.split("@")[0];
    const commands = (["registry:build", "lint", "typecheck"] as const)
        .filter((script) => script in project.scripts)
        .map((script) => ({ manager, script }));

    return (
        <section
            className={styles.section}
            aria-labelledby="developer-principles-heading"
        >
            <h2
                id="developer-principles-heading"
                className="text-heading-compact"
            >
                Built for developers. Crafted for everyone.
            </h2>
            <DeveloperBento
                source={source.split("\n").slice(0, 12).join("\n")}
                filename={filename}
                commands={commands}
            />
        </section>
    );
}
