"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import GithubHeatmapExample from "@/examples/github-heatmap";
import { heatmapDefaultRadius } from "@/registry/github-heatmap/heatmap-defaults";
import { ComponentPreview } from "./component-preview";

const maxRadius = 6;
const replaySteps = [
    { selector: "button[data-heatmap-year]:nth-of-type(2)", delay: 150 },
];

export function GithubHeatmapPreview({
    name,
    code,
}: {
    name: string;
    code: ReactNode;
}) {
    const [radius, setRadius] = useState(heatmapDefaultRadius);

    return (
        <ComponentPreview
            name={name}
            code={code}
            replaySteps={replaySteps}
            onReset={() => setRadius(heatmapDefaultRadius)}
            customization={
                <label>
                    Square corner radius <output>{radius}px</output>
                    <input
                        type="range"
                        min={0}
                        max={maxRadius}
                        step={0.5}
                        value={radius}
                        style={
                            {
                                "--range-fill": `${(radius * 100) / maxRadius}%`,
                            } as CSSProperties
                        }
                        onChange={(event) =>
                            setRadius(event.target.valueAsNumber)
                        }
                    />
                </label>
            }
        >
            <GithubHeatmapExample cellRadius={radius} />
        </ComponentPreview>
    );
}
