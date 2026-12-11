"use client";

import { motion } from "motion/react";
import {
    useEffect,
    useRef,
    useState,
    useSyncExternalStore,
    type MouseEvent,
} from "react";

import { copyComponentDefaults } from "./copy-component-defaults";

type Phase = "idle" | "broken" | "linked";

export type CopyComponentProps = {
    text?: string;
    label?: string;
    copiedLabel?: string;
    borderRadius?: number;
    resetAfter?: number;
    successColor?: string;
};

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const TRANSITION_SECONDS = 0.2;
const BREAK_MS = 160;
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeToMotionPreference(onChange: () => void) {
    const query = window.matchMedia(REDUCED_MOTION);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
}

async function copyToClipboard(text: string) {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try {
            return document.execCommand("copy");
        } catch {
            return false;
        } finally {
            ta.remove();
        }
    }
}

export default function CopyComponent({
    text,
    label = copyComponentDefaults.label,
    copiedLabel = copyComponentDefaults.copiedLabel,
    borderRadius = copyComponentDefaults.borderRadius,
    resetAfter = copyComponentDefaults.resetAfter,
    successColor = copyComponentDefaults.successColor,
}: CopyComponentProps) {
    const [phase, setPhase] = useState<Phase>("idle");
    const [confirmationStartsAt, setConfirmationStartsAt] = useState<number>();
    const breakTimer = useRef<number>(undefined);
    const breakEndsAt = useRef(0);
    const lastConfirmation = useRef(-Infinity);
    const request = useRef(0);
    const reduce = useSyncExternalStore(
        subscribeToMotionPreference,
        () => window.matchMedia(REDUCED_MOTION).matches,
        () => false,
    );

    useEffect(() => {
        return () => {
            request.current = request.current + 1;
            window.clearTimeout(breakTimer.current);
        };
    }, []);

    useEffect(() => {
        if (confirmationStartsAt === undefined) return;

        const remaining = confirmationStartsAt + resetAfter - performance.now();
        const timeout = window.setTimeout(() => setPhase("idle"), remaining);
        return () => window.clearTimeout(timeout);
    }, [confirmationStartsAt, resetAfter]);

    const handleClick = async (event: MouseEvent<HTMLButtonElement>) => {
        const autoplay =
            !event.nativeEvent.isTrusted &&
            event.currentTarget.hasAttribute("data-demo-active");
        const attempt = ++request.current;
        if (!autoplay && !(await copyToClipboard(text ?? window.location.href)))
            return;
        if (attempt !== request.current) return;

        const now = performance.now();
        if (now >= lastConfirmation.current + resetAfter && !reduce) {
            breakEndsAt.current = now + BREAK_MS;
            setPhase("broken");
            breakTimer.current = window.setTimeout(
                () => setPhase("linked"),
                BREAK_MS,
            );
        } else if (reduce) {
            window.clearTimeout(breakTimer.current);
            breakEndsAt.current = 0;
            setPhase("linked");
        }

        lastConfirmation.current = Math.max(now, breakEndsAt.current);
        setConfirmationStartsAt(lastConfirmation.current);
    };

    const done = phase !== "idle";
    const transition = {
        duration: reduce ? 0 : TRANSITION_SECONDS,
        ease: EASE_OUT,
    };
    const tint =
        phase === "linked" || (done && reduce) ? successColor : undefined;

    return (
        <div className="flex min-h-full w-full items-center justify-center bg-[#0a0a0a] px-2 [container-type:inline-size]">
            <motion.button
                type="button"
                onClick={handleClick}
                whileTap={reduce ? undefined : { scale: 0.97 }}
                transition={transition}
                aria-label={done ? copiedLabel : label}
                style={{
                    borderRadius,
                    color: tint,
                    zoom: "clamp(0.84, calc(100cqw / 425px), 1)",
                }}
                className="relative inline-flex h-11 max-w-full items-center cursor-pointer overflow-hidden bg-[#1c1c1c] text-[15px] font-medium tracking-tight text-neutral-100 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.07),inset_0_1px_0_rgba(255,255,255,0.08),0_1px_2px_rgba(0,0,0,0.6),0_6px_16px_-4px_rgba(0,0,0,0.5)] outline-none transition-[background-color,color] duration-200 motion-reduce:transition-none [-webkit-tap-highlight-color:transparent] before:pointer-events-none before:absolute before:inset-0 before:bg-gradient-to-b before:from-white/[0.05] before:to-transparent hover:bg-[#262626] focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a]"
            >
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-3.5 grid place-items-center"
                >
                    <ChainIcon broken={phase === "broken" && !reduce} />
                </span>

                <span
                    aria-hidden="true"
                    className="pointer-events-none grid h-full min-w-0 items-center"
                >
                    {[
                        {
                            text: label,
                            visible: !done,
                            offset: -2,
                        },
                        {
                            text: copiedLabel,
                            visible: done,
                            offset: 2,
                        },
                    ].map(({ text, visible, offset }, index) => (
                        <motion.span
                            key={index}
                            initial={false}
                            animate={{
                                transform:
                                    visible || reduce
                                        ? "translateY(0) scale(1)"
                                        : `translateY(${offset}px) scale(0.97)`,
                                opacity: visible ? 1 : 0,
                            }}
                            transition={transition}
                            title={text}
                            className="col-start-1 row-start-1 min-w-0 truncate pl-[calc(1.375rem+18px)] pr-4"
                        >
                            {text}
                        </motion.span>
                    ))}
                </span>

                <span aria-live="polite" className="sr-only">
                    {done && text === undefined
                        ? "Link copied to clipboard"
                        : done
                          ? "Copied to clipboard"
                          : ""}
                </span>
            </motion.button>
        </div>
    );
}

function ChainIcon({ broken }: { broken: boolean }) {
    const ease = "ease-[cubic-bezier(.23,1,.32,1)]";

    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className={`shrink-0 overflow-visible transition-transform ${ease} motion-reduce:transition-none ${
                broken
                    ? "-rotate-[12deg] scale-95 duration-[160ms]"
                    : "rotate-0 scale-100 duration-200"
            }`}
        >
            <path
                d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"
                className={`transition-transform ${ease} motion-reduce:transition-none ${
                    broken
                        ? "translate-x-[1.5px] -translate-y-[1.5px] duration-[160ms]"
                        : "translate-x-0 translate-y-0 duration-200"
                }`}
            />
            <path
                d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"
                className={`transition-transform ${ease} motion-reduce:transition-none ${
                    broken
                        ? "-translate-x-[1.5px] translate-y-[1.5px] duration-[160ms]"
                        : "translate-x-0 translate-y-0 duration-200"
                }`}
            />
        </svg>
    );
}
