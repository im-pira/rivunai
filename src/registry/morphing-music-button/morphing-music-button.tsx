"use client";

import { Pause, Play, SkipForward, Sparkles, X } from "lucide-react";
import { useId, useRef, useState, type CSSProperties } from "react";

import { defaultPlaylist, type MusicTrack } from "./playlist";
import { usePlayback } from "./use-playback";
import "./manrope.css";
import "./morphing-music-button.css";

export type { MusicTrack } from "./playlist";

export type MorphingMusicButtonProps = {
    label?: string;
    playlist?: readonly [MusicTrack, ...MusicTrack[]];
    volume?: number;
    className?: string;
    style?: CSSProperties;
    onOpenChange?: (open: boolean) => void;
};

export default function MorphingMusicButton({
    label = "Create",
    playlist = defaultPlaylist,
    volume = 1,
    className = "",
    style,
    onOpenChange,
}: MorphingMusicButtonProps) {
    // A new set of audio sources starts a fresh player and releases the previous audio.
    return (
        <MusicPlayer
            key={
                playlist === defaultPlaylist
                    ? "default"
                    : JSON.stringify(playlist.map(({ audio }) => audio))
            }
            {...{ label, playlist, volume, className, style, onOpenChange }}
        />
    );
}

function MusicPlayer({
    label,
    playlist,
    volume,
    className,
    style,
    onOpenChange,
}: Required<
    Pick<
        MorphingMusicButtonProps,
        "label" | "playlist" | "volume" | "className"
    >
> &
    Pick<MorphingMusicButtonProps, "style" | "onOpenChange">) {
    const [open, setOpen] = useState(false);
    const trigger = useRef<HTMLButtonElement>(null);
    const playerId = useId();
    const {
        track,
        playing,
        elapsed,
        duration,
        error,
        toggle,
        step,
        audioProps,
    } = usePlayback(playlist, volume);
    const progress = duration > 0 ? Math.min(elapsed / duration, 1) : 0;

    function closePlayer() {
        const audio = audioProps.ref.current;
        if (audio && !audio.paused) toggle();
        setOpen(false);
        onOpenChange?.(false);
        trigger.current?.focus();
    }

    return (
        <div
            className={`morph-music ${className}`.trim()}
            style={style}
            data-open={open}
            onKeyDown={(event) => {
                if (event.key === "Escape" && open) {
                    event.preventDefault();
                    closePlayer();
                }
            }}
        >
            <div className="morph-music__trigger">
                <div className="morph-music__bloom" aria-hidden="true">
                    <div className="morph-music__shape">
                        <div className="morph-music__light" />
                    </div>
                </div>
                <button
                    type="button"
                    className="morph-music__orb morph-music__shape"
                    aria-label={open ? "Close music player" : label}
                    aria-expanded={open}
                    aria-controls={playerId}
                    ref={trigger}
                    onClick={() => {
                        if (open) {
                            closePlayer();
                        } else {
                            setOpen(true);
                            onOpenChange?.(true);
                        }
                    }}
                >
                    <span className="morph-music__light" aria-hidden="true" />
                    <span className="morph-music__create" aria-hidden="true">
                        <Sparkles size={15} strokeWidth={1.65} />
                        {label}
                    </span>
                    <span className="morph-music__close" aria-hidden="true">
                        <X size={17} strokeWidth={1.65} />
                    </span>
                </button>
            </div>

            <div className="morph-music__player-shell">
                <section
                    className="morph-music__player"
                    id={playerId}
                    aria-label="Music player"
                    inert={!open}
                >
                    {track.artwork ? (
                        // Artwork may be a URL supplied by the consumer or the bundled data URI.
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                            className="morph-music__cover"
                            src={track.artwork}
                            alt=""
                            width={39}
                            height={39}
                        />
                    ) : (
                        <span
                            className="morph-music__cover"
                            aria-hidden="true"
                        />
                    )}
                    <div className="morph-music__metadata" aria-live="polite">
                        <div className="morph-music__title">{track.title}</div>
                        <div className="morph-music__artist">
                            {error ? "Preview unavailable" : track.artist}
                        </div>
                    </div>
                    <div className="morph-music__controls">
                        <button
                            type="button"
                            aria-label={playing ? "Pause" : "Play"}
                            onClick={toggle}
                        >
                            {playing ? (
                                <Pause size={17} fill="currentColor" />
                            ) : (
                                <Play size={17} fill="currentColor" />
                            )}
                        </button>
                        <button
                            type="button"
                            aria-label="Next track"
                            onClick={() => step(1)}
                        >
                            <SkipForward size={16} fill="currentColor" />
                        </button>
                    </div>
                    <div className="morph-music__progress" aria-hidden="true">
                        <div style={{ transform: `scaleX(${progress})` }} />
                    </div>
                </section>
            </div>
            <span className="morph-music__sr-only" role="status">
                {error && open
                    ? "Playback unavailable. Try again or skip to the next track."
                    : ""}
            </span>
            <audio {...audioProps} preload="none" />
        </div>
    );
}
