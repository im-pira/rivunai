export const migratedExperiments = [
    "feature-card",
    "comparison-slider",
    "contact-highlight-card",
    "archive-folder-stack",
    "profile-popup",
    "search-box",
    "hover-reveal-card",
    "photo-box",
    "perspective-card-stack",
    "stamp-gallery",
    "tear-off-boarding-pass",
    "refractive-card-carousel",
    "tideline-cloth-poster",
] as const;

export type MigratedExperiment = (typeof migratedExperiments)[number];

export function isMigratedExperiment(name: string): name is MigratedExperiment {
    return migratedExperiments.some((item) => item === name);
}
