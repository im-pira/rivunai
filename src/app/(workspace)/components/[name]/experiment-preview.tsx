"use client";

import type { ReactNode } from "react";
import { ComponentExample } from "../component-example";
import { ComponentPreview } from "./component-preview";

const replaySteps: Record<string, { selector: string; delay: number }[]> = {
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
