const sampleRate = 8000;

type Bar = readonly [root: number, arp: readonly (number | null)[]];

export type Loop = {
    bpm: number;
    bars: readonly Bar[];
    /** Eight steps per bar: k = kick, s = snare, h = hat, . = rest. */
    drums: string;
    /** Lead pulse width. Use 0.5 for a square wave. */
    duty: number;
};

const midiToHz = (note: number) => 440 * 2 ** ((note - 69) / 12);
const triangle = (phase: number) =>
    4 * Math.abs(phase - Math.floor(phase + 0.5)) - 1;

function bytesToBase64(bytes: Uint8Array) {
    let binary = "";
    for (let index = 0; index < bytes.length; index += 0x8000) {
        binary += String.fromCharCode(...bytes.subarray(index, index + 0x8000));
    }
    return btoa(binary);
}

/** Renders an original loop as an 8-bit mono WAV data URI. */
export function renderLoop({ bpm, bars, drums, duty }: Loop) {
    const stepLength = 30 / bpm;
    const steps = bars.length * 8;
    const total = Math.round(steps * stepLength * sampleRate);
    const data = new Uint8Array(44 + total);
    const view = new DataView(data.buffer);
    const text = (offset: number, value: string) =>
        [...value].forEach((character, index) =>
            view.setUint8(offset + index, character.charCodeAt(0)),
        );

    text(0, "RIFF");
    view.setUint32(4, 36 + total, true);
    text(8, "WAVEfmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate, true);
    view.setUint16(32, 1, true);
    view.setUint16(34, 8, true);
    text(36, "data");
    view.setUint32(40, total, true);

    let seed = 7;
    const noise = () => (seed = (seed * 16807) % 2147483647) / 1073741823 - 1;

    for (let index = 0; index < total; index++) {
        const time = index / sampleRate;
        const step = Math.min(steps - 1, Math.floor(time / stepLength));
        const local = time - step * stepLength;
        const [root, arp] = bars[Math.floor(step / 8)];
        const position = step % 8;
        const note = arp[position];
        const hit = drums[position];
        let sample = 0;

        if (note !== null && note !== undefined) {
            const phase = midiToHz(root + 12 + note) * time;
            sample += (phase % 1 < duty ? 1 : -1) * 0.2 * Math.exp(-local * 7);
        }
        if (position % 4 === 0 || position === 3) {
            sample += triangle(midiToHz(root - 12) * time) * 0.45;
        }
        if (hit === "k") {
            sample +=
                Math.sin(
                    2 * Math.PI * (45 + 90 * Math.exp(-local * 30)) * local,
                ) *
                0.7 *
                Math.exp(-local * 9);
        } else if (hit === "s") {
            sample += noise() * 0.4 * Math.exp(-local * 22);
        } else if (hit === "h") {
            sample += noise() * 0.12 * Math.exp(-local * 55);
        }

        const edge = Math.min(1, index / 80, (total - index) / 80);
        const level = Math.max(-1, Math.min(1, sample * edge));
        data[44 + index] = Math.round(128 + level * 127);
    }

    return `data:audio/wav;base64,${bytesToBase64(data)}`;
}

function pixelCover(
    rows: readonly string[],
    palette: Readonly<Record<string, string>>,
) {
    const cells = rows.flatMap((row, y) =>
        [...row].flatMap((key, x) =>
            key === "."
                ? []
                : `<rect x="${x * 2}" y="${y * 2}" width="2" height="2" fill="${palette[key]}"/>`,
        ),
    );
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" shape-rendering="crispEdges"><rect width="20" height="20" fill="${palette["."]}"/>${cells.join("")}</svg>`;
    return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export const covers = {
    lantern: pixelCover(
        [
            "..........",
            "....ll....",
            "...llll...",
            "..oyyyyo..",
            "..yywwyy..",
            "..yywwyy..",
            "..oyyyyo..",
            "...oooo...",
            "....ll....",
            "..........",
        ],
        {
            ".": "#14313a",
            l: "#2a5560",
            o: "#ef8354",
            y: "#ffd166",
            w: "#fff4d6",
        },
    ),
    pebble: pixelCover(
        [
            "..........",
            "..bbb.....",
            ".bbwbb..c.",
            ".bbbbb.ccc",
            "..bbb..ccc",
            "......cc..",
            ".dd.......",
            "dddd..ee..",
            "dddd.eeee.",
            ".dd...ee..",
        ],
        {
            ".": "#f4a259",
            b: "#5b8e7d",
            w: "#bcd8c1",
            c: "#bc4b51",
            d: "#8c5e58",
            e: "#f4e285",
        },
    ),
    bloom: pixelCover(
        [
            "..........",
            "......p...",
            "..p...p.p.",
            "..p.q.p.p.",
            "p.p.q.p.p.",
            "p.p.q.p.p.",
            "p.r.r.r.r.",
            "rrrrrrrrrr",
            "..........",
            "..........",
        ],
        { ".": "#2b2d42", p: "#ef233c", q: "#edf2f4", r: "#8d99ae" },
    ),
};
