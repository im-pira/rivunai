import type { Metadata } from "next";
import Link from "next/link";
import styles from "./preview.module.css";

export const metadata: Metadata = {
    title: "Logo concepts",
    robots: { index: false, follow: false },
};

type Region = readonly [x: number, y: number, width: number, height: number];

// Regions on the original 1536 × 1024 concept board.
const concepts = [
    {
        name: "Mortise 01",
        artwork: { lockup: [45, 184, 447, 92], icon: [48, 190, 168, 81] },
    },
    {
        name: "Mortise 02",
        artwork: { lockup: [555, 148, 427, 144], icon: [560, 151, 140, 138] },
    },
    {
        name: "Mortise 03",
        artwork: { lockup: [1048, 176, 451, 103], icon: [1051, 179, 166, 97] },
    },
    {
        name: "Counter 01",
        artwork: { lockup: [48, 642, 442, 149], icon: [51, 646, 152, 141] },
    },
    {
        name: "Counter 02",
        artwork: { lockup: [548, 642, 447, 150], icon: [551, 646, 157, 142] },
    },
    {
        name: "Counter 03",
        artwork: { lockup: [1055, 639, 443, 153], icon: [1058, 643, 154, 146] },
    },
] as const satisfies readonly {
    name: string;
    artwork: { lockup: Region; icon: Region };
}[];

function Artwork({
    region,
    label,
    size,
}: {
    region: Region;
    label?: string;
    size?: number;
}) {
    const [x, y, width, height] = region;

    return (
        <span
            role={label ? "img" : undefined}
            aria-label={label}
            aria-hidden={label ? undefined : true}
            className={styles.artwork}
            style={{
                aspectRatio: `${width} / ${height}`,
                backgroundSize: `${(1536 / width) * 100}% ${(1024 / height) * 100}%`,
                backgroundPosition: `${(x / (1536 - width)) * 100}% ${(y / (1024 - height)) * 100}%`,
                inlineSize: size
                    ? (width / Math.max(width, height)) * size
                    : undefined,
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
                    Six monochrome studies with wordmarks and 16 px and 32 px
                    favicon previews.
                </p>
            </header>

            <div className={styles.grid}>
                {concepts.map((concept) => (
                    <section className={styles.concept} key={concept.name}>
                        <h2>{concept.name}</h2>
                        {(["light", "dark"] as const).map((theme) => {
                            const { lockup, icon } = concept.artwork;

                            return (
                                <div
                                    className={styles.sample}
                                    data-background={theme}
                                    key={theme}
                                >
                                    <Artwork
                                        region={lockup}
                                        label={`${concept.name} and rivunai wordmark on ${theme}`}
                                    />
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
                                                        region={icon}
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
