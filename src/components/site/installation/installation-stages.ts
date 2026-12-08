export const installationStages = [
    {
        kind: "assistant",
        title: "AI Assistant",
        headline: "Start with a prompt.",
        description:
            "Copy a component’s prompt into Claude Code and let it install and wire it up.",
        window: "Workspace assistant",
        action: "Send prompt",
    },
    {
        kind: "terminal",
        title: "CLI Installation",
        headline: "Build from the terminal.",
        description: "One shadcn command adds the files and dependencies.",
        window: "Terminal",
        action: "Run command",
    },
    {
        kind: "editor",
        title: "Manual Installation",
        headline: "Make the source yours.",
        description:
            "Copy the component into a React project with Tailwind CSS, then import it and make it your own.",
        window: "Source editor",
        action: "View source",
    },
    {
        kind: "mcp",
        title: "MCP Integration",
        headline: "Find components in your editor.",
        description:
            "The shadcn MCP server finds and installs components. Tested with Claude Code only.",
        window: "Claude Code · MCP",
        action: "Send prompt",
    },
] as const;

export type InstallationContent = {
    source: string;
    sourcePath: string;
    filename: string;
    componentName: string;
    exportName: string;
    dependencies: string[];
    files: string[];
    command: string;
    prompt: string;
};
