"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import WalletHolderExample from "@/examples/wallet-holder";
import { walletDefaults } from "@/registry/wallet-holder/wallet-defaults";
import { ComponentPreview } from "./component-preview";
import styles from "./detail.module.css";

const minDuration = 280;
const maxDuration = 1000;
const replaySteps = [
    { selector: 'button[aria-label="Gold card"]', delay: 100 },
    { selector: 'button[aria-label="Gold card"]', delay: 1240 },
    { selector: 'button[aria-label="Red card"]', delay: 2380 },
    { selector: 'button[aria-label="Red card"]', delay: 3520 },
];

export function WalletHolderPreview({
    name,
    code,
}: {
    name: string;
    code: ReactNode;
}) {
    const [settings, setSettings] = useState(walletDefaults);

    return (
        <ComponentPreview
            name={name}
            code={code}
            replaySteps={replaySteps}
            onReset={() => setSettings(walletDefaults)}
            customization={
                <>
                    <label>
                        Display balance (USD)
                        <input
                            className={styles.customizeInput}
                            type="number"
                            min={0}
                            value={settings.balance}
                            onChange={(event) => {
                                setSettings({
                                    ...settings,
                                    balance: Math.max(
                                        0,
                                        event.target.valueAsNumber || 0,
                                    ),
                                });
                            }}
                        />
                    </label>
                    <label>
                        Card animation duration{" "}
                        <output>{settings.animationDuration}ms</output>
                        <input
                            type="range"
                            min={minDuration}
                            max={maxDuration}
                            step={20}
                            value={settings.animationDuration}
                            style={
                                {
                                    "--range-fill": `${((settings.animationDuration - minDuration) / (maxDuration - minDuration)) * 100}%`,
                                } as CSSProperties
                            }
                            onChange={(event) =>
                                setSettings({
                                    ...settings,
                                    animationDuration:
                                        event.target.valueAsNumber,
                                })
                            }
                        />
                    </label>
                </>
            }
        >
            <div className={styles.walletPreview}>
                <WalletHolderExample {...settings} />
            </div>
        </ComponentPreview>
    );
}
