import type { Metadata } from "next";
import Link from "next/link";
import { MakingTag } from "@/components/site/making-tag";
import { DocsPage } from "../docs-page";

export const metadata: Metadata = {
    title: "MCP",
    description: "MCP support for Rivunai is in the making.",
    alternates: { canonical: "/docs/mcp" },
};

export default function McpPage() {
    return (
        <DocsPage
            path="/docs/mcp"
            title={
                <>
                    MCP <MakingTag />
                </>
            }
            intro="Finding and installing Rivunai components through MCP is not available yet."
            sections={[
                {
                    id: "meanwhile",
                    title: "In the meantime",
                    content: (
                        <p>
                            Use the <Link href="/docs/cli">CLI</Link>, copy the
                            source <Link href="/docs/manual">manually</Link>, or
                            hand a prompt to an{" "}
                            <Link href="/docs/ai-assistant">AI Assistant</Link>.
                        </p>
                    ),
                },
            ]}
        />
    );
}
