"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import PixelButtonExample from "@/examples/pixel-button";
import { pixelDefaults } from "@/registry/pixel-button/pixel-defaults";
import { ComponentPreview } from "./component-preview";
import styles from "./detail.module.css";

const minDuration = 600;
const maxDuration = 3000;
const replaySteps = [{ selector: "[data-pixel-button]", delay: 100 }];

export function PixelButtonPreview({
    name,
    code,
}: {
    name: string;
    code: ReactNode;
}) {
    const [settings, setSettings] = useState(pixelDefaults);

    return (
        <ComponentPreview
            name={name}
            code={code}
            replaySteps={replaySteps}
            onReset={() => setSettings(pixelDefaults)}
            customization={
                <>
                    <label>
                        Button label
                        <input
                            className={styles.customizeInput}
                            type="text"
                            maxLength={30}
                            value={settings.label}
                            onChange={(event) =>
                                setSettings({
                                    ...settings,
                                    label: event.target.value,
                                })
                            }
                        />
                    </label>
                    <label>
                        Wave duration <output>{settings.waveDuration}ms</output>
                        <input
                            type="range"
                            min={minDuration}
                            max={maxDuration}
                            step={20}
                            value={settings.waveDuration}
                            style={
                                {
                                    "--range-fill": `${((settings.waveDuration - minDuration) / (maxDuration - minDuration)) * 100}%`,
                                } as CSSProperties
                            }
                            onChange={(event) =>
                                setSettings({
                                    ...settings,
                                    waveDuration: event.target.valueAsNumber,
                                })
                            }
                        />
                    </label>
                </>
            }
        >
            <PixelButtonExample {...settings} />
        </ComponentPreview>
    );
}
