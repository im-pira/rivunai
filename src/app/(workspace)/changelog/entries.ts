// Add new entries at the top. Dates are YYYY-MM-DD, one entry per date.
export const changelog: { date: string; changes: string[] }[] = [
    {
        date: "2026-12-08",
        changes: [
            "Rivunai has a new logo.",
            "Search on the home page now lists matching components as you type. Open it with ⌘K or Ctrl+K, pick with the arrow keys, and press Enter.",
            "MCP is the fourth way to install: the official shadcn MCP server can list, search, and add components. Tested with Claude Code only.",
        ],
    },
    {
        date: "2026-12-07",
        changes: [
            "Rivunai launched, with 13 animated React components you copy into your own project. MIT licensed.",
            "New components: Camera Control Panel, Profile Card, NFT Card, Pixel Button, and Retro Skeuomo.",
            "New docs, including setup for Next.js and Vite.",
            "Three ways to install: the shadcn CLI, copying the source by hand, or pasting a prompt into an AI assistant.",
        ],
    },
    {
        date: "2026-12-06",
        changes: [
            "New components: Switch Button, Copy Component, Keyboard, Knob, GitHub Heatmap, Location Tracking, and Wallet Holder.",
            "Component previews adapt to narrow screens.",
        ],
    },
    {
        date: "2026-12-05",
        changes: [
            "First component: Delete Button.",
            "Each component has its own page with a live preview and install commands, and you can save favourites.",
        ],
    },
];
