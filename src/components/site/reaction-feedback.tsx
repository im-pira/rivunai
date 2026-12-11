"use client";

import {
    motion,
    useMotionTemplate,
    useReducedMotion,
    useSpring,
} from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./reaction-feedback.module.css";

const rays = [
    [-15, -8],
    [-2, -16],
    [12, -12],
    [16, 3],
    [7, 13],
    [-12, 11],
];
const burstTransition = { duration: 0.28, ease: [0.23, 1, 0.32, 1] as const };

export function ReactionFeedback({
    active,
    burst,
    children,
}: {
    active: boolean;
    burst: number;
    children: ReactNode;
}) {
    const reduceMotion = useReducedMotion();
    const [completedBurst, setCompletedBurst] = useState(0);
    const lastBurst = useRef(0);
    const scale = useSpring(1, { duration: 0.5, bounce: 0.2 });
    const transform = useMotionTemplate`scale(${scale})`;

    useEffect(() => {
        const justActivated = burst > lastBurst.current;
        lastBurst.current = burst;
        if (!active || reduceMotion) {
            scale.jump(1);
        } else if (justActivated) {
            scale.jump(1.24);
            scale.set(1);
        }
    }, [active, burst, reduceMotion, scale]);

    return (
        <>
            <motion.span
                className={styles.icon}
                style={{ transform }}
                aria-hidden="true"
            >
                {children}
            </motion.span>
            {active && !reduceMotion && burst > completedBurst && (
                <motion.span
                    key={burst}
                    className={styles.sparkles}
                    aria-hidden="true"
                    initial={{ opacity: 1 }}
                    animate={{ opacity: [1, 0.85, 0] }}
                    transition={{
                        duration: burstTransition.duration,
                        times: [0, 0.35, 1],
                        ease: "easeOut",
                    }}
                    onAnimationComplete={() =>
                        setCompletedBurst((value) => Math.max(value, burst))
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
        </>
    );
}
