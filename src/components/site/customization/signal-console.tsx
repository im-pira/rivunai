import type { CSSProperties } from "react";
import styles from "./customization.module.css";

export type SignalSettings = {
    level: number;
    tone: number;
    mode: "Mono" | "Stereo";
    accent: string;
    running: boolean;
};

export const defaultSignalSettings: SignalSettings = {
    level: 64,
    tone: 42,
    mode: "Stereo",
    accent: "#b8cbb5",
    running: true,
};

function waveform(level: number, tone: number, phase: number) {
    const amplitude = (level / 100) * 20;
    const frequency = 2 + (tone / 100) * 5;
    return Array.from({ length: 101 }, (_, index) => {
        const progress = index / 100;
        const wave = Math.sin(progress * Math.PI * 2 * frequency + phase);
        const envelope = Math.sin(progress * Math.PI) ** 0.65;
        const y = 24 + wave * amplitude * envelope;
        return `${index ? "L" : "M"}${index * 3} ${y.toFixed(2)}`;
    }).join(" ");
}

function Dial({
    label,
    value,
    onChange,
}: {
    label: string;
    value: number;
    onChange: (value: number) => void;
}) {
    return (
        <label className={styles.dialControl}>
            <span className={styles.dial}>
                <span
                    className={styles.dialFace}
                    style={
                        {
                            "--angle": `${value * 2.7 - 135}deg`,
                        } as CSSProperties
                    }
                >
                    <span />
                </span>
                <input
                    type="range"
                    min={0}
                    max={100}
                    value={value}
                    onChange={(event) => onChange(event.target.valueAsNumber)}
                    aria-label={`Console ${label.toLowerCase()}`}
                />
            </span>
            <span>{label}</span>
        </label>
    );
}

export function SignalConsole({
    settings,
    onChange,
}: {
    settings: SignalSettings;
    onChange: (settings: Partial<SignalSettings>) => void;
}) {
    const { level, tone, mode, accent, running } = settings;
    const signal = running ? level : 0;

    return (
        <div
            className={styles.console}
            style={{ "--signal-accent": accent } as CSSProperties}
        >
            <div className={styles.consoleHeader}>
                <h3>Signal Console</h3>
                <button
                    type="button"
                    className={styles.monitorSwitch}
                    role="switch"
                    aria-label="Signal monitor"
                    aria-checked={running}
                    onClick={() => onChange({ running: !running })}
                >
                    <span aria-hidden="true" />
                    {running ? "Active" : "Standby"}
                </button>
            </div>
            <div className={styles.monitor}>
                <svg
                    viewBox="0 0 300 48"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                >
                    <path
                        className={styles.monitorGrid}
                        d="M0 12H300M0 24H300M0 36H300M50 0V48M100 0V48M150 0V48M200 0V48M250 0V48"
                    />
                    {mode === "Stereo" && (
                        <path
                            className={styles.secondaryWave}
                            d={waveform(signal * 0.72, tone, 1.6)}
                        />
                    )}
                    <path
                        className={styles.primaryWave}
                        d={waveform(signal, tone, 0)}
                    />
                </svg>
                <div className={styles.monitorReadout}>
                    <span>{mode === "Stereo" ? "L / R" : "MONO"}</span>
                    <span>{signal}%</span>
                </div>
            </div>
            <div className={styles.hardware}>
                <Dial
                    label="Level"
                    value={level}
                    onChange={(value) => onChange({ level: value })}
                />
                <Dial
                    label="Tone"
                    value={tone}
                    onChange={(value) => onChange({ tone: value })}
                />
            </div>
        </div>
    );
}
