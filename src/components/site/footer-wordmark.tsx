"use client";

import { useEffect, useRef } from "react";
import styles from "./site-closing.module.css";

const word = "rivunai";
const silver = Array.from(
    { length: 256 },
    (_, grey) => `rgb(${grey} ${grey} ${grey})`,
);

type Dot = { x: number; y: number; across: number; down: number; fade: number };

export function FooterWordmark() {
    const wordmark = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = wordmark.current;
        const context = canvas?.getContext("2d");
        const mask = document.createElement("canvas");
        const glyphs = mask.getContext("2d", { willReadFrequently: true });
        if (!canvas || !context || !glyphs) return;

        const fontFamily = getComputedStyle(canvas).fontFamily;
        const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
        let dots: Dot[] = [];
        let width = 0;
        let height = 0;
        let pitch = 0;
        let frame = 0;
        let elapsed = 1700;
        let lastPaint = 0;
        let visible = false;
        let disposed = false;

        function paint() {
            if (!context || !dots.length) return;

            const phase = ((elapsed % 14000) / 14000) * Math.PI * 2;
            context.clearRect(0, 0, width, height);
            for (const dot of dots) {
                const ridge =
                    0.48 +
                    0.32 * Math.sin(dot.across * 8 - phase) +
                    0.11 * Math.sin(dot.across * 17 + phase * 2);
                const echo =
                    0.48 + 0.39 * Math.sin(dot.across * 11 + phase + 2.4);
                const first = (dot.down - ridge) / 0.145;
                const second = (dot.down - echo) / 0.1;
                const light = Math.min(
                    1,
                    Math.exp(-first * first) * 0.83 +
                        Math.exp(-second * second) * 0.49,
                );
                const brightness = Math.round(
                    12 + (14 + light * 174) * dot.fade,
                );
                context.fillStyle = silver[brightness];
                context.beginPath();
                context.arc(
                    dot.x,
                    dot.y,
                    pitch * (0.205 + light * 0.235),
                    0,
                    Math.PI * 2,
                );
                context.fill();
            }

            context.globalCompositeOperation = "destination-in";
            context.drawImage(mask, 0, 0, width, height);
            context.globalCompositeOperation = "source-over";
        }

        function prepare() {
            if (!canvas || !context || !glyphs || disposed) return;
            const bounds = canvas.getBoundingClientRect();
            width = bounds.width;
            height = bounds.height;
            if (!width || !height) return;

            const scale = Math.min(window.devicePixelRatio || 1, 2);
            mask.width = canvas.width = Math.round(width * scale);
            mask.height = canvas.height = Math.round(height * scale);
            context.setTransform(scale, 0, 0, scale, 0, 0);
            glyphs.setTransform(scale, 0, 0, scale, 0, 0);

            glyphs.font = `800 100px ${fontFamily}`;
            const metrics = glyphs.measureText(word);
            const fontSize = Math.min(
                (100 * width * 0.985) /
                    (metrics.actualBoundingBoxLeft +
                        metrics.actualBoundingBoxRight),
                (100 * height * 0.94) /
                    (metrics.actualBoundingBoxAscent +
                        metrics.actualBoundingBoxDescent),
            );
            glyphs.font = `800 ${fontSize}px ${fontFamily}`;

            const letters = glyphs.measureText(word);
            const left =
                (width -
                    letters.actualBoundingBoxLeft -
                    letters.actualBoundingBoxRight) /
                    2 +
                letters.actualBoundingBoxLeft;
            const baseline =
                (height +
                    letters.actualBoundingBoxAscent -
                    letters.actualBoundingBoxDescent) /
                2;
            glyphs.fillText(word, left, baseline);

            const pixels = glyphs.getImageData(
                0,
                0,
                mask.width,
                mask.height,
            ).data;
            pitch = Math.max(3, width / 174);
            dots = [];
            for (let y = pitch / 2; y < height; y += pitch) {
                const down = y / height;
                const tail = Math.max(0, Math.min(1, (0.99 - down) / 0.28));
                const fade = tail * tail * (3 - 2 * tail);
                for (let x = pitch / 2; x < width; x += pitch) {
                    const alpha =
                        (Math.floor(y * scale) * mask.width +
                            Math.floor(x * scale)) *
                            4 +
                        3;
                    if (pixels[alpha] < 96) continue;
                    dots.push({ x, y, across: x / width, down, fade });
                }
            }
            paint();
        }

        function animate(now: number) {
            if (!lastPaint || now - lastPaint >= 28) {
                if (lastPaint) elapsed += Math.min(now - lastPaint, 50);
                lastPaint = now;
                paint();
            }
            frame = requestAnimationFrame(animate);
        }

        function syncAnimation() {
            cancelAnimationFrame(frame);
            lastPaint = 0;
            if (visible && !motion.matches && !document.hidden) {
                frame = requestAnimationFrame(animate);
            }
        }

        const resize = new ResizeObserver(prepare);
        const intersection = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            syncAnimation();
        });
        resize.observe(canvas);
        intersection.observe(canvas);
        motion.addEventListener("change", syncAnimation);
        document.addEventListener("visibilitychange", syncAnimation);
        void document.fonts
            .load(`800 100px ${fontFamily}`, word)
            .then(prepare, prepare);

        return () => {
            disposed = true;
            cancelAnimationFrame(frame);
            resize.disconnect();
            intersection.disconnect();
            motion.removeEventListener("change", syncAnimation);
            document.removeEventListener("visibilitychange", syncAnimation);
        };
    }, []);

    return (
        <canvas ref={wordmark} className={styles.wordmark} aria-hidden="true" />
    );
}
