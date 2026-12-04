export const installationStages = [
    {
        kind: "assistant",
        title: "AI Assistant",
        window: "Workspace assistant",
        input: "Find Pixel Button and add it to my app.",
        action: "Send prompt",
    },
    {
        kind: "terminal",
        title: "CLI Installation",
        window: "Registry terminal",
        input: "pnpm registry:build",
        action: "Run command",
    },
    {
        kind: "editor",
        title: "Manual Installation",
        window: "Source editor",
        input: "Copy pixel-button.tsx into your app.",
        action: "Open source",
    },
    {
        kind: "mcp",
        title: "MCP Integration",
        window: "MCP · Planned",
        input: "Is Pixel Button in the registry?",
        action: "Inspect manifest",
    },
] as const;

export const pixelButtonSource =
    "src/components/site/showcase/experiments/pixel-button/pixel-button.tsx";
