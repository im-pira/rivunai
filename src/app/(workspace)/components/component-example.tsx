import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import { ButtonStage, isFinalizedButton } from "./button-stage";

const examples: Record<string, ComponentType> = {
    "submit-button": dynamic(() => import("@/examples/submit-button")),
    "prismatic-glow-button": dynamic(
        () => import("@/examples/prismatic-glow-button"),
    ),
    "morphing-music-button": dynamic(
        () => import("@/examples/morphing-music-button"),
    ),

    "dust-delete-button": dynamic(
        () => import("@/examples/dust-delete-button"),
    ),
    "github-star-button": dynamic(
        () => import("@/examples/github-star-button"),
    ),
    "glow-button": dynamic(() => import("@/examples/glow-button")),
    "love-toggle": dynamic(() => import("@/examples/love-toggle")),
    "retro-skeuomo": dynamic(() => import("@/examples/retro-skeuomo")),
    "pixel-button": dynamic(() => import("@/examples/pixel-button")),
    "nft-card": dynamic(() => import("@/examples/nft-card")),
    "profile-card": dynamic(() => import("@/examples/profile-card")),
    "camera-control-panel": dynamic(
        () => import("@/examples/camera-control-panel"),
    ),
    "copy-component": dynamic(() => import("@/examples/copy-component")),
    "location-tracking": dynamic(() => import("@/examples/location-tracking")),
    "wallet-holder": dynamic(() => import("@/examples/wallet-holder")),
    knob: dynamic(() => import("@/examples/knob")),
    "github-heatmap": dynamic(() => import("@/examples/github-heatmap")),
    keyboard: dynamic(() => import("@/examples/keyboard")),
    "delete-button": dynamic(() => import("@/examples/delete-button")),
    "switch-button": dynamic(() => import("@/examples/switch-button")),
};

export function ComponentExample({ name }: { name: string }) {
    const Example = examples[name];

    if (!Example) throw new Error(`Missing component example: ${name}`);

    return isFinalizedButton(name) ? (
        <ButtonStage name={name}>
            <Example />
        </ButtonStage>
    ) : (
        <Example />
    );
}
