"use client";

import { ComponentPreview, type Preview } from "./component-preview";
import styles from "./component-showcase.module.css";

const previews = [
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
    { scene: "retro-skeuomo", name: "Retro Skeuomo", height: "short" },
] satisfies Preview[];

export function ComponentShowcase() {
    return (
        <section
            aria-labelledby="showcase-heading"
            className="mx-auto w-full max-w-[86rem] px-5 pt-10 pb-16 sm:px-8 sm:pt-12 lg:px-12"
        >
            <div className="mb-6 grid gap-4 sm:mb-8 lg:grid-cols-[minmax(0,1fr)_minmax(15rem,19rem)] lg:items-end lg:gap-8">
                <div>
                    <p className="mb-2 text-[10px] font-medium tracking-[0.18em] text-muted-foreground">
                        THE COLLECTION
                    </p>
                    <h2
                        id="showcase-heading"
                        className={`${styles.heading} max-w-2xl font-medium text-balance`}
                    >
                        Every interaction, thoughtfully crafted.
                    </h2>
                </div>
                <p className="max-w-xs text-[13px] leading-relaxed text-muted-foreground">
                    Explore interactive components designed to make your
                    interfaces feel alive.
                </p>
            </div>
            <div className="columns-1 gap-3 sm:columns-2 sm:gap-4 lg:columns-3">
                {previews.map((preview, index) => (
                    <ComponentPreview
                        key={preview.scene}
                        preview={preview}
                        index={index}
                    />
                ))}
            </div>
        </section>
    );
}
