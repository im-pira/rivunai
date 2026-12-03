import type { CSSProperties } from "react";
import styles from "./component-showcase.module.css";

export type Scene =
    "aperture" | "layers" | "signal" | "shutter" | "dial" | "glide";

const bars = [22, 43, 65, 86, 57, 37, 71, 95, 73, 49, 29, 42, 23];

function pieces(count: number) {
    return Array.from({ length: count }, (_, index) => (
        <span key={index} style={{ "--index": index } as CSSProperties} />
    ));
}

export function PreviewScene({
    scene,
    value,
}: {
    scene: Scene;
    value: number;
}) {
    return (
        <div
            aria-hidden="true"
            className={styles.artwork}
            data-scene={scene}
            style={{ "--step": value } as CSSProperties}
        >
            {scene === "aperture" && pieces(3)}
            {scene === "layers" && pieces(3)}
            {scene === "shutter" && pieces(5)}
            {scene === "dial" && <span />}
            {scene === "glide" && <span />}
            {scene === "signal" &&
                bars.map((height, index) => (
                    <span
                        key={index}
                        style={{
                            transform: `scaleY(${(height / 100) * (0.33 + value * 0.31)})`,
                        }}
                    />
                ))}
        </div>
    );
}
