"use client";

import { PanelLeft, UserRound } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useLayoutEffect,
    useRef,
    useSyncExternalStore,
    type ReactNode,
} from "react";
import { AccountControl } from "@/components/site/account/account-control";
import { Logo } from "@/components/site/logo";
import type { CatalogItem } from "@/lib/catalog";
import { ComponentSearch } from "@/components/site/component-search";
import { PreferencesButton } from "@/components/site/preferences/preferences";
import {
    canHandleShortcut,
    isEditing,
    matchesCommand,
} from "@/lib/keyboard-shortcuts";
import { createLocalPreference } from "@/lib/local-preference";
import styles from "./workspace.module.css";

const links = [
    { href: "/components", label: "Components" },
    { href: "/docs", label: "Docs" },
];

const sidebarId = "workspace-sidebar";
const SidebarCollapsedContext = createContext(false);
const sidebarPreference = createLocalPreference(
    "rivunai:sidebar-collapsed",
    false,
    (value) => value === "true",
    String,
);

// The sidebar remounts with each page; remember where it was scrolled.
let sidebarScroll = 0;

export function WorkspaceSidebar({ children }: { children: ReactNode }) {
    const collapsed = useContext(SidebarCollapsedContext);
    const aside = useRef<HTMLElement>(null);

    useLayoutEffect(() => {
        if (aside.current) aside.current.scrollTop = sidebarScroll;
    }, []);

    return (
        <div className={styles.sidebarPane} inert={collapsed}>
            <aside
                ref={aside}
                id={sidebarId}
                className={styles.sidebar}
                onScroll={(event) => {
                    sidebarScroll = event.currentTarget.scrollTop;
                }}
            >
                {children}
            </aside>
        </div>
    );
}

export function WorkspaceShell({
    items,
    children,
}: {
    items: CatalogItem[];
    children: ReactNode;
}) {
    const pathname = usePathname();
    const sidebarToggle = useRef<HTMLButtonElement>(null);
    const collapsed = useSyncExternalStore(
        sidebarPreference.subscribe,
        sidebarPreference.read,
        sidebarPreference.readServer,
    );

    const toggleSidebar = useCallback(() => {
        const collapsing = !sidebarPreference.read();
        if (
            collapsing &&
            document.getElementById(sidebarId)?.contains(document.activeElement)
        ) {
            sidebarToggle.current?.focus();
        }
        sidebarPreference.write(collapsing);
    }, []);

    useEffect(() => {
        function handleShortcut(event: KeyboardEvent) {
            if (
                !canHandleShortcut(event) ||
                !matchesCommand(event, "b") ||
                isEditing(event) ||
                !document.getElementById(sidebarId)
            )
                return;

            event.preventDefault();
            if (!event.repeat) toggleSidebar();
        }

        window.addEventListener("keydown", handleShortcut);
        return () => window.removeEventListener("keydown", handleShortcut);
    }, [toggleSidebar]);

    return (
        <div
            className={styles.workspace}
            data-sidebar-collapsed={collapsed || undefined}
            data-route-fade
        >
            <header className={styles.header}>
                <button
                    ref={sidebarToggle}
                    type="button"
                    className={styles.iconButton}
                    aria-label="Toggle sidebar"
                    aria-controls={sidebarId}
                    aria-expanded={!collapsed}
                    aria-keyshortcuts="Meta+B Control+B"
                    title="Toggle sidebar"
                    onClick={toggleSidebar}
                >
                    <PanelLeft size={16} aria-hidden="true" />
                </button>
                <Link
                    href="/"
                    prefetch
                    className={styles.brand}
                    aria-label="Rivunai home"
                >
                    <Logo size={20} />
                    <span>Rivunai</span>
                </Link>
                <nav
                    aria-label="Workspace navigation"
                    className={styles.headerNav}
                >
                    {links.map(({ href, label }) => (
                        <Link
                            key={href}
                            href={href}
                            prefetch
                            aria-current={
                                pathname === href ||
                                pathname.startsWith(`${href}/`)
                                    ? "page"
                                    : undefined
                            }
                        >
                            {label}
                        </Link>
                    ))}
                </nav>
                <div className={styles.headerActions}>
                    <ComponentSearch
                        items={items}
                        rectangular={
                            pathname === "/components" ||
                            pathname.startsWith("/components/")
                        }
                    />
                    <PreferencesButton className={styles.iconButton} />
                    <AccountControl
                        items={items}
                        signInClassName={styles.signIn}
                        signInLabel={
                            <>
                                <UserRound size={15} aria-hidden="true" />
                                <span>Sign in</span>
                            </>
                        }
                    />
                </div>
            </header>
            <SidebarCollapsedContext value={collapsed}>
                {children}
            </SidebarCollapsedContext>
        </div>
    );
}
