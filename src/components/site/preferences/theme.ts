import { createLocalPreference } from "@/lib/local-preference";

const key = "rivunai:theme";
const systemLight = "(prefers-color-scheme: light)";
type Theme = "dark" | "light" | "system";

export function isTheme(value: string | null): value is Theme {
    return value === "dark" || value === "light" || value === "system";
}

export const themePreference = createLocalPreference<Theme>(
    key,
    "dark",
    (value) => (isTheme(value) ? value : "dark"),
    (value) => value,
);

export function syncTheme() {
    const media = window.matchMedia(systemLight);

    function applyTheme() {
        const value = themePreference.read();
        const light =
            value === "light" || (value === "system" && media.matches);
        document.documentElement.dataset.theme = light ? "light" : "dark";
    }

    applyTheme();
    media.addEventListener("change", applyTheme);
    const unsubscribe = themePreference.subscribe(applyTheme);
    return () => {
        unsubscribe();
        media.removeEventListener("change", applyTheme);
    };
}

// Resolve the saved theme before the first paint. The site defaults to dark.
export const themeScript = `try {
    const value = localStorage.getItem(${JSON.stringify(key)});
    if (value === "light" || (value === "system" && matchMedia(${JSON.stringify(systemLight)}).matches)) {
        document.documentElement.dataset.theme = "light";
    }
} catch {}`;
