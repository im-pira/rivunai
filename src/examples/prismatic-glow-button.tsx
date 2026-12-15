"use client";

import { useState } from "react";
import PrismaticGlowButton from "@/registry/prismatic-glow-button/prismatic-glow-button";

export default function PrismaticGlowButtonExample({
    label,
    disabled,
}: {
    label?: string;
    disabled?: boolean;
}) {
    const [active, setActive] = useState(false);
    return (
        <PrismaticGlowButton
            label={label}
            disabled={disabled}
            active={active}
            onClick={() => setActive((current) => !current)}
        />
    );
}
