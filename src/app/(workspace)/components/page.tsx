import type { Metadata } from "next";
import registry from "../../../../registry.json";
import { Gallery } from "./gallery";

export const metadata: Metadata = { title: "All Components · Rivunai" };

export default function ComponentsPage() {
    return <Gallery items={registry.items} />;
}
