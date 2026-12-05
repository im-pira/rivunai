"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import styles from "../workspace.module.css";

type Stop = { id: string; scroll: number; center: number };

function interpolate(
    value: number,
    stops: Stop[],
    from: "scroll" | "center",
    to: "scroll" | "center",
) {
    const first = stops[0];
    if (!first) return 0;
    if (value <= first[from]) return first[to];

    for (let index = 1; index < stops.length; index++) {
        const end = stops[index];
        if (value > end[from]) continue;

        const start = stops[index - 1];
        const progress = (value - start[from]) / (end[from] - start[from]);
        return start[to] + (end[to] - start[to]) * progress;
    }

    return stops.at(-1)?.[to] ?? first[to];
}

export function SectionContents({
    sections,
}: {
    sections: { id: string; title: string }[];
}) {
    const nav = useRef<HTMLElement>(null);
    const beam = useRef<HTMLUListElement>(null);
    const goToSection = useRef<(id: string) => void>(null);
    const scrub = useRef<(y: number) => void>(null);
    const [active, setActive] = useState<string | undefined>(sections[0]?.id);

    useEffect(() => {
        const main = nav.current?.closest("aside")?.previousElementSibling;
        const list = beam.current;
        if (!(main instanceof HTMLElement) || !list) return;

        const sectionsWithLinks = sections.flatMap(({ id }, index) => {
            const section = document.getElementById(id);
            const link = list.querySelectorAll("a")[index];
            return section && link ? [{ id, section, link }] : [];
        });
        let stops: Stop[] = [];
        let frame = 0;
        let target = 0;

        function stopScrubbing() {
            cancelAnimationFrame(frame);
            frame = 0;
        }

        function measure() {
            if (!main || !list) return;
            stopScrubbing();
            const mainTop = main.getBoundingClientRect().top;
            const listTop = list.getBoundingClientRect().top;
            const maxScroll = Math.max(
                0,
                main.scrollHeight - main.clientHeight,
            );
            const tailStart = Math.max(0, maxScroll - main.clientHeight);
            const points = sectionsWithLinks.map(({ id, section, link }) => {
                const inset =
                    parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
                const linkBox = link.getBoundingClientRect();
                return {
                    id,
                    scroll:
                        section.getBoundingClientRect().top -
                        mainTop +
                        main.scrollTop -
                        inset,
                    center: linkBox.top - listTop + linkBox.height / 2,
                };
            });

            // Near the bottom, advance the reading position through the content
            // that cannot scroll all the way to the top of the pane.
            const last = Math.max(maxScroll, points.at(-1)?.scroll ?? 0);
            stops = points.map((point, index) => ({
                ...point,
                scroll:
                    index === 0
                        ? 0
                        : point.scroll <= tailStart
                          ? point.scroll
                          : tailStart +
                            ((point.scroll - tailStart) *
                                (maxScroll - tailStart)) /
                                (last - tailStart),
            }));
            update();
        }

        function update() {
            if (!main || !list) return;
            const current = stops.findLast(
                ({ scroll }) => scroll <= main.scrollTop + 0.5,
            );
            setActive(current?.id);
            list.style.setProperty(
                "--contents-indicator",
                `${interpolate(main.scrollTop, stops, "scroll", "center")}px`,
            );
        }

        goToSection.current = (id) => {
            stopScrubbing();
            const stop = stops.find((entry) => entry.id === id);
            if (stop) main.scrollTop = Math.ceil(stop.scroll);
        };

        function scrollFrame(lastTime: number, now: number) {
            if (!main) return;
            const rest = target - main.scrollTop;
            if (Math.abs(rest) < 2) {
                main.scrollTop = target;
                frame = 0;
                return;
            }

            const progress = 1 - Math.exp(-(now - lastTime) / 105);
            const step =
                Math.sign(rest) * Math.max(1, Math.abs(rest) * progress);
            main.scrollTop += step;
            frame = requestAnimationFrame((next) => scrollFrame(now, next));
        }

        scrub.current = (y) => {
            target = Math.round(
                interpolate(
                    y - list.getBoundingClientRect().top,
                    stops,
                    "center",
                    "scroll",
                ),
            );
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                main.scrollTop = target;
                return;
            }
            if (!frame) {
                const start = performance.now();
                frame = requestAnimationFrame((now) => scrollFrame(start, now));
            }
        };

        const followHash = () =>
            goToSection.current?.(window.location.hash.slice(1));
        const resize = new ResizeObserver(measure);
        resize.observe(main);
        resize.observe(list);
        sectionsWithLinks.forEach(({ section }) => resize.observe(section));
        main.addEventListener("scroll", update, { passive: true });
        main.addEventListener("wheel", stopScrubbing, { passive: true });
        window.addEventListener("popstate", followHash);
        measure();
        followHash();

        return () => {
            stopScrubbing();
            resize.disconnect();
            main.removeEventListener("scroll", update);
            main.removeEventListener("wheel", stopScrubbing);
            window.removeEventListener("popstate", followHash);
            goToSection.current = null;
            scrub.current = null;
        };
    }, [sections]);

    function startScrubbing(event: PointerEvent<HTMLSpanElement>) {
        if (!event.isPrimary || event.button !== 0) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        scrub.current?.(event.clientY);
    }

    return (
        <nav
            aria-label="On this page"
            className={styles.trackedContents}
            ref={nav}
        >
            <p>On this page</p>
            <ul className={styles.contentsBeam} ref={beam}>
                <li aria-hidden="true" className={styles.contentsRail}>
                    <span
                        onPointerDown={startScrubbing}
                        onPointerMove={(event) => {
                            if (
                                event.currentTarget.hasPointerCapture(
                                    event.pointerId,
                                )
                            ) {
                                scrub.current?.(event.clientY);
                            }
                        }}
                    />
                </li>
                {sections.map(({ id, title }) => (
                    <li key={id}>
                        <a
                            href={`#${id}`}
                            aria-current={
                                active === id ? "location" : undefined
                            }
                            onClick={(event) => {
                                if (
                                    event.metaKey ||
                                    event.ctrlKey ||
                                    event.altKey ||
                                    event.shiftKey ||
                                    !goToSection.current
                                )
                                    return;
                                event.preventDefault();
                                if (window.location.hash !== `#${id}`)
                                    window.history.pushState(
                                        null,
                                        "",
                                        `#${id}`,
                                    );
                                goToSection.current(id);
                            }}
                        >
                            {title}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
