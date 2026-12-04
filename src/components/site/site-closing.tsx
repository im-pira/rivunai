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
