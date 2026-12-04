import Image from "next/image";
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
                            <code>
                                <span className={styles.cyan}>rivunai</span> /{" "}
                                <span className={styles.violet}>src</span>
                            </code>
                            <span>
                                <strong className={styles.license}>MIT</strong>{" "}
                                · View source ↗
                            </span>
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
                            <span className={styles.framework}>
                                <Image
                                    src="/frameworks/next.png"
                                    alt=""
                                    width={15}
                                    height={15}
                                />
                                Next.js
                            </span>
                            <span className={styles.framework}>
                                <Image
                                    src="/frameworks/vite.svg"
                                    alt=""
                                    width={15}
                                    height={15}
                                />
                                <span className={styles.violet}>Vite</span> +{" "}
                                <Image
                                    src="/frameworks/react.svg"
                                    alt=""
                                    width={15}
                                    height={15}
                                />
                                <span className={styles.cyan}>React</span>
                            </span>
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
                                <code>
                                    <span className={styles.violet}>bg-</span>[
                                    <span className={styles.cyan}>#202020</span>
                                    ]
                                </code>
                            </span>
                            <span>
                                <i aria-hidden="true" />
                                <code>
                                    <span className={styles.cyan}>
                                        rounded-
                                    </span>
                                    [<span className={styles.amber}>18px</span>]
                                </code>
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
                            <span className={styles.cyan} aria-hidden="true">
                                $
                            </span>{" "}
                            <span className={styles.amber}>pnpm</span>{" "}
                            <span className={styles.violet}>
                                registry:build
                            </span>
                        </code>
                    </dd>
                </div>
            </dl>
        </section>
    );
}
