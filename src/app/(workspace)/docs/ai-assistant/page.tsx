import type { Metadata } from "next";
import Link from "next/link";
import { assistantPrompt } from "@/lib/site";
import registry from "../../../../../registry.json";
import { CodeBlock } from "../../components/[name]/code-block";
import { DocsPage } from "../docs-page";

export const metadata: Metadata = {
    title: "AI Assistant installation",
    description:
        "Install a Rivunai component by pasting a prompt into Claude Code.",
    alternates: { canonical: "/docs/ai-assistant" },
};

const example = registry.items.find(({ name }) => name === "delete-button")!;

export default function AssistantPage() {
    return (
        <DocsPage
            path="/docs/ai-assistant"
            title="AI Assistant"
            intro="Every component page has a Copy Prompt button. Paste the prompt into your coding assistant and it does the installation."
            sections={[
                {
                    id: "steps",
                    title: "Steps",
                    content: (
                        <ol>
                            <li>
                                Open your React project in Claude Code. Set it
                                up as in{" "}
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
                            The prompt was run in Claude Code. Other assistants
                            have not been tested.
                        </p>
                    ),
                },
            ]}
        />
    );
}
