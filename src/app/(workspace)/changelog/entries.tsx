import Link from "next/link";
import type { ReactNode } from "react";
import { mcpInitCommand, registryItemUrl, shadcnPackage } from "@/lib/site";

type Entry = {
    id: string;
    title: string;
    summary: string;
    description: ReactNode;
    command?: string;
    changes: ReactNode[];
};

// Add new entries at the top.
export const changelog: Entry[] = [
    {
        id: "sign-in",
        title: "December 2026 - Sign in and saved favourites",
        summary: "Keep your favourite components on every device.",
        description: (
            <>
                Sign in with GitHub or Google from the navbar. It’s optional:
                browsing and installing work the same without it.
            </>
        ),
        changes: [
            "Favourites are saved to your account. The ones already in your browser come with you.",
            "Sign out or delete your account from the menu under your picture.",
            <>
                A <Link href="/privacy">Privacy page</Link> says what is stored
                and why.
            </>,
        ],
    },
    {
        id: "mcp-search-logo",
        title: "December 2026 - MCP, search and a new logo",
        summary:
            "Ask Claude Code for a component, or find it from the home page.",
        description: (
            <>
                The official shadcn MCP server can now list, search and add
                Rivunai components. Run this command, then add the registry as
                shown in the <Link href="/docs/mcp">MCP guide</Link>. Tested
                with Claude Code only.
            </>
        ),
        command: mcpInitCommand,
        changes: [
            <>
                <Link href="/docs/mcp">MCP</Link> is a fourth way to install.
            </>,
            <>
                Search on the <Link href="/">home page</Link> lists components
                as you type. Open it with ⌘K or Ctrl+K.
            </>,
            "Rivunai has a new logo.",
        ],
    },
    {
        id: "introducing-rivunai",
        title: "December 2026 - Introducing Rivunai",
        summary: "13 animated React components you copy into your own project.",
        description: (
            <>
                Each component arrives as source files that are yours to edit.
                Set up your project as in{" "}
                <Link href="/docs">Getting Started</Link>, with Next.js or Vite,
                then add one:
            </>
        ),
        command: `pnpm dlx ${shadcnPackage} add ${registryItemUrl("delete-button")}`,
        changes: [
            <>
                Try every component live in the{" "}
                <Link href="/components">component library</Link> and save your
                favourites.
            </>,
            <>
                Install with the <Link href="/docs/cli">CLI</Link>, copy the
                source <Link href="/docs/manual">manually</Link>, or paste a
                prompt into an{" "}
                <Link href="/docs/ai-assistant">AI assistant</Link> (tested with
                Claude Code).
            </>,
            <>
                Use them in personal or commercial work under the{" "}
                <a href="/license">MIT license</a>.
            </>,
        ],
    },
];
