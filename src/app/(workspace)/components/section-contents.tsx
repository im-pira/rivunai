"use client";

import styles from "../workspace.module.css";
import { useEffect, useRef, useState } from "react";

export function SectionContents({
    sections,
}: {
    sections: { id: string; title: string }[];
}) {
    const nav = useRef<HTMLElement>(null);
    const beam = useRef<HTMLUListElement>(null);
    const [active, setActive] = useState<string | undefined>(sections[0]?.id);

    useEffect(() => {
        const main = nav.current?.closest("aside")?.previousElementSibling;
        const list = beam.current;
        if (!main || !list) return;
        const elements = sections
            .map(({ id }) => document.getElementById(id))
            .filter((element) => element !== null);

        function update() {
            if (!main) return;
            const top = main.getBoundingClientRect().top + 40;
            const current = elements.findLast(
                (element) => element.getBoundingClientRect().top <= top,
            );
            const bottom =
                main.scrollTop > 0 &&
                main.scrollHeight - main.clientHeight - main.scrollTop < 2;
            const section = bottom ? elements.at(-1) : (current ?? elements[0]);
            setActive(section?.id);

            const link = Array.from(list?.querySelectorAll("a") ?? []).find(
                (anchor) => anchor.hash === `#${section?.id}`,
            );
            if (link && list) {
                const bounds = link.getBoundingClientRect();
                const center =
                    bounds.top -
                    list.getBoundingClientRect().top +
                    bounds.height / 2;
                list.style.setProperty("--contents-indicator", `${center}px`);
            }
        }

        const resize = new ResizeObserver(update);
        resize.observe(main);
        resize.observe(list);
        elements.forEach((element) => resize.observe(element));
        main.addEventListener("scroll", update, { passive: true });
        update();
        return () => {
            resize.disconnect();
            main.removeEventListener("scroll", update);
        };
    }, [sections]);

    return (
        <nav aria-label="On this page" ref={nav}>
            <p>On this page</p>
            <ul className={styles.contentsBeam} ref={beam}>
                {sections.map(({ id, title }) => (
                    <li key={id}>
                        <a
                            href={`#${id}`}
                            aria-current={
                                active === id ? "location" : undefined
                            }
                        >
                            {title}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
