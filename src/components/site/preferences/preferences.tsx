"use client";

import { ArrowLeft, ChevronRight, Settings, X } from "lucide-react";
import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useId,
    useRef,
    useState,
    useSyncExternalStore,
    type ReactNode,
} from "react";
import { flushSync } from "react-dom";
import {
    canHandleShortcut,
    isEditing,
    matchesCommand,
} from "@/lib/keyboard-shortcuts";
import dialogStyles from "../dialog.module.css";
import {
    PackageManagerSelect,
    usePackageManager,
} from "../installation/package-manager-select";
import styles from "./preferences.module.css";
import { isTheme, syncTheme, themePreference } from "./theme";

type View = "preferences" | "shortcuts";
const OpenPreferences = createContext<(animate: boolean) => void>(() => {});

const shortcuts = [
    { label: "Toggle sidebar", keys: ["⌘ B", "Ctrl B"] },
    { label: "Open Preferences", keys: ["⌘ ,", "Ctrl ,"] },
    { label: "Show keyboard shortcuts", keys: ["?"] },
    { label: "Search components", keys: ["⌘ K", "Ctrl K"] },
    { label: "Dismiss dialog", keys: ["Esc"] },
];

export function PreferencesButton({ className }: { className?: string }) {
    const open = useContext(OpenPreferences);
    return (
        <button
            type="button"
            className={className}
            aria-label="Preferences"
            aria-haspopup="dialog"
            aria-keyshortcuts="Meta+, Control+,"
            title="Preferences"
            onClick={(event) => open(event.detail > 0)}
        >
            <Settings size={16} aria-hidden="true" />
        </button>
    );
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
    const titleId = useId();
    const dialog = useRef<HTMLDialogElement>(null);
    const dismiss = useRef<HTMLButtonElement>(null);
    const [view, setView] = useState<View>("preferences");
    const theme = useSyncExternalStore(
        themePreference.subscribe,
        themePreference.read,
        themePreference.readServer,
    );
    const [manager, setManager] = usePackageManager();

    const open = useCallback((nextView: View, animate: boolean) => {
        const modal = dialog.current;
        if (!modal || modal.open || document.querySelector("dialog:modal"))
            return;

        flushSync(() => setView(nextView));
        modal.toggleAttribute("data-animate", animate);
        modal.showModal();
    }, []);

    const openPreferences = useCallback(
        (animate: boolean) => open("preferences", animate),
        [open],
    );

    useEffect(syncTheme, []);

    useEffect(() => {
        function handleShortcut(event: KeyboardEvent) {
            if (!canHandleShortcut(event)) return;

            const preferences = matchesCommand(event, ",");
            const help =
                event.key === "?" &&
                !event.metaKey &&
                !event.ctrlKey &&
                !event.altKey &&
                !isEditing(event);
            if (!preferences && !help) return;

            event.preventDefault();
            if (!event.repeat)
                open(preferences ? "preferences" : "shortcuts", false);
        }

        window.addEventListener("keydown", handleShortcut);
        return () => window.removeEventListener("keydown", handleShortcut);
    }, [open]);

    function changeView(nextView: View) {
        setView(nextView);
        dismiss.current?.focus({ preventScroll: true });
    }

    return (
        <OpenPreferences.Provider value={openPreferences}>
            {children}
            <dialog
                ref={dialog}
                className={`${dialogStyles.dialog} ${styles.dialog}`}
                aria-labelledby={titleId}
                onCancel={() => dialog.current?.removeAttribute("data-animate")}
                onClick={(event) => {
                    if (event.target === event.currentTarget)
                        dialog.current?.close();
                }}
            >
                <div>
                    <div className={styles.heading}>
                        <h2 id={titleId}>
                            {view === "preferences"
                                ? "Preferences"
                                : "Keyboard shortcuts"}
                        </h2>
                        <button
                            ref={dismiss}
                            type="button"
                            className={styles.close}
                            aria-label="Close dialog"
                            onClick={() => dialog.current?.close()}
                        >
                            <X size={16} aria-hidden="true" />
                        </button>
                    </div>
                    {view === "preferences" ? (
                        <div className={styles.rows}>
                            <label className={styles.row}>
                                Theme
                                <select
                                    value={theme}
                                    onChange={(event) => {
                                        const { value } = event.currentTarget;
                                        if (isTheme(value))
                                            themePreference.write(value);
                                    }}
                                >
                                    <option value="dark">Dark</option>
                                    <option value="light">Light</option>
                                    <option value="system">System</option>
                                </select>
                            </label>
                            <PackageManagerSelect
                                value={manager}
                                onChange={setManager}
                                className={styles.row}
                            />
                            <button
                                type="button"
                                className={`${styles.row} ${styles.shortcutsButton}`}
                                aria-keyshortcuts="?"
                                onClick={() => changeView("shortcuts")}
                            >
                                Keyboard shortcuts
                                <ChevronRight size={15} aria-hidden="true" />
                            </button>
                        </div>
                    ) : (
                        <>
                            <dl className={styles.rows}>
                                {shortcuts.map(({ label, keys }) => (
                                    <div className={styles.row} key={label}>
                                        <dt>{label}</dt>
                                        <dd className={styles.keys}>
                                            {keys.map((key, index) => (
                                                <span key={key}>
                                                    {index > 0 && (
                                                        <span className="sr-only">
                                                            {" "}
                                                            or{" "}
                                                        </span>
                                                    )}
                                                    <kbd>{key}</kbd>
                                                </span>
                                            ))}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                            <div className={styles.footer}>
                                <button
                                    type="button"
                                    onClick={() => changeView("preferences")}
                                >
                                    <ArrowLeft size={14} aria-hidden="true" />
                                    Preferences
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </dialog>
        </OpenPreferences.Provider>
    );
}
