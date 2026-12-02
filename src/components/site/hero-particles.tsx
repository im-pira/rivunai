"use client";

import { useEffect, useRef } from "react";

type Particle = {
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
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

        const glow = brush.createRadialGradient(32, 32, 0, 32, 32, 32);
        glow.addColorStop(0, "rgb(180 180 180 / 0.72)");
        glow.addColorStop(0.35, "rgb(180 180 180 / 0.35)");
        glow.addColorStop(0.7, "rgb(180 180 180 / 0.07)");
        glow.addColorStop(1, "rgb(180 180 180 / 0)");
        brush.fillStyle = glow;
        brush.fillRect(0, 0, 64, 64);

        const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
        let particles: Particle[] = [];
        let frame = 0;
        let lastEmission = -Infinity;
        let scale = 1;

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

            for (const { x, y, vx, vy, size, birth, lifetime } of particles) {
                const age = Math.max(0, now - birth);
                const progress = age / lifetime;
                const drift = age * (1 - progress * 0.4);
                const diameter = size * (1 + progress * 0.8);
                context.globalAlpha =
                    0.27 * (1 - progress) ** 2 * Math.min(1, age / 45);
                context.drawImage(
                    sprite,
                    x + vx * drift - diameter / 2,
                    y + vy * drift - progress ** 2 * 8 - diameter / 2,
                    diameter,
                    diameter,
                );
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
            if (now - lastEmission < 36) return;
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

            for (let index = 0; index < 2; index++) {
                const angle = Math.random() * Math.PI * 2;
                const speed = 0.025 + Math.random() * 0.055;
                particles.push({
                    x: event.clientX - bounds.left,
                    y: event.clientY - bounds.top,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed,
                    size: 18 + Math.random() * 24,
                    birth: now,
                    lifetime: 380 + Math.random() * 260,
                });
            }
            if (particles.length > 36)
                particles.splice(0, particles.length - 36);
            if (!frame) frame = requestAnimationFrame(draw);
        }

        function stop() {
            cancelAnimationFrame(frame);
            frame = 0;
            particles = [];
            context?.clearRect(
                0,
                0,
                (canvas?.width ?? 0) / scale,
                (canvas?.height ?? 0) / scale,
            );
        }

        hero.addEventListener("pointermove", emit, { passive: true });
        motion.addEventListener("change", stop);

        return () => {
            hero.removeEventListener("pointermove", emit);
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
