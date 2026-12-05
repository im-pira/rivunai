"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import KeyboardExample from "@/examples/keyboard";
import { keyboardDefaults } from "@/registry/keyboard/keyboard-defaults";
import { ComponentPreview } from "./component-preview";

const replaySteps = [
    { selector: "button:nth-of-type(2)", delay: 100, pressDuration: 130 },
    { selector: "button:nth-of-type(3)", delay: 280, pressDuration: 130 },
];

export function KeyboardPreview({
    name,
    code,
}: {
    name: string;
    code: ReactNode;
}) {
    const [settings, setSettings] = useState(keyboardDefaults);
    return (
        <ComponentPreview
            name={name}
            code={code}
            replaySteps={replaySteps}
            onReset={() => setSettings(keyboardDefaults)}
            customization={
                <>
                    <label>
                        Key sounds
                        <input
                            type="checkbox"
                            checked={settings.soundEnabled}
                            onChange={(event) =>
                                setSettings({
                                    ...settings,
                                    soundEnabled: event.target.checked,
                                })
                            }
                        />
                    </label>
                    <label>
                        Volume{" "}
                        <output>{Math.round(settings.volume * 100)}%</output>
                        <input
                            type="range"
                            min={0}
                            max={0.2}
                            step={0.01}
                            value={settings.volume}
                            style={
                                {
                                    "--range-fill": `${settings.volume * 500}%`,
                                } as CSSProperties
                            }
                            onChange={(event) =>
                                setSettings({
                                    ...settings,
                                    volume: event.target.valueAsNumber,
                                })
                            }
                        />
                    </label>
                </>
            }
        >
            <KeyboardExample {...settings} />
        </ComponentPreview>
    );
}
