"use client";

import { useSyncExternalStore } from "react";

const storageKey = "rivunai:favourites";
const changes = new EventTarget();
let memory: string | null = null;
let storageUnavailable = false;

function getSnapshot() {
    if (storageUnavailable) return memory;
    try {
        return window.localStorage.getItem(storageKey);
    } catch {
        return memory;
    }
}

function getServerSnapshot() {
    return null;
}

function readNames(snapshot: string | null): string[] {
    try {
        const parsed: unknown = JSON.parse(snapshot ?? "[]");
        if (Array.isArray(parsed)) {
            return parsed.filter(
                (name): name is string => typeof name === "string",
            );
        }
    } catch {
        // Treat invalid stored data as an empty list.
    }
    return [];
}

function subscribe(notify: () => void) {
    function onStorage(event: StorageEvent) {
        if (event.key === storageKey || event.key === null) notify();
    }

    changes.addEventListener("change", notify);
    window.addEventListener("storage", onStorage);
    return () => {
        changes.removeEventListener("change", notify);
        window.removeEventListener("storage", onStorage);
    };
}

export function useFavourites() {
    return readNames(
        useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot),
    );
}

export function setFavourite(name: string, enabled: boolean) {
    const names = new Set(readNames(getSnapshot()));
    if (enabled) names.add(name);
    else names.delete(name);

    memory = JSON.stringify([...names]);
    try {
        window.localStorage.setItem(storageKey, memory);
    } catch {
        storageUnavailable = true;
    }
    changes.dispatchEvent(new Event("change"));
}
