"use client";

import { Heart } from "lucide-react";
import { useState } from "react";
import { ReactionFeedback } from "@/components/site/reaction-feedback";
import { setFavourite, useFavourites } from "@/hooks/use-favourites";
import styles from "./detail.module.css";

export function FavouriteButton({
    name,
    label = "Favourite component",
}: {
    name: string;
    label?: string;
}) {
    const favourite = useFavourites().includes(name);
    const [burst, setBurst] = useState(0);

    function toggle() {
        setFavourite(name, !favourite);
        if (!favourite) setBurst((value) => value + 1);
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
            <ReactionFeedback active={favourite} burst={burst}>
                <Heart size={15} />
            </ReactionFeedback>
        </button>
    );
}
