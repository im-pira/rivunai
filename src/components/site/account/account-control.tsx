"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { syncAccountFavourites } from "@/hooks/use-favourites";
import { authClient } from "@/lib/auth-client";
import type { CatalogItem } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { AccountMenu } from "./account-menu";
import { SignInDialog, type SignInDialogHandle } from "./sign-in-dialog";
import styles from "./account.module.css";

function errorMessage(code: string | null) {
    switch (code) {
        case "access_denied":
            return "Sign in was cancelled. Nothing was saved.";
        case "email_not_found":
            return "No email address came back, so we couldn’t sign you in. Add a verified email to that account and try again.";
        case "account_not_linked":
            return "That email already has a Rivunai account. Continue the same way you did the first time.";
        default:
            return "Sign in didn’t work. Please try again.";
    }
}

/** The navbar's "Sign in" button, or the signed-in person's picture and menu. */
export function AccountControl({
    items,
    signInClassName,
    avatarSize,
    signInLabel = "Sign in",
}: {
    items: CatalogItem[];
    signInClassName: string;
    avatarSize: number;
    signInLabel?: ReactNode;
}) {
    const { data: session, isPending } = authClient.useSession();
    const userId = session?.user.id ?? null;
    const dialog = useRef<SignInDialogHandle>(null);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!isPending) void syncAccountFavourites(userId);
    }, [isPending, userId]);

    // A failed or cancelled sign in comes back with the reason in the address.
    useEffect(() => {
        const url = new URL(window.location.href);
        if (url.searchParams.get("signin") !== "error") return;

        const message = errorMessage(url.searchParams.get("error"));
        const frame = requestAnimationFrame(() => {
            for (const name of ["signin", "error", "error_description"])
                url.searchParams.delete(name);
            window.history.replaceState(null, "", url);
            setError(message);
            dialog.current?.open();
        });
        return () => cancelAnimationFrame(frame);
    }, []);

    return (
        <>
            {session ? (
                <AccountMenu
                    user={session.user}
                    items={items}
                    avatarSize={avatarSize}
                    onSignInAgain={() => dialog.current?.open()}
                />
            ) : (
                <button
                    type="button"
                    aria-haspopup="dialog"
                    // Holds its place until we know whether anyone is signed in.
                    className={cn(signInClassName, isPending && styles.waiting)}
                    onClick={() => dialog.current?.open()}
                >
                    {signInLabel}
                </button>
            )}
            <SignInDialog ref={dialog} error={error} onError={setError} />
        </>
    );
}
