export function canHandleShortcut(
    event: KeyboardEvent,
    ownDialog?: HTMLDialogElement | null,
) {
    if (event.defaultPrevented || event.isComposing || event.keyCode === 229) {
        return false;
    }

    const modal = document.querySelector("dialog:modal");
    return !modal || modal === ownDialog;
}

export function matchesCommand(event: KeyboardEvent, key: string) {
    return (
        event.metaKey !== event.ctrlKey &&
        !event.altKey &&
        !event.shiftKey &&
        event.key.toLowerCase() === key
    );
}

export function isEditing(event: KeyboardEvent) {
    return event
        .composedPath()
        .some(
            (target) =>
                target instanceof HTMLElement &&
                (target.isContentEditable ||
                    target.matches(
                        'input, textarea, select, [role="textbox"], [role="combobox"], [role="spinbutton"]',
                    )),
        );
}
