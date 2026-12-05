"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type MouseEvent } from "react";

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
const TRANSITION_SECONDS = 0.24;
const BREAK_MS = 200;

function useWidth<T extends HTMLElement>() {
    const ref = useRef<T>(null);
    const [width, setWidth] = useState<number>();

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const ro = new ResizeObserver(([entry]) => {
            setWidth(entry.borderBoxSize?.[0]?.inlineSize ?? el.offsetWidth);
        });
        ro.observe(el);
        return () => ro.disconnect();
    }, []);

    return [ref, width] as const;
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
        const ok = document.execCommand("copy");
        ta.remove();
        return ok;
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
    const [idleRef, idleWidth] = useWidth<HTMLSpanElement>();
    const [copiedRef, copiedWidth] = useWidth<HTMLSpanElement>();
    const reduce = useReducedMotion();

    useEffect(() => () => window.clearTimeout(breakTimer.current), []);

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
        if (!autoplay && !(await copyToClipboard(text ?? window.location.href)))
            return;
        window.clearTimeout(breakTimer.current);
        setConfirmationStartsAt(performance.now() + (reduce ? 0 : BREAK_MS));

        if (reduce) {
            setPhase("linked");
        } else {
            setPhase("broken");
            breakTimer.current = window.setTimeout(
                () => setPhase("linked"),
                BREAK_MS,
            );
        }
    };

    const done = phase !== "idle";
    const width = done ? copiedWidth : idleWidth;
    const transition = {
        duration: reduce ? 0 : TRANSITION_SECONDS,
        ease: EASE_OUT,
    };
    const tint = phase === "linked" ? successColor : undefined;

    return (
        <div className="flex min-h-full w-full items-center justify-center bg-[#0a0a0a] px-2 [container-type:inline-size]">
            <motion.button
                type="button"
                onClick={handleClick}
                whileTap={reduce ? undefined : { scale: 0.96 }}
                initial={false}
                animate={{ width }}
                transition={transition}
                aria-label={done ? copiedLabel : label}
                style={{
                    borderRadius,
                    color: tint,
                    zoom: "clamp(0.84, calc(100cqw / 425px), 1)",
                }}
                className="relative inline-flex h-11 max-w-full items-center cursor-pointer overflow-hidden bg-[#1c1c1c] text-[15px] font-medium tracking-tight text-neutral-100 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.07),inset_0_1px_0_rgba(255,255,255,0.08),0_1px_2px_rgba(0,0,0,0.6),0_6px_16px_-4px_rgba(0,0,0,0.5)] outline-none transition-[background-color,color] duration-200 [-webkit-tap-highlight-color:transparent] before:pointer-events-none before:absolute before:inset-0 before:bg-gradient-to-b before:from-white/[0.05] before:to-transparent hover:bg-[#262626] focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a]"
            >
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-3.5 grid place-items-center"
                >
                    <ChainIcon broken={phase === "broken"} />
                </span>

                <span
                    aria-hidden="true"
                    className="pointer-events-none relative grid h-full w-max max-w-[100cqw] items-center"
                >
                    {[
                        {
                            ref: idleRef,
                            text: label,
                            visible: !done,
                            offset: -5,
                        },
                        {
                            ref: copiedRef,
                            text: copiedLabel,
                            visible: done,
                            offset: 5,
                        },
                    ].map(({ ref, text, visible, offset }, index) => (
                        <motion.span
                            key={index}
                            ref={ref}
                            initial={false}
                            animate={{
                                y: visible || reduce ? 0 : offset,
                                opacity: visible ? 1 : 0,
                            }}
                            transition={transition}
                            title={text}
                            className={`col-start-1 row-start-1 w-max max-w-[100cqw] truncate pl-[calc(1.375rem+18px)] pr-4 ${index === 1 ? "absolute left-0" : ""}`}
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
                    ? "-rotate-[25deg] scale-90 duration-200"
                    : "rotate-0 scale-100 duration-[240ms]"
            }`}
        >
            <path
                d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"
                className={`transition-transform ${ease} motion-reduce:transition-none ${
                    broken
                        ? "translate-x-[3px] -translate-y-[3px] duration-200"
                        : "translate-x-0 translate-y-0 duration-[240ms]"
                }`}
            />
            <path
                d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"
                className={`transition-transform ${ease} motion-reduce:transition-none ${
                    broken
                        ? "-translate-x-[3px] translate-y-[3px] duration-200"
                        : "translate-x-0 translate-y-0 duration-[240ms]"
                }`}
            />
        </svg>
    );
}
