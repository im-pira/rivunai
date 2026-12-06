"use client";

import { useState, type ReactNode } from "react";
import ProfileCardExample from "@/examples/profile-card";
import { profileDefaults } from "@/registry/profile-card/profile-defaults";
import { ComponentPreview } from "./component-preview";
import styles from "./detail.module.css";

const replaySteps = [
    { selector: "button[data-demo-hover]", delay: 100, pressDuration: 850 },
];

export function ProfileCardPreview({
    name,
    code,
}: {
    name: string;
    code: ReactNode;
}) {
    const [settings, setSettings] = useState(profileDefaults);

    return (
        <ComponentPreview
            name={name}
            code={code}
            replaySteps={replaySteps}
            onReset={() => setSettings(profileDefaults)}
            customization={
                <>
                    <label>
                        Profile handle
                        <input
                            className={styles.customizeInput}
                            type="text"
                            maxLength={32}
                            value={settings.handle}
                            onChange={(event) =>
                                setSettings({
                                    ...settings,
                                    handle: event.target.value,
                                })
                            }
                        />
                    </label>
                    <div className={styles.initialState}>
                        <span>Presence</span>
                        <button
                            type="button"
                            role="switch"
                            aria-label="Online presence"
                            aria-checked={settings.online}
                            onClick={() =>
                                setSettings({
                                    ...settings,
                                    online: !settings.online,
                                })
                            }
                        >
                            <span aria-hidden="true" />
                            {settings.online ? "Online" : "Offline"}
                        </button>
                    </div>
                </>
            }
        >
            <div className="grid min-h-full [--profile-height-scale:calc((100dvh_-_22px)/470px)] [--profile-width-reference:520px]">
                <ProfileCardExample {...settings} />
            </div>
        </ComponentPreview>
    );
}
