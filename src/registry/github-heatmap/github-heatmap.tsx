"use client";

import { useEffect, useRef, useState } from "react";
import { Palette } from "lucide-react";
import {
    heatmapDefaultPalette,
    heatmapPaletteNames,
    heatmapPalettes,
} from "./heatmap-palettes";

const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
];

export type HeatmapDataset = {
    label: string;
    href: string;
    unit: "contributions" | "commits";
    years: Readonly<Record<number, Readonly<Record<string, number>>>>;
};

export type GithubHeatmapProps = {
    datasets: readonly HeatmapDataset[];
    defaultPalette?: keyof typeof heatmapPalettes;
};

function calendar(year: number, counts: Readonly<Record<string, number>>) {
    const start = new Date(Date.UTC(year, 0, 1));
    const day = 86_400_000;
    const length = (Date.UTC(year + 1, 0, 1) - start.getTime()) / day;
    const leading = start.getUTCDay();

    return Array.from(
        { length: Math.ceil((leading + length) / 7) * 7 },
        (_, index) => {
            const ordinal = index - leading;
            if (ordinal < 0 || ordinal >= length) return null;
            const date = new Date(start.getTime() + ordinal * day)
                .toISOString()
                .slice(0, 10);
            return { date, count: counts[date] ?? 0 };
        },
    );
}

export default function GithubHeatmap({
    datasets,
    defaultPalette = heatmapDefaultPalette,
}: GithubHeatmapProps) {
    const [tab, setTab] = useState(0);
    const [year, setYear] = useState<number>();
    const [color, setColor] = useState(defaultPalette);
    const [showPalette, setShowPalette] = useState(false);

    const dataset = datasets[tab] ?? datasets[0];
    const years = Object.keys(dataset?.years ?? {})
        .map(Number)
        .sort((a, b) => b - a);
    const selectedYear =
        year !== undefined && years.includes(year) ? year : years[0];
    const counts = dataset?.years[selectedYear];
    const colors = heatmapPalettes[color];
    const paletteRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (
                paletteRef.current &&
                !paletteRef.current.contains(e.target as Node)
            ) {
                setShowPalette(false);
            }
        };

        const page = paletteRef.current?.ownerDocument;
        page?.addEventListener("pointerdown", handleClickOutside);
        return () =>
            page?.removeEventListener("pointerdown", handleClickOutside);
    }, []);
    const data = counts ? calendar(selectedYear, counts) : [];
    const total = data.reduce((sum, entry) => sum + (entry?.count ?? 0), 0);

    if (!dataset || !counts) {
        return (
            <p className="p-6 text-sm text-zinc-400">
                No activity data available.
            </p>
        );
    }

    return (
        <section className="flex min-h-full w-full items-center justify-center bg-[#050505] px-[clamp(0.625rem,3vi,1.5rem)] py-8 text-white sm:py-16 @container/heatmap">
            <div className="w-full max-w-[920px]">
                <div className="mb-5 flex items-end justify-between gap-2 @max-[470px]/heatmap:flex-wrap @max-[470px]/heatmap:items-start">
                    <div>
                        <p className="text-[11px] font-medium tracking-[.3em] text-zinc-600">
                            GITHUB {dataset.unit.toUpperCase()}
                        </p>

                        <p className="mt-2 text-xs text-zinc-700 wrap-anywhere">
                            {dataset.href.replace(/^https:\/\//, "")}
                        </p>

                        <div className="relative mt-4 inline-flex max-w-full overflow-x-auto rounded-lg border border-white/[.06] bg-white/[.02] p-0.5">
                            <div
                                aria-hidden="true"
                                className="absolute inset-y-0.5 left-0.5 rounded-md bg-white/[.08] transition-transform duration-300"
                                style={{
                                    width: `calc((100% - 4px) / ${datasets.length})`,
                                    transform: `translateX(${tab * 100}%)`,
                                }}
                            />
                            {datasets.map(({ label, href }, index) => (
                                <button
                                    type="button"
                                    key={href}
                                    aria-pressed={tab === index}
                                    onClick={() => {
                                        setTab(index);
                                        setYear(undefined);
                                    }}
                                    className={`relative z-10 min-w-16 px-3 py-1 text-[11px] font-medium transition-colors ${
                                        tab === index
                                            ? "text-zinc-200"
                                            : "text-zinc-600"
                                    }`}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center gap-3 @max-[470px]/heatmap:w-full @max-[470px]/heatmap:justify-between">
                        <div
                            ref={paletteRef}
                            className="relative flex items-center"
                        >
                            <button
                                onClick={() => setShowPalette((v) => !v)}
                                className={`flex h-7 w-7 items-center justify-center rounded-md border transition ${
                                    showPalette
                                        ? "border-white/15 bg-white/[.07] text-zinc-300"
                                        : "border-white/[.06] text-zinc-600 hover:bg-white/[.04] hover:text-zinc-400"
                                }`}
                                aria-label="Change heatmap color"
                            >
                                <Palette size={13} />
                            </button>

                            {showPalette && (
                                <div className="absolute z-30 right-9 flex items-center gap-1.5 rounded-lg @max-[470px]/heatmap:right-auto @max-[470px]/heatmap:left-0 @max-[470px]/heatmap:top-full border border-white/[.08] bg-[#0b0b0b] px-2 py-1.5 shadow-xl">
                                    {heatmapPaletteNames.map((option) => (
                                        <button
                                            key={option}
                                            onClick={() => setColor(option)}
                                            title={option}
                                            className={`h-3 w-3 rounded-full transition hover:scale-125 ${
                                                color === option
                                                    ? "ring-1 ring-white/80 ring-offset-1 ring-offset-[#0b0b0b]"
                                                    : "opacity-70 hover:opacity-100"
                                            }`}
                                            style={{
                                                backgroundColor:
                                                    heatmapPalettes[option][4],
                                            }}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>

                        <a
                            href={dataset.href}
                            className="text-[10px] tracking-[.25em] text-zinc-500"
                        >
                            VIEW GITHUB ↗
                        </a>
                    </div>
                </div>

                <div className="flex gap-4 @max-[620px]/heatmap:flex-col-reverse @max-[620px]/heatmap:gap-2">
                    <div className="min-w-0 flex-1 rounded-2xl border border-white/[.06] bg-[#090909] p-4 shadow-[0_20px_80px_rgba(0,0,0,.55)]">
                        <div
                            tabIndex={0}
                            role="region"
                            aria-label="Scrollable activity calendar"
                            className="overflow-x-auto"
                        >
                            <div className="min-w-[740px]">
                                <div className="mb-3 grid grid-cols-12 text-[10px] text-zinc-400">
                                    {months.map((x) => (
                                        <span key={x}>{x}</span>
                                    ))}
                                </div>

                                <div className="grid grid-flow-col grid-rows-7 gap-[3px]">
                                    {data.map((entry, i) => {
                                        if (!entry)
                                            return (
                                                <div
                                                    key={i}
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
                                        return (
                                            <div
                                                key={i}
                                                className="group relative"
                                            >
                                                <div
                                                    title={`${date} · ${count} ${dataset.unit}`}
                                                    className="aspect-square cursor-pointer rounded-[2px] transition-colors duration-300"
                                                    style={{
                                                        backgroundColor:
                                                            colors[level],
                                                    }}
                                                />
                                                <span className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-zinc-800 px-2 py-1 text-[10px] opacity-0 shadow-lg transition group-hover:opacity-100">
                                                    {date} · {count}{" "}
                                                    {dataset.unit}
                                                </span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[10px] text-zinc-400">
                            <span>
                                {total} {dataset.unit} in {selectedYear}
                            </span>

                            <div className="flex items-center gap-1">
                                <span className="mr-1">Less</span>

                                {colors.map((shade, i) => (
                                    <span
                                        key={i}
                                        className="h-3 w-3 rounded-[2px]"
                                        style={{ backgroundColor: shade }}
                                    />
                                ))}

                                <span className="ml-1">More</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex w-20 shrink-0 flex-col gap-2 @max-[620px]/heatmap:w-full @max-[620px]/heatmap:flex-row @max-[620px]/heatmap:flex-wrap">
                        {years.map((x) => (
                            <button
                                key={x}
                                aria-pressed={selectedYear === x}
                                onClick={() => setYear(x)}
                                className={`h-9 rounded-lg border px-2 text-[11px] transition ${
                                    selectedYear === x
                                        ? "border-zinc-600 bg-zinc-800/80 text-zinc-200"
                                        : "border-white/[.05] bg-[#080808] text-zinc-700 hover:text-zinc-500"
                                }`}
                            >
                                {x}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
