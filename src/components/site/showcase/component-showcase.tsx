"use client";

import { ComponentPreview, type Preview } from "./component-preview";
import styles from "./component-showcase.module.css";

// Group the portrait and landscape previews so the columns need only small
// height adjustments to share a baseline.
const columns = [
    [
        { scene: "knob", name: "Knob", height: 255 },
        { scene: "copy", name: "Copy Component", height: 140 },
        { scene: "wallet", name: "Wallet Holder", height: 315 },
        { scene: "retro-skeuomo", name: "Retro Skeuomo", height: 190 },
    ],
    [
        { scene: "nft", name: "NFT Card", height: 248 },
        { scene: "profile", name: "Profile Card", height: 285 },
        { scene: "delete", name: "Delete Button", height: 160 },
        { scene: "switch", name: "Switch Button", height: 206 },
    ],
    [
        { scene: "keyboard", name: "Keyboard", height: 185 },
        { scene: "location", name: "Location Tracking", height: 305 },
        { scene: "camera", name: "Camera Control Panel", height: 236 },
        { scene: "heatmap", name: "GitHub Heatmap", height: 185 },
    ],
] satisfies Preview[][];

export function ComponentShowcase() {
    return (
        <section
            aria-labelledby="showcase-heading"
            className="mx-auto w-full max-w-[86rem] px-5 py-[var(--landing-section-gap)] sm:px-8 lg:px-12"
        >
            <div className="mb-6 grid gap-4 sm:mb-8 lg:grid-cols-[minmax(0,1fr)_minmax(15rem,19rem)] lg:items-end lg:gap-8">
                <div>
                    <p className="mb-2 text-[10px] font-medium tracking-[0.18em] text-muted-foreground">
                        THE COLLECTION
                    </p>
                    <h2
                        id="showcase-heading"
                        className={`${styles.heading} max-w-2xl scroll-mt-28 font-medium text-balance`}
                    >
                        Every interaction, thoughtfully crafted.
                    </h2>
                </div>
                <p className="max-w-xs text-[13px] leading-relaxed text-muted-foreground">
                    Explore interactive components designed to make your
                    interfaces feel alive.
                </p>
            </div>
            <div
                id="component-previews"
                className={`${styles.masonry} scroll-mt-28`}
            >
                {columns.map((column, columnIndex) => (
                    <div className={styles.column} key={column[0].scene}>
                        {column.map((preview, index) => (
                            <ComponentPreview
                                key={preview.scene}
                                preview={preview}
                                index={index * columns.length + columnIndex}
                            />
                        ))}
                    </div>
                ))}
            </div>
        </section>
    );
}
