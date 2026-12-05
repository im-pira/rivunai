import type registry from "../../../registry.json";

export type CatalogItem = (typeof registry.items)[number];

export function categoryTitle(category: string) {
    return category
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

export function groupComponents(items: CatalogItem[]) {
    const groups = new Map<string, CatalogItem[]>();

    for (const item of items) {
        for (const category of item.categories) {
            const group = groups.get(category) ?? [];
            group.push(item);
            groups.set(category, group);
        }
    }

    return [...groups.entries()].sort(([a], [b]) => a.localeCompare(b));
}
