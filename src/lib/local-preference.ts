export function createLocalPreference<T>(
    key: string,
    defaultValue: T,
    decode: (stored: string | null) => T,
    encode: (value: T) => string,
) {
    const changes = new EventTarget();
    let temporaryValue: { value: T } | undefined;

    return {
        read(): T {
            if (temporaryValue) return temporaryValue.value;
            try {
                return decode(window.localStorage.getItem(key));
            } catch {
                return defaultValue;
            }
        },
        readServer: () => defaultValue,
        write(value: T) {
            try {
                window.localStorage.setItem(key, encode(value));
                temporaryValue = undefined;
            } catch {
                temporaryValue = { value };
            }
            changes.dispatchEvent(new Event("change"));
        },
        subscribe(notify: () => void) {
            function onStorage(event: StorageEvent) {
                if (event.key === key || event.key === null) {
                    temporaryValue = undefined;
                    notify();
                }
            }

            changes.addEventListener("change", notify);
            window.addEventListener("storage", onStorage);
            return () => {
                changes.removeEventListener("change", notify);
                window.removeEventListener("storage", onStorage);
            };
        },
    };
}
