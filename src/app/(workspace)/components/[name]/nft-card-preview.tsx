"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import NFTCardExample from "@/examples/nft-card";
import { nftDefaults } from "@/registry/nft-card/nft-defaults";
import { ComponentPreview } from "./component-preview";

const maxMarketValue = 5;
const replaySteps = [
    { selector: "[data-demo-nft-art]", delay: 100, pressDuration: 1600 },
];

export function NFTCardPreview({
    name,
    code,
}: {
    name: string;
    code: ReactNode;
}) {
    const [settings, setSettings] = useState(nftDefaults);

    return (
        <ComponentPreview
            name={name}
            code={code}
            replaySteps={replaySteps}
            onReset={() => setSettings(nftDefaults)}
            customization={
                <>
                    <label>
                        Market value{" "}
                        <output>{settings.marketValue.toFixed(2)} ETH</output>
                        <input
                            type="range"
                            min={0}
                            max={maxMarketValue}
                            step={0.05}
                            value={settings.marketValue}
                            style={
                                {
                                    "--range-fill": `${(settings.marketValue / maxMarketValue) * 100}%`,
                                } as CSSProperties
                            }
                            onChange={(event) =>
                                setSettings({
                                    ...settings,
                                    marketValue: event.target.valueAsNumber,
                                })
                            }
                        />
                    </label>
                    <label>
                        Ownership share <output>{settings.ownership}%</output>
                        <input
                            type="range"
                            min={0}
                            max={100}
                            value={settings.ownership}
                            style={
                                {
                                    "--range-fill": `${settings.ownership}%`,
                                } as CSSProperties
                            }
                            onChange={(event) =>
                                setSettings({
                                    ...settings,
                                    ownership: event.target.valueAsNumber,
                                })
                            }
                        />
                    </label>
                </>
            }
        >
            <NFTCardExample {...settings} />
        </ComponentPreview>
    );
}
