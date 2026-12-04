import Link from "next/link";
import { FooterWordmark } from "./footer-wordmark";
import { Logo } from "./logo";
import styles from "./site-closing.module.css";

const repository = "https://github.com/im-pira/rivunai";

export function SiteClosing() {
    return (
        <div className={styles.closing}>
            <section className={styles.cta} aria-labelledby="closing-heading">
                <div className={styles.light} aria-hidden="true" />
                <div className={styles.ctaContent}>
                    <h2 id="closing-heading">
                        Build something worth interacting with.
                    </h2>
                    <div className={styles.actions}>
                        <a href="#showcase-heading" className={styles.primary}>
                            Explore Components
                            <span aria-hidden="true">↗</span>
                        </a>
                        <a href={repository} className={styles.secondary}>
                            GitHub
                        </a>
                    </div>
                </div>
            </section>

            <footer className={styles.footer}>
                <div className={styles.identity}>
                    <Link
                        href="/"
                        aria-label="Rivunai home"
                        className={styles.brand}
                    >
                        <Logo size={21} />
                        <span>Rivunai</span>
                    </Link>
                    <p>© 2026 Rivunai contributors</p>
                </div>
                <nav className={styles.links} aria-label="Footer">
                    <div>
                        <h3>Components</h3>
                        <ul>
                            <li>
                                <a href="#showcase-heading">Showcase</a>
                            </li>
                            <li>
                                <a href="#preview-wallet">Wallet Holder</a>
                            </li>
                            <li>
                                <a href="#preview-retro-skeuomo">
                                    Retro Skeuomo
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3>Resources</h3>
                        <ul>
                            <li>
                                <a href="#installation-guide">Documentation</a>
                            </li>
                            <li>
                                <a href={repository}>GitHub</a>
                            </li>
                            <li>
                                <a href="/license">MIT License</a>
                            </li>
                        </ul>
                    </div>
                </nav>
                <FooterWordmark />
            </footer>
        </div>
    );
}
