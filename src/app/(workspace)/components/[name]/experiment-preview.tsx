"use client";

import type { ReactNode } from "react";
import { ComponentExample } from "../component-example";
import { ComponentPreview } from "./component-preview";

const replaySteps: Record<string, { selector: string; delay: number }[]> = {
    "comparison-slider": [
        { selector: '[aria-label="Show Before image"]', delay: 150 },
        { selector: '[aria-label="Show After image"]', delay: 650 },
    ],
    "profile-popup": [
        { selector: '[aria-label="Open profile popup"]', delay: 150 },
        { selector: '[aria-label="Close profile popup"]', delay: 1100 },
    ],
    "search-box": [{ selector: '[aria-label="Toggle search"]', delay: 150 }],
    "hover-reveal-card": [
        { selector: ".hover-reveal-card__cover", delay: 150 },
    ],
    "photo-box": [{ selector: ".photo-box__sleeve", delay: 150 }],
    "tear-off-boarding-pass": [{ selector: ".tear-pass__stub", delay: 150 }],
};
const resetOnly: [] = [];

export function ExperimentPreview({
    name,
    code,
}: {
    name: string;
    code: ReactNode;
}) {
    return (
        <ComponentPreview
            name={name}
            code={code}
            replaySteps={replaySteps[name] ?? resetOnly}
        >
            <ComponentExample name={name} detail />
        </ComponentPreview>
    );
}
