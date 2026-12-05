"use client";

import { useEffect, useRef, useState } from "react";

export function SectionContents({
    sections,
}: {
    sections: { id: string; title: string }[];
}) {
    const nav = useRef<HTMLElement>(null);
    const [active, setActive] = useState<string | undefined>(sections[0]?.id);

    useEffect(() => {
        const main = nav.current?.closest("aside")?.previousElementSibling;
        if (!main) return;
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
            setActive(
                (bottom ? elements.at(-1) : (current ?? elements[0]))?.id,
            );
        }

        const resize = new ResizeObserver(update);
        resize.observe(main);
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
            <ul>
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
