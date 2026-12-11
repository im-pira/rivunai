"use client";

import { useEffect, useRef, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { githubRepositoryUrl } from "@/lib/github-repository";
import {
    SignInDialog,
    type SignInDialogHandle,
} from "../account/sign-in-dialog";
import { ReactionFeedback } from "../reaction-feedback";
import styles from "./github-star.module.css";

const api = "/api/github-star";
const desktopHover = "(hover: hover) and (pointer: fine)";
const confirmation = {
    starred: "Starred on GitHub.",
    unstarred: "Star removed on GitHub.",
};

function isConfirmation(message: string) {
    return (
        message === confirmation.starred || message === confirmation.unstarred
    );
}

const notices: Record<string, string> = {
    "not-configured": "Starring is unavailable right now.",
    setup: "Starring is unavailable right now.",
    permission: "Reconnect GitHub to update your star.",
    "rate-limited": "GitHub is busy. Try again in a moment.",
    cancelled: "GitHub wasn’t connected.",
    error: "Couldn’t update your star. Try again.",
};

async function requestStar(
    method: "GET" | "POST" | "PUT" | "DELETE",
    signal?: AbortSignal,
) {
    async function send() {
        const response = await fetch(api, { method, cache: "no-store" });
        const result: { status?: string; url?: string } = await response.json();
        return result;
    }

    // GitHub rotates refresh tokens. Serialize requests across tabs so they
    // use the latest cookie, and let in-flight refresh responses set it.
    return navigator.locks
        ? navigator.locks.request(api, { signal }, send)
        : send();
}

export function GitHubStar() {
    const { data: session } = authClient.useSession();
    const sessionId = session?.session.id;
    const [status, setStatus] = useState<string>();
    const [notice, setNotice] = useState("");
    const [canReconnect, setCanReconnect] = useState(false);
    const [pending, setPending] = useState(false);
    const [burst, setBurst] = useState(0);
    const [signInError, setSignInError] = useState("");
    const control = useRef<HTMLDivElement>(null);
    const signIn = useRef<SignInDialogHandle>(null);
    const busy = useRef(false);
    const read = useRef<AbortController>(null);
    const starred = status === "starred";
    const showConfirmation = isConfirmation(notice);

    useEffect(() => {
        function refresh() {
            if (busy.current) return;
            read.current?.abort();
            const controller = new AbortController();
            read.current = controller;
            void requestStar("GET", controller.signal)
                .then(({ status }) => {
                    if (!controller.signal.aborted) setStatus(status);
                })
                .catch(() => {});
        }

        refresh();
        window.addEventListener("focus", refresh);
        return () => {
            read.current?.abort();
            window.removeEventListener("focus", refresh);
        };
    }, [sessionId]);

    useEffect(() => {
        const url = new URL(window.location.href);
        const result = url.searchParams.get("github-star");
        if (!result) return;

        const frame = requestAnimationFrame(() => {
            setNotice(
                result === "connected"
                    ? "GitHub connected. You can now star Rivunai."
                    : (notices[result] ?? notices.error),
            );
            url.searchParams.delete("github-star");
            window.history.replaceState(null, "", url);
        });
        return () => cancelAnimationFrame(frame);
    }, []);

    useEffect(() => {
        if (!notice || canReconnect) return;
        const lifetime = showConfirmation
            ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
                ? 2000
                : 2160
            : 5000;
        const timer = window.setTimeout(() => setNotice(""), lifetime);
        return () => window.clearTimeout(timer);
    }, [notice, canReconnect, showConfirmation]);

    function dismissConfirmation() {
        if (window.matchMedia(desktopHover).matches) {
            setNotice((message) => (isConfirmation(message) ? "" : message));
        }
    }

    async function toggle(reconnect = false) {
        if (busy.current) return;
        busy.current = true;
        read.current?.abort();
        setPending(true);
        setNotice("");
        setCanReconnect(false);

        try {
            let current = reconnect
                ? "connect"
                : (status ?? (await requestStar("GET")).status);
            if (current === "starred" || current === "unstarred") {
                setStatus(current);
                current = (
                    await requestStar(current === "starred" ? "DELETE" : "PUT")
                ).status;
                if (current === "starred" || current === "unstarred") {
                    setStatus(current);
                    if (current === "starred") setBurst((value) => value + 1);
                    if (
                        !window.matchMedia(desktopHover).matches ||
                        control.current?.matches(":hover, :focus-within")
                    ) {
                        setNotice(confirmation[current]);
                    }
                    return;
                }
            }

            if (current === "connect") {
                const result = await requestStar("POST");
                if (result.status === "authorize" && result.url) {
                    window.location.assign(result.url);
                    return;
                }
                current = result.status;
            }

            if (current === "sign-in") {
                setStatus("sign-in");
                signIn.current?.open();
            } else {
                setCanReconnect(current === "permission");
                setNotice(notices[current ?? "error"] ?? notices.error);
            }
        } catch {
            setNotice(notices.error);
        } finally {
            busy.current = false;
            setPending(false);
        }
    }

    return (
        <div
            ref={control}
            className={styles.control}
            onPointerLeave={(event) => {
                if (!event.currentTarget.matches(":focus-within"))
                    dismissConfirmation();
            }}
            onBlur={(event) => {
                if (
                    !event.currentTarget.contains(event.relatedTarget) &&
                    !event.currentTarget.matches(":hover")
                ) {
                    dismissConfirmation();
                }
            }}
        >
            <a
                href={githubRepositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub repository (opens in a new tab)"
                className={styles.repository}
            >
                <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                >
                    <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.68 0 0 .84-.27 2.75 1.03a9.6 9.6 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.41.2 2.43.1 2.68.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
                </svg>
                <span className={styles.label}>GitHub</span>
            </a>
            <span className={styles.reveal}>
                <button
                    type="button"
                    className={styles.star}
                    aria-label="Star Rivunai on GitHub"
                    aria-pressed={starred}
                    aria-disabled={pending}
                    aria-busy={pending}
                    onClick={() => void toggle()}
                >
                    <ReactionFeedback active={starred} burst={burst}>
                        <svg
                            width="17"
                            height="17"
                            viewBox="0 0 20 20"
                            fill="none"
                            aria-hidden="true"
                        >
                            <path
                                d="m9.1 2.7-1.8 4-4.3.5a1 1 0 0 0-.6 1.7l3.2 3-.9 4.3a1 1 0 0 0 1.5 1.1l3.8-2.2 3.8 2.2a1 1 0 0 0 1.5-1.1l-.9-4.3 3.2-3a1 1 0 0 0-.6-1.7l-4.3-.5-1.8-4a1 1 0 0 0-1.8 0Z"
                                stroke="currentColor"
                                strokeWidth="1.3"
                                strokeLinejoin="round"
                            />
                            <path
                                d="M8.15 10.2v.25m3.7-.25v.25m-2.65 1.25q.8.85 1.6 0"
                                fill="none"
                                stroke="var(--star-face)"
                                strokeWidth="1.1"
                                strokeLinecap="round"
                            />
                        </svg>
                    </ReactionFeedback>
                </button>
            </span>
            <span className={styles.tooltip} aria-hidden="true">
                {starred ? "Unstar Rivunai" : "Star Rivunai"}
            </span>
            <span
                className={styles.notice}
                data-confirmation={showConfirmation || undefined}
            >
                <span role="status">{notice}</span>
                {canReconnect && (
                    <button type="button" onClick={() => void toggle(true)}>
                        Reconnect GitHub
                    </button>
                )}
            </span>
            <SignInDialog
                ref={signIn}
                error={signInError}
                onError={setSignInError}
            />
        </div>
    );
}
