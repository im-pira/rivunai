"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import LocationTrackingExample from "@/examples/location-tracking";
import { CENTER } from "@/registry/location-tracking/location";
import { ComponentPreview } from "./component-preview";
import styles from "./detail.module.css";

const replaySteps = [
    { selector: 'button[aria-label="Toggle attachments"]', delay: 100 },
    { selector: "button[data-demo-location]", delay: 350 },
    { selector: 'button[aria-label="Expand map"]', delay: 750 },
];

export function LocationTrackingPreview({
    name,
    code,
}: {
    name: string;
    code: ReactNode;
}) {
    const [message, setMessage] = useState("");
    const [x, setX] = useState(CENTER.x);
    const [reset, setReset] = useState(0);

    return (
        <ComponentPreview
            name={name}
            code={code}
            replaySteps={replaySteps}
            onReset={() => {
                setMessage("");
                setX(CENTER.x);
                setReset((count) => count + 1);
            }}
            customization={
                <>
                    <label>
                        Initial message
                        <input
                            type="text"
                            className={styles.customizeInput}
                            value={message}
                            maxLength={100}
                            onChange={(event) => setMessage(event.target.value)}
                        />
                    </label>
                    <label>
                        Initial map X <output>{x}</output>
                        <input
                            type="range"
                            min={0}
                            max={720}
                            step={10}
                            value={x}
                            style={
                                {
                                    "--range-fill": `${(x * 100) / 720}%`,
                                } as CSSProperties
                            }
                            onChange={(event) =>
                                setX(event.target.valueAsNumber)
                            }
                        />
                    </label>
                </>
            }
        >
            <LocationTrackingExample
                key={`${reset}-${message}-${x}`}
                initialMessage={message}
                initialPoint={{ x, y: CENTER.y }}
            />
        </ComponentPreview>
    );
}
