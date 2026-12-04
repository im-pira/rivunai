import styles from "./developer-principles.module.css";

export function DeveloperPrinciples() {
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
            <dl className={styles.rows}>
                <div className={styles.row}>
                    <dt>Source you can keep.</dt>
                    <dd>
                        Rivunai’s MIT-licensed source can live in your project.
                        Read it, adapt it, and maintain your own copy.
                    </dd>
                    <dd className={styles.visual}>
                        <a
                            href="https://github.com/im-pira/rivunai"
                            className={styles.source}
                        >
                            <code>rivunai / src</code>
                            <span>MIT · View source ↗</span>
                        </a>
                    </dd>
                </div>
                <div className={styles.row}>
                    <dt>Fits your React setup.</dt>
                    <dd>
                        We verified registry installation and production builds
                        in Next.js and Vite with a test component. The public
                        catalog is still in development.
                    </dd>
                    <dd className={styles.visual}>
                        <div className={styles.frameworks}>
                            <span>Next.js</span>
                            <span>Vite + React</span>
                        </div>
                    </dd>
                </div>
                <div className={styles.row}>
                    <dt>Make it feel at home.</dt>
                    <dd>
                        Change the React markup and Tailwind classes in your
                        copy to fit your product’s visual language.
                    </dd>
                    <dd className={styles.visual}>
                        <div
                            className={styles.tokens}
                            aria-label="Examples of editable Tailwind classes"
                        >
                            <span>
                                <i aria-hidden="true" />
                                <code>bg-[#202020]</code>
                            </span>
                            <span>
                                <i aria-hidden="true" />
                                <code>rounded-[18px]</code>
                            </span>
                        </div>
                    </dd>
                </div>
                <div className={styles.row}>
                    <dt>Work the way you already do.</dt>
                    <dd>
                        Read the TypeScript source, build the shadcn registry,
                        and verify changes with the project’s pnpm scripts.
                    </dd>
                    <dd className={styles.visual}>
                        <code className={styles.command}>
                            <span aria-hidden="true">$</span> pnpm
                            registry:build
                        </code>
                    </dd>
                </div>
            </dl>
        </section>
    );
}
