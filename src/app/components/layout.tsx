import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/site/logo";
import styles from "./workspace.module.css";

export default function ComponentsLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <div className={styles.workspace} data-route-fade>
            <header className={styles.header}>
                <Link
                    href="/"
                    prefetch={true}
                    className={styles.brand}
                    aria-label="Rivunai home"
                >
                    <Logo size={18} />
                    <span>Rivunai</span>
                </Link>
                <span className={styles.headerSection}>Components</span>
                <Link href="/" prefetch={true} className={styles.home}>
                    <ChevronLeft size={14} aria-hidden="true" />
                    Home
                </Link>
            </header>
            {children}
        </div>
    );
}
