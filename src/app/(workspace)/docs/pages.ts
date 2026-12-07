export const docsPages: {
    href: string;
    title: string;
    description: string;
    making?: boolean;
}[] = [
    {
        href: "/docs",
        title: "Getting Started",
        description: "Set up Next.js or Vite and add your first component.",
    },
    {
        href: "/docs/cli",
        title: "CLI",
        description: "Add a component with one shadcn command.",
    },
    {
        href: "/docs/manual",
        title: "Manual",
        description: "Copy the source and dependencies yourself.",
    },
    {
        href: "/docs/ai-assistant",
        title: "AI Assistant",
        description: "Hand a ready-made prompt to Claude Code.",
    },
    {
        href: "/docs/mcp",
        title: "MCP",
        description: "Component discovery inside your coding client.",
        making: true,
    },
];
