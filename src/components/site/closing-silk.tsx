"use client";

import { useEffect, useRef } from "react";
import styles from "./site-closing.module.css";

const period = 17000;
const frameInterval = 1000 / 30;

function smoothstep(value: number) {
    const t = Math.max(0, Math.min(1, value));
    return t * t * (3 - 2 * t);
}

// Shade the slopes of a changing surface, so each fold carries its own
// highlight and shadow as it bends.
function paintFabric(image: ImageData, phase: number) {
    const { width, height, data } = image;

    for (let row = 0; row < height; row++) {
        const y = row / (height - 1);
        const cross = 7.2 * y - phase;
        const crossBend = Math.sin(cross);
        const crossSlope = Math.cos(cross);

        for (let column = 0; column < width; column++) {
            const x = column / (width - 1);
            const edge = (x - 0.54) * 2;
            const contour =
                0.29 + 0.17 * edge * edge + 0.038 * Math.sin(x * 10 + phase);
            const fade = smoothstep((y - contour) / 0.46);
            let value = 9;

            if (fade > 0) {
                const bend = 5.2 * x + 5.7 * y + phase;
                const fineBend = 10 * x - 4.2 * y - phase;
                const angle =
                    (22 - y * 3) * x -
                    8.6 * y +
                    2.25 * Math.sin(bend) +
                    0.68 * crossBend +
                    0.45 * Math.sin(fineBend);
                const slope =
                    -Math.sin(angle) + 0.31 * Math.sin(2 * angle + 0.45);
                const bendSlope = Math.cos(bend);
                const fineSlope = Math.cos(fineBend);
                const dx =
                    slope *
                    (22 - y * 3 + 11.7 * bendSlope + 4.5 * fineSlope) *
                    0.034;
                const dy =
                    slope *
                    (-8.6 -
                        3 * x +
                        12.825 * bendSlope +
                        4.896 * crossSlope -
                        1.89 * fineSlope) *
                    0.061;
                const normal = 1 / Math.hypot(dx, dy, 1);
                const diffuse = Math.max(
                    0,
                    (0.78 - dx * 0.43 + dy * 0.44) * normal,
                );
                const specular = Math.max(
                    0,
                    (0.94 - dx * 0.23 + dy * 0.25) * normal,
                );
                const reflected = specular ** 12;
                const broadLight =
                    0.65 + 0.35 * Math.sin(x * 4.1 + y * 2.8 + phase * 2);
                value +=
                    fade *
                    (12 + 64 * diffuse ** 2 + 83 * reflected * broadLight);
            }

            const offset = (row * width + column) * 4;
            data[offset] = value;
            data[offset + 1] = value;
            data[offset + 2] = value + fade * 2;
            data[offset + 3] = 255;
        }
    }
}

export function ClosingSilk() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const context = canvas?.getContext("2d", { alpha: false });
        if (!canvas || !context) return;

        const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
        let image: ImageData | undefined;
        let frame = 0;
        let lastFrame: number | undefined;
        let elapsed = 3600;
        let visible = false;

        function draw() {
            if (!image || !context) return;
            paintFabric(image, ((elapsed % period) / period) * Math.PI * 2);
            context.putImageData(image, 0, 0);
        }

        function resize() {
            if (!canvas || !context) return;
            const { width, height } = canvas.getBoundingClientRect();
            if (!width || !height) return;

            const scale = Math.min(0.68, 420 / width, 160 / height);
            canvas.width = Math.max(2, Math.round(width * scale));
            canvas.height = Math.max(2, Math.round(height * scale));
            image = context.createImageData(canvas.width, canvas.height);
            draw();
        }

        function tick(now: number) {
            const delta = lastFrame === undefined ? 0 : now - lastFrame;
            if (lastFrame === undefined || delta >= frameInterval - 2) {
                elapsed += Math.min(delta, 64);
                lastFrame = now;
                draw();
            }
            frame = requestAnimationFrame(tick);
        }

        function syncAnimation() {
            cancelAnimationFrame(frame);
            lastFrame = undefined;
            if (visible && !document.hidden && !motion.matches) {
                frame = requestAnimationFrame(tick);
            }
        }

        const sizeObserver = new ResizeObserver(resize);
        const visibilityObserver = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            syncAnimation();
        });
        resize();
        sizeObserver.observe(canvas);
        visibilityObserver.observe(canvas);
        motion.addEventListener("change", syncAnimation);
        document.addEventListener("visibilitychange", syncAnimation);

        return () => {
            cancelAnimationFrame(frame);
            sizeObserver.disconnect();
            visibilityObserver.disconnect();
            motion.removeEventListener("change", syncAnimation);
            document.removeEventListener("visibilitychange", syncAnimation);
        };
    }, []);

    return (
        <div className={styles.material} aria-hidden="true">
            <canvas className={styles.silk} ref={canvasRef} />
        </div>
    );
}
