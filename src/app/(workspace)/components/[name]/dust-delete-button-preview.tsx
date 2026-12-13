"use client";
import { useState, type ReactNode, type CSSProperties } from "react";
import DustDeleteButtonExample from "@/examples/dust-delete-button";
import { ComponentPreview } from "./component-preview";
const replaySteps = [{ selector: "button", delay: 100, holdKey: true }];
export function DustDeleteButtonPreview({
    name,
    code,
}: {
    name: string;
    code: ReactNode;
}) {
    const [radius, setRadius] = useState(9);
    const [holdDurationMs, setHoldDurationMs] = useState(1100);
    return (
        <ComponentPreview
            name={name}
            code={code}
            replaySteps={replaySteps}
            onReset={() => {
                setRadius(9);
                setHoldDurationMs(1100);
            }}
            customization={
                <>
                    <label>
                        Corner radius<output>{radius}px</output>
                        <input
                            type="range"
                            min={0}
                            max={20}
                            step={1}
                            value={radius}
                            onChange={(event) =>
                                setRadius(event.target.valueAsNumber)
                            }
                            style={
                                {
                                    "--range-fill":
                                        ((radius - 0) / (20 - 0)) * 100 + "%",
                                } as CSSProperties
                            }
                        />
                    </label>
                    <label>
                        Hold duration<output>{holdDurationMs}ms</output>
                        <input
                            type="range"
                            min={300}
                            max={3000}
                            step={100}
                            value={holdDurationMs}
                            onChange={(event) =>
                                setHoldDurationMs(event.target.valueAsNumber)
                            }
                            style={
                                {
                                    "--range-fill":
                                        ((holdDurationMs - 300) /
                                            (3000 - 300)) *
                                            100 +
                                        "%",
                                } as CSSProperties
                            }
                        />
                    </label>
                </>
            }
        >
            <DustDeleteButtonExample
                radius={radius}
                holdDurationMs={holdDurationMs}
            />
        </ComponentPreview>
    );
}
