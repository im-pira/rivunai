import type registry from "../../../../registry.json";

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

export function searchComponents(items: CatalogItem[], query: string) {
    const normalized = query.trim().toLowerCase();
    const categoryMatches = items.filter((item) =>
        item.categories.some(
            (category) =>
                category === normalized ||
                categoryTitle(category).toLowerCase() === normalized,
        ),
    );
    if (categoryMatches.length) return categoryMatches;

    const terms = normalized.split(/\s+/);
    return items.filter((item) => {
        const searchable = [
            item.name,
            item.title,
            item.description,
            ...item.categories,
        ]
            .join(" ")
            .toLowerCase();
        return terms.every((term) => searchable.includes(term));
    });
}
