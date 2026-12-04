"use client";

import { useState } from "react";
import { ComponentPreview, type Preview } from "./component-preview";

const previews = [
    {
        scene: "layers",
        name: "Cascade Stack",
        options: ["Stow", "Fan", "Spread"],
        height: "tall",
    },
    {
        scene: "signal",
        name: "Signal Fader",
        options: ["Low", "Mid", "High"],
        height: "short",
    },
    {
        scene: "aperture",
        name: "Aperture Switch",
        options: ["Narrow", "Prime", "Wide"],
        height: "medium",
    },
    {
        scene: "shutter",
        name: "Shutter Panel",
        options: ["Close", "Tilt", "Open"],
        height: "tall",
    },
    {
        scene: "glide",
        name: "Glide Rail",
        options: ["Left", "Center", "Right"],
        height: "short",
    },
    {
        scene: "dial",
        name: "Bearing Dial",
        options: ["West", "North", "East"],
        height: "medium",
    },
    { scene: "knob", name: "Knob", height: "medium" },
    { scene: "wallet", name: "Wallet Holder", height: "tall" },
    { scene: "profile", name: "Profile Card", height: "medium" },
    { scene: "camera", name: "Camera Control Panel", height: "tall" },
    { scene: "delete", name: "Delete Button", height: "short" },
    { scene: "nft", name: "NFT Card", height: "tall" },
    { scene: "switch", name: "Switch Button", height: "short" },
    { scene: "heatmap", name: "GitHub Heatmap", height: "medium" },
    { scene: "keyboard", name: "Keyboard", height: "medium" },
    { scene: "pixel", name: "Pixel Button", height: "short" },
    { scene: "location", name: "Location Tracking", height: "medium" },
    { scene: "copy", name: "Copy Component", height: "short" },
] satisfies Preview[];

export function ComponentShowcase() {
    const [autoplay, setAutoplay] = useState(true);

    return (
        <section
            aria-labelledby="showcase-heading"
            className="mx-auto w-full max-w-[90rem] px-5 pt-12 pb-20 sm:px-8 sm:pt-16 lg:px-12"
        >
            <div className="mb-8 grid gap-5 sm:mb-10 lg:grid-cols-[minmax(0,1fr)_minmax(15rem,19rem)] lg:items-end lg:gap-10">
                <div>
                    <p className="mb-3 text-[10px] font-medium tracking-[0.18em] text-muted-foreground">
                        THE COLLECTION
                    </p>
                    <h2
                        id="showcase-heading"
                        className="max-w-2xl text-heading-compact font-medium text-balance"
                    >
                        Every interaction, thoughtfully crafted.
                    </h2>
                </div>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-3 lg:flex-col lg:items-start">
                    <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
                        Explore interactive components designed to make your
                        interfaces feel alive.
                    </p>
                    <button
                        type="button"
                        className="inline-flex min-h-8 items-center gap-1.5 rounded-control border border-border px-2.5 text-xs text-muted-foreground hover:border-muted-foreground/40 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring motion-reduce:hidden"
                        onClick={() => setAutoplay(!autoplay)}
                    >
                        <svg
                            aria-hidden="true"
                            className="size-3.5"
                            viewBox="0 0 16 16"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            {autoplay ? (
                                <path d="M6 4v8m4-8v8" />
                            ) : (
                                <path d="m6 4 6 4-6 4z" />
                            )}
                        </svg>
                        {autoplay ? "Pause previews" : "Play previews"}
                    </button>
                </div>
            </div>
            <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 lg:gap-5">
                {previews.map((preview, index) => (
                    <ComponentPreview
                        key={preview.scene}
                        preview={preview}
                        index={index}
                        autoplay={autoplay}
                    />
                ))}
            </div>
        </section>
    );
}
