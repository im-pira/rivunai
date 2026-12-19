export const migratedExperiments = [
    "feature-card",
    "comparison-slider",
    "contact-highlight-card",
    "profile-popup",
    "search-box",
    "hover-reveal-card",
    "perspective-card-stack",
] as const;

export type MigratedExperiment = (typeof migratedExperiments)[number];

export function isMigratedExperiment(name: string): name is MigratedExperiment {
    return migratedExperiments.some((item) => item === name);
}
