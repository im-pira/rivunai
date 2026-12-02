import styles from "./hero-content.module.css";

const actionClass =
    "inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm font-medium whitespace-nowrap";

export function HeroContent() {
    return (
        <div
            className={`${styles.content} mx-auto flex w-full max-w-4xl flex-col items-center text-center`}
        >
            <p className="inline-flex min-h-8 items-center gap-2 rounded-full border border-foreground/12 bg-foreground/5 px-3.5 py-1 text-xs leading-5 text-foreground/85 shadow-[inset_0_1px_0_rgb(255_255_255/0.08)] sm:gap-2.5 sm:px-4">
                <span
                    aria-hidden="true"
                    className="size-1.5 shrink-0 rounded-full bg-brand-accent/70 shadow-[0_0_8px_var(--color-brand-accent)]"
                />
                Open source · Built for the modern web
                <svg
                    aria-hidden="true"
                    className="size-3 shrink-0 text-muted-foreground"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="M3 8h9m-3.5-3.5L12 8l-3.5 3.5" />
                </svg>
            </p>

            <h1 className="mt-7 max-w-4xl text-display text-balance sm:mt-9">
                Bring your interfaces to life.
            </h1>

            <p className="mt-5 max-w-xl text-lead text-pretty text-muted-foreground sm:mt-6">
                A growing library of animated and interactive React components.
                Designed for beautiful interfaces, built to make them yours.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3 sm:mt-10">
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
