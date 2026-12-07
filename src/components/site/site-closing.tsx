import Link from "next/link";
import { ClosingSilk } from "./closing-silk";
import { FooterWordmark } from "./footer-wordmark";
import { Logo } from "./logo";
import { MakingTag } from "./making-tag";
import styles from "./site-closing.module.css";

type FooterLink = { label: string; href?: string; making?: boolean };

const groups: { title: string; links: FooterLink[] }[] = [
    {
        title: "Explore",
        links: [
            { label: "Components", href: "/components" },
            { label: "Showcase", href: "#showcase-heading" },
        ],
    },
    {
        title: "Developers",
        links: [
            { label: "Getting Started", href: "/docs" },
            { label: "CLI", href: "/docs/cli" },
            { label: "Manual", href: "/docs/manual" },
            { label: "AI Assistant", href: "/docs/ai-assistant" },
            { label: "MCP", href: "/docs/mcp", making: true },
        ],
    },
    {
        title: "Resources",
        links: [
            { label: "Changelog", making: true },
            { label: "License", href: "/license" },
        ],
    },
];

export function SiteClosing() {
    return (
        <div className={styles.closing}>
            <section className={styles.cta} aria-labelledby="closing-heading">
                <ClosingSilk />
                <div className={styles.ctaContent}>
                    <h2 id="closing-heading">
                        Build something worth interacting with.
                    </h2>
                    <div className={styles.actions}>
                        <Link href="/components" className={styles.primary}>
                            Explore Components
                        </Link>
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
                        MIT-licensed React components with motion and
                        interaction built in.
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
                                {links.map(({ label, href, making }) => (
                                    <li key={label}>
                                        {href ? (
                                            <a href={href}>{label}</a>
                                        ) : (
                                            <span>{label}</span>
                                        )}
                                        {making && <MakingTag />}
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
