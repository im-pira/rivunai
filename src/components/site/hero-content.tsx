import styles from "./hero-content.module.css";

const actionClass =
    "inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm font-medium whitespace-nowrap";

export function HeroContent() {
    return (
        <div
            className={`${styles.content} mx-auto flex w-full max-w-4xl flex-col items-center text-center`}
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

            <h1 className="mt-7 max-w-4xl text-display text-balance sm:mt-8">
                Bring your interfaces to life.
            </h1>

            <p className="mt-5 max-w-xl text-lead text-pretty text-muted-foreground sm:mt-6">
                A growing library of animated and interactive React components.
                Designed for beautiful interfaces, built to make them yours.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3 sm:mt-9">
                <button
                    type="button"
                    disabled
                    className={`${actionClass} bg-accent text-accent-foreground`}
                >
                    Explore components
                </button>
                <button
                    type="button"
                    disabled
                    className={`${actionClass} border border-foreground/15 bg-foreground/5 text-foreground`}
                >
                    Get started
                </button>
            </div>
        </div>
    );
}
