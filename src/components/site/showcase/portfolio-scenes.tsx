import {
    useState,
    type CSSProperties,
    type MouseEvent,
    type ReactNode,
} from "react";
import styles from "./portfolio-scenes.module.css";

export type PortfolioScene = keyof typeof scenes;

function Action({
    children,
    onClick,
    pressed,
    label,
}: {
    children: ReactNode;
    onClick: (event: MouseEvent<HTMLButtonElement>) => void;
    pressed?: boolean;
    label?: string;
}) {
    return (
        <button
            type="button"
            className={styles.action}
            data-demo-action
            aria-pressed={pressed}
            aria-label={label}
            onClick={onClick}
        >
            {children}
        </button>
    );
}

function Knob() {
    const [value, setValue] = useState(35);
    return (
        <div className={styles.instrument}>
            <div
                aria-hidden="true"
                className={styles.knob}
                style={{ rotate: `${value * 2.7 - 135}deg` }}
            />
            <label className={styles.range}>
                <span>
                    Level <output>{value}%</output>
                </span>
                <input
                    type="range"
                    min="0"
                    max="100"
                    value={value}
                    onChange={(event) =>
                        setValue(event.currentTarget.valueAsNumber)
                    }
                />
            </label>
            <div className={styles.row}>
                <Action onClick={() => setValue(25)}>25%</Action>
                <Action onClick={() => setValue(70)}>70%</Action>
            </div>
        </div>
    );
}

const wallets = ["Studio", "Travel", "Reserve"];
function Wallet() {
    const [active, setActive] = useState(0);
    return (
        <div className={styles.instrument}>
            <div className={styles.wallet}>
                {wallets.map((name, index) => (
                    <span
                        key={name}
                        data-active={active === index}
                        style={{ "--index": index } as CSSProperties}
                    >
                        <span>{name}</span>
                        <small>•• {417 + index * 23}</small>
                    </span>
                ))}
            </div>
            <div className={styles.row}>
                {wallets.map((wallet, index) => (
                    <Action
                        key={wallet}
                        pressed={active === index}
                        onClick={() => setActive(index)}
                    >
                        {wallet}
                    </Action>
                ))}
            </div>
        </div>
    );
}

function Profile() {
    const [following, setFollowing] = useState(false);
    const [details, setDetails] = useState(false);
    return (
        <div className={styles.profile}>
            <span className={styles.avatar} aria-hidden="true">
                AR
            </span>
            <strong>Ari Rowan</strong>
            <small>
                {details ? "Design systems & motion" : "Interface designer"}
            </small>
            <div className={styles.row}>
                <Action
                    pressed={following}
                    onClick={() => setFollowing(!following)}
                >
                    {following ? "Following" : "Follow"}
                </Action>
                <Action pressed={details} onClick={() => setDetails(!details)}>
                    Details
                </Action>
            </div>
        </div>
    );
}

function Camera() {
    const [exposure, setExposure] = useState(0);
    const [locked, setLocked] = useState(false);
    const [recording, setRecording] = useState(false);
    return (
        <div className={styles.instrument}>
            <div
                className={styles.viewfinder}
                data-recording={recording}
                style={{ "--exposure": exposure } as CSSProperties}
            >
                <span>{recording ? "REC" : "STBY"}</span>
                <output>
                    EV {exposure > 0 ? "+" : ""}
                    {exposure}
                </output>
            </div>
            <label className={styles.range}>
                <span>Exposure</span>
                <input
                    type="range"
                    min="-2"
                    max="2"
                    step="0.5"
                    value={exposure}
                    disabled={locked}
                    onChange={(event) =>
                        setExposure(event.currentTarget.valueAsNumber)
                    }
                />
            </label>
            <div className={styles.row}>
                <Action pressed={locked} onClick={() => setLocked(!locked)}>
                    AE lock
                </Action>
                <Action
                    pressed={recording}
                    onClick={() => setRecording(!recording)}
                >
                    {recording ? "Stop" : "Record"}
                </Action>
            </div>
        </div>
    );
}

function Delete() {
    const [stage, setStage] = useState<"ready" | "confirm" | "deleted">(
        "ready",
    );
    return (
        <div className={styles.instrument}>
            <span
                aria-hidden="true"
                className={styles.file}
                data-deleted={stage === "deleted"}
            >
                ▤
            </span>
            <span>
                {stage === "deleted" ? "Draft deleted" : "Untitled draft"}
            </span>
            <div className={styles.row}>
                {stage === "ready" && (
                    <Action onClick={() => setStage("confirm")}>
                        Delete draft
                    </Action>
                )}
                {stage === "confirm" && (
                    <>
                        <Action onClick={() => setStage("deleted")}>
                            Confirm delete
                        </Action>
                        <button
                            className={styles.action}
                            type="button"
                            onClick={() => setStage("ready")}
                        >
                            Cancel
                        </button>
                    </>
                )}
                {stage === "deleted" && (
                    <Action onClick={() => setStage("ready")}>
                        Restore draft
                    </Action>
                )}
            </div>
        </div>
    );
}

function Nft() {
    const [flipped, setFlipped] = useState(false);
    return (
        <div className={styles.instrument}>
            <div className={styles.collectible} data-flipped={flipped}>
                <span aria-hidden="true" />
                <strong>{flipped ? "Open edition" : "Foraged Signal"}</strong>
                <small>
                    {flipped ? "Preview collectible" : "Digital study · 01"}
                </small>
            </div>
            <Action onClick={() => setFlipped(!flipped)}>
                {flipped ? "Show artwork" : "View details"}
            </Action>
        </div>
    );
}

function Switch() {
    const [enabled, setEnabled] = useState(false);
    return (
        <div className={styles.instrument}>
            <button
                type="button"
                role="switch"
                aria-label="Ambient mode"
                aria-checked={enabled}
                data-demo-action
                className={styles.switch}
                onClick={() => setEnabled(!enabled)}
            >
                <span aria-hidden="true" />
            </button>
            <span>{enabled ? "Ambient mode on" : "Ambient mode off"}</span>
        </div>
    );
}

function Heatmap() {
    const [period, setPeriod] = useState(0);
    const [day, setDay] = useState(15);
    const activity = (index: number) =>
        (index * 13 + Math.floor(index / 7) * (period + 3) + period * 2) % 5;
    return (
        <div className={styles.instrument}>
            <div
                className={styles.heatmap}
                aria-label="Sample contribution activity"
            >
                {Array.from({ length: 49 }, (_, index) => (
                    <button
                        type="button"
                        key={index}
                        aria-label={`Day ${index + 1}: ${activity(index)} contributions`}
                        aria-pressed={index === day}
                        onClick={() => setDay(index)}
                        style={
                            { "--activity": activity(index) } as CSSProperties
                        }
                    />
                ))}
            </div>
            <small>
                Day {day + 1} · {activity(day)} contributions
            </small>
            <div className={styles.row}>
                <Action pressed={period === 0} onClick={() => setPeriod(0)}>
                    Recent
                </Action>
                <Action pressed={period === 1} onClick={() => setPeriod(1)}>
                    Previous
                </Action>
            </div>
        </div>
    );
}

const keys = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];
function Keyboard() {
    const [text, setText] = useState("");
    function typeKey(key: string) {
        setText((previous) => (previous.length >= 18 ? key : previous + key));
    }
    return (
        <div
            className={styles.instrument}
            onKeyDown={(event) => {
                if (/^[a-z]$/i.test(event.key))
                    typeKey(event.key.toUpperCase());
                if (event.key === "Backspace") {
                    event.preventDefault();
                    setText((previous) => previous.slice(0, -1));
                }
            }}
        >
            <output className={styles.readout}>{text || "Type a key"}</output>
            <div className={styles.keyboard}>
                {keys.map((row) => (
                    <div key={row}>
                        {[...row].map((key) => (
                            <button
                                type="button"
                                key={key}
                                data-demo-action={
                                    "UI".includes(key) || undefined
                                }
                                onClick={() => typeKey(key)}
                            >
                                {key}
                            </button>
                        ))}
                    </div>
                ))}
            </div>
            <Action onClick={() => setText("")}>Clear keys</Action>
        </div>
    );
}

function Pixel() {
    const [active, setActive] = useState(false);
    return (
        <div className={styles.instrument}>
            <div className={styles.pixel} data-active={active}>
                <Action pressed={active} onClick={() => setActive(!active)}>
                    {active ? "Activated" : "Activate"}
                </Action>
            </div>
        </div>
    );
}

const stops = ["North point", "Market", "Harbor"];
function Location() {
    const [stop, setStop] = useState(0);
    return (
        <div className={styles.instrument}>
            <div className={styles.map} aria-hidden="true" data-stop={stop}>
                <span />
            </div>
            <output className={styles.readout}>{stops[stop]}</output>
            <div className={styles.row}>
                <Action
                    onClick={() =>
                        setStop((stop + stops.length - 1) % stops.length)
                    }
                >
                    Previous
                </Action>
                <Action onClick={() => setStop((stop + 1) % stops.length)}>
                    Next stop
                </Action>
            </div>
        </div>
    );
}

const sampleLink = "https://example.com/preview";
function Copy() {
    const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
    async function copy(event: MouseEvent<HTMLButtonElement>) {
        if (status !== "idle") {
            setStatus("idle");
            return;
        }
        if (!event.isTrusted) {
            setStatus("copied");
            return;
        }
        try {
            await navigator.clipboard.writeText(sampleLink);
            setStatus("copied");
        } catch {
            setStatus("failed");
        }
    }
    return (
        <div className={styles.instrument}>
            <label className={styles.range}>
                <span>Preview link</span>
                <input className={styles.readout} value={sampleLink} readOnly />
            </label>
            <Action onClick={copy}>
                {status === "idle"
                    ? "Copy link"
                    : status === "copied"
                      ? "Copied · Reset"
                      : "Unavailable · Reset"}
            </Action>
        </div>
    );
}

const scenes = {
    knob: Knob,
    wallet: Wallet,
    profile: Profile,
    camera: Camera,
    delete: Delete,
    nft: Nft,
    switch: Switch,
    heatmap: Heatmap,
    keyboard: Keyboard,
    pixel: Pixel,
    location: Location,
    copy: Copy,
};

export function PortfolioPreview({ scene }: { scene: PortfolioScene }) {
    const Component = scenes[scene];
    return (
        <div className={styles.scene}>
            <Component />
        </div>
    );
}
