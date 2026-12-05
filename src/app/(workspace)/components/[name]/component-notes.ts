import { deleteButtonDefaults } from "@/registry/delete-button/delete-button-defaults";
import type { DeleteButtonProps } from "@/registry/delete-button/delete-button";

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
} satisfies Record<
    keyof DeleteButtonProps,
    {
        type: string;
        defaultValue?: string | number;
        description: string;
    }
>;

export const componentNotes: Record<
    string,
    {
        useCases: string[];
        props: Record<
            string,
            {
                type: string;
                defaultValue?: string | number;
                description: string;
            }
        >;
    }
> = {
    "delete-button": {
        useCases: [
            "Confirm removal of an item in a list without opening a separate dialog.",
            "Offer an explicit cancel action beside a compact destructive control.",
        ],
        props: deleteButtonProps,
    },
};
