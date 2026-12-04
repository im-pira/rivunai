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
            <div className="mb-7 flex flex-wrap items-end justify-between gap-3 sm:mb-10">
                <h2 id="showcase-heading" className="text-heading">
                    Components in motion
                </h2>
                <button
                    type="button"
                    aria-pressed={!autoplay}
                    className="min-h-9 rounded-control px-2 text-xs text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-focus-ring motion-reduce:hidden"
                    onClick={() => setAutoplay(!autoplay)}
                >
                    {autoplay ? "Pause previews" : "Play previews"}
                </button>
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
