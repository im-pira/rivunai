import type { Metadata } from "next";
import Link from "next/link";
import {
    mcpInitCommand,
    mcpInstallPrompt,
    mcpRegistryConfig,
} from "@/lib/site";
import { CodeBlock } from "../../components/[name]/code-block";
import { DocsPage } from "../docs-page";

export const metadata: Metadata = {
    title: "MCP",
    description:
        "Find and install Rivunai components from Claude Code with the shadcn MCP server.",
    alternates: { canonical: "/docs/mcp" },
};

export default function McpPage() {
    return (
        <DocsPage
            path="/docs/mcp"
            title="MCP"
            intro="The official shadcn MCP server lets Claude Code list, search, and install Rivunai components. Tested with Claude Code only."
            sections={[
                {
                    id: "before",
                    title: "Before you start",
                    content: (
                        <p>
                            Your project needs the setup in{" "}
                            <Link href="/docs">Getting Started</Link>, including{" "}
                            <code>components.json</code>.
                        </p>
                    ),
                },
                {
                    id: "server",
                    title: "Add the server",
                    content: (
                        <>
                            <p>Run this inside your project folder.</p>
                            <CodeBlock
                                label="Terminal"
                                source={mcpInitCommand}
                            />
                            <p>
                                It writes <code>.mcp.json</code> and adds shadcn
                                to your dev dependencies.
                            </p>
                        </>
                    ),
                },
                {
                    id: "registry",
                    title: "Add the registry",
                    content: (
                        <>
                            <p>
                                In <code>components.json</code>, set{" "}
                                <code>registries</code> as below. Keep any
                                registries you already have.
                            </p>
                            <CodeBlock
                                label="components.json"
                                source={mcpRegistryConfig}
                            />
                        </>
                    ),
                },
                {
                    id: "connect",
                    title: "Connect Claude Code",
                    content: (
                        <ol>
                            <li>
                                Start <code>claude</code> in your project
                                folder. If it is already running, restart it.
                            </li>
                            <li>
                                Approve the <code>shadcn</code> server when
                                asked.
                            </li>
                            <li>
                                Run <code>/mcp</code> to check that it is
                                connected.
                            </li>
                        </ol>
                    ),
                },
                {
                    id: "prompts",
                    title: "Try it",
                    content: (
                        <>
                            <CodeBlock
                                label="List components"
                                source="Using the shadcn MCP server, show me all available components in the rivunai registry."
                                prose
                            />
                            <CodeBlock
                                label="Search"
                                source="Using the shadcn MCP server, search the rivunai registry for card components."
                                prose
                            />
                            <CodeBlock
                                label="Install"
                                source={mcpInstallPrompt}
                                prose
                            />
                            <p>
                                Approve the commands and file changes after
                                reading them. Keep the request to build: in one
                                test without it, Claude Code passed a callback
                                to the button from a Next.js server page, and
                                the build failed.
                            </p>
                        </>
                    ),
                },
                {
                    id: "tested",
                    title: "What was tested",
                    content: (
                        <ul>
                            <li>
                                Claude Code with the shadcn MCP server, in fresh
                                Next.js projects using pnpm: listing, searching,
                                and installing Delete Button.
                            </li>
                            <li>
                                The installed button built and worked in the
                                browser.
                            </li>
                            <li>
                                The tests approved the server with a
                                command-line setting, not the approval screen.
                            </li>
                            <li>
                                Other MCP clients, package managers, and Vite
                                have not been tested.
                            </li>
                        </ul>
                    ),
                },
            ]}
        />
    );
}
