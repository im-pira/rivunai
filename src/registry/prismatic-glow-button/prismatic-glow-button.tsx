"use client";

import type { ComponentPropsWithRef, ReactNode } from "react";

import { PrismaticLight } from "./prismatic-light";
import "./prismatic-glow-button.css";

export type PrismaticGlowButtonProps = Omit<
    ComponentPropsWithRef<"button">,
    "children"
> & {
    /** Accessible name for the icon-only button. */
    label?: string;
    icon?: ReactNode;
    /** Controlled pressed state for a toggle button. */
    active?: boolean;
};

export default function PrismaticGlowButton({
    label = "Home",
    icon = <span className="prismatic-button__home" />,
    className = "",
    type = "button",
    disabled = false,
    active,
    onClick,
    ...props
}: PrismaticGlowButtonProps) {
    const pressed = active ?? props["aria-pressed"];

    return (
        <button
            {...props}
            type={type}
            disabled={disabled}
            aria-label={props["aria-label"] ?? label}
            aria-pressed={pressed}
            data-active={
                pressed === true || pressed === "true" ? "" : undefined
            }
            onClick={onClick}
            className={`prismatic-button ${className}`.trim()}
        >
            <span className="prismatic-button__bezel" aria-hidden="true">
                <PrismaticLight paused={disabled} />
                <span className="prismatic-button__lens">
                    <span className="prismatic-button__icon">{icon}</span>
                </span>
            </span>
        </button>
    );
}
