"use client";

import { Heart } from "lucide-react";
import {
    motion,
    useMotionTemplate,
    useReducedMotion,
    useSpring,
} from "motion/react";
import { useEffect, useState } from "react";
import { setFavourite, useFavourites } from "@/hooks/use-favourites";
import styles from "./detail.module.css";

const rays = [
    [-15, -8],
    [-2, -16],
    [12, -12],
    [16, 3],
    [7, 13],
    [-12, 11],
];
const burstTransition = { duration: 0.28, ease: [0.23, 1, 0.32, 1] as const };

export function FavouriteButton({
    name,
    label = "Favourite component",
}: {
    name: string;
    label?: string;
}) {
    const favourite = useFavourites().includes(name);
    const reduceMotion = useReducedMotion();
    const [burst, setBurst] = useState(0);
    const scale = useSpring(1, { duration: 0.5, bounce: 0.2 });
    const transform = useMotionTemplate`scale(${scale})`;

    useEffect(() => {
        if (!favourite || reduceMotion) scale.jump(1);
    }, [favourite, reduceMotion, scale]);

    function toggle() {
        setFavourite(name, !favourite);

        if (!favourite && !reduceMotion) {
            scale.jump(1.24);
            scale.set(1);
            setBurst((value) => value + 1);
        }
    }

    return (
        <button
            type="button"
            className={`${styles.iconButton} ${styles.favouriteButton}`}
            aria-label={label}
            aria-pressed={favourite}
            title={favourite ? "Remove from favourites" : "Add to favourites"}
            onClick={toggle}
        >
            <motion.span
                className={styles.favouriteHeart}
                style={{ transform }}
                aria-hidden="true"
            >
                <Heart size={15} />
            </motion.span>
            {favourite && !reduceMotion && burst > 0 && (
                <motion.span
                    key={burst}
                    className={styles.favouriteSparkles}
                    aria-hidden="true"
                    initial={{ opacity: 1 }}
                    animate={{ opacity: [1, 0.85, 0] }}
                    transition={{
                        duration: burstTransition.duration,
                        times: [0, 0.35, 1],
                        ease: "easeOut",
                    }}
                    onAnimationComplete={() =>
                        setBurst((value) => (value === burst ? 0 : value))
                    }
                >
                    {rays.map(([x, y]) => (
                        <motion.span
                            key={x}
                            initial={{
                                transform: `translate(${x * 0.45}px, ${y * 0.45}px) scale(1)`,
                            }}
                            animate={{
                                transform: `translate(${x}px, ${y}px) scale(0.55)`,
                            }}
                            transition={burstTransition}
                        />
                    ))}
                </motion.span>
            )}
        </button>
    );
}
