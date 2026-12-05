"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import KnobExample from "@/examples/knob";
import { knobDefaults } from "@/registry/knob/knob-defaults";
import { ComponentPreview } from "./component-preview";

const replaySteps: [] = [];

export function KnobPreview({ name, code }: { name: string; code: ReactNode }) {
    const [settings, setSettings] = useState(knobDefaults);
    return (
        <ComponentPreview
            name={name}
            code={code}
            replaySteps={replaySteps}
            onReset={() => setSettings(knobDefaults)}
            customization={
                <>
                    <label>
                        Rotate dial
                        <input
                            type="checkbox"
                            checked={settings.running}
                            onChange={(event) =>
                                setSettings({
                                    ...settings,
                                    running: event.target.checked,
                                })
                            }
                        />
                    </label>
                    <label>
                        Rotation step <output>{settings.rotationStep}°</output>
                        <input
                            type="range"
                            min={0.05}
                            max={1.5}
                            step={0.05}
                            value={settings.rotationStep}
                            style={
                                {
                                    "--range-fill": `${((settings.rotationStep - 0.05) * 100) / 1.45}%`,
                                } as CSSProperties
                            }
                            onChange={(event) =>
                                setSettings({
                                    ...settings,
                                    rotationStep: event.target.valueAsNumber,
                                })
                            }
                        />
                    </label>
                </>
            }
        >
            <KnobExample {...settings} />
        </ComponentPreview>
    );
}
