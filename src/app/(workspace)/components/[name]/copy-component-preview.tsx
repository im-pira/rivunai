"use client";

import { useState, type ReactNode } from "react";
import CopyComponentExample from "@/examples/copy-component";
import { copyComponentDefaults } from "@/registry/copy-component/copy-component-defaults";
import { AccentPicker } from "./accent-picker";
import { ComponentPreview } from "./component-preview";
import styles from "./detail.module.css";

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
                        Button label
                        <input
                            type="text"
                            className={styles.customizeInput}
                            value={settings.label}
                            maxLength={24}
                            onChange={(event) =>
                                setSettings({
                                    ...settings,
                                    label: event.target.value,
                                })
                            }
                        />
                    </label>
                    <label>
                        Confirmation label
                        <input
                            type="text"
                            className={styles.customizeInput}
                            value={settings.copiedLabel}
                            maxLength={24}
                            onChange={(event) =>
                                setSettings({
                                    ...settings,
                                    copiedLabel: event.target.value,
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
