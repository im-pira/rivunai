"use client";

import { useEffect, useRef, useState } from "react";
import { Palette } from "lucide-react";
import {
    heatmapDefaultPalette,
    heatmapPaletteNames,
    heatmapPalettes,
} from "./heatmap-palettes";

import { heatmapDefaultRadius } from "./heatmap-defaults";

const monthFormat = new Intl.DateTimeFormat("en", {
    month: "short",
    timeZone: "UTC",
});
const weeksPerBand = 27;
const daysPerBand = weeksPerBand * 7;

export type HeatmapDataset = {
    label: string;
    href?: string;
    unit: "contributions" | "commits";
    years: Readonly<Record<number, Readonly<Record<string, number>>>>;
};

export type GithubHeatmapProps = {
    datasets: readonly HeatmapDataset[];
    cellRadius?: number;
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
    cellRadius = heatmapDefaultRadius,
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
    const hasActivity = Boolean(counts);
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

        const owner = paletteRef.current?.ownerDocument;
        owner?.addEventListener("mousedown", handleClickOutside);
        return () =>
            owner?.removeEventListener("mousedown", handleClickOutside);
    }, [hasActivity]);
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
        <section className="@container/heatmap flex min-h-full w-full min-w-0 items-center justify-center bg-[#050505] px-[clamp(0.75rem,3vw,1.5rem)] text-white">
            <div className="w-full min-w-0 max-w-[920px] py-[clamp(1rem,calc((100dvh_-_19rem)/2),4rem)] @max-[660px]/heatmap:py-2 @max-[660px]/heatmap:[@media(max-height:360px)]:py-1">
                <div className="mb-5 flex flex-wrap items-end justify-between gap-2 @max-[660px]/heatmap:mb-2 @max-[660px]/heatmap:[@media(max-height:360px)]:mb-1">
                    <div>
                        <p className="text-[11px] font-medium tracking-[.3em] text-zinc-600">
                            GITHUB {dataset.unit.toUpperCase()}
                        </p>

                        <p className="mt-2 @max-[660px]/heatmap:mt-0.5 text-xs text-zinc-500">
                            {dataset.href?.replace(/^https:\/\//, "") ??
                                "Sample activity"}
                        </p>

                        <div className="relative mt-4 @max-[660px]/heatmap:mt-2 @max-[660px]/heatmap:[@media(max-height:360px)]:mt-1 inline-flex rounded-lg border border-white/[.06] bg-white/[.02] p-0.5">
                            <div
                                aria-hidden="true"
                                className="absolute inset-y-0.5 left-0.5 rounded-md bg-white/[.08] transition-transform duration-300 motion-reduce:transition-none"
                                style={{
                                    width: `calc((100% - 4px) / ${datasets.length})`,
                                    transform: `translateX(${tab * 100}%)`,
                                }}
                            />
                            {datasets.map(({ label, href }, index) => (
                                <button
                                    type="button"
                                    key={href ?? label}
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

                    <div className="flex items-center gap-3">
                        <div
                            ref={paletteRef}
                            className="relative flex items-center"
                        >
                            <button
                                type="button"
                                aria-expanded={showPalette}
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
                                <div className="absolute right-9 z-20 flex items-center gap-1.5 @max-[660px]/heatmap:right-0 @max-[660px]/heatmap:top-full @max-[660px]/heatmap:mt-1 rounded-lg border border-white/[.08] bg-[#0b0b0b] px-2 py-1.5 shadow-xl">
                                    {heatmapPaletteNames.map((option) => (
                                        <button
                                            key={option}
                                            type="button"
                                            onClick={() => setColor(option)}
                                            aria-pressed={color === option}
                                            aria-label={option}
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

                        {dataset.href && (
                            <a
                                href={dataset.href}
                                className="text-[10px] tracking-[.25em] text-zinc-500"
                            >
                                VIEW GITHUB ↗
                            </a>
                        )}
                    </div>
                </div>

                <div className="flex gap-4 @max-[660px]/heatmap:flex-col @max-[660px]/heatmap:gap-2 @max-[660px]/heatmap:[@media(max-height:360px)]:gap-1">
                    <figure className="min-w-0 flex-1 rounded-2xl border border-white/[.06] bg-[#090909] p-4 shadow-[0_20px_80px_rgba(0,0,0,.55)] @max-[660px]/heatmap:p-2 @max-[660px]/heatmap:[@media(max-height:360px)]:p-1.5">
                        <div className="grid grid-cols-2 gap-x-[3px] @max-[520px]/heatmap:mx-auto @max-[520px]/heatmap:max-w-[20rem] @max-[520px]/heatmap:[@media(max-height:360px)]:max-w-[14rem] @max-[520px]/heatmap:grid-cols-1 @max-[520px]/heatmap:gap-y-1.5">
                            {[
                                data.slice(0, daysPerBand),
                                data.slice(daysPerBand),
                            ].map((band, index) => (
                                <div key={index} className="min-w-0">
                                    <div
                                        aria-hidden="true"
                                        className="mb-3 grid grid-cols-[repeat(27,minmax(0,1fr))] gap-[3px] text-[10px]/[15px] text-zinc-400 @max-[520px]/heatmap:gap-[2px] @max-[660px]/heatmap:mb-0.5"
                                    >
                                        {band.map((entry, day) =>
                                            entry?.date.endsWith("-01") ? (
                                                <span
                                                    key={entry.date}
                                                    style={{
                                                        gridColumn:
                                                            Math.floor(
                                                                day / 7,
                                                            ) + 1,
                                                        justifySelf:
                                                            day >=
                                                            daysPerBand - 7
                                                                ? "end"
                                                                : undefined,
                                                    }}
                                                >
                                                    {monthFormat.format(
                                                        new Date(entry.date),
                                                    )}
                                                </span>
                                            ) : null,
                                        )}
                                    </div>
                                    <div
                                        role="group"
                                        aria-label={
                                            index === 0
                                                ? "First weeks of the year"
                                                : "Remaining weeks of the year"
                                        }
                                        className="grid grid-flow-col grid-rows-7 grid-cols-[repeat(27,minmax(0,1fr))] gap-[3px] @max-[520px]/heatmap:gap-[2px] @max-[520px]/heatmap:[@media(max-height:360px)]:gap-px"
                                    >
                                        {band.map((entry, day) => {
                                            if (!entry)
                                                return (
                                                    <span
                                                        key={day}
                                                        aria-hidden="true"
                                                        className="aspect-square"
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
                                            const label = `${date} · ${count} ${dataset.unit}`;
                                            return (
                                                <span
                                                    key={date}
                                                    role="img"
                                                    aria-label={label}
                                                    title={label}
                                                    data-heatmap-day
                                                    className="aspect-square min-w-0 cursor-pointer transition-colors duration-300"
                                                    style={{
                                                        borderRadius: `min(${Math.max(0, cellRadius)}px, 50%)`,
                                                        backgroundColor:
                                                            colors[level],
                                                    }}
                                                />
                                            );
                                        })}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <figcaption className="mt-3 @max-[660px]/heatmap:mt-1.5 flex flex-wrap items-center justify-between gap-x-2 text-[10px] text-zinc-400">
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
                        </figcaption>
                    </figure>

                    <div className="flex w-20 flex-col gap-2 @max-[660px]/heatmap:w-auto @max-[660px]/heatmap:flex-row @max-[660px]/heatmap:flex-wrap">
                        {years.map((x) => (
                            <button
                                key={x}
                                type="button"
                                data-heatmap-year
                                aria-pressed={selectedYear === x}
                                onClick={() => setYear(x)}
                                className={`h-9 rounded-lg border text-[11px] transition @max-[660px]/heatmap:h-7 @max-[660px]/heatmap:[@media(max-height:360px)]:h-6 @max-[660px]/heatmap:min-w-14 ${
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
