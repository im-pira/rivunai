"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import CopyComponentExample from "@/examples/copy-component";
import { copyComponentDefaults } from "@/registry/copy-component/copy-component-defaults";
import { AccentPicker } from "./accent-picker";
import { ComponentPreview } from "./component-preview";

const maxRadius = 22;
const minDuration = 500;
const maxDuration = 3000;

const replaySteps = [{ selector: "button", delay: 100 }];

export function CopyComponentPreview({
    name,
    code,
}: {
    name: string;
    code: ReactNode;
}) {
    const [settings, setSettings] = useState(copyComponentDefaults);

    return (
        <ComponentPreview
            name={name}
            code={code}
            replaySteps={replaySteps}
            onReset={() => setSettings(copyComponentDefaults)}
            customization={
                <>
                    <label>
                        Corner radius <output>{settings.borderRadius}px</output>
                        <input
                            type="range"
                            min={0}
                            max={maxRadius}
                            value={settings.borderRadius}
                            style={
                                {
                                    "--range-fill": `${(settings.borderRadius / maxRadius) * 100}%`,
                                } as CSSProperties
                            }
                            onChange={(event) =>
                                setSettings({
                                    ...settings,
                                    borderRadius: event.target.valueAsNumber,
                                })
                            }
                        />
                    </label>
                    <label>
                        Confirmation duration{" "}
                        <output>{settings.resetAfter}ms</output>
                        <input
                            type="range"
                            min={minDuration}
                            max={maxDuration}
                            step={100}
                            value={settings.resetAfter}
                            style={
                                {
                                    "--range-fill": `${((settings.resetAfter - minDuration) / (maxDuration - minDuration)) * 100}%`,
                                } as CSSProperties
                            }
                            onChange={(event) =>
                                setSettings({
                                    ...settings,
                                    resetAfter: event.target.valueAsNumber,
                                })
                            }
                        />
                    </label>
                    <AccentPicker
                        value={settings.successColor}
                        onChange={(successColor) =>
                            setSettings({ ...settings, successColor })
                        }
                    />
                </>
            }
        >
            <CopyComponentExample {...settings} />
        </ComponentPreview>
    );
}
