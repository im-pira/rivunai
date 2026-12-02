"use client";

import { useEffect, useRef } from "react";

type Particle = {
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    angle: number;
    curl: number;
    opacity: number;
    birth: number;
    lifetime: number;
};

export function HeroParticles() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const hero = canvas?.parentElement;
        const context = canvas?.getContext("2d");
        if (!canvas || !hero || !context) return;

        const sprite = document.createElement("canvas");
        sprite.width = sprite.height = 64;
        const brush = sprite.getContext("2d");
        if (!brush) return;

        const grain = brush.createImageData(64, 64);
        for (let y = 0; y < 64; y++) {
            for (let x = 0; x < 64; x++) {
                const u = (x - 32) / 32;
                const v = (y - 32) / 32;
                const center = v - 0.22 * Math.sin(u * 3.8);
                const veil = Math.exp(-4.5 * u ** 2 - 24 * center ** 2);
                const filament = Math.exp(
                    -11 * (u + 0.25) ** 2 - 43 * (center + 0.24) ** 2,
                );
                const edge = Math.max(
                    0,
                    1 - Math.max(Math.abs(u), Math.abs(v)) ** 4,
                );
                const index = (y * 64 + x) * 4;
                grain.data[index] =
                    grain.data[index + 1] =
                    grain.data[index + 2] =
                        174;
                grain.data[index + 3] =
                    (veil * 105 + filament * 62) *
                    edge *
                    (0.3 + Math.random() * 0.7);
            }
        }
        brush.putImageData(grain, 0, 0);

        const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
        let particles: Particle[] = [];
        let frame = 0;
        let lastEmission = -Infinity;
        let scale = 1;
        let previousPoint: { x: number; y: number } | undefined;

        function resetTrail() {
            previousPoint = undefined;
        }

        function draw(now: number) {
            if (!canvas || !context) return;
            context.clearRect(
                0,
                0,
                canvas.width / scale,
                canvas.height / scale,
            );
            particles = particles.filter(
                ({ birth, lifetime }) => now - birth < lifetime,
            );

            for (const particle of particles) {
                const {
                    x,
                    y,
                    vx,
                    vy,
                    size,
                    angle,
                    curl,
                    opacity,
                    birth,
                    lifetime,
                } = particle;
                const age = Math.max(0, now - birth);
                const progress = age / lifetime;
                const drift = age * (1 - progress * 0.36);
                const width = size * (1 + progress * 0.65);
                const height = width * (0.58 + progress * 0.25);

                context.save();
                context.translate(
                    x + vx * drift + curl * progress ** 2,
                    y + vy * drift - 12 * progress ** 2,
                );
                context.rotate(angle + curl * 0.035 * progress);
                context.globalAlpha =
                    opacity * (1 - progress) ** 2 * Math.min(1, age / 55);
                context.drawImage(
                    sprite,
                    -width / 2,
                    -height / 2,
                    width,
                    height,
                );
                context.restore();
            }

            frame = particles.length ? requestAnimationFrame(draw) : 0;
        }

        function emit(event: PointerEvent) {
            if (
                !canvas ||
                !hero ||
                !context ||
                event.pointerType !== "mouse" ||
                motion.matches
            )
                return;

            const now = performance.now();
            if (now - lastEmission < 32) return;
            lastEmission = now;

            const bounds = hero.getBoundingClientRect();
            scale = Math.min(window.devicePixelRatio, 1.5);
            const width = Math.round(bounds.width * scale);
            const height = Math.round(bounds.height * scale);
            if (canvas.width !== width || canvas.height !== height) {
                canvas.width = width;
                canvas.height = height;
                particles = [];
            }
            context.setTransform(scale, 0, 0, scale, 0, 0);

            const x = event.clientX - bounds.left;
            const y = event.clientY - bounds.top;
            const dx = x - (previousPoint?.x ?? x);
            const dy = y - (previousPoint?.y ?? y);
            previousPoint = { x, y };

            for (let index = 0; index < 4; index++) {
                const direction = Math.random() * Math.PI * 2;
                const speed = 0.018 + Math.random() * 0.072;
                const trail = Math.random() * 0.55;
                const dust = index > 1;
                particles.push({
                    x:
                        x -
                        Math.max(-42, Math.min(42, dx)) * trail +
                        Math.cos(direction) * 7,
                    y:
                        y -
                        Math.max(-42, Math.min(42, dy)) * trail +
                        Math.sin(direction) * 7,
                    vx: Math.cos(direction) * speed + dx * 0.00025,
                    vy: Math.sin(direction) * speed + dy * 0.00025 - 0.009,
                    size: dust
                        ? 6 + Math.random() * 12
                        : 25 + Math.random() * 22,
                    angle: direction,
                    curl: Math.random() * 34 - 17,
                    opacity: dust ? 0.26 : 0.24,
                    birth: now,
                    lifetime: 420 + Math.random() * 460,
                });
            }
            if (particles.length > 88)
                particles.splice(0, particles.length - 88);
            if (!frame) frame = requestAnimationFrame(draw);
        }

        function stop() {
            cancelAnimationFrame(frame);
            frame = 0;
            particles = [];
            resetTrail();
            context?.clearRect(
                0,
                0,
                (canvas?.width ?? 0) / scale,
                (canvas?.height ?? 0) / scale,
            );
        }

        hero.addEventListener("pointermove", emit, { passive: true });
        hero.addEventListener("pointerleave", resetTrail);
        motion.addEventListener("change", stop);

        return () => {
            hero.removeEventListener("pointermove", emit);
            hero.removeEventListener("pointerleave", resetTrail);
            motion.removeEventListener("change", stop);
            stop();
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 size-full motion-reduce:hidden"
        />
    );
}
