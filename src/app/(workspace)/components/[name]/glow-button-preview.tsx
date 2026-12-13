"use client";
import { useState, type ReactNode, type CSSProperties } from "react";
import GlowButtonExample from "@/examples/glow-button";
import { ComponentPreview } from "./component-preview";
const replaySteps = [{ selector: "button", delay: 100, pressDuration: 2400 }];
export function GlowButtonPreview({
    name,
    code,
}: {
    name: string;
    code: ReactNode;
}) {
    const [animationDurationMs, setAnimationDurationMs] = useState(2400);
    const [glowIntensity, setGlowIntensity] = useState(0.85);
    const [disabled, setDisabled] = useState(false);
    return (
        <ComponentPreview
            name={name}
            code={code}
            replaySteps={replaySteps}
            onReset={() => {
                setAnimationDurationMs(2400);
                setGlowIntensity(0.85);
                setDisabled(false);
            }}
            customization={
                <>
                    <label>
                        Orbit duration<output>{animationDurationMs}ms</output>
                        <input
                            type="range"
                            min={500}
                            max={5000}
                            step={100}
                            value={animationDurationMs}
                            onChange={(event) =>
                                setAnimationDurationMs(
                                    event.target.valueAsNumber,
                                )
                            }
                            style={
                                {
                                    "--range-fill":
                                        ((animationDurationMs - 500) /
                                            (5000 - 500)) *
                                            100 +
                                        "%",
                                } as CSSProperties
                            }
                        />
                    </label>
                    <label>
                        Glow intensity<output>{glowIntensity}</output>
                        <input
                            type="range"
                            min={0}
                            max={1}
                            step={0.05}
                            value={glowIntensity}
                            onChange={(event) =>
                                setGlowIntensity(event.target.valueAsNumber)
                            }
                            style={
                                {
                                    "--range-fill":
                                        ((glowIntensity - 0) / (1 - 0)) * 100 +
                                        "%",
                                } as CSSProperties
                            }
                        />
                    </label>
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
                </>
            }
        >
            <GlowButtonExample
                animationDurationMs={animationDurationMs}
                glowIntensity={glowIntensity}
                disabled={disabled}
            />
        </ComponentPreview>
    );
}
