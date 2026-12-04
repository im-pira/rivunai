export const installationStages = [
    {
        kind: "assistant",
        title: "AI Assistant",
        headline: "Start with a prompt.",
        description:
            "See how an assistant could find Pixel Button, check its dependencies, and wire it into your app.",
        window: "Workspace assistant",
        input: "Find Pixel Button and add it to my app.",
        action: "Send prompt",
    },
    {
        kind: "terminal",
        title: "CLI Installation",
        headline: "Build from the terminal.",
        description:
            "Follow the shadcn registry build from source manifest to generated catalog.",
        window: "Registry terminal",
        input: "pnpm registry:build",
        action: "Run command",
    },
    {
        kind: "editor",
        title: "Manual Installation",
        headline: "Make the source yours.",
        description:
            "Copy Pixel Button into a React project with Tailwind CSS, then import it and make it your own.",
        window: "Source editor",
        input: "Copy pixel-button.tsx into your app.",
        action: "Open source",
    },
    {
        kind: "mcp",
        title: "MCP Integration",
        headline: "Find components in your editor.",
        description:
            "Preview how a future MCP integration could surface Rivunai components inside your coding client.",
        window: "MCP · Planned",
        input: "Is Pixel Button in the registry?",
        action: "Inspect manifest",
    },
] as const;

export const pixelButtonSource =
    "src/components/site/showcase/experiments/pixel-button/pixel-button.tsx";
