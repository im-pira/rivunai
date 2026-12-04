export const installationStages = [
    {
        kind: "assistant",
        title: "AI Assistant",
        headline: "Start with a prompt.",
        description:
            "See how an assistant could find the component, check its dependencies, and wire it into your app.",
        window: "Workspace assistant",
        action: "Send prompt",
    },
    {
        kind: "terminal",
        title: "CLI Installation",
        headline: "Build from the terminal.",
        description:
            "Follow the shadcn registry build from source manifest to generated catalog.",
        window: "Registry terminal",
        action: "Run command",
    },
    {
        kind: "editor",
        title: "Manual Installation",
        headline: "Make the source yours.",
        description:
            "Copy the component into a React project with Tailwind CSS, then import it and make it your own.",
        window: "Source editor",
        action: "Open source",
    },
    {
        kind: "mcp",
        title: "MCP Integration",
        headline: "Find components in your editor.",
        description:
            "Preview how a future MCP integration could surface Rivunai components inside your coding client.",
        window: "MCP · Planned",
        action: "Inspect manifest",
    },
] as const;

export type InstallationContent = {
    source: string;
    sourcePath: string;
    filename: string;
    componentName: string;
    exportName: string;
    dependencies: string[];
    buildCommand: string;
    catalogPath?: string;
    registryName: string;
    manifestFilename: string;
    manifest: string;
    itemCount: number;
    listed: boolean;
};
