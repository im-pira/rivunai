export const installationStages = [
    {
        kind: "assistant",
        title: "AI Assistant",
        window: "Assistant",
        input: "Add an animated status indicator.",
        action: "Send prompt",
        output: ["Reading project structure…", "Created status-indicator.tsx"],
    },
    {
        kind: "terminal",
        title: "CLI Installation",
        window: "Terminal",
        input: "pnpm dlx shadcn@latest add <item-url>",
        action: "Run command",
        output: ["✓ Resolved registry item", "✓ Added status-indicator.tsx"],
    },
    {
        kind: "editor",
        title: "Manual Installation",
        window: "status-indicator.tsx",
        input: "return <span>Systems online</span>;",
        action: "Save file",
        output: ["Imported StatusIndicator", "Rendered in the app"],
    },
    {
        kind: "mcp",
        title: "MCP Integration",
        window: "MCP client",
        input: "Find a status indicator in Rivunai.",
        action: "Browse registry",
        output: [
            "Found a matching registry item",
            "Added the selected component",
        ],
    },
] as const;

export type InstallationStage = (typeof installationStages)[number];
