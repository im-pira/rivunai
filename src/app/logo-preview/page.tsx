import type { Metadata } from "next";
import Link from "next/link";
import styles from "./preview.module.css";

export const metadata: Metadata = {
    title: "Logo concepts",
    robots: { index: false, follow: false },
};

type Region = readonly [x: number, y: number, width: number, height: number];

const board = {
    url: "/rivunai-abstract-marks.png",
    width: 1536,
    height: 1024,
};

const boardMarks = [
    ["Slip", [102, 96, 194, 200]],
    ["Cairn", [481, 90, 193, 210]],
    ["Crescent", [854, 119, 219, 156]],
    ["Quarry", [1237, 99, 209, 190]],
    ["Trilobe", [85, 412, 220, 202]],
    ["Offset", [474, 412, 205, 207]],
    ["Window", [839, 436, 243, 160]],
    ["Basin", [1224, 448, 238, 136]],
    ["Shear", [85, 745, 211, 204]],
    ["Portal", [471, 747, 208, 201]],
    ["Sweep", [838, 753, 239, 183]],
] as const satisfies readonly (readonly [name: string, region: Region])[];

const concepts = [
    ...boardMarks.map(([name, region]) => ({ name, region, source: board })),
    {
        name: "Notch",
        region: [265, 220, 763, 824] as const,
        source: { url: "/rivunai-notch-mark.png", width: 1254, height: 1254 },
    },
];

function Artwork({
    concept,
    label,
    size,
}: {
    concept: (typeof concepts)[number];
    label: string;
    size: number;
}) {
    const {
        region: [x, y, width, height],
        source,
    } = concept;

    return (
        <span
            role="img"
            aria-label={label}
            className={styles.artwork}
            style={{
                aspectRatio: `${width} / ${height}`,
                backgroundImage: `url(${source.url})`,
                backgroundSize: `${(source.width / width) * 100}% ${(source.height / height) * 100}%`,
                backgroundPosition: `${(x / (source.width - width)) * 100}% ${(y / (source.height - height)) * 100}%`,
                inlineSize: (width / Math.max(width, height)) * size,
            }}
        />
    );
}

export default function LogoPreviewPage() {
    return (
        <main className={styles.page}>
            <header className={styles.header}>
                <Link href="/" className={styles.home}>
                    Rivunai
                </Link>
                <h1>Logo concepts</h1>
                <p>
                    Twelve abstract marks with light and dark treatments and 16
                    px and 32 px favicon previews.
                </p>
            </header>

            <div className={styles.grid}>
                {concepts.map((concept) => (
                    <section className={styles.concept} key={concept.name}>
                        <h2>{concept.name}</h2>
                        {(["light", "dark"] as const).map((theme) => {
                            return (
                                <div
                                    className={styles.sample}
                                    data-background={theme}
                                    key={theme}
                                >
                                    <div className={styles.lockup}>
                                        <Artwork
                                            concept={concept}
                                            label={`${concept.name} mark on ${theme}`}
                                            size={44}
                                        />
                                        <span className={styles.wordmark}>
                                            rivunai
                                        </span>
                                    </div>
                                    <div
                                        className={styles.favicons}
                                        aria-label={`${theme} favicon previews`}
                                    >
                                        {[16, 32].map((size) => (
                                            <span
                                                className={styles.favicon}
                                                key={size}
                                            >
                                                <span
                                                    className={
                                                        styles.faviconFrame
                                                    }
                                                    style={{
                                                        width: size,
                                                        height: size,
                                                    }}
                                                >
                                                    <Artwork
                                                        concept={concept}
                                                        label={`${concept.name} favicon at ${size} pixels`}
                                                        size={size - 2}
                                                    />
                                                </span>
                                                <span>{size} px</span>
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </section>
                ))}
            </div>
        </main>
    );
}
