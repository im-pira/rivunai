"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

import { pixelDefaults } from "./pixel-defaults";

export type PixelButtonProps = {
    label?: string;
    color?: string;
    waveDuration?: number;
    onClick?: () => void;
};

export default function PixelButton({
    label = pixelDefaults.label,
    color = pixelDefaults.color,
    waveDuration = pixelDefaults.waveDuration,
    onClick,
}: PixelButtonProps) {
    const [wave, setWave] = useState<number | null>(null);
    const timer = useRef<ReturnType<typeof setInterval> | null>(null);

    useEffect(() => () => clearInterval(timer.current ?? undefined), []);

    const play = (event: React.MouseEvent<HTMLButtonElement>) => {
        onClick?.();
        clearInterval(timer.current ?? undefined);
        if (
            event.currentTarget.ownerDocument.defaultView?.matchMedia(
                "(prefers-reduced-motion: reduce)",
            ).matches
        ) {
            setWave(null);
            return;
        }

        const step = (51 * 20) / Math.max(20, waveDuration);
        let x = -3;
        setWave(x);
        const activeTimer = setInterval(() => {
            x += step;
            if (x >= 48) {
                clearInterval(activeTimer);
                timer.current = null;
                setWave(null);
            } else {
                setWave(x);
            }
        }, 20);
        timer.current = activeTimer;
    };

    const palette =
        color.toLowerCase() === pixelDefaults.color
            ? undefined
            : {
                  "--pixel-grid": `color-mix(in srgb, ${color}, black 24%)`,
                  "--pixel-idle": `color-mix(in srgb, ${color}, white 24%)`,
                  "--pixel-wave": `color-mix(in srgb, ${color}, white 28%)`,
                  "--pixel-trail": `color-mix(in srgb, ${color}, white 22%)`,
                  "--pixel-soft-highlight": `color-mix(in srgb, ${color}, white 68%)`,
                  "--pixel-highlight": `color-mix(in srgb, ${color}, white 85%)`,
                  "--pixel-text-shadow": `color-mix(in srgb, ${color} 35%, black 25%)`,
              };

    return (
        <div className="flex min-h-full w-full min-w-0 items-center justify-center bg-[#fcfdff] [container-type:inline-size]">
            <button
                type="button"
                data-pixel-button
                data-wave-active={wave !== null}
                onClick={play}
                style={{ backgroundColor: color, ...palette } as CSSProperties}
                className="
        relative h-[130px] w-[400px] shrink-0 [zoom:min(0.45,calc((100cqw_-_48px)/400px))] overflow-hidden rounded-[30px]
        shadow-[0_30px_60px_-24px_rgba(0,0,0,.35),0_12px_24px_-16px_rgba(0,0,0,.28),inset_0_1px_0_rgba(255,255,255,.35),inset_0_-2px_4px_rgba(0,0,0,.12)]
        transition-transform duration-150
        ease-[cubic-bezier(.23,1,.32,1)]
        motion-safe:active:scale-[.97]
      "
            >
                <div className="pointer-events-none absolute inset-[1px] rounded-[39px] ring-1 ring-white/15" />

                <div className="absolute inset-0 grid grid-cols-[repeat(40,1fr)] grid-rows-[repeat(13,1fr)]">
                    {Array.from({ length: 520 }).map((_, i) => {
                        const col = i % 40;
                        const row = Math.floor(i / 40);

                        const bright =
                            (row * 7 + col * 3) % 11 < 4 ||
                            (row + col * 2) % 17 < 3;

                        const seed = (row * 37 + col * 19) % 100;
                        let shine = "";

                        if (wave !== null) {
                            const jitter =
                                ((row * 13 + col * 7) % 9) * 0.65 - 2.6;

                            const d = col + jitter - wave;

                            if (d > 4 && d < 8) {
                                shine =
                                    seed < 45
                                        ? "bg-[var(--pixel-wave,#79a6ed)]/30"
                                        : "";
                            } else if (d > 0 && d <= 4) {
                                shine =
                                    seed < 15
                                        ? "bg-[var(--pixel-highlight,var(--color-sky-100))]/45"
                                        : seed < 55
                                          ? "bg-[var(--pixel-soft-highlight,var(--color-sky-200))]/40"
                                          : "bg-[var(--pixel-wave,#79a6ed)]/35";
                            } else if (d > -4 && d <= 0) {
                                shine =
                                    seed < 6
                                        ? "bg-white/75"
                                        : seed < 25
                                          ? "bg-[var(--pixel-highlight,var(--color-sky-100))]/65"
                                          : seed < 65
                                            ? "bg-[var(--pixel-soft-highlight,var(--color-sky-200))]/50"
                                            : "bg-[var(--pixel-wave,#79a6ed)]/40";
                            } else if (d > -9 && d <= -4) {
                                shine =
                                    seed < 12
                                        ? "bg-[var(--pixel-highlight,var(--color-sky-100))]/45"
                                        : seed < 55
                                          ? "bg-[var(--pixel-soft-highlight,var(--color-sky-200))]/35"
                                          : "bg-[var(--pixel-trail,#76a2eb)]/30";
                            } else if (d > -15 && d <= -9) {
                                shine =
                                    seed < 60
                                        ? "bg-[var(--pixel-trail,#76a2eb)]/25"
                                        : "";
                            }
                        }

                        const idle = bright
                            ? "bg-[var(--pixel-idle,#72a2ed)]/40"
                            : "bg-transparent";

                        return (
                            <span
                                key={i}
                                className={`
                border-r border-b border-[var(--pixel-grid,#2563c9)]/55
                transition-colors duration-150
                ease-[cubic-bezier(.23,1,.32,1)]
                ${shine || idle}
              `}
                            />
                        );
                    })}
                </div>

                <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-white/30" />

                <span className="relative z-10 mx-6 block truncate text-[34px] font-bold tracking-[-1.4px] text-white drop-shadow-[0_2px_2px_var(--pixel-text-shadow,rgba(28,73,160,.5))]">
                    {label}
                </span>
            </button>
        </div>
    );
}
