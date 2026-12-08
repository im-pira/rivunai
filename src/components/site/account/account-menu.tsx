"use client";

import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { useFavourites } from "@/hooks/use-favourites";
import { authClient } from "@/lib/auth-client";
import type { CatalogItem } from "@/lib/catalog";
import { DeleteAccountDialog } from "./delete-account-dialog";
import styles from "./account.module.css";

type User = { name: string; email: string; image?: string | null };

function Avatar({ user }: { user: User }) {
    const [failed, setFailed] = useState(false);

    return user.image && !failed ? (
        <Image
            alt=""
            src={user.image}
            width={30}
            height={30}
            unoptimized
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
        />
    ) : (
        <span aria-hidden="true">
            {(user.name || user.email).charAt(0).toUpperCase()}
        </span>
    );
}

export function AccountMenu({
    user,
    items,
    onSignInAgain,
}: {
    user: User;
    items: CatalogItem[];
    onSignInAgain: () => void;
}) {
    const panelId = useId();
    const root = useRef<HTMLDivElement>(null);
    const trigger = useRef<HTMLButtonElement>(null);
    const [open, setOpen] = useState(false);
    const [showFavourites, setShowFavourites] = useState(false);
    const [confirmDelete, setConfirmDelete] = useState(false);
    const [error, setError] = useState("");
    const names = useFavourites();
    const favourites = items.filter(({ name }) => names.includes(name));

    useEffect(() => {
        if (!open) return;

        function closeOnOutsidePress(event: PointerEvent) {
            if (!root.current?.contains(event.target as Node)) setOpen(false);
        }

        document.addEventListener("pointerdown", closeOnOutsidePress);
        return () =>
            document.removeEventListener("pointerdown", closeOnOutsidePress);
    }, [open]);

    async function signOut() {
        setError("");
        const { error } = await authClient
            .signOut()
            .catch(() => ({ error: true }));
        if (error) setError("Couldn’t sign out. Please try again.");
    }

    return (
        <div
            ref={root}
            className={styles.account}
            onKeyDown={(event) => {
                if (event.key !== "Escape" || !open) return;
                setOpen(false);
                trigger.current?.focus();
            }}
        >
            <button
                ref={trigger}
                type="button"
                className={`${styles.picture} ${styles.avatar}`}
                aria-label="Your account"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => {
                    setError("");
                    setShowFavourites(false);
                    setOpen(!open);
                }}
            >
                <Avatar key={user.image} user={user} />
            </button>
            {open && (
                <div id={panelId} className={styles.menu}>
                    <div className={styles.person}>
                        <span className={styles.picture}>
                            <Avatar key={user.image} user={user} />
                        </span>
                        <div>
                            <strong>{user.name}</strong>
                            <span>{user.email}</span>
                        </div>
                    </div>
                    <button
                        type="button"
                        aria-expanded={showFavourites}
                        onClick={() => setShowFavourites(!showFavourites)}
                    >
                        Favourites
                        <ChevronRight size={14} aria-hidden="true" />
                    </button>
                    {showFavourites &&
                        (favourites.length ? (
                            <ul>
                                {favourites.map(({ name, title }) => (
                                    <li key={name}>
                                        <Link
                                            href={`/components/${name}`}
                                            onNavigate={() => setOpen(false)}
                                        >
                                            {title}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p>No favourites yet</p>
                        ))}
                    <button type="button" onClick={() => void signOut()}>
                        Sign out
                    </button>
                    <button
                        type="button"
                        className={styles.danger}
                        onClick={() => {
                            setOpen(false);
                            setConfirmDelete(true);
                        }}
                    >
                        Delete account
                    </button>
                    {error && (
                        <p role="alert" className={styles.error}>
                            {error}
                        </p>
                    )}
                </div>
            )}
            {confirmDelete && (
                <DeleteAccountDialog
                    onClose={() => setConfirmDelete(false)}
                    onSignInAgain={onSignInAgain}
                />
            )}
        </div>
    );
}
