"use client";

import { useState, type ReactNode } from "react";
import PrismaticGlowButtonExample from "@/examples/prismatic-glow-button";
import MorphingMusicButton from "@/registry/morphing-music-button/morphing-music-button";
import SubmitButton from "@/registry/submit-button/submit-button";
import { ButtonStage, type FinalizedButton } from "../button-stage";
import styles from "../button-stage.module.css";
import { ComponentPreview } from "./component-preview";

const settings = {
    "submit-button": {
        label: "Submit",
        replay: [{ selector: ".submit-button", delay: 100 }],
    },
    "prismatic-glow-button": {
        label: "Home",
        replay: [
            { selector: ".prismatic-button", delay: 100, pressDuration: 180 },
            { selector: ".prismatic-button", delay: 300 },
        ],
    },
    "morphing-music-button": {
        label: "Create",
        replay: [{ selector: ".morph-music__orb", delay: 100 }],
    },
};

export function ButtonPreview({
    name,
    code,
}: {
    name: FinalizedButton;
    code: ReactNode;
}) {
    const defaults = settings[name];
    const [label, setLabel] = useState(defaults.label);
    const [disabled, setDisabled] = useState(false);
    const [revision, setRevision] = useState(0);
    const text = label.trim() || defaults.label;

    return (
        <ComponentPreview
            name={name}
            code={code}
            replaySteps={settings[name].replay}
            onReset={() => {
                setLabel(defaults.label);
                setDisabled(false);
                setRevision((current) => current + 1);
            }}
            customization={
                <>
                    <label>
                        Label
                        <input
                            className={styles.labelInput}
                            value={label}
                            maxLength={16}
                            onChange={(event) => setLabel(event.target.value)}
                        />
                    </label>
                    {name === "prismatic-glow-button" && (
                        <label>
                            Disabled
                            <input
                                type="checkbox"
                                checked={disabled}
                                onChange={(event) =>
                                    setDisabled(event.target.checked)
                                }
                            />
                        </label>
                    )}
                </>
            }
        >
            <ButtonStage name={name} key={revision}>
                {name === "submit-button" ? (
                    <SubmitButton label={text} />
                ) : name === "prismatic-glow-button" ? (
                    <PrismaticGlowButtonExample
                        label={text}
                        disabled={disabled}
                    />
                ) : (
                    <MorphingMusicButton label={text} />
                )}
            </ButtonStage>
        </ComponentPreview>
    );
}
