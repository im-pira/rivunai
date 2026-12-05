"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import LocationTrackingExample from "@/examples/location-tracking";
import {
    defaultPinColor,
    mapZoom,
} from "@/registry/location-tracking/location";
import { ComponentPreview } from "./component-preview";
import { AccentPicker } from "./accent-picker";
import styles from "./detail.module.css";

const replaySteps = [
    { selector: 'button[aria-label="Toggle attachments"]', delay: 100 },
    { selector: "button[data-demo-location]", delay: 350 },
    { selector: 'button[aria-label="Expand map"]', delay: 1250 },
    { selector: "button[data-confirm-location]", delay: 2400 },
    { selector: 'button[aria-label="Send message"]', delay: 3250 },
];

export function LocationTrackingPreview({
    name,
    code,
}: {
    name: string;
    code: ReactNode;
}) {
    const [zoom, setZoom] = useState(mapZoom.min);
    const [pinColor, setPinColor] = useState(defaultPinColor);

    return (
        <ComponentPreview
            name={name}
            code={code}
            replaySteps={replaySteps}
            onReset={() => {
                setZoom(mapZoom.min);
                setPinColor(defaultPinColor);
            }}
            customization={
                <>
                    <label>
                        Map zoom <output>{zoom}×</output>
                        <input
                            type="range"
                            min={mapZoom.min}
                            max={mapZoom.max}
                            step={mapZoom.step}
                            value={zoom}
                            style={
                                {
                                    "--range-fill": `${((zoom - mapZoom.min) / (mapZoom.max - mapZoom.min)) * 100}%`,
                                } as CSSProperties
                            }
                            onChange={(event) =>
                                setZoom(event.target.valueAsNumber)
                            }
                        />
                    </label>
                    <AccentPicker
                        label="Location pin color"
                        value={pinColor}
                        onChange={setPinColor}
                    />
                </>
            }
        >
            <div className={styles.locationPreview}>
                <LocationTrackingExample
                    zoom={zoom}
                    onZoomChange={setZoom}
                    pinColor={pinColor}
                />
            </div>
        </ComponentPreview>
    );
}
