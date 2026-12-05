"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { heatmapDefaultRadius } from "./heatmap-defaults";

const colors = ["#1c222b", "#154133", "#236a45", "#328953", "#5abd73"];
const monthFormat = new Intl.DateTimeFormat("en", {
    month: "short",
    timeZone: "UTC",
});

export type HeatmapDataset = {
    label: string;
    href?: string;
    unit: "contributions" | "commits";
    years: Readonly<Record<number, Readonly<Record<string, number>>>>;
};

export type GithubHeatmapProps = {
    datasets: readonly HeatmapDataset[];
    cellRadius?: number;
};

function calendar(year: number, counts: Readonly<Record<string, number>>) {
    const start = Date.UTC(year, 0, 1);
    const day = 86_400_000;
    const length = (Date.UTC(year + 1, 0, 1) - start) / day;
    const leading = new Date(start).getUTCDay();

    return Array.from(
        { length: Math.ceil((leading + length) / 7) * 7 },
        (_, index) => {
            const ordinal = index - leading;
            if (ordinal < 0 || ordinal >= length) return null;
            const date = new Date(start + ordinal * day);
            const key = date.toISOString().slice(0, 10);
            return { date, count: counts[key] ?? 0 };
        },
    );
}

export default function GithubHeatmap({
    datasets,
    cellRadius = heatmapDefaultRadius,
}: GithubHeatmapProps) {
    const [tab, setTab] = useState(0);
    const [year, setYear] = useState<number>();
    const dataset = datasets[tab] ?? datasets[0];
    const years = Object.keys(dataset?.years ?? {})
        .map(Number)
        .sort((a, b) => b - a);
    const selectedYear =
        year !== undefined && years.includes(year) ? year : years[0];
    const counts = dataset?.years[selectedYear];

    const layoutRef = useRef<HTMLDivElement>(null);
    const hasActivity = Boolean(dataset && counts);

    useEffect(() => {
        const layout = layoutRef.current;
        const view = layout?.ownerDocument.defaultView;
        if (!layout || !view) return;

        const reducedMotion = view.matchMedia(
            "(prefers-reduced-motion: reduce)",
        );
        const animations = new Map<Element, Animation>();
        let previousDirection = view.getComputedStyle(layout).flexDirection;
        let previousBounds = new Map<Element, DOMRect>();

        const observer = new ResizeObserver(() => {
            const direction = view.getComputedStyle(layout).flexDirection;
            const elements = layout.querySelectorAll(
                "figure, [data-heatmap-year]",
            );
            const bounds = new Map<Element, DOMRect>();

            for (const element of elements) {
                const previous = previousBounds.get(element);
                if (direction !== previousDirection) {
                    animations.get(element)?.cancel();
                    animations.delete(element);
                }
                const current = element.getBoundingClientRect();
                bounds.set(element, current);
                if (
                    !previous ||
                    direction === previousDirection ||
                    reducedMotion.matches
                )
                    continue;

                // Follow the responsive reflow without remounting the graph or year controls.
                const animation = element.animate(
                    [
                        {
                            transformOrigin: "top left",
                            transform: `translate(${previous.left - current.left}px, ${previous.top - current.top}px) scale(${previous.width / current.width}, ${previous.height / current.height})`,
                        },
                        { transformOrigin: "top left", transform: "none" },
                    ],
                    { duration: 150, easing: "cubic-bezier(0.23, 1, 0.32, 1)" },
                );
                animations.set(element, animation);
            }

            previousDirection = direction;
            previousBounds = bounds;
        });

        observer.observe(layout);
        return () => {
            observer.disconnect();
            for (const animation of animations.values()) animation.cancel();
        };
    }, [hasActivity]);

    if (!dataset || !counts) {
        return (
            <p className="p-6 text-sm text-zinc-400">
                No activity data available.
            </p>
        );
    }

    const days = calendar(selectedYear, counts);
    const total = days.reduce((sum, entry) => sum + (entry?.count ?? 0), 0);
    const columns = `repeat(${days.length / 7}, minmax(0, 1fr))`;
    const squareStyle = {
        "--heatmap-radius": `${Math.max(0, cellRadius)}px`,
    } as CSSProperties;

    return (
        <section className="@container/heatmap grid min-h-full w-full min-w-0 place-items-center bg-[#0c1016] px-[clamp(0.625rem,3vi,1.5rem)] py-5 text-[#dce2e9]">
            <div className="w-full min-w-0 max-w-[52rem]">
                <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-2">
                    <h2 className="text-sm font-medium">
                        {total.toLocaleString("en-US")} {dataset.unit} in{" "}
                        {selectedYear}
                    </h2>
                    {dataset.href ? (
                        <a
                            href={dataset.href}
                            className="text-xs text-[#9da7b4] hover:underline"
                        >
                            {dataset.label}
                        </a>
                    ) : (
                        <span className="text-[11px] text-[#9da7b4]">
                            {dataset.label}
                        </span>
                    )}
                </div>
                {datasets.length > 1 && (
                    <div className="mb-2 flex flex-wrap gap-1">
                        {datasets.map(({ label }, index) => (
                            <button
                                key={index}
                                type="button"
                                aria-pressed={tab === index}
                                onClick={() => {
                                    setTab(index);
                                    setYear(undefined);
                                }}
                                className="rounded-md px-2 py-1 text-xs text-[#9da7b4] hover:bg-[#202938] aria-pressed:bg-[#203951] aria-pressed:text-white"
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                )}
                <div
                    ref={layoutRef}
                    className="flex min-w-0 gap-3 @max-[560px]/heatmap:flex-col-reverse @max-[560px]/heatmap:gap-2"
                >
                    <figure className="min-w-0 flex-1 rounded-lg border border-[#29323d] px-3 py-2 @max-[560px]/heatmap:px-2">
                        <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-2 @max-[560px]/heatmap:gap-x-1.5">
                            <div />
                            <div
                                className="grid min-h-4 text-[9px] text-[#b0b9c5]"
                                style={{ gridTemplateColumns: columns }}
                                aria-hidden="true"
                            >
                                {days.map(
                                    (entry, index) =>
                                        entry?.date.getUTCDate() === 1 && (
                                            <span
                                                key={entry.date.toISOString()}
                                                style={{
                                                    gridColumn:
                                                        Math.floor(index / 7) +
                                                        1,
                                                }}
                                                className={
                                                    entry.date.getUTCMonth() % 2
                                                        ? "@max-[560px]/heatmap:hidden"
                                                        : undefined
                                                }
                                            >
                                                {monthFormat.format(entry.date)}
                                            </span>
                                        ),
                                )}
                            </div>
                            <div
                                className="grid grid-rows-7 items-center text-[8px] text-[#b0b9c5]"
                                aria-hidden="true"
                            >
                                <span className="row-start-2">Mon</span>
                                <span className="row-start-4">Wed</span>
                                <span className="row-start-6">Fri</span>
                            </div>
                            <div
                                className="grid grid-flow-col grid-rows-7 gap-[clamp(1px,0.35cqw,3px)]"
                                style={{ gridTemplateColumns: columns }}
                                aria-label={`Daily ${dataset.unit} in ${selectedYear}`}
                                role="group"
                            >
                                {days.map((entry, index) => {
                                    if (!entry)
                                        return (
                                            <span
                                                key={index}
                                                className="aspect-square"
                                                aria-hidden="true"
                                            />
                                        );
                                    const { count, date } = entry;
                                    const level =
                                        count === 0
                                            ? 0
                                            : count < 3
                                              ? 1
                                              : count < 6
                                                ? 2
                                                : count < 10
                                                  ? 3
                                                  : 4;
                                    const label = `${date.toISOString().slice(0, 10)} · ${count} ${dataset.unit}`;
                                    return (
                                        <span
                                            key={index}
                                            role="img"
                                            aria-label={label}
                                            title={label}
                                            data-heatmap-day
                                            className="aspect-square min-w-0 rounded-[min(var(--heatmap-radius),50%)]"
                                            style={{
                                                ...squareStyle,
                                                background: colors[level],
                                            }}
                                        />
                                    );
                                })}
                            </div>
                        </div>
                        <figcaption className="mt-2 flex items-center justify-end gap-1 text-[10px] text-[#b0b9c5]">
                            Less
                            {colors.map((background) => (
                                <span
                                    key={background}
                                    aria-hidden="true"
                                    className="size-2.5 rounded-[min(var(--heatmap-radius),50%)]"
                                    style={{ ...squareStyle, background }}
                                />
                            ))}
                            More
                        </figcaption>
                    </figure>
                    <div className="flex shrink-0 flex-col gap-1 @max-[560px]/heatmap:flex-row @max-[560px]/heatmap:flex-wrap">
                        {years.map((value) => (
                            <button
                                key={value}
                                type="button"
                                data-heatmap-year
                                aria-pressed={value === selectedYear}
                                onClick={() => setYear(value)}
                                className="rounded-md px-3 py-1.5 text-xs text-[#a5afbb] hover:bg-[#202938] aria-pressed:bg-[#203951] aria-pressed:text-white"
                            >
                                {value}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
