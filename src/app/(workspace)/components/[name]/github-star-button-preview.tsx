"use client";
import { useState, type ReactNode, type CSSProperties } from "react";
import GitHubStarButtonExample from "@/examples/github-star-button";
import { ComponentPreview } from "./component-preview";
const replaySteps = [
    { selector: "[data-github-star-button]", delay: 100, pointer: "enter" },
    { selector: "button", delay: 800 },
    { selector: "button", delay: 1900 },
    { selector: "[data-github-star-button]", delay: 2600, pointer: "leave" },
] as const;
export function GitHubStarButtonPreview({
    name,
    code,
}: {
    name: string;
    code: ReactNode;
}) {
    // 24px is half the 48px button height, which is the default pill shape.
    const [radius, setRadius] = useState(24);
    return (
        <ComponentPreview
            name={name}
            code={code}
            replaySteps={replaySteps}
            onReset={() => setRadius(24)}
            customization={
                <label>
                    Corner radius<output>{radius}px</output>
                    <input
                        type="range"
                        min={0}
                        max={24}
                        step={1}
                        value={radius}
                        onChange={(event) =>
                            setRadius(event.target.valueAsNumber)
                        }
                        style={
                            {
                                "--range-fill": (radius / 24) * 100 + "%",
                            } as CSSProperties
                        }
                    />
                </label>
            }
        >
            <GitHubStarButtonExample radius={radius} />
        </ComponentPreview>
    );
}
