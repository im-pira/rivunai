"use client";

import { useState, type ReactNode } from "react";
import GithubHeatmapExample from "@/examples/github-heatmap";
import {
    heatmapDefaultPalette,
    heatmapPaletteNames,
} from "@/registry/github-heatmap/heatmap-palettes";
import { ComponentPreview } from "./component-preview";
import styles from "./detail.module.css";

const replaySteps = [
    { selector: "button[aria-pressed]:nth-of-type(2)", delay: 150 },
];

export function GithubHeatmapPreview({
    name,
    code,
}: {
    name: string;
    code: ReactNode;
}) {
    const [palette, setPalette] = useState<
        (typeof heatmapPaletteNames)[number]
    >(heatmapDefaultPalette);
    const [resetCount, setResetCount] = useState(0);

    return (
        <ComponentPreview
            name={name}
            code={code}
            replaySteps={replaySteps}
            onReset={() => {
                setPalette(heatmapDefaultPalette);
                setResetCount((count) => count + 1);
            }}
            customization={
                <label>
                    Initial palette
                    <select
                        className={styles.customizeInput}
                        value={palette}
                        onChange={(event) => {
                            const next = heatmapPaletteNames.find(
                                (name) => name === event.target.value,
                            );
                            if (next) setPalette(next);
                        }}
                    >
                        {heatmapPaletteNames.map((name) => (
                            <option key={name} value={name}>
                                {name}
                            </option>
                        ))}
                    </select>
                </label>
            }
        >
            <GithubHeatmapExample
                key={`${resetCount}-${palette}`}
                defaultPalette={palette}
            />
        </ComponentPreview>
    );
}
