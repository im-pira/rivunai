import { shadcnPackage } from "@/lib/site";
import { DeveloperBento } from "./developer-bento";
import { getInstallationContent } from "./installation/installation-content";
import styles from "./developer-principles.module.css";

const commands = ["npx", "pnpm dlx", "bunx"].map((manager) => ({
    manager,
    script: `${shadcnPackage} init -d`,
}));

export async function DeveloperPrinciples() {
    const { source, filename } = await getInstallationContent();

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
