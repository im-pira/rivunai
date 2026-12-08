import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import registry from "../../registry.json";
import { docsPages } from "./(workspace)/docs/pages";

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        "",
        "/components",
        "/changelog",
        "/privacy",
        ...registry.items.map(({ name }) => `/components/${name}`),
        ...docsPages.map(({ href }) => href),
    ].map((path) => ({ url: `${siteUrl}${path}` }));
}
