"use client";

/* eslint-disable @next/next/no-img-element -- Portable registry images support arbitrary consumer URLs. */
import {
    useEffect,
    useId,
    useRef,
    useState,
    type KeyboardEvent,
    type PointerEvent,
} from "react";

import { artwork } from "./artwork";
import {
    createClothRenderer,
    measureCloth,
    paintPoster,
    type ClothLayout,
    type ClothMotion,
} from "./cloth-renderer";
import "./red-cloth-poster.css";

type Pull = { x: number; y: number; depth: number };
type Grip = {
    pointerId: number;
    startX: number;
    startY: number;
    x: number;
    y: number;
};
type Engine = { invalidate: () => void };

const rest: Pull = { x: 0, y: 0, depth: 0 };
const clamp = (value: number, min: number, max: number) =>
    Math.min(max, Math.max(min, value));

export type TidelineClothPosterProps = { imageSrc?: string; imageAlt?: string };

export default function TidelineClothPoster({
    imageSrc = artwork,
    imageAlt = "A silver nautilus shell on cobalt fabric. After the Tide.",
}: TidelineClothPosterProps = {}) {
    const canvas = useRef<HTMLCanvasElement>(null);
    const layout = useRef<ClothLayout>(null);
    const engine = useRef<Engine>(null);
    const grip = useRef<Grip>(null);
    const target = useRef<Pull>(rest);
    const initialGrip = { u: 0.54, v: 0.83 };
    const anchor = useRef(initialGrip);
    const [readyImage, setReadyImage] = useState<string>();
    const ready = readyImage === imageSrc;
    const [fallback, setFallback] = useState<{
        src: string;
        painted: string;
    }>();
    const [grabbed, setGrabbed] = useState(false);
    const [overPaper, setOverPaper] = useState(false);
    const hint = useId();

    useEffect(() => {
        const surface = canvas.current;
        if (!surface) return;

        let renderer: ReturnType<typeof createClothRenderer> = null;
        let observer: ResizeObserver | undefined;
        let frame = 0;
        let last = 0;
        let time = 0;
        let active = true;
        const preference = matchMedia("(prefers-reduced-motion: reduce)");
        const state: ClothMotion = { ...rest, u: 0.54, v: 0.83, energy: 0 };
        const velocity: Pull = { ...rest };
        const image = new Image();

        function invalidate() {
            if (!frame && active) frame = requestAnimationFrame(draw);
        }

        function draw(now: number) {
            frame = 0;
            if (!renderer) return;
            const dt = last ? Math.min((now - last) / 1000, 0.032) : 1 / 60;
            last = now;
            time += dt;

            const stiffness = grip.current ? 465 : 96;
            const damping = grip.current ? 36 : 11;
            const destination = target.current;
            for (const key of ["x", "y", "depth"] as const) {
                if (preference.matches) {
                    state[key] = destination[key];
                    velocity[key] = 0;
                } else {
                    velocity[key] +=
                        ((destination[key] - state[key]) * stiffness -
                            velocity[key] * damping) *
                        dt;
                    state[key] += velocity[key] * dt;
                }
            }

            state.u = anchor.current.u;
            state.v = anchor.current.v;
            state.energy = Math.min(
                1,
                Math.hypot(state.x, state.y) * 2.1 +
                    Math.abs(state.depth) * 0.53 +
                    Math.hypot(velocity.x, velocity.y) * 0.095,
            );
            renderer.render(state, time * 0.68, preference.matches ? 0 : 0.26);
            if (!preference.matches) invalidate();
        }

        function resize() {
            if (!surface || !renderer) return;
            const next = measureCloth(
                surface.clientWidth,
                surface.clientHeight,
            );
            layout.current = next;
            renderer.resize(next);
            invalidate();
        }

        function loseContext(event: Event) {
            event.preventDefault();
            cancelAnimationFrame(frame);
            frame = 0;
            renderer = null;
            engine.current = null;
            setReadyImage(undefined);
            setGrabbed(false);
            grip.current = null;
            target.current = rest;
        }

        function installRenderer(poster: HTMLCanvasElement) {
            if (!surface) return;
            renderer?.dispose();
            renderer = createClothRenderer(surface, poster);
            engine.current = renderer ? { invalidate } : null;
            setReadyImage(renderer ? imageSrc : undefined);
            resize();
        }

        function loadPoster() {
            if (!active || !surface) return;
            const poster = paintPoster(image);
            const restore = () => installRenderer(poster);
            setFallback({
                src: imageSrc,
                painted: poster.toDataURL("image/jpeg", 0.9),
            });
            installRenderer(poster);
            observer = new ResizeObserver(resize);
            observer.observe(surface);
            surface.addEventListener("webglcontextrestored", restore);
            removeRestore = () =>
                surface.removeEventListener("webglcontextrestored", restore);
        }

        let removeRestore: (() => void) | undefined;
        image.onload = loadPoster;
        image.crossOrigin = "anonymous";
        image.src = imageSrc;
        surface.addEventListener("webglcontextlost", loseContext);
        preference.addEventListener("change", invalidate);

        return () => {
            active = false;
            cancelAnimationFrame(frame);
            observer?.disconnect();
            renderer?.dispose();
            removeRestore?.();
            surface.removeEventListener("webglcontextlost", loseContext);
            preference.removeEventListener("change", invalidate);
            image.onload = null;
            engine.current = null;
            grip.current = null;
            layout.current = null;
        };
    }, [imageSrc]);

    function paperPoint(event: PointerEvent<HTMLCanvasElement>) {
        if (!layout.current || !engine.current) return null;
        const bounds = event.currentTarget.getBoundingClientRect();
        const { left, top, paperWidth, paperHeight } = layout.current;
        return {
            u: (event.clientX - bounds.left - left) / paperWidth,
            v: (event.clientY - bounds.top - top) / paperHeight,
        };
    }

    function startPull(event: PointerEvent<HTMLCanvasElement>) {
        if (event.button !== 0 || grip.current) return;
        const point = paperPoint(event);
        if (
            !point ||
            point.u < -0.045 ||
            point.u > 1.045 ||
            point.v < 0 ||
            point.v > 1.06
        )
            return;

        event.preventDefault();
        event.currentTarget.setPointerCapture(event.pointerId);
        grip.current = {
            pointerId: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            x: target.current.x,
            y: target.current.y,
        };
        anchor.current = {
            u: clamp(point.u, 0.02, 0.98),
            v: clamp(point.v, 0.16, 1),
        };
        target.current = { ...target.current, depth: 0.24 };
        setGrabbed(true);
        engine.current?.invalidate();
    }

    function movePull(event: PointerEvent<HTMLCanvasElement>) {
        const current = grip.current;
        const size = layout.current;
        if (current?.pointerId === event.pointerId && size) {
            const x = clamp(
                current.x +
                    ((event.clientX - current.startX) * 1.43) / size.paperWidth,
                -0.86,
                0.86,
            );
            const y = clamp(
                current.y +
                    ((event.clientY - current.startY) * 1.58) /
                        size.paperHeight,
                -0.84,
                0.57,
            );
            target.current = {
                x,
                y,
                depth: 0.3 + 0.53 * Math.min(1, Math.hypot(x, y)),
            };
            engine.current?.invalidate();
        } else if (event.pointerType === "mouse") {
            const point = paperPoint(event);
            setOverPaper(
                Boolean(
                    point &&
                    point.u >= -0.045 &&
                    point.u <= 1.045 &&
                    point.v >= 0 &&
                    point.v <= 1.06,
                ),
            );
        }
    }

    function release() {
        target.current = rest;
        grip.current = null;
        setGrabbed(false);
        engine.current?.invalidate();
    }

    function finishPull(event: PointerEvent<HTMLCanvasElement>) {
        if (grip.current?.pointerId === event.pointerId) release();
    }

    function moveByKey(event: KeyboardEvent<HTMLCanvasElement>) {
        if (!engine.current) return;
        if (event.key === "Escape" || event.key === "Home") {
            event.preventDefault();
            release();
            return;
        }

        const x =
            Number(event.key === "ArrowRight") -
            Number(event.key === "ArrowLeft");
        const y =
            Number(event.key === "ArrowDown") - Number(event.key === "ArrowUp");
        if (!x && !y) return;
        event.preventDefault();
        anchor.current = initialGrip;
        const previous = target.current;
        target.current = {
            x: clamp(previous.x + x * 0.14, -0.6, 0.6),
            y: clamp(previous.y + y * 0.14, -0.64, 0.45),
            depth: 0.48,
        };
        engine.current.invalidate();
    }

    return (
        <div className="cloth-poster" aria-label="Tideline Cloth Poster">
            {!ready && (
                <img
                    className="cloth-poster__fallback"
                    src={
                        fallback?.src === imageSrc ? fallback.painted : imageSrc
                    }
                    alt={imageAlt}
                />
            )}
            <canvas
                className="cloth-poster__canvas"
                ref={canvas}
                data-ready={ready || undefined}
                data-grabbed={grabbed || undefined}
                data-over-paper={overPaper || undefined}
                tabIndex={ready ? 0 : -1}
                aria-label={imageAlt}
                aria-describedby={hint}
                onPointerDown={startPull}
                onPointerMove={movePull}
                onPointerUp={finishPull}
                onPointerCancel={finishPull}
                onLostPointerCapture={finishPull}
                onPointerLeave={() => setOverPaper(false)}
                onBlur={release}
                onKeyDown={moveByKey}
            />
            <p className="cloth-poster__sr" id={hint}>
                Drag the poster or pull it with the arrow keys. Press Escape or
                Home to let it fall.
            </p>
        </div>
    );
}
