export type CarouselCard = {
    title: string;
    value?: string;
    suffix?: string;
    footer?: string;
    badge?: string;
    sliderLabels?: readonly [string, string];
    graphic?: "slider" | "crosshair" | "gauge" | "ruler";
    palette: {
        base: string;
        ink: string;
        metric?: readonly [string, string];
        /** RGB transmission color for the side glass, with channels from 0 to 1. */
        glassTint?: readonly [number, number, number];
        lights: readonly {
            x: number;
            y: number;
            radius: number;
            color: string;
        }[];
    };
};

export const carouselCards: readonly CarouselCard[] = [
    {
        title: "Ambient light\nScene calibration",
        footer: "Lighting Mix",
        value: "28",
        suffix: "%",
        sliderLabels: ["Low", "High"],
        graphic: "slider",
        palette: {
            base: "#062748",
            ink: "#e5edffbf",
            metric: ["#2d75e8", "#5ef8ef"],
            glassTint: [0.18, 0.47, 1],
            lights: [
                { x: 0.04, y: 0.92, radius: 0.8, color: "#0859dc" },
                { x: 0.86, y: 0.65, radius: 0.66, color: "#2567e4" },
                { x: 0.32, y: 0.29, radius: 0.59, color: "#000626" },
                { x: 0.94, y: 0.68, radius: 0.53, color: "#1891ee" },
                { x: 0.63, y: 0.98, radius: 0.39, color: "#06192f" },
                { x: 1.03, y: 0.9, radius: 0.34, color: "#96ebff" },
            ],
        },
    },
    {
        title: "Lens profile\nOptical pipeline",
        footer: "Refraction Engine",
        value: "3.4",
        badge: "Studio",
        graphic: "crosshair",
        palette: {
            base: "#422459",
            ink: "#efdbffc6",
            metric: ["#fff5ff", "#ce56f4"],
            glassTint: [0.58, 0.29, 1],
            lights: [
                { x: 0.77, y: 0.53, radius: 0.73, color: "#6a20c2" },
                { x: 0.21, y: 0.58, radius: 0.56, color: "#211032" },
                { x: 0.57, y: 0.53, radius: 0.37, color: "#2e0953" },
                { x: 0.79, y: 0.32, radius: 0.52, color: "#9e60ef" },
                { x: 0.51, y: 0.24, radius: 0.34, color: "#7351dd" },
                { x: 0.76, y: 0.86, radius: 0.4, color: "#ab65eb" },
            ],
        },
    },
    {
        title: "Frame rate\nLive preview",
        footer: "Preview Performance",
        value: "96",
        suffix: "fps",
        graphic: "gauge",
        palette: {
            base: "#f05132",
            ink: "#fff0bbbd",
            metric: ["#fff2b0", "#76a866"],
            glassTint: [0.99, 0.63, 0.17],
            lights: [
                { x: 0.5, y: 0.49, radius: 0.78, color: "#ffab3d" },
                { x: 0.48, y: 0.56, radius: 0.62, color: "#9db223" },
                { x: 0.49, y: 0.58, radius: 0.51, color: "#588321" },
                { x: 0.53, y: 0.6, radius: 0.39, color: "#12360b" },
                { x: 0.72, y: 0.2, radius: 0.37, color: "#ffe35b" },
                { x: 0.72, y: 1.02, radius: 0.36, color: "#fb8cae" },
                { x: 0.76, y: 0.83, radius: 0.28, color: "#c5d78f82" },
            ],
        },
    },
    {
        title: "Render queue\nCurrent session",
        footer: "Frames Processed",
        value: "240",
        graphic: "ruler",
        palette: {
            base: "#370018",
            ink: "#ffe5efbc",
            metric: ["#fff2cf", "#6b1b30"],
            glassTint: [1, 0.22, 0.28],
            lights: [
                { x: 0.5, y: 0.96, radius: 0.74, color: "#8f0047" },
                { x: 1, y: 0.84, radius: 0.36, color: "#a40038" },
                { x: 0.02, y: 0.48, radius: 0.57, color: "#ff3069" },
                { x: 0.27, y: 0.37, radius: 0.33, color: "#ff542e" },
                { x: 0.03, y: 0.52, radius: 0.28, color: "#ff8eb7" },
                { x: 0.78, y: 0.45, radius: 0.57, color: "#120008" },
                { x: 0.56, y: 0.67, radius: 0.24, color: "#17000e" },
            ],
        },
    },
];

const width = 400;
const height = 500;

function cardCanvas() {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    canvas
        .getContext("2d")!
        .scale(canvas.width / width, canvas.height / height);
    return canvas;
}

export function paintCard(card: CarouselCard) {
    const pigment = cardCanvas();
    const ctx = pigment.getContext("2d")!;
    ctx.fillStyle = card.palette.base;
    ctx.fillRect(0, 0, width, height);

    const lightLayer = cardCanvas();
    const layer = lightLayer.getContext("2d")!;
    for (const { x, y, radius, color } of card.palette.lights) {
        layer.globalCompositeOperation = "source-over";
        layer.clearRect(0, 0, width, height);
        const mask = layer.createRadialGradient(
            x * width,
            y * height,
            0,
            x * width,
            y * height,
            radius * height,
        );
        mask.addColorStop(0, "white");
        mask.addColorStop(0.38, "#ffffffb0");
        mask.addColorStop(0.72, "#ffffff40");
        mask.addColorStop(1, "#ffffff00");
        layer.fillStyle = mask;
        layer.fillRect(0, 0, width, height);
        layer.globalCompositeOperation = "source-in";
        layer.fillStyle = color;
        layer.fillRect(0, 0, width, height);
        ctx.drawImage(lightLayer, 0, 0, width, height);
    }

    const detail = cardCanvas();
    const ink = detail.getContext("2d")!;
    ink.fillStyle = card.palette.ink;
    if (card.value === undefined) {
        ink.font = "500 26px system-ui, sans-serif";
        ink.textAlign = "center";
        ink.fillText(card.title, width / 2, height - 49, width - 48);
    } else {
        ink.font = "17px Arial, sans-serif";
        card.title
            .split("\n")
            .forEach((line, index) =>
                ink.fillText(line, 25, 56 + 20 * index, 350),
            );
        if (card.footer) ink.fillText(card.footer, 25, 462, 350);
        drawGraphic(ink, card);
        drawValue(ink, card, card.value);
    }

    return { pigment, detail };
}

function drawValue(
    ctx: CanvasRenderingContext2D,
    card: CarouselCard,
    value: string,
) {
    const [top, bottom] = card.palette.metric ?? [
        card.palette.ink,
        card.palette.ink,
    ];
    const ruler = card.graphic === "ruler";
    const fill = ctx.createLinearGradient(
        150,
        215,
        ruler ? 280 : 185,
        ruler ? 285 : 291,
    );
    fill.addColorStop(0, top);
    if (ruler) fill.addColorStop(0.53, "#ff6a40");
    fill.addColorStop(1, bottom);
    ctx.fillStyle = fill;
    ctx.font = "104px Arial, sans-serif";
    ctx.letterSpacing = "-5px";
    const valueWidth = ctx.measureText(value).width;
    const x = (width - valueWidth) / 2 - (card.suffix ? 14 : 0);
    ctx.fillText(value, x, 292);
    ctx.letterSpacing = "0px";
    ctx.font = "37px Arial, sans-serif";
    if (card.suffix) ctx.fillText(card.suffix, x + valueWidth + 5, 244);
    if (card.graphic === "crosshair") ctx.fillText("v", x - 16, 245);
}

function drawGraphic(ctx: CanvasRenderingContext2D, card: CarouselCard) {
    if (card.graphic === "slider") {
        const track = ctx.createLinearGradient(25, 0, 375, 0);
        track.addColorStop(0, "#4377f800");
        track.addColorStop(0.6, "#65f4fa");
        track.addColorStop(1, "#80fcff10");
        ctx.fillStyle = track;
        ctx.fillRect(25, 313, 350, 2.3);
        const percentage = Number(card.value);
        const thumbX = Number.isFinite(percentage)
            ? 25 + Math.min(100, Math.max(0, percentage)) * 3.5
            : 111;
        const thumb = ctx.createRadialGradient(thumbX, 314, 4, thumbX, 314, 12);
        thumb.addColorStop(0, "#efffff");
        thumb.addColorStop(0.45, "#dcffffd9");
        thumb.addColorStop(1, "#dcffff00");
        ctx.fillStyle = thumb;
        ctx.fillRect(thumbX - 12, 302, 24, 24);
        ctx.font = "12px Arial, sans-serif";
        ctx.fillStyle = card.palette.ink;
        if (card.sliderLabels) {
            const [left, right] = card.sliderLabels;
            ctx.fillText(left, 25, 334);
            ctx.fillText(right, 375 - ctx.measureText(right).width, 334);
        }
    }

    if (card.graphic === "crosshair") {
        const line = ctx.createLinearGradient(51, 0, 345, 0);
        line.addColorStop(0, "#fff0ff08");
        line.addColorStop(1, "#e9c0ff70");
        ctx.fillStyle = line;
        ctx.fillRect(51, 251, 294, 1.6);
        ctx.fillStyle = "#e7acff3a";
        ctx.fillRect(199, 112, 1.3, 285);
        if (card.badge) {
            ctx.fillStyle = "#d698ff27";
            ctx.beginPath();
            ctx.roundRect(284, 37, 88, 24, 12);
            ctx.fill();
            ctx.font = "12px Arial, sans-serif";
            ctx.fillStyle = card.palette.ink;
            const labelWidth = Math.min(68, ctx.measureText(card.badge).width);
            ctx.fillText(card.badge, 328 - labelWidth / 2, 53, 68);
        }
    }

    if (card.graphic === "gauge") {
        ctx.save();
        ctx.translate(200, 254);
        ctx.fillStyle = "#fff4b4";
        for (let index = 0; index <= 78; index++) {
            const angle = Math.PI * (0.87 + (index / 78) * 1.26);
            ctx.rotate(angle);
            ctx.globalAlpha =
                0.08 + 0.57 * Math.sin((index / 78) * Math.PI) ** 1.8;
            ctx.fillRect(108, -1, index % 5 === 0 ? 11 : 8, 2.1);
            ctx.rotate(-angle);
        }
        ctx.restore();
    }

    if (card.graphic === "ruler") {
        for (let index = 0; index < 81; index++) {
            const fade = Math.sin((index / 81) * Math.PI);
            const tick = index === 40 ? 21 : (index % 5 === 0 ? 17 : 6) * fade;
            ctx.fillStyle =
                index === 40 ? "#ff756682" : `rgba(255,207,193,${fade * 0.26})`;
            ctx.fillRect(83 + index * 2.9, 326 - tick / 2, 1, tick);
        }
        ctx.fillStyle = "#17001946";
        ctx.beginPath();
        ctx.arc(55, 251, 27, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = "19px Arial, sans-serif";
        ctx.fillStyle = card.palette.ink;
        ctx.fillText("+", 49, 257);
        ctx.fillText("+", 326, 257);
    }
}
