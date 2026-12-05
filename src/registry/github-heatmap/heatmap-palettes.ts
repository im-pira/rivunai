export const heatmapPalettes = {
    red: ["#160b0b", "#3a1010", "#6b1717", "#a92323", "#ef4444"],
    orange: ["#160f08", "#3a1d0b", "#6b2d0c", "#b45309", "#f97316"],
    yellow: ["#171405", "#3f3505", "#6b5908", "#a88a0a", "#facc15"],
    green: ["#0b140d", "#12351a", "#176b2c", "#16a34a", "#4ade80"],
    blue: ["#08131a", "#0d293b", "#0c4569", "#0878b8", "#35b2ff"],
    darkBlue: ["#070d18", "#0b1b38", "#102f63", "#1d4ed8", "#3b82f6"],
    purple: ["#120b17", "#2d123b", "#511a6b", "#7e22ce", "#c084fc"],
    pink: ["#170b12", "#3b1029", "#6b1748", "#be185d", "#f472b6"],
    brown: ["#140e0a", "#352116", "#5c3825", "#8b5e3c", "#c08457"],
    white: ["#111111", "#2a2a2a", "#555555", "#9ca3af", "#f4f4f5"],
    turquoise: ["#071514", "#0b3633", "#0f5f59", "#0d9488", "#2dd4bf"],
};

export const heatmapPaletteNames = Object.keys(
    heatmapPalettes,
) as (keyof typeof heatmapPalettes)[];
export const heatmapDefaultPalette = "green";
