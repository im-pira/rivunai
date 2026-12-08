"use client";

import { X } from "lucide-react";
import Link from "next/link";
import {
    useEffect,
    useId,
    useImperativeHandle,
    useRef,
    useState,
    type Ref,
} from "react";
import { authClient } from "@/lib/auth-client";
import styles from "./account.module.css";

export type SignInDialogHandle = { open: () => void };

const providers = [
    {
        id: "github",
        name: "GitHub",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
            </svg>
        ),
    },
    {
        id: "google",
        name: "Google",
        icon: (
            <svg viewBox="0 0 18 18" aria-hidden="true">
                <path
                    fill="#4285F4"
                    d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.62Z"
                />
                <path
                    fill="#34A853"
                    d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.8.54-1.84.86-3.04.86-2.34 0-4.33-1.58-5.04-3.71H.96v2.33A9 9 0 0 0 9 18Z"
                />
                <path
                    fill="#FBBC05"
                    d="M3.96 10.71a5.41 5.41 0 0 1 0-3.42V4.96H.96a9 9 0 0 0 0 8.08l3-2.33Z"
                />
                <path
                    fill="#EA4335"
                    d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.59C13.46.89 11.43 0 9 0A9 9 0 0 0 .96 4.96l3 2.33C4.67 5.16 6.66 3.58 9 3.58Z"
                />
            </svg>
        ),
    },
] as const;

type Provider = (typeof providers)[number]["id"];

export function SignInDialog({
    ref,
    error,
    onError,
}: {
    ref: Ref<SignInDialogHandle>;
    error: string;
    onError: (message: string) => void;
}) {
    const titleId = useId();
    const dialog = useRef<HTMLDialogElement>(null);
    const [busy, setBusy] = useState<Provider | null>(null);

    useImperativeHandle(ref, () => ({
        open() {
            if (!dialog.current?.open) dialog.current?.showModal();
        },
    }));

    // Coming back with the browser's Back button restores the page as it was.
    useEffect(() => {
        function reset(event: PageTransitionEvent) {
            if (event.persisted) setBusy(null);
        }

        window.addEventListener("pageshow", reset);
        return () => window.removeEventListener("pageshow", reset);
    }, []);

    async function signIn(provider: Provider) {
        setBusy(provider);
        onError("");

        const { pathname, search, hash } = window.location;
        const { error } = await authClient.signIn
            .social({
                provider,
                callbackURL: `${pathname}${search}${hash}`,
                errorCallbackURL: `${pathname}?signin=error`,
            })
            .catch(() => ({ error: true }));

        // Without an error, the browser is already leaving for the provider.
        if (error) {
            setBusy(null);
            onError("Sign in isn’t available right now. Please try again.");
        }
    }

    return (
        <dialog
            ref={dialog}
            className={styles.dialog}
            aria-labelledby={titleId}
            onClose={() => {
                setBusy(null);
                onError("");
            }}
            onClick={(event) => {
                if (event.target === event.currentTarget)
                    dialog.current?.close();
            }}
        >
            <div className={styles.panel}>
                <button
                    type="button"
                    className={styles.close}
                    aria-label="Close"
                    onClick={() => dialog.current?.close()}
                >
                    <X size={16} aria-hidden="true" />
                </button>
                <h2 id={titleId}>Sign in to Rivunai</h2>
                <p>Optional. It saves your favourites to your account.</p>
                {error && (
                    <p role="alert" className={styles.error}>
                        {error}
                    </p>
                )}
                <div className={styles.providers}>
                    {providers.map(({ id, name, icon }) => (
                        <button
                            key={id}
                            type="button"
                            disabled={busy !== null}
                            onClick={() => void signIn(id)}
                        >
                            {icon}
                            {busy === id
                                ? `Opening ${name}…`
                                : `Continue with ${name}`}
                        </button>
                    ))}
                </div>
                <p className={styles.privacy}>
                    See what we store in our{" "}
                    <Link
                        href="/privacy"
                        onNavigate={() => dialog.current?.close()}
                    >
                        Privacy page
                    </Link>
                    .
                </p>
            </div>
        </dialog>
    );
}
