"use client";

import { useEffect, useId, useRef, useState } from "react";
import { authClient } from "@/lib/auth-client";
import styles from "./account.module.css";

export function DeleteAccountDialog({
    onClose,
    onSignInAgain,
}: {
    onClose: () => void;
    onSignInAgain: () => void;
}) {
    const titleId = useId();
    const dialog = useRef<HTMLDialogElement>(null);
    const [busy, setBusy] = useState(false);
    const [problem, setProblem] = useState<"stale" | "failed" | null>(null);

    useEffect(() => {
        if (!dialog.current?.open) dialog.current?.showModal();
    }, []);

    async function deleteAccount() {
        setBusy(true);
        setProblem(null);
        const { error } = await authClient
            .deleteUser()
            .catch(() => ({ error: { code: "NETWORK" } }));
        // On success the session ends and this dialog goes with the menu.
        if (!error) return;
        setBusy(false);
        // Deleting needs a sign in from the last day.
        setProblem(error.code === "SESSION_EXPIRED" ? "stale" : "failed");
    }

    return (
        <dialog
            ref={dialog}
            className={styles.dialog}
            aria-labelledby={titleId}
            onClose={onClose}
        >
            <div className={styles.panel}>
                <h2 id={titleId}>Delete your account?</h2>
                <p>
                    This permanently removes your account and saved favourites.
                    It can’t be undone.
                </p>
                {problem && (
                    <p role="alert" className={styles.error}>
                        {problem === "stale"
                            ? "For your safety, sign in again first, then delete your account."
                            : "Couldn’t delete your account. Please try again."}
                    </p>
                )}
                <div className={styles.confirm}>
                    <button
                        type="button"
                        autoFocus
                        onClick={() => dialog.current?.close()}
                    >
                        Cancel
                    </button>
                    {problem === "stale" ? (
                        <button
                            type="button"
                            onClick={() => {
                                dialog.current?.close();
                                onSignInAgain();
                            }}
                        >
                            Sign in again
                        </button>
                    ) : (
                        <button
                            type="button"
                            className={styles.danger}
                            disabled={busy}
                            onClick={() => void deleteAccount()}
                        >
                            {busy ? "Deleting…" : "Delete account"}
                        </button>
                    )}
                </div>
            </div>
        </dialog>
    );
}
