"use client";
import { useState, type ReactNode } from "react";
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
    const [checked, setChecked] = useState(true);
    const [reset, setReset] = useState(0);

    return (
        <ComponentPreview
            name={name}
            code={code}
            replaySteps={replaySteps}
            onReset={() => {
                setChecked(true);
                setReset((value) => value + 1);
            }}
            customization={
                <>
                    <label>
                        Initially liked
                        <input
                            type="checkbox"
                            checked={checked}
                            onChange={(event) =>
                                setChecked(event.target.checked)
                            }
                        />
                    </label>
                </>
            }
        >
            <LoveToggleExample
                defaultChecked={checked}
                key={`${checked}-${reset}`}
            />
        </ComponentPreview>
    );
}
