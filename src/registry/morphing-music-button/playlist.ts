import { covers, renderLoop, type Loop } from "./loops";

export type MusicTrack = {
    title: string;
    artist: string;
    audio: string;
    artwork?: string;
};

const artist = "Rivunai Lab";

const loops = {
    lantern: {
        bpm: 150,
        duty: 0.25,
        drums: "k.hks.h.",
        bars: [
            [45, [12, 15, 19, 15, 12, 19, 24, 19]],
            [41, [12, 16, 19, 16, 12, 19, 24, null]],
            [43, [14, 17, 21, 17, 14, 21, 26, 21]],
            [40, [12, 16, 19, 23, 19, 16, 12, null]],
        ],
    },
    pebble: {
        bpm: 140,
        duty: 0.5,
        drums: "k.h.s.hh",
        bars: [
            [48, [12, null, 16, null, 19, null, 16, 12]],
            [55, [11, null, 14, null, 19, null, 14, 11]],
            [57, [12, null, 15, null, 19, null, 15, 12]],
            [53, [12, null, 16, null, 21, null, 16, 12]],
        ],
    },
} satisfies Record<string, Loop>;

// Audio is rendered on first use so importing this module stays cheap.
function track(title: string, loop: Loop, artwork: string): MusicTrack {
    let audio: string | undefined;
    return {
        title,
        artist,
        artwork,
        get audio() {
            return (audio ??= renderLoop(loop));
        },
    };
}

export const defaultPlaylist = [
    track("Lantern Loop", loops.lantern, covers.lantern),
    track("Pebble Groove", loops.pebble, covers.pebble),
] satisfies [MusicTrack, ...MusicTrack[]];
