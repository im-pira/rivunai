import type { CSSProperties } from "react";
import CameraControlPanel from "./experiments/camera-control-panel/camera-control-panel";
import CopyComponent from "./experiments/copy-component/copy-component";
import DeleteButton from "./experiments/delete-button/delete-button";
import GithubHeatmap from "./experiments/github-heatmap/github-heatmap";
import Keyboard from "./experiments/keyboard/keyboard";
import Knob from "./experiments/knob/knob";
import LocationTracking from "./experiments/location-tracking/location-tracking";
import NftCard from "./experiments/nft-card/nft-card";
import RetroSkeuomo from "./experiments/retro-skeuomo/retro-skeuomo";
import PixelButton from "./experiments/pixel-button/pixel-button";
import ProfileCard from "./experiments/profile-card/profile-card";
import SwitchButton from "./experiments/switch-button/switch-button";
import WalletHolder from "./experiments/wallet-holder/wallet-holder";
import styles from "./component-showcase.module.css";

// Original experiments from im-pira/micro_ui at ad87b9f. These dimensions fit
// the original designs inside the existing cards without reflowing them.
const experiments = {
    knob: [Knob, 300, 286],
    wallet: [WalletHolder, 404, 365],
    profile: [ProfileCard, 420, 440],
    camera: [CameraControlPanel, 710, 405],
    delete: [DeleteButton, 225, 136],
    nft: [NftCard, 724, 418],
    switch: [SwitchButton, 386, 230],
    heatmap: [GithubHeatmap, 968, 420],
    keyboard: [Keyboard, 1220, 520],
    pixel: [PixelButton, 464, 220],
    location: [LocationTracking, 610, 650],
    copy: [CopyComponent, 245, 140],
    "retro-skeuomo": [RetroSkeuomo, 474, 230],
} as const;

export type PortfolioScene = keyof typeof experiments;

export function PortfolioPreview({
    scene,
    running,
}: {
    scene: PortfolioScene;
    running: boolean;
}) {
    const [Experiment, width, height] = experiments[scene];

    return (
        <div className={styles.experimentViewport}>
            <div
                className={styles.experimentStage}
                data-portfolio-scene={scene}
                style={
                    {
                        "--experiment-width": width,
                        "--experiment-height": height,
                    } as CSSProperties
                }
            >
                <Experiment running={running} />
            </div>
        </div>
    );
}
