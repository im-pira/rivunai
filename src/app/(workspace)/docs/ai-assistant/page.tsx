import type { Metadata } from "next";
import Link from "next/link";
import { assistantPrompt } from "@/lib/site";
import registry from "../../../../../registry.json";
import { CodeBlock } from "../../components/[name]/code-block";
import { DocsPage } from "../docs-page";

export const metadata: Metadata = {
    title: "AI Assistant installation",
    description:
        "Install a Rivunai component by pasting a prompt into your AI coding assistant.",
    alternates: { canonical: "/docs/ai-assistant" },
};

const example = registry.items.find(({ name }) => name === "delete-button")!;

export default function AssistantPage() {
    return (
        <DocsPage
            path="/docs/ai-assistant"
            title="AI Assistant"
            intro="Every component page has a Copy Prompt button. The prompt is plain text you can paste into your AI coding assistant. Only Claude Code has been tested so far."
            sections={[
                {
                    id: "steps",
                    title: "Steps",
                    content: (
                        <ol>
                            <li>
                                Open your React project in your AI coding
                                assistant. Set it up as in{" "}
                                <Link href="/docs">Getting Started</Link>.
                            </li>
                            <li>
                                Open a component page and press{" "}
                                <strong>Copy Prompt</strong>.
                            </li>
                            <li>
                                Paste it, and add where you want the component.
                            </li>
                            <li>
                                Approve the commands and file changes after
                                reading them, then check the result.
                            </li>
                        </ol>
                    ),
                },
                {
                    id: "prompt",
                    title: "Example prompt",
                    content: (
                        <CodeBlock
                            label={`${example.title} prompt`}
                            source={assistantPrompt(example)}
                            prose
                        />
                    ),
                },
                {
                    id: "tested",
                    title: "What was tested",
                    content: (
                        <p>
                            The prompt is plain text, so you can paste it into
                            other assistants, but only Claude Code has been
                            tested so far.
                        </p>
                    ),
                },
            ]}
        />
    );
}
