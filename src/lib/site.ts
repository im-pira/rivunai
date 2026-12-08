import project from "../../package.json";
import registry from "../../registry.json";

// The public URL is set once, as `homepage` in registry.json.
export const siteUrl = registry.homepage;

export const siteDescription =
    "Animated React components you copy into your own project with the shadcn CLI.";

export const shadcnPackage = `shadcn@${project.devDependencies.shadcn}`;

export const registryItemUrl = (name: string) => `${siteUrl}/r/${name}.json`;

export function assistantPrompt(item: {
    name: string;
    title: string;
    description: string;
}) {
    const url = registryItemUrl(item.name);

    return [
        `Add Rivunai’s ${item.title} to my React project. ${item.description}`,
        `Registry item: ${url}`,
        `1. Check that the project uses React, Tailwind CSS v4, and the @/ import alias.`,
        `2. If components.json exists, run: npx --yes ${shadcnPackage} add ${url}`,
        `   Otherwise, read the registry item and create each listed file with its exact content. In each target path, @components is my components directory, so keep the rivunai/${item.name}/ folder. Install the listed dependencies.`,
        `3. Render the component where I asked. If I didn’t say where, add it to the home page.`,
        `4. Run the project’s build and report the result.`,
    ].join("\n");
}

// The MCP steps below were run in Claude Code with the official shadcn server.
export const mcpInitCommand = `pnpm dlx ${shadcnPackage} mcp init --client claude`;

export const mcpRegistryConfig = `"registries": {
    "@rivunai": "${siteUrl}/r/{name}.json"
}`;

export const mcpInstallPrompt =
    "Add the delete-button component from the rivunai registry to my project, render it on the home page, then run the build and fix any errors.";
