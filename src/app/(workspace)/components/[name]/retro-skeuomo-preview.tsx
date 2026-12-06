"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import RetroSkeuomoExample from "@/examples/retro-skeuomo";
import { retroDefaults } from "@/registry/retro-skeuomo/retro-defaults";
import { ComponentPreview } from "./component-preview";

const minBrightness = 50;
const maxBrightness = 150;
const replaySteps = ["Next", "Next", "Previous", "Previous"].flatMap(
    (direction, index) => {
        const selector = `button[aria-label="${direction} track"]`;
        const delay = 100 + index * 750;
        return [
            { selector, delay, pressDuration: 140 },
            { selector, delay: delay + 110 },
        ];
    },
);

export function RetroSkeuomoPreview({
    name,
    code,
}: {
    name: string;
    code: ReactNode;
}) {
    const [settings, setSettings] = useState(retroDefaults);
    const brightness = Math.round(settings.displayBrightness * 100);
    const volume = Math.round(settings.volume * 100);

    return (
        <ComponentPreview
            name={name}
            code={code}
            replaySteps={replaySteps}
            onReset={() => setSettings(retroDefaults)}
            customization={
                <>
                    <label>
                        Playback volume <output>{volume}%</output>
                        <input
                            type="range"
                            min={0}
                            max={100}
                            value={volume}
                            style={
                                {
                                    "--range-fill": `${volume}%`,
                                } as CSSProperties
                            }
                            onChange={(event) =>
                                setSettings({
                                    ...settings,
                                    volume: event.target.valueAsNumber / 100,
                                })
                            }
                        />
                    </label>
                    <label>
                        Display brightness <output>{brightness}%</output>
                        <input
                            type="range"
                            min={minBrightness}
                            max={maxBrightness}
                            value={brightness}
                            style={
                                {
                                    "--range-fill": `${((brightness - minBrightness) / (maxBrightness - minBrightness)) * 100}%`,
                                } as CSSProperties
                            }
                            onChange={(event) =>
                                setSettings({
                                    ...settings,
                                    displayBrightness:
                                        event.target.valueAsNumber / 100,
                                })
                            }
                        />
                    </label>
                </>
            }
        >
            <RetroSkeuomoExample {...settings} />
        </ComponentPreview>
    );
}
