"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import CameraControlPanelExample from "@/examples/camera-control-panel";
import { cameraDefaults } from "@/registry/camera-control-panel/camera-defaults";
import { ComponentPreview } from "./component-preview";
import styles from "./detail.module.css";

const replaySteps = [
    { selector: 'button[aria-label="Shutter"]', delay: 100 },
    { selector: 'button[aria-label="Shutter"]', delay: 1350 },
    { selector: 'button[aria-label^="Switch camera mode"]', delay: 2400 },
    { selector: 'button[aria-label="Exposure lock"]', delay: 3150 },
    { selector: 'button[aria-label="Open camera preview"]', delay: 3800 },
    { selector: 'button[aria-label="Close camera preview"]', delay: 4850 },
];

export function CameraControlPanelPreview({
    name,
    code,
}: {
    name: string;
    code: ReactNode;
}) {
    const [lensValue, setLensValue] = useState(cameraDefaults.lensValue);
    const [running, setRunning] = useState(cameraDefaults.running);

    return (
        <ComponentPreview
            name={name}
            code={code}
            replaySteps={replaySteps}
            onReset={() => {
                setLensValue(cameraDefaults.lensValue);
                setRunning(cameraDefaults.running);
            }}
            customization={
                <>
                    <label>
                        Lens dial <output>{lensValue}</output>
                        <input
                            type="range"
                            min={0}
                            max={100}
                            step={5}
                            value={lensValue}
                            style={
                                {
                                    "--range-fill": `${lensValue}%`,
                                } as CSSProperties
                            }
                            onChange={(event) =>
                                setLensValue(event.target.valueAsNumber)
                            }
                        />
                    </label>
                    <div className={styles.initialState}>
                        <span>Exposure meter</span>
                        <button
                            type="button"
                            role="switch"
                            aria-label="Exposure meter animation"
                            aria-checked={running}
                            onClick={() => setRunning((value) => !value)}
                        >
                            <span aria-hidden="true" />
                            {running ? "On" : "Off"}
                        </button>
                    </div>
                </>
            }
        >
            <div className="grid min-h-full [--camera-preview-max-scale:0.92]">
                <CameraControlPanelExample
                    lensValue={lensValue}
                    onLensChange={setLensValue}
                    running={running}
                />
            </div>
        </ComponentPreview>
    );
}
