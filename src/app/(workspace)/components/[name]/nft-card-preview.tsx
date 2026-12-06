"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import NFTCardExample from "@/examples/nft-card";
import { nftDefaults } from "@/registry/nft-card/nft-defaults";
import { ComponentPreview } from "./component-preview";

const maxTilt = 14;
const minRevealDuration = 150;
const maxRevealDuration = 1500;
const replaySteps = [
    {
        selector: "[data-demo-nft-art]",
        delay: 100,
        pressDuration: maxRevealDuration + 500,
    },
];

export function NFTCardPreview({
    name,
    code,
}: {
    name: string;
    code: ReactNode;
}) {
    const [settings, setSettings] = useState(nftDefaults);

    return (
        <ComponentPreview
            name={name}
            code={code}
            replaySteps={replaySteps}
            onReset={() => setSettings(nftDefaults)}
            customization={
                <>
                    <label>
                        Tilt intensity{" "}
                        <output>{settings.tiltIntensity}°</output>
                        <input
                            type="range"
                            min={0}
                            max={maxTilt}
                            step={1}
                            value={settings.tiltIntensity}
                            style={
                                {
                                    "--range-fill": `${(settings.tiltIntensity / maxTilt) * 100}%`,
                                } as CSSProperties
                            }
                            onChange={(event) =>
                                setSettings({
                                    ...settings,
                                    tiltIntensity: event.target.valueAsNumber,
                                })
                            }
                        />
                    </label>
                    <label>
                        Artwork reveal duration{" "}
                        <output>{settings.revealDuration}ms</output>
                        <input
                            type="range"
                            min={minRevealDuration}
                            max={maxRevealDuration}
                            step={50}
                            value={settings.revealDuration}
                            style={
                                {
                                    "--range-fill": `${((settings.revealDuration - minRevealDuration) / (maxRevealDuration - minRevealDuration)) * 100}%`,
                                } as CSSProperties
                            }
                            onChange={(event) =>
                                setSettings({
                                    ...settings,
                                    revealDuration: event.target.valueAsNumber,
                                })
                            }
                        />
                    </label>
                </>
            }
        >
            <NFTCardExample {...settings} />
        </ComponentPreview>
    );
}
