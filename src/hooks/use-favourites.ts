"use client";

import { useSyncExternalStore } from "react";

const storageKey = "rivunai:favourites";
const changes = new EventTarget();
let memory: string | null = null;
let storageUnavailable = false;

// While someone is signed in, favourites live in their account, not the browser.
let account: { userId: string; names: string[] } | null = null;
let connecting: string | null = null;
let requests: Promise<unknown> = Promise.resolve();
let pending = 0;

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

function emit() {
    changes.dispatchEvent(new Event("change"));
}

function saveToBrowser(names: string[]) {
    memory = JSON.stringify(names);
    try {
        window.localStorage.setItem(storageKey, memory);
    } catch {
        storageUnavailable = true;
    }
    emit();
}

function withName(names: string[], name: string, enabled: boolean) {
    const next = new Set(names);
    if (enabled) next.add(name);
    else next.delete(name);
    return [...next];
}

/** Reads the account's list, after applying a change if one is given. */
async function requestFavourites(change?: {
    add?: string[];
    remove?: string[];
}) {
    const response = await fetch(
        "/api/favourites",
        change && {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(change),
        },
    );
    if (!response.ok) throw new Error(`Favourites: ${response.status}`);
    const { names } = (await response.json()) as { names: string[] };
    return names;
}

export function useFavourites() {
    const saved = useSyncExternalStore(
        subscribe,
        getSnapshot,
        getServerSnapshot,
    );
    const accountNames = useSyncExternalStore(
        subscribe,
        () => account?.names ?? null,
        getServerSnapshot,
    );
    return accountNames ?? readNames(saved);
}

export function setFavourite(name: string, enabled: boolean) {
    if (!account) {
        saveToBrowser(withName(readNames(getSnapshot()), name, enabled));
        return;
    }

    const { userId } = account;
    account = { userId, names: withName(account.names, name, enabled) };
    emit();

    // One request at a time, so quick clicks are saved in order.
    pending += 1;
    requests = requests.then(async () => {
        const change = enabled ? { add: [name] } : { remove: [name] };
        // If saving fails, show what the account really holds.
        const names = await requestFavourites(change)
            .catch(() => requestFavourites())
            .catch(() => null);
        pending -= 1;
        if (names && !pending && account?.userId === userId) {
            account = { userId, names };
            emit();
        }
    });
}

/**
 * Connects favourites to the signed-in user, or back to the browser. Anything
 * saved in the browser moves into the account, so signing in loses nothing.
 */
export async function syncAccountFavourites(userId: string | null) {
    if (userId === connecting) return;
    connecting = userId;
    account = null;
    emit();
    if (!userId) return;

    const saved = readNames(getSnapshot());
    try {
        const names = await requestFavourites({ add: saved });
        if (connecting !== userId) return;
        account = { userId, names };
        // Keep anything clicked while the request was on its way.
        const later = readNames(getSnapshot()).filter(
            (name) => !saved.includes(name),
        );
        saveToBrowser([]);
        for (const name of later) setFavourite(name, true);
    } catch {
        // Stay with the browser's list and try again on the next page load.
        if (connecting === userId) connecting = null;
    }
}
