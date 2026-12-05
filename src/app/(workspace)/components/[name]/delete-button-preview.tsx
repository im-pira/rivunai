"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import DeleteButtonExample from "@/examples/delete-button";
import { deleteButtonDefaults } from "@/registry/delete-button/delete-button-defaults";
import { AccentPicker } from "./accent-picker";
import { ComponentPreview } from "./component-preview";

const replaySteps = [
    { selector: 'button[aria-label="Open delete confirmation"]', delay: 100 },
    { selector: 'button[aria-label="Confirm deletion"]', delay: 820 },
];

export function DeleteButtonPreview({
    name,
    code,
}: {
    name: string;
    code: ReactNode;
}) {
    const [settings, setSettings] = useState(deleteButtonDefaults);

    return (
        <ComponentPreview
            name={name}
            code={code}
            replaySteps={replaySteps}
            onReset={() => setSettings(deleteButtonDefaults)}
            customization={
                <>
                    <AccentPicker
                        value={settings.accentColor}
                        onChange={(accentColor) =>
                            setSettings({
                                ...settings,
                                accentColor,
                            })
                        }
                    />
                    <label>
                        Corner radius <output>{settings.borderRadius}px</output>
                        <input
                            type="range"
                            min={0}
                            max={28}
                            value={settings.borderRadius}
                            style={
                                {
                                    "--range-fill": `${(settings.borderRadius / 28) * 100}%`,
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
                        Success duration{" "}
                        <output>{settings.successDuration}ms</output>
                        <input
                            type="range"
                            min={500}
                            max={3000}
                            step={100}
                            value={settings.successDuration}
                            style={
                                {
                                    "--range-fill": `${(settings.successDuration - 500) / 25}%`,
                                } as CSSProperties
                            }
                            onChange={(event) =>
                                setSettings({
                                    ...settings,
                                    successDuration: event.target.valueAsNumber,
                                })
                            }
                        />
                    </label>
                </>
            }
        >
            <DeleteButtonExample {...settings} />
        </ComponentPreview>
    );
}
