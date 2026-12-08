import {
    mcpInitCommand,
    mcpRegistryConfig,
    registryItemUrl,
    shadcnPackage,
    siteUrl,
} from "@/lib/site";
import registry from "../../../registry.json";

export const dynamic = "force-static";

export function GET() {
    const components = registry.items.map(
        ({ name, title, description, dependencies, docs }) =>
            [
                `- [${title}](${siteUrl}/components/${name}): ${description}`,
                `  - Registry item: ${registryItemUrl(name)}`,
                `  - npm dependencies: ${dependencies.join(", ") || "none"}`,
                `  - Notes: ${docs}`,
            ].join("\n"),
    );

    const text = `# Rivunai

> Animated React components distributed as source files through a shadcn registry. MIT licensed.

## Requirements

React 19, Tailwind CSS v4, and the @/ import alias. Verified with Next.js and Vite.

## Install

In a project without components.json, first run: npx ${shadcnPackage} init -d
Then add a component: npx ${shadcnPackage} add ${siteUrl}/r/<name>.json

Without the CLI, read the registry item, create each listed file at its target path (@components is your components directory), and install its listed dependencies.

## MCP

The official shadcn MCP server can list, search, and install components. Tested with Claude Code only.

1. In a project with components.json, run: ${mcpInitCommand}
2. Set this in components.json:

${mcpRegistryConfig}

3. Restart Claude Code and approve the shadcn server.

## Docs

- [Getting Started](${siteUrl}/docs)
- [CLI](${siteUrl}/docs/cli)
- [Manual](${siteUrl}/docs/manual)
- [AI Assistant](${siteUrl}/docs/ai-assistant)
- [MCP](${siteUrl}/docs/mcp)
- [Registry catalog](${siteUrl}/r/registry.json)

## Components

${components.join("\n")}
`;

    return new Response(text, {
        headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
}
