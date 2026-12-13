"use client";

import { Check, ChevronDown } from "lucide-react";
import Image from "next/image";
import {
    useId,
    useRef,
    useState,
    useSyncExternalStore,
    type KeyboardEvent,
} from "react";
import { cn } from "@/lib/utils";
import { createLocalPreference } from "@/lib/local-preference";
import styles from "./package-manager-select.module.css";

export const packageManagers = [
    {
        id: "npm",
        label: "npm",
        run: "npx",
        add: "npm install",
        dev: "npm run dev",
    },
    {
        id: "pnpm",
        label: "pnpm",
        run: "pnpm dlx",
        add: "pnpm add",
        dev: "pnpm dev",
    },
    {
        id: "yarn",
        label: "Yarn",
        run: "yarn dlx",
        add: "yarn add",
        dev: "yarn dev",
    },
    {
        id: "bun",
        label: "Bun",
        run: "bunx",
        add: "bun add",
        dev: "bun run dev",
    },
] as const;

type PackageManager = (typeof packageManagers)[number];

// One choice shared by every command, on every page and in every tab.
const preference = createLocalPreference<PackageManager>(
    "rivunai:package-manager",
    packageManagers[1],
    (id) =>
        packageManagers.find((manager) => manager.id === id) ??
        packageManagers[1],
    (manager) => manager.id,
);

export function usePackageManager() {
    const manager = useSyncExternalStore(
        preference.subscribe,
        preference.read,
        preference.readServer,
    );
    return [manager, preference.write] as const;
}

export function PackageManagerSelect({
    value,
    onChange,
    className,
}: {
    value: PackageManager;
    onChange: (manager: PackageManager) => void;
    className?: string;
}) {
    const id = useId();
    const labelId = `${id}-label`;
    const valueId = `${id}-value`;
    // Each dropdown needs its own anchor, or every list opens at the last button.
    const anchor = `--package-manager-${id.replace(/\W/g, "")}`;
    const trigger = useRef<HTMLButtonElement>(null);
    const list = useRef<HTMLDivElement>(null);
    const [open, setOpen] = useState(false);

    function focusOption(index: number) {
        list.current
            ?.querySelectorAll<HTMLButtonElement>('[role="option"]')
            [index]?.focus();
    }

    function openList(index: number) {
        const popup = list.current;
        const bounds = trigger.current?.getBoundingClientRect();
        if (!popup || !bounds) return;

        popup.style.setProperty("--manager-left", `${bounds.left}px`);
        popup.style.setProperty("--manager-bottom", `${bounds.bottom}px`);
        popup.showPopover();
        focusOption(index);
    }

    function choose(manager: PackageManager) {
        onChange(manager);
        list.current?.hidePopover();
        trigger.current?.focus();
    }

    function navigateOptions(event: KeyboardEvent<HTMLDivElement>) {
        const options = Array.from(
            event.currentTarget.querySelectorAll<HTMLButtonElement>(
                '[role="option"]',
            ),
        );
        const current = options.findIndex(
            (option) => option === document.activeElement,
        );
        if (event.key === "Escape") {
            event.preventDefault();
            list.current?.hidePopover();
            trigger.current?.focus();
            return;
        }

        const last = options.length - 1;
        const target =
            event.key === "ArrowDown"
                ? Math.min(current + 1, last)
                : event.key === "ArrowUp"
                  ? Math.max(current - 1, 0)
                  : event.key === "Home"
                    ? 0
                    : event.key === "End"
                      ? last
                      : event.key.length === 1 &&
                          event.key !== " " &&
                          !event.metaKey &&
                          !event.ctrlKey &&
                          !event.altKey
                        ? packageManagers.findIndex(({ label }) =>
                              label
                                  .toLowerCase()
                                  .startsWith(event.key.toLowerCase()),
                          )
                        : -1;

        if (target < 0) return;
        event.preventDefault();
        focusOption(target);
    }

    return (
        <div
            className={cn(styles.select, className)}
            onBlur={(event) => {
                if (
                    !event.currentTarget.contains(event.relatedTarget) &&
                    list.current?.matches(":popover-open")
                )
                    list.current.hidePopover();
            }}
        >
            <span id={labelId}>Package manager</span>
            <button
                type="button"
                ref={trigger}
                className={styles.trigger}
                aria-haspopup="listbox"
                aria-expanded={open}
                aria-controls={id}
                aria-labelledby={`${labelId} ${valueId}`}
                style={{ anchorName: anchor }}
                onClick={() => {
                    if (list.current?.matches(":popover-open"))
                        list.current.hidePopover();
                    else openList(packageManagers.indexOf(value));
                }}
                onKeyDown={(event) => {
                    if (event.key !== "ArrowDown" && event.key !== "ArrowUp")
                        return;
                    event.preventDefault();
                    if (!list.current?.matches(":popover-open"))
                        openList(packageManagers.indexOf(value));
                }}
            >
                <Image
                    src={`/package-managers/${value.id}.svg`}
                    width={16}
                    height={16}
                    alt=""
                    unoptimized
                />
                <span id={valueId}>{value.label}</span>
                <ChevronDown size={13} aria-hidden="true" />
            </button>
            <div
                ref={list}
                id={id}
                role="listbox"
                aria-labelledby={labelId}
                popover="auto"
                className={styles.options}
                style={{ positionAnchor: anchor }}
                onToggle={(event) =>
                    setOpen(event.currentTarget.matches(":popover-open"))
                }
                onKeyDown={navigateOptions}
            >
                {packageManagers.map((manager) => (
                    <button
                        type="button"
                        key={manager.id}
                        role="option"
                        tabIndex={-1}
                        aria-selected={manager.id === value.id}
                        onClick={() => choose(manager)}
                    >
                        <Image
                            src={`/package-managers/${manager.id}.svg`}
                            width={16}
                            height={16}
                            alt=""
                            unoptimized
                        />
                        <span>{manager.label}</span>
                        {manager.id === value.id && (
                            <Check size={14} aria-hidden="true" />
                        )}
                    </button>
                ))}
            </div>
        </div>
    );
}
