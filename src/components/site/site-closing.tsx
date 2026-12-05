import Link from "next/link";
import { FooterWordmark } from "./footer-wordmark";
import { Logo } from "./logo";
import styles from "./site-closing.module.css";

const repository = "https://github.com/im-pira/rivunai";

type FooterLink = { label: string; href?: string; planned?: boolean };

const groups: { title: string; links: FooterLink[] }[] = [
    {
        title: "Explore",
        links: [
            { label: "Components", href: "#component-previews" },
            { label: "Categories", planned: true },
            { label: "Showcase", href: "#showcase-heading" },
        ],
    },
    {
        title: "Developers",
        links: [
            {
                label: "Documentation",
                href: `${repository}/blob/main/README.md`,
            },
            { label: "Installation", href: "#installation-guide" },
            { label: "CLI", href: "#installation-terminal" },
            { label: "MCP", href: "#installation-mcp", planned: true },
        ],
    },
    {
        title: "Resources",
        links: [
            { label: "GitHub", href: repository },
            { label: "Changelog", planned: true },
            { label: "License", href: "/license" },
        ],
    },
    {
        title: "Community",
        links: [
            { label: "Contribute", href: `${repository}/blob/main/AGENTS.md` },
            { label: "Report an issue", href: `${repository}/issues/new` },
            {
                label: "Request a component",
                href: `${repository}/issues/new?title=Component%20request%3A%20`,
            },
        ],
    },
];

export function SiteClosing() {
    return (
        <div className={styles.closing}>
            <section className={styles.cta} aria-labelledby="closing-heading">
                <div className={styles.material} aria-hidden="true">
                    <div className={styles.aperture} />
                </div>
                <div className={styles.ctaContent}>
                    <h2 id="closing-heading">
                        Build something worth interacting with.
                    </h2>
                    <div className={styles.actions}>
                        <a href="#showcase-heading" className={styles.primary}>
                            Explore Components
                        </a>
                        <a
                            href={repository}
                            className={styles.secondary}
                            aria-label="Rivunai on GitHub"
                        >
                            <svg
                                aria-hidden="true"
                                width="13"
                                height="13"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                            >
                                <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
                            </svg>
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
                    <p className={styles.description}>
                        Open-source React components with motion and interaction
                        built in.
                    </p>
                    <p className={styles.copyright}>
                        © 2026 Rivunai contributors
                    </p>
                </div>
                <nav className={styles.links} aria-label="Footer">
                    {groups.map(({ title, links }) => (
                        <div key={title}>
                            <h3>{title}</h3>
                            <ul>
                                {links.map(({ label, href, planned }) => (
                                    <li key={label}>
                                        {href ? (
                                            <a href={href}>{label}</a>
                                        ) : (
                                            <span>{label}</span>
                                        )}
                                        {planned && (
                                            <small className={styles.planned}>
                                                Planned
                                            </small>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </nav>
                <FooterWordmark />
            </footer>
        </div>
    );
}
