"use client";

import type { ReactNode } from "react";
import CameraControlPanelExample from "@/examples/camera-control-panel";
import { ComponentPreview } from "./component-preview";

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
    return (
        <ComponentPreview name={name} code={code} replaySteps={replaySteps}>
            <div className="grid min-h-full [--camera-preview-max-scale:0.65]">
                <CameraControlPanelExample />
            </div>
        </ComponentPreview>
    );
}
