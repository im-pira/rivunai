import { deleteButtonDefaults } from "@/registry/delete-button/delete-button-defaults";
import type { DeleteButtonProps } from "@/registry/delete-button/delete-button";
import { switchButtonDefaults } from "@/registry/switch-button/switch-button-defaults";
import type { SwitchButtonProps } from "@/registry/switch-button/switch-button";

type PropNote = {
    type: string;
    defaultValue?: string | number | boolean;
    description: string;
};

const deleteButtonProps = {
    accentColor: {
        type: "string",
        defaultValue: deleteButtonDefaults.accentColor,
        description: "Color of the confirm icon and success check.",
    },
    borderRadius: {
        type: "number",
        defaultValue: deleteButtonDefaults.borderRadius,
        description: "Outer control corner radius in pixels.",
    },
    successDuration: {
        type: "number",
        defaultValue: deleteButtonDefaults.successDuration,
        description: "Time the success check stays visible, in milliseconds.",
    },
    onConfirm: {
        type: "() => void",
        defaultValue: undefined,
        description:
            "Called when the user confirms. Provide your own deletion logic.",
    },
} satisfies Record<keyof DeleteButtonProps, PropNote>;

const switchButtonProps = {
    defaultChecked: {
        type: "boolean",
        defaultValue: switchButtonDefaults.defaultChecked,
        description: "Initial checked state when the switch mounts.",
    },
    transitionDuration: {
        type: "number",
        defaultValue: switchButtonDefaults.transitionDuration,
        description: "Thumb travel duration in milliseconds.",
    },
    onCheckedChange: {
        type: "(checked: boolean) => void",
        description: "Called with the new checked state after toggling.",
    },
} satisfies Record<keyof SwitchButtonProps, PropNote>;

export const componentNotes: Record<
    string,
    {
        useCases: string[];
        props: Record<string, PropNote>;
    }
> = {
    "delete-button": {
        useCases: [
            "Confirm removal of an item in a list without opening a separate dialog.",
            "Offer an explicit cancel action beside a compact destructive control.",
        ],
        props: deleteButtonProps,
    },
    "switch-button": {
        useCases: [
            "Toggle a preference with a clear on/off state.",
            "Use a tactile control in a hardware-inspired interface.",
        ],
        props: switchButtonProps,
    },
};
