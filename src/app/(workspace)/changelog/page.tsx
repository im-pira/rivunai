import type { Metadata } from "next";
import { DocsPage } from "../docs/docs-page";
import { changelog } from "./entries";

export const metadata: Metadata = {
    title: "Changelog",
    description: "What is new in Rivunai.",
    alternates: { canonical: "/changelog" },
};

const dateFormat = new Intl.DateTimeFormat("en-GB", {
    dateStyle: "long",
    timeZone: "UTC",
});

export default function ChangelogPage() {
    return (
        <DocsPage
            path="/changelog"
            title="Changelog"
            intro="What’s new in Rivunai, newest first."
            sections={changelog.map(({ date, changes }) => ({
                id: date,
                title: dateFormat.format(new Date(date)),
                content: (
                    <ul>
                        {changes.map((change) => (
                            <li key={change}>{change}</li>
                        ))}
                    </ul>
                ),
            }))}
        />
    );
}
