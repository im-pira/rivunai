import GithubHeatmap, {
    type GithubHeatmapProps,
    type HeatmapDataset,
} from "@/registry/github-heatmap/github-heatmap";

// Deterministic synthetic activity. This example does not identify a GitHub account.
function sampleYear(year: number, seed: number) {
    const counts: Record<string, number> = {};
    const day = 86_400_000;
    const start = Date.UTC(year, 0, 1);
    const end = Date.UTC(year + 1, 0, 1);

    for (let time = start, index = 0; time < end; time += day, index++) {
        const date = new Date(time);
        const mix = (index * 73 + index * index * 17 + year + seed) % 113;
        if (mix < (date.getUTCDay() % 6 === 0 ? 22 : 67)) {
            counts[date.toISOString().slice(0, 10)] = 1 + (mix % 13);
        }
    }

    return counts;
}

const datasets: HeatmapDataset[] = [
    {
        label: "Alex",
        unit: "contributions",
        years: { 2026: sampleYear(2026, 0), 2025: sampleYear(2025, 0) },
    },
    {
        label: "Morgan",
        unit: "commits",
        years: { 2026: sampleYear(2026, 47), 2025: sampleYear(2025, 47) },
    },
];

export default function GithubHeatmapExample(
    props: Omit<GithubHeatmapProps, "datasets">,
) {
    return <GithubHeatmap {...props} datasets={datasets} />;
}
