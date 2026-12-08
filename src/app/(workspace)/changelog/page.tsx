import type { Metadata } from "next";
import { CodeBlock } from "../components/[name]/code-block";
import { DocsPage } from "../docs/docs-page";
import { changelog } from "./entries";

export const metadata: Metadata = {
    title: "Changelog",
    description: "What is new in Rivunai.",
    alternates: { canonical: "/changelog" },
};

export default function ChangelogPage() {
    return (
        <DocsPage
            path="/changelog"
            title="Changelog"
            intro="What’s new in Rivunai, newest first."
            sections={changelog.map((entry) => ({
                id: entry.id,
                title: entry.title,
                content: (
                    <>
                        <p>
                            <strong className="font-medium text-foreground">
                                {entry.summary}
                            </strong>
                        </p>
                        <p>{entry.description}</p>
                        {entry.command && (
                            <CodeBlock
                                label="Terminal"
                                source={entry.command}
                            />
                        )}
                        <ul>
                            {entry.changes.map((change, index) => (
                                <li key={index}>{change}</li>
                            ))}
                        </ul>
                    </>
                ),
            }))}
        />
    );
}
