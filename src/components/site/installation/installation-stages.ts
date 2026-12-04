export const installationStages = [
    {
        kind: "assistant",
        title: "AI Assistant",
        planned: true,
        description:
            "Ask a coding assistant to add a component and adapt it to your project.",
        window: "Assistant",
        input: "Add an animated status indicator.",
        action: "Send prompt",
        output: ["Reading project structure…", "Created status-indicator.tsx"],
    },
    {
        kind: "terminal",
        title: "CLI Installation",
        planned: false,
        description:
            "Pass a published registry item URL to the shadcn CLI to add its source and dependencies.",
        window: "Terminal",
        input: "pnpm dlx shadcn@latest add <item-url>",
        action: "Run command",
        output: ["✓ Resolved registry item", "✓ Added status-indicator.tsx"],
    },
    {
        kind: "editor",
        title: "Manual Installation",
        planned: false,
        description:
            "Copy the source into your project, then import the component and make it your own.",
        window: "status-indicator.tsx",
        input: "return <span>Systems online</span>;",
        action: "Save file",
        output: ["Imported StatusIndicator", "Rendered in the app"],
    },
    {
        kind: "mcp",
        title: "MCP Integration",
        planned: true,
        description:
            "Browse the Rivunai catalog and add a component from an MCP-compatible coding client.",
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
