import localFont from "next/font/local";
import { HeroAgentStrip } from "./hero-agent-strip";
import styles from "./hero-content.module.css";

const pixelFont = localFont({
    src: "./bitcount-prop-single.woff2",
    weight: "100 900",
    adjustFontFallback: false,
    variable: "--font-hero-pixel",
});

const actionClass =
    "inline-flex min-h-10 items-center justify-center gap-2 rounded-control px-4 py-2 text-[13px]/5 font-medium whitespace-nowrap motion-safe:transition-colors motion-safe:duration-150";

export function HeroContent() {
    return (
        <div
            className={`${styles.content} relative mx-auto flex w-full max-w-4xl flex-col items-center text-center lg:-translate-y-[clamp(0rem,calc(100svh-38rem),7rem)]`}
        >
            <p
                className={`${styles.pill} inline-flex min-h-8 items-center gap-2 rounded-full px-3.5 py-1 text-xs leading-5 sm:gap-2.5 sm:px-4 sm:text-[13px]`}
            >
                <span className="shrink-0 text-white">Open source</span>
                <span aria-hidden="true" className="opacity-65">
                    ·
                </span>
                <span>Built for the modern web</span>
                <svg
                    aria-hidden="true"
                    className="size-3.5 shrink-0"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.15"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="M3 8h9m-3.5-3.5L12 8l-3.5 3.5" />
                </svg>
            </p>

            <h1
                className={`${pixelFont.variable} ${styles.heading} mt-7 max-w-4xl text-display text-balance sm:mt-8 lg:max-w-none lg:whitespace-nowrap`}
            >
                Bring your interfaces to life.
            </h1>

            <p className="mt-5 max-w-lg text-xs/6 font-light text-muted-foreground/90 [text-shadow:0_0_8px_rgb(255_255_255/0.07)] sm:mt-6 sm:text-[13px]/6 lg:max-w-none lg:whitespace-nowrap">
                Craft expressive interfaces with animated, customizable React
                components. <br /> Make every interaction feel intentional.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3 sm:mt-9">
                <button
                    type="button"
                    disabled
                    className={`${actionClass} ${styles.primaryAction} bg-white text-black hover:bg-neutral-200`}
                >
                    Explore components
                </button>
                <button
                    type="button"
                    disabled
                    className={`${actionClass} ${styles.secondaryAction} border border-border bg-surface text-foreground hover:bg-surface-hover`}
                >
                    Get started
                    <svg
                        aria-hidden="true"
                        className="size-3.5 shrink-0 text-muted-foreground"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.15"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M3 8h9m-3.5-3.5L12 8l-3.5 3.5" />
                    </svg>
                </button>
            </div>

            <HeroAgentStrip />
        </div>
    );
}
