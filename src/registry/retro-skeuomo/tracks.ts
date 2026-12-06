import { covers, renderLoop, type Loop } from "./loops";

export type Track = {
    title: string;
    artist: string;
    audio: string;
    artwork: string;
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
    bloom: {
        bpm: 160,
        duty: 0.125,
        drums: "kh.hsh.k",
        bars: [
            [50, [24, 19, 22, 19, 24, 19, 26, 22]],
            [46, [22, 17, 21, 17, 22, 17, 24, 21]],
            [43, [19, 22, 26, 22, 19, 22, 24, 22]],
            [45, [21, 24, 28, 24, 21, 24, 26, null]],
        ],
    },
} satisfies Record<string, Loop>;

// Audio is rendered on first use so importing this module stays cheap.
function track(title: string, loop: Loop, artwork: string): Track {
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

export const tracks = [
    track("Lantern Loop", loops.lantern, covers.lantern),
    track("Pebble Groove", loops.pebble, covers.pebble),
    track("Static Bloom", loops.bloom, covers.bloom),
] satisfies [Track, ...Track[]];
