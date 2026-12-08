"use client";

import { useEffect, useState, type ComponentProps } from "react";
import { MakingTag } from "./making-tag";

const noticeDuration = 2000;

/** A button for a feature that is not ready: clicking it says so. */
export function UnreadyAction({
    wrapperClassName,
    ...props
}: ComponentProps<"button"> & { wrapperClassName: string }) {
    const [clicks, setClicks] = useState(0);

    useEffect(() => {
        if (!clicks) return;
        const timer = setTimeout(() => setClicks(0), noticeDuration);
        return () => clearTimeout(timer);
    }, [clicks]);

    return (
        <span className={`relative ${wrapperClassName}`}>
            <button
                {...props}
                type="button"
                onClick={() => setClicks((count) => count + 1)}
            />
            <span
                role="status"
                className="pointer-events-none absolute top-full right-0 mt-2"
            >
                {clicks > 0 && (
                    <span className="flex rounded-full bg-background">
                        <MakingTag />
                    </span>
                )}
            </span>
        </span>
    );
}
