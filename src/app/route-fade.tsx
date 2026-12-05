"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";

export function RouteFade() {
    const pathname = usePathname();
    const previous = useRef(pathname);

    useLayoutEffect(() => {
        const from = previous.current;
        previous.current = pathname;

        const betweenPages =
            (from === "/" && pathname === "/components") ||
            (from === "/components" && pathname === "/");

        if (
            !betweenPages ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
            return;
        }

        const animation = document
            .querySelector("[data-route-fade]")
            ?.animate([{ opacity: 0.84 }, { opacity: 1 }], {
                duration: 175,
                easing: "ease-out",
            });

        return () => animation?.cancel();
    }, [pathname]);

    return null;
}
