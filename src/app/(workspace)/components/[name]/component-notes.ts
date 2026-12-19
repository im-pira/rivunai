import type { LoveToggleProps } from "@/registry/love-toggle/love-toggle";
import type { GlowButtonProps } from "@/registry/glow-button/glow-button";
import type { GitHubStarButtonProps } from "@/registry/github-star-button/github-star-button";
import type { DustDeleteButtonProps } from "@/registry/dust-delete-button/dust-delete-button";
import { retroDefaults } from "@/registry/retro-skeuomo/retro-defaults";
import type { RetroSkeuomoProps } from "@/registry/retro-skeuomo/retro-skeuomo";
import { pixelDefaults } from "@/registry/pixel-button/pixel-defaults";
import type { PixelButtonProps } from "@/registry/pixel-button/pixel-button";
import { nftDefaults } from "@/registry/nft-card/nft-defaults";
import type { NFTCardProps } from "@/registry/nft-card/nft-card";
import { profileDefaults } from "@/registry/profile-card/profile-defaults";
import type { ProfileCardProps } from "@/registry/profile-card/profile-card";
import { cameraDefaults } from "@/registry/camera-control-panel/camera-defaults";
import type { CameraControlPanelProps } from "@/registry/camera-control-panel/camera-control-panel";
import { walletDefaults } from "@/registry/wallet-holder/wallet-defaults";
import type { WalletHolderProps } from "@/registry/wallet-holder/wallet-holder";
import {
    CENTER,
    defaultPinColor,
    mapZoom,
} from "@/registry/location-tracking/location";
import type { LocationTrackingProps } from "@/registry/location-tracking/location-tracking";
import { heatmapDefaultPalette } from "@/registry/github-heatmap/heatmap-palettes";
import { heatmapDefaultRadius } from "@/registry/github-heatmap/heatmap-defaults";
import type { GithubHeatmapProps } from "@/registry/github-heatmap/github-heatmap";
import { knobDefaults } from "@/registry/knob/knob-defaults";
import type { KnobProps } from "@/registry/knob/knob";
import { keyboardDefaults } from "@/registry/keyboard/keyboard-defaults";
import type { KeyboardProps } from "@/registry/keyboard/keyboard";
import { copyComponentDefaults } from "@/registry/copy-component/copy-component-defaults";
import type { CopyComponentProps } from "@/registry/copy-component/copy-component";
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

const copyComponentProps = {
    text: {
        type: "string",
        defaultValue: "Current page URL",
        description: "Text written to the clipboard.",
    },
    label: {
        type: "string",
        defaultValue: copyComponentDefaults.label,
        description: "Button label before copying.",
    },
    copiedLabel: {
        type: "string",
        defaultValue: copyComponentDefaults.copiedLabel,
        description: "Confirmation label.",
    },
    borderRadius: {
        type: "number",
        defaultValue: copyComponentDefaults.borderRadius,
        description: "Button corner radius in pixels.",
    },
    resetAfter: {
        type: "number",
        defaultValue: copyComponentDefaults.resetAfter,
        description: "Milliseconds to show feedback after the chain animation.",
    },
    successColor: {
        type: "string",
        defaultValue: copyComponentDefaults.successColor,
        description: "Confirmation foreground color.",
    },
} satisfies Record<keyof CopyComponentProps, PropNote>;

const keyboardProps = {
    soundEnabled: {
        type: "boolean",
        defaultValue: keyboardDefaults.soundEnabled,
        description: "Play a synthesized sound when a key is pressed.",
    },
    volume: {
        type: "number",
        defaultValue: keyboardDefaults.volume,
        description: "Web Audio gain on a scale from 0 to 1.",
    },
} satisfies Record<keyof KeyboardProps, PropNote>;

const knobProps = {
    running: {
        type: "boolean",
        defaultValue: knobDefaults.running,
        description: "Run or pause the rotation.",
    },
    rotationStep: {
        type: "number",
        defaultValue: knobDefaults.rotationStep,
        description: "Degrees rotated per animation frame.",
    },
} satisfies Record<keyof KnobProps, PropNote>;

const heatmapProps = {
    datasets: {
        type: "readonly HeatmapDataset[]",
        description:
            "Required. Activity sources with labels, links, units, and year-indexed counts by ISO date.",
    },
    defaultPalette: {
        type: "keyof typeof heatmapPalettes",
        defaultValue: heatmapDefaultPalette,
        description: "Initial activity color palette.",
    },
    cellRadius: {
        type: "number",
        defaultValue: heatmapDefaultRadius,
        description: "Corner radius in pixels, capped at half the square size.",
    },
} satisfies Record<keyof GithubHeatmapProps, PropNote>;

const locationProps = {
    initialMessage: {
        type: "string",
        defaultValue: '""',
        description: "Text initially shown in the composer.",
    },
    initialPoint: {
        type: "Point",
        defaultValue: `{ x: ${CENTER.x}, y: ${CENTER.y} }`,
        description: "Initial point in the schematic map coordinate space.",
    },
    zoom: {
        type: "number",
        defaultValue: mapZoom.min,
        description: "Controlled map magnification, from 1× to 2.5×.",
    },
    pinColor: {
        type: "string",
        defaultValue: defaultPinColor,
        description: "Color of the location pin and map marker.",
    },
    onZoomChange: {
        type: "(zoom: number) => void",
        description: "Receives zoom changes from the map picker controls.",
    },
    onSend: {
        type: "(draft: LocationDraft) => void",
        description:
            "Receives the message, attachment mode, map point, and optional expiration timestamp.",
    },
} satisfies Record<keyof LocationTrackingProps, PropNote>;

const walletProps = {
    balance: {
        type: "number",
        defaultValue: walletDefaults.balance,
        description: "Balance displayed in whole US dollars.",
    },
    animationDuration: {
        type: "number",
        defaultValue: walletDefaults.animationDuration,
        description: "Duration of each card slide, in milliseconds.",
    },
} satisfies Record<keyof WalletHolderProps, PropNote>;

const cameraProps = {
    running: {
        type: "boolean",
        defaultValue: cameraDefaults.running,
        description: "Plays or pauses the exposure meter.",
    },
    lensValue: {
        type: "number",
        defaultValue: cameraDefaults.lensValue,
        description: "Controlled lens dial reading from 0 to 100.",
    },
    onLensChange: {
        type: "(value: number) => void",
        description: "Receives the new reading when the lens dial is adjusted.",
    },
} satisfies Record<keyof CameraControlPanelProps, PropNote>;

const profileProps = {
    handle: {
        type: "string",
        defaultValue: profileDefaults.handle,
        description: "Account handle displayed below the portrait.",
    },
    online: {
        type: "boolean",
        defaultValue: profileDefaults.online,
        description:
            "Shows the green presence dot when online and a neutral dot when offline.",
    },
    portraitSrc: {
        type: "string",
        defaultValue: "Embedded sample portrait",
        description: "Image URL used for the portrait and avatar.",
    },
    onAddMember: {
        type: "() => void",
        description: "Runs when Add member is activated.",
    },
} satisfies Record<keyof ProfileCardProps, PropNote>;

const nftProps = {
    marketValue: {
        type: "number",
        defaultValue: nftDefaults.marketValue,
        description: "Displayed market value in ETH.",
    },
    ownership: {
        type: "number",
        defaultValue: nftDefaults.ownership,
        description:
            "Primary ownership percentage from 0 to 100. The remaining share is calculated automatically.",
    },
    tiltIntensity: {
        type: "number",
        defaultValue: nftDefaults.tiltIntensity,
        description:
            "Total tilt range in degrees across each axis. Zero disables the tilt.",
    },
    revealDuration: {
        type: "number",
        defaultValue: nftDefaults.revealDuration,
        description:
            "Duration of the artwork overlay transition in milliseconds.",
    },
    artworkSrc: {
        type: "string",
        defaultValue: "Embedded sample artwork",
        description: "Image URL for the collectible portrait.",
    },
    onViewAsset: {
        type: "() => void",
        description: "Runs when View asset is activated.",
    },
} satisfies Record<keyof NFTCardProps, PropNote>;

const pixelProps = {
    label: {
        type: "string",
        defaultValue: pixelDefaults.label,
        description: "Text displayed on the button.",
    },
    color: {
        type: "string",
        defaultValue: pixelDefaults.color,
        description:
            "Base CSS color used to tint the button, pixel grid, and wave.",
    },
    waveDuration: {
        type: "number",
        defaultValue: pixelDefaults.waveDuration,
        description: "Duration of the pixel wave in milliseconds.",
    },
    onClick: {
        type: "() => void",
        description: "Runs when the button is activated.",
    },
} satisfies Record<keyof PixelButtonProps, PropNote>;

const retroProps = {
    volume: {
        type: "number",
        defaultValue: retroDefaults.volume,
        description: "Playback volume, from 0 (silent) to 1 (full volume).",
    },
    displayBrightness: {
        type: "number",
        defaultValue: retroDefaults.displayBrightness,
        description:
            "Display brightness multiplier. The original brightness is 1.",
    },
} satisfies Record<keyof RetroSkeuomoProps, PropNote>;

export const componentNotes: Record<
    string,
    {
        useCases: string[];
        props: Record<string, PropNote>;
    }
> = {
    "feature-card": {
        useCases: [
            "Showcase a collection. The original demo\u2019s call to action runs an action when onSelect is supplied.",
        ],
        props: {
            imageSrc: {
                type: "string",
                defaultValue: "Bundled photograph",
                description: "Feature image URL.",
            },
            imageAlt: {
                type: "string",
                defaultValue: "Fashion model",
                description: "Image alternative text.",
            },
            title: {
                type: "string",
                defaultValue: "Redefine Your Look",
                description: "Card heading.",
            },
            description: {
                type: "string",
                description: "Card description.",
            },
            onSelect: {
                type: "() => void",
                description: "Called when the user activates Know more.",
            },
        },
    },
    "comparison-slider": {
        useCases: [
            "Drag across the original image, select Before or After, or move the divider with the keyboard.",
        ],
        props: {
            imageSrc: {
                type: "string",
                defaultValue: "Bundled photograph",
                description: "Image shown in grayscale and color.",
            },
            imageAlt: {
                type: "string",
                defaultValue: "Crocheted flower bouquet",
                description: "Image alternative text.",
            },
            defaultPosition: {
                type: "number",
                defaultValue: 50,
                description: "Initial percentage of the grayscale image.",
            },
        },
    },
    "contact-highlight-card": {
        useCases: [
            "Highlight the name or email domain when the corresponding field is selected.",
        ],
        props: {
            name: {
                type: "string",
                defaultValue: "alex",
                description: "Local part of the displayed email address.",
            },
            domain: {
                type: "string",
                defaultValue: "mailify.co",
                description: "Domain of the displayed email address.",
            },
        },
    },
    "archive-folder-stack": {
        useCases: [
            "Inspect folder contents by hovering over, focusing, or tapping a tab.",
        ],
        props: {
            folders: {
                type: "Folder[]",
                defaultValue: "Seven sample folders",
                description:
                    "Folder IDs, labels, colors, and document previews.",
            },
        },
    },
    "profile-popup": {
        useCases: [
            "Open the profile cluster to reveal placeholders. The plus signs are decorative.",
        ],
        props: {
            defaultOpen: {
                type: "boolean",
                defaultValue: false,
                description: "Whether the cluster starts open.",
            },
        },
    },
    "search-box": {
        useCases: [
            "Expand the field and type a query. The theme toggle affects this component.",
        ],
        props: {
            defaultOpen: {
                type: "boolean",
                defaultValue: false,
                description: "Whether the search starts expanded.",
            },
            defaultDark: {
                type: "boolean",
                defaultValue: false,
                description: "Whether the control starts in dark mode.",
            },
        },
    },
    "hover-reveal-card": {
        useCases: [
            "Reveal details on hover or activation. The original frosted cover includes a menu action to pause its colors.",
        ],
        props: {
            cover: {
                type: "({ src: string } | { artwork: ReactNode }) & { alt: string }",
                defaultValue: "Frosted cubes",
                description:
                    "Image or custom React artwork with an accessible description.",
            },
            title: {
                type: "string",
                defaultValue: "Experiment Library",
                description: "Details heading.",
            },
            titleTo: {
                type: "string",
                description: "Optional link URL for the title.",
            },
            measurements: {
                type: "readonly { label: string; value: string }[]",
                description: "Measurements displayed under the heading.",
            },
            action: {
                type: "{ label: string; onSelect: () => void }",
                description: "Optional menu action.",
            },
            className: {
                type: "string",
                description: "Additional classes for the card.",
            },
        },
    },
    "photo-box": {
        useCases: [
            "Open the sleeve, choose a print, and dismiss the close-up with Escape.",
        ],
        props: {
            prints: {
                type: "readonly [PhotoPrint, PhotoPrint, PhotoPrint]",
                defaultValue: "Three original prints",
                description:
                    "Provide three image URLs, captions and descriptions.",
            },
        },
    },
    "perspective-card-stack": {
        useCases: [
            "Activate the stack to spread the cards or dismiss the open stack by clicking outside.",
        ],
        props: {
            cards: {
                type: "readonly [PerspectiveCard, PerspectiveCard, PerspectiveCard]",
                defaultValue: "Three original prints",
                description:
                    "Provide three cards with unique IDs, images and labels.",
            },
        },
    },
    "stamp-gallery": {
        useCases: [
            "Tilt a stamp with the pointer. Activate it to open its close-up, then press Escape to dismiss.",
        ],
        props: {
            stamps: {
                type: "readonly [Stamp, Stamp, Stamp]",
                defaultValue: "Three original stamps",
                description:
                    "Each stamp can provide an image and four directional lighting images.",
            },
        },
    },
    "tear-off-boarding-pass": {
        useCases: [
            "Pull the seat stub to the right, or activate it with Enter or Space. Remount to restore the pass.",
        ],
        props: {
            details: {
                type: "BoardingPassDetails",
                defaultValue: "LIS to TYO",
                description:
                    "Origin, destination, flight, gate, boarding time and seat.",
            },
        },
    },
    "refractive-card-carousel": {
        useCases: [
            "Use the arrow keys or swipe to move between cards. A flat fallback appears if WebGL is unavailable.",
        ],
        props: {
            cards: {
                type: "readonly CarouselCard[]",
                defaultValue: "Original card set",
                description: "Card artwork parameters.",
            },
            autoPlay: {
                type: "boolean",
                defaultValue: true,
                description: "Starts rotation when reduced motion is disabled.",
            },
            speed: {
                type: "number",
                defaultValue: 1,
                description: "Playback speed multiplier.",
            },
            distortion: {
                type: "number",
                defaultValue: 1,
                description: "Lens strength between 0 and 1.",
            },
            className: {
                type: "string",
                description: "Additional classes on the carousel.",
            },
            label: {
                type: "string",
                defaultValue: "Refractive card carousel",
                description: "Accessible label.",
            },
        },
    },
    "tideline-cloth-poster": {
        useCases: [
            "Pull the poster with the pointer or arrow keys. Escape releases it. Artwork can also display without WebGL.",
        ],
        props: {
            imageSrc: {
                type: "string",
                defaultValue: "Original Tideline poster",
                description:
                    "Image URL. Remote images need to allow cross-origin canvas access.",
            },
            imageAlt: {
                type: "string",
                description: "Alternative text for the image and canvas.",
            },
        },
    },
    "submit-button": {
        useCases: [
            "Show progress and confirmation when saving a form or sending a request.",
            "Pass onSubmit for async work. The loading animation runs for at least 2,450 ms. A rejected submission returns to idle and calls onSubmitError.",
            "For native forms, pass type=submit and use the form's onSubmit handler. The built-in sequence runs independently when the button has no onSubmit callback.",
        ],
        props: {
            label: {
                type: "string",
                defaultValue: "Submit",
                description: "Visible idle label and default accessible name.",
            },
            successLabel: {
                type: "string",
                defaultValue: "Success",
                description: "Visible success label and announcement.",
            },
            onSubmit: {
                type: "() => void | Promise<void>",
                description:
                    "Runs once per activation. Resolving starts the success sequence after the minimum loading time.",
            },
            onSubmitError: {
                type: "(error: unknown) => void",
                description:
                    "Receives a thrown error or rejected submission so the application can display feedback.",
            },
            type: {
                type: '"button" | "submit" | "reset"',
                defaultValue: "button",
                description:
                    "Native button type. Native button props and refs are forwarded.",
            },
        },
    },
    "prismatic-glow-button": {
        useCases: [
            "Highlight an icon-only navigation action or use active and onClick to build a toggle.",
            "Supply a meaningful label for a custom icon. The ring pauses while disabled, offscreen, or when reduced motion is enabled.",
        ],
        props: {
            label: {
                type: "string",
                defaultValue: "Home",
                description:
                    "Accessible name for the icon-only button. aria-label takes precedence.",
            },
            icon: {
                type: "ReactNode",
                defaultValue: "Home icon",
                description: "Content rendered inside the lens.",
            },
            active: {
                type: "boolean",
                description:
                    "Controlled pressed state. Omit for a regular action button.",
            },
            disabled: {
                type: "boolean",
                defaultValue: false,
                description: "Disables the native button and pauses the ring.",
            },
            onClick: {
                type: "MouseEventHandler<HTMLButtonElement>",
                description:
                    "Handles activation. Native button props and refs are forwarded.",
            },
        },
    },
    "morphing-music-button": {
        useCases: [
            "Embed a compact playlist that expands in place. Play starts on interaction, and closing the player pauses playback.",
            "Use the bundled Rivunai Lab tracks offline or pass your own audio and optional cover art. Press Escape to close the player and return focus to the trigger.",
        ],
        props: {
            label: {
                type: "string",
                defaultValue: "Create",
                description:
                    "Visible and accessible label on the closed trigger.",
            },
            playlist: {
                type: "readonly [MusicTrack, ...MusicTrack[]]",
                defaultValue: "Lantern Loop, Pebble Groove",
                description:
                    "Non-empty sequence of tracks with title, artist, audio URL, and optional artwork URL. Use URLs your app can play.",
            },
            volume: {
                type: "number",
                defaultValue: 1,
                description: "Playback volume between 0 and 1.",
            },
            className: {
                type: "string",
                description:
                    "Additional classes on the outer player container.",
            },
            style: {
                type: "CSSProperties",
                description: "Inline styles on the outer player container.",
            },
            onOpenChange: {
                type: "(open: boolean) => void",
                description: "Called when the player opens or closes.",
            },
        },
    },
    "love-toggle": {
        useCases: [
            "Mark a post as liked or save an item to a collection.",
            "Use onCheckedChange to sync the selection with your application.",
        ],
        props: {
            defaultChecked: {
                type: "boolean",
                defaultValue: true,
                description: "Initial pressed state.",
            },
            onCheckedChange: {
                type: "(checked: boolean) => void",
                defaultValue: undefined,
                description: "Called with the new state after each toggle.",
            },
        } satisfies Partial<Record<keyof LoveToggleProps, PropNote>>,
    },
    "glow-button": {
        useCases: [
            "Highlight a primary action on a dark surface.",
            "Pass native button props such as onClick, disabled, or type. The orbit runs on fine pointers with motion enabled.",
        ],
        props: {
            radius: {
                type: 'CSSProperties["borderRadius"]',
                defaultValue: "9999px",
                description: "Corner radius in pixels or a CSS length.",
            },
            animationDurationMs: {
                type: "number",
                defaultValue: 2400,
                description: "Time in milliseconds for one orbit.",
            },
            glowIntensity: {
                type: "number",
                defaultValue: 0.85,
                description: "Opacity of the blurred rim from 0 to 1.",
            },
            children: {
                type: "ReactNode",
                defaultValue: "Get started",
                description: "Content inside the button.",
            },
        } satisfies Partial<Record<keyof GlowButtonProps, PropNote>>,
    },
    "github-star-button": {
        useCases: [
            "Link to a repository from a header or hero with a compact, expanding pill.",
            "The star toggle is a local preview and never calls GitHub. Use onStarredChange to connect it to your own flow. It expands on hover or keyboard focus, and stays expanded on touch devices.",
        ],
        props: {
            repositoryUrl: {
                type: "string",
                defaultValue: undefined,
                description: "Required. Repository URL the GitHub link opens.",
            },
            radius: {
                type: 'CSSProperties["borderRadius"]',
                defaultValue: 9999,
                description: "Corner radius in pixels or a CSS length.",
            },
            defaultStarred: {
                type: "boolean",
                defaultValue: false,
                description: "Initial local star state.",
            },
            onStarredChange: {
                type: "(starred: boolean) => void",
                defaultValue: undefined,
                description: "Called with the new state after each toggle.",
            },
        } satisfies Partial<Record<keyof GitHubStarButtonProps, PropNote>>,
    },
    "dust-delete-button": {
        useCases: [
            "Hold with a pointer, Space, or Enter to confirm. Release early or press Escape to cancel.",
            "Return a promise from onDelete to show progress. Reject it to show an error and allow another attempt.",
        ],
        props: {
            radius: {
                type: 'CSSProperties["borderRadius"]',
                defaultValue: 9,
                description: "Corner radius in pixels or a CSS length.",
            },
            holdDurationMs: {
                type: "number",
                defaultValue: 1100,
                description: "Continuous hold required in milliseconds.",
            },
            labels: {
                type: 'Partial<Record<"trigger" | "pending" | "deleted" | "error", string>>',
                defaultValue:
                    "Delete / Deleting… / Deleted / Couldn’t delete. Try again.",
                description: "Override individual status messages.",
            },
            onDelete: {
                type: "() => void | Promise<void>",
                defaultValue: undefined,
                description:
                    "Runs once the hold completes. Without a callback the animation runs locally.",
            },
        } satisfies Partial<Record<keyof DustDeleteButtonProps, PropNote>>,
    },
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
    "copy-component": {
        useCases: [
            "Copy a share link, setup command, or other short text with visible confirmation.",
        ],
        props: copyComponentProps,
    },
    keyboard: {
        useCases: [
            "Show a tactile, interactive keyboard in a product or hardware demonstration.",
        ],
        props: keyboardProps,
    },
    knob: {
        useCases: [
            "Show a rotating dial in a hardware preview or a visual status display.",
        ],
        props: knobProps,
    },
    "github-heatmap": {
        useCases: [
            "Compare recorded repository commits or public GitHub contribution counts by date.",
        ],
        props: heatmapProps,
    },
    "retro-skeuomo": {
        useCases: ["Play short tracks in a hardware-inspired music preview."],
        props: retroProps,
    },
    "pixel-button": {
        useCases: [
            "Add pixel shimmer feedback to a primary action or onboarding button.",
        ],
        props: pixelProps,
    },
    "nft-card": {
        useCases: [
            "Present collectible artwork, a display price, and an ownership breakdown.",
        ],
        props: nftProps,
    },
    "profile-card": {
        useCases: [
            "Present a member profile and presence in a community or team interface.",
        ],
        props: profileProps,
    },
    "camera-control-panel": {
        useCases: [
            "Prototype camera controls or demonstrate an animated hardware interface.",
        ],
        props: cameraProps,
    },
    "wallet-holder": {
        useCases: [
            "Show a wallet balance and let users reveal illustrative cards in a finance dashboard or prototype.",
        ],
        props: walletProps,
    },
    "location-tracking": {
        useCases: [
            "Compose a location attachment before passing its draft to an application’s own delivery or tracking service.",
        ],
        props: locationProps,
    },
};
