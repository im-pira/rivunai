import dynamic from "next/dynamic";
import type { ComponentType } from "react";

const examples: Record<string, ComponentType> = {
    "copy-component": dynamic(() => import("@/examples/copy-component")),
    knob: dynamic(() => import("@/examples/knob")),
    keyboard: dynamic(() => import("@/examples/keyboard")),
    "delete-button": dynamic(() => import("@/examples/delete-button")),
    "switch-button": dynamic(() => import("@/examples/switch-button")),
};

export function ComponentExample({ name }: { name: string }) {
    const Example = examples[name];

    if (!Example) throw new Error(`Missing component example: ${name}`);

    return <Example />;
}
