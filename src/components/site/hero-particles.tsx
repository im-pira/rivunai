"use client";

import { useEffect, useRef } from "react";
import { HeroFluid } from "./hero-fluid";

export function HeroParticles() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const element = canvasRef.current;
        const section = element?.parentElement;
        const drawing = element?.getContext("2d");
        if (!element || !section || !drawing) return;
        const canvas = element;
        const hero = section;
        const context = drawing;

        const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
        let simulation: HeroFluid | undefined;
        let pixels: ImageData | undefined;
        let previous: { x: number; y: number } | undefined;
        let frame = 0;
        let lastMove = 0;
        let lastFrame = 0;
        let phase = 0;

        function stop() {
            cancelAnimationFrame(frame);
            frame = 0;
            previous = undefined;
            simulation = undefined;
            pixels = undefined;
            context.clearRect(0, 0, canvas.width, canvas.height);
        }

        function draw(now: number) {
            if (
                !simulation ||
                !pixels ||
                motion.matches ||
                now - lastMove > 2900
            ) {
                stop();
                return;
            }
            simulation.step(
                Math.min(0.033, Math.max(0, (now - lastFrame) / 1000)),
            );
            simulation.paint(pixels);
            context.putImageData(pixels, 0, 0);
            lastFrame = now;
            frame = requestAnimationFrame(draw);
        }

        function move(event: PointerEvent) {
            if (event.pointerType !== "mouse" || motion.matches) return;

            const bounds = hero.getBoundingClientRect();
            if (!bounds.width || !bounds.height) return;
            const resolution = 156 / Math.max(bounds.width, bounds.height);
            const width = Math.max(16, Math.round(bounds.width * resolution));
            const height = Math.max(16, Math.round(bounds.height * resolution));

            if (
                !simulation ||
                canvas.width !== width ||
                canvas.height !== height
            ) {
                canvas.width = width;
                canvas.height = height;
                simulation = new HeroFluid(width, height);
                pixels = context.createImageData(width, height);
                previous = undefined;
            }

            const x = ((event.clientX - bounds.left) / bounds.width) * width;
            const y = ((event.clientY - bounds.top) / bounds.height) * height;
            const start = previous ?? { x, y };
            const dx = x - start.x;
            const dy = y - start.y;
            const distance = Math.hypot(dx, dy);
            if (previous && distance < 0.6) return;
            previous = { x, y };

            const segments = Math.min(7, Math.max(1, Math.ceil(distance / 3)));
            const strength = Math.min(12, distance * 2);
            const vx = distance ? (dx / distance) * strength : 0;
            const vy = distance ? (dy / distance) * strength : 0;

            for (let segment = 1; segment <= segments; segment++) {
                const position = segment / segments;
                phase += 0.71;
                const turn = Math.sin(phase) * 18;
                simulation.splat(
                    start.x + dx * position,
                    start.y + dy * position,
                    vx,
                    vy - 2,
                    turn,
                );
            }

            lastMove = performance.now();
            if (!frame) {
                lastFrame = lastMove;
                frame = requestAnimationFrame(draw);
            }
        }

        function leave() {
            previous = undefined;
        }

        hero.addEventListener("pointermove", move, { passive: true });
        hero.addEventListener("pointerleave", leave);
        motion.addEventListener("change", stop);

        return () => {
            hero.removeEventListener("pointermove", move);
            hero.removeEventListener("pointerleave", leave);
            motion.removeEventListener("change", stop);
            stop();
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 size-full blur-[3px] [clip-path:inset(0)] motion-reduce:hidden"
        />
    );
}
