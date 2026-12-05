import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { LocateFixed, Maximize, Minus, Plus, X } from "lucide-react";
import CityMap from "./city-map";
import Icon from "./attachment-icon";
import {
    CENTER,
    formatAddress,
    iconButton,
    mapZoom,
    primaryButton,
} from "./location";
import type { Point } from "./location";

export default function MapPanel({
    picker,
    point,
    zoom: controlledZoom,
    pinColor,
    onZoomChange,
    onChange,
    onExpand,
    onClose,
    onRequest,
    onLive,
    onConfirm,
}: {
    picker: boolean;
    point: Point;
    zoom?: number;
    pinColor: string;
    onZoomChange?: (zoom: number) => void;
    onChange: (point: Point) => void;
    onExpand: () => void;
    onClose: () => void;
    onRequest: () => void;
    onLive: () => void;
    onConfirm: () => void;
}) {
    const [pickerZoom, setPickerZoom] = useState(mapZoom.min);
    const zoom = controlledZoom ?? (picker ? pickerZoom : mapZoom.min);
    const [progress, setProgress] = useState(0);
    const located = progress === 1;
    const [address, setAddress] = useState(() => formatAddress(point));

    useEffect(() => {
        if (picker) return;
        const start = performance.now();

        const timer = window.setInterval(() => {
            const progress = Math.min(1, (performance.now() - start) / 3000);
            setProgress(progress);

            if (progress === 1) window.clearInterval(timer);
        }, 50);

        return () => window.clearInterval(timer);
    }, [picker]);

    function changeZoom(value: number) {
        if (controlledZoom === undefined) setPickerZoom(value);
        onZoomChange?.(value);
    }

    function close() {
        if (picker) {
            setPickerZoom(mapZoom.min);
            setProgress(0);
        }
        onClose();
    }

    function recenter() {
        changeZoom(mapZoom.min);
        onChange({ ...CENTER });
        setAddress(formatAddress(CENTER));
    }

    return (
        <div className="rounded-xl border border-neutral-200">
            <motion.div
                layout
                layoutDependency={picker}
                className={`relative select-none overflow-hidden rounded-t-[11px] ${picker ? "h-[min(clamp(150px,calc(84cqw_-_129px),330px),var(--location-picker-max-height,330px))]" : "h-[min(clamp(190px,calc(30cqw_+_75px),235px),var(--location-map-max-height,235px))]"}`}
            >
                <div className="absolute inset-0">
                    <CityMap
                        point={point}
                        scanning={!picker && !located}
                        picker={picker}
                        zoom={zoom}
                        pinColor={pinColor}
                        onChange={onChange}
                        onAddressChange={setAddress}
                        onClick={onExpand}
                    />
                </div>

                <div className="pointer-events-none absolute left-3 top-3 max-w-[calc(100%_-_4rem)] rounded-lg bg-white/95 px-3 py-2 shadow-sm backdrop-blur-md">
                    <p className="text-xs font-semibold text-neutral-800">
                        {picker
                            ? "Choose a location"
                            : located
                              ? "Map ready"
                              : "Opening map"}
                    </p>
                    <p className="mt-1 text-[11px] text-neutral-500">
                        {picker
                            ? "Drag the pin or tap the map"
                            : "Schematic preview"}
                    </p>
                </div>

                <div className="absolute right-2.5 top-2.5 flex flex-col gap-1.5">
                    <button
                        className={`${iconButton} bg-white/95 shadow-sm @max-[420px]/tracking:size-[var(--location-map-control-size,1.75rem)]`}
                        onClick={close}
                        aria-label="Close map"
                    >
                        <X size={15} />
                    </button>

                    {picker ? (
                        <>
                            <button
                                className={`${iconButton} bg-white/95 shadow-sm @max-[420px]/tracking:size-[var(--location-map-control-size,1.75rem)]`}
                                onClick={() =>
                                    changeZoom(
                                        Math.min(
                                            mapZoom.max,
                                            zoom + mapZoom.step,
                                        ),
                                    )
                                }
                                aria-label="Zoom in"
                            >
                                <Plus size={16} />
                            </button>
                            <button
                                className={`${iconButton} bg-white/95 shadow-sm @max-[420px]/tracking:size-[var(--location-map-control-size,1.75rem)]`}
                                onClick={() =>
                                    changeZoom(
                                        Math.max(
                                            mapZoom.min,
                                            zoom - mapZoom.step,
                                        ),
                                    )
                                }
                                aria-label="Zoom out"
                            >
                                <Minus size={16} />
                            </button>
                            <button
                                className={`${iconButton} bg-white/95 shadow-sm @max-[420px]/tracking:size-[var(--location-map-control-size,1.75rem)]`}
                                onClick={recenter}
                                aria-label="Recenter"
                            >
                                <LocateFixed size={15} />
                            </button>
                        </>
                    ) : (
                        <button
                            className={`${iconButton} bg-white/95 shadow-sm @max-[420px]/tracking:size-[var(--location-map-control-size,1.75rem)]`}
                            onClick={onExpand}
                            aria-label="Expand map"
                        >
                            <Maximize size={14} />
                        </button>
                    )}
                </div>

                {!picker && (
                    <div className="absolute inset-x-3 bottom-3 flex gap-2">
                        <button
                            onClick={onRequest}
                            className="flex-1 cursor-pointer rounded-lg bg-white/95 py-2.5 text-xs font-medium text-neutral-700 shadow-sm backdrop-blur-md active:scale-[.97]"
                        >
                            Request location
                        </button>
                        <button
                            disabled={!located}
                            onClick={onLive}
                            className={`${primaryButton} flex-1`}
                        >
                            {located ? "Share live" : "Opening map…"}
                        </button>
                    </div>
                )}
            </motion.div>

            <motion.div layout="position" layoutDependency={picker}>
                {picker ? (
                    <div className="flex items-center gap-3 p-3 @max-[360px]/tracking:flex-wrap">
                        <div className="text-neutral-500">
                            <Icon name="pin" size={20} />
                        </div>
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-xs font-semibold text-neutral-800">
                                {address}
                            </p>
                            <p className="mt-1 text-[11px] text-neutral-400">
                                Selected location
                            </p>
                        </div>
                        <button
                            className={`${primaryButton} @max-[360px]/tracking:w-full`}
                            data-confirm-location
                            onClick={onConfirm}
                        >
                            Confirm location
                        </button>
                    </div>
                ) : (
                    <button
                        onClick={onExpand}
                        className="flex w-full cursor-pointer items-center justify-center gap-2 py-2.5 text-[11px] text-neutral-500 transition-colors hover:bg-neutral-50"
                    >
                        <Icon name="pin" size={13} /> Choose a different
                        location
                    </button>
                )}
            </motion.div>
        </div>
    );
}
