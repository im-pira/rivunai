function isVisible(element: HTMLElement) {
    const { left, top, width, height } = element.getBoundingClientRect();
    const hit = document.elementFromPoint(
        left + width * 0.5,
        top + height * 0.5,
    );
    return (
        element.contains(hit) &&
        element.checkVisibility({
            opacityProperty: true,
            visibilityProperty: true,
        })
    );
}

export function findPreviewAction(preview: HTMLElement, step: number) {
    const stage = preview.querySelector<HTMLElement>("[data-portfolio-scene]");
    if (!stage) return;

    const scene = stage.dataset.portfolioScene;
    const hover = stage.querySelector<HTMLElement>("[data-demo-hover]");
    if (hover && isVisible(hover)) return hover;

    const actions = Array.from(
        stage.querySelectorAll<HTMLElement>("button:not(:disabled)"),
    ).filter(isVisible);

    if (scene === "retro-skeuomo") {
        // Leave audio playback to the user. Demo the track controls while paused.
        if (!stage.querySelector("audio")?.paused) return;
        return actions.find(
            (button) => button.getAttribute("aria-label") === "Next track",
        );
    }

    if (scene === "location") {
        const locationActions = [
            "Send message",
            "Confirm location",
            "Request location",
            "Location",
            "Toggle attachments",
        ];
        for (const label of locationActions) {
            const action = actions.find(
                (button) =>
                    (button.getAttribute("aria-label") ??
                        button.textContent?.trim()) === label,
            );
            if (action) return action;
        }
    }

    if (scene === "delete") return actions[0];
    return actions[
        (scene === "keyboard" ? step * 7 + 16 : step) % actions.length
    ];
}
