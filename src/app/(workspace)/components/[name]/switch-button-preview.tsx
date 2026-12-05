"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import SwitchButtonExample from "@/examples/switch-button";
import { switchButtonDefaults } from "@/registry/switch-button/switch-button-defaults";
import { ComponentPreview } from "./component-preview";
import styles from "./detail.module.css";

const replaySteps = [{ selector: 'button[role="switch"]', delay: 100 }];
const minDuration = 150;
const maxDuration = 1200;

export function SwitchButtonPreview({
    name,
    code,
}: {
    name: string;
    code: ReactNode;
}) {
    const [settings, setSettings] = useState(switchButtonDefaults);
    const [resetCount, setResetCount] = useState(0);

    return (
        <ComponentPreview
            name={name}
            code={code}
            replaySteps={replaySteps}
            onReset={() => {
                setSettings(switchButtonDefaults);
                setResetCount((count) => count + 1);
            }}
            customization={
                <>
                    <div className={styles.initialState}>
                        <span>Initial state</span>
                        <button
                            type="button"
                            role="switch"
                            aria-label="Initial state"
                            aria-checked={settings.defaultChecked}
                            onClick={() =>
                                setSettings({
                                    ...settings,
                                    defaultChecked: !settings.defaultChecked,
                                })
                            }
                        >
                            <span aria-hidden="true" />
                            {settings.defaultChecked ? "On" : "Off"}
                        </button>
                    </div>
                    <label>
                        Transition duration{" "}
                        <output>{settings.transitionDuration}ms</output>
                        <input
                            type="range"
                            min={minDuration}
                            max={maxDuration}
                            step={50}
                            value={settings.transitionDuration}
                            style={
                                {
                                    "--range-fill": `${(100 * (settings.transitionDuration - minDuration)) / (maxDuration - minDuration)}%`,
                                } as CSSProperties
                            }
                            onChange={(event) =>
                                setSettings({
                                    ...settings,
                                    transitionDuration:
                                        event.target.valueAsNumber,
                                })
                            }
                        />
                    </label>
                </>
            }
        >
            <SwitchButtonExample
                key={`${resetCount}-${settings.defaultChecked}`}
                {...settings}
            />
        </ComponentPreview>
    );
}
