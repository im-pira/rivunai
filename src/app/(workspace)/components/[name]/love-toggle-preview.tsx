"use client";
import type { ReactNode } from "react";
import LoveToggleExample from "@/examples/love-toggle";
import { ComponentPreview } from "./component-preview";
const replaySteps = [
    { selector: "button", delay: 100 },
    { selector: "button", delay: 900 },
];
export function LoveTogglePreview({
    name,
    code,
}: {
    name: string;
    code: ReactNode;
}) {
    return (
        <ComponentPreview name={name} code={code} replaySteps={replaySteps}>
            <LoveToggleExample />
        </ComponentPreview>
    );
}
