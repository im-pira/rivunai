import type { Metadata } from "next";
import registry from "../../../../registry.json";
import { Gallery } from "./gallery";

export const metadata: Metadata = {
    title: "All Components",
    description: "Browse every Rivunai component and try it live.",
    alternates: { canonical: "/components" },
};

export default function ComponentsPage() {
    return <Gallery items={registry.items} />;
}
