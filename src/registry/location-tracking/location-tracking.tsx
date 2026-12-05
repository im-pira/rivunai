"use client";

import { useCallback, useState } from "react";
import {
    AnimatePresence,
    LayoutGroup,
    motion,
    MotionConfig,
    useReducedMotion,
} from "framer-motion";
import { Plus } from "lucide-react";
import Icon from "./attachment-icon";
import AttachmentMenu from "./attachment-menu";
import DurationPicker from "./duration-picker";
import LocationCard from "./location-card";
import MapPanel from "./map-panel";
import {
    CENTER,
    defaultPinColor,
    easeOut,
    formatTime,
    mapZoom,
    spring,
} from "./location";
import type { Mode, Point, Stage } from "./location";

export type LocationDraft = {
    mode: Mode | null;
    point: Point;
    expiresAt: number | null;
    message: string;
};

export type LocationTrackingProps = {
    initialPoint?: Point;
    initialMessage?: string;
    zoom?: number;
    pinColor?: string;
    onZoomChange?: (zoom: number) => void;
    onSend?: (draft: LocationDraft) => void;
};

export default function LocationTracking({
    initialPoint = CENTER,
    initialMessage = "",
    zoom,
    pinColor = defaultPinColor,
    onZoomChange,
    onSend,
}: LocationTrackingProps) {
    const [stage, setStage] = useState<Stage>("idle");
    const [mode, setMode] = useState<Mode>("pin");
    const [point, setPoint] = useState<Point>(initialPoint);
    const [message, setMessage] = useState(initialMessage);
    const [expiresAt, setExpiresAt] = useState<number | null>(null);
    const [sent, setSent] = useState<LocationDraft | null>(null);
    const until = expiresAt === null ? "" : formatTime(expiresAt);

    const boundedZoom =
        zoom === undefined
            ? undefined
            : Math.min(mapZoom.max, Math.max(mapZoom.min, zoom));

    const reduced = useReducedMotion();
    const picker = stage === "picker";
    const mapOpen = picker || stage === "location";
    const attached = stage === "preview";
    const canSend = attached || Boolean(message.trim());
    const showSent = sent && stage === "idle";

    const openPicker = useCallback(() => setStage("picker"), []);
    const close = useCallback(() => setStage("idle"), []);

    function attach(type: Mode) {
        setMode(type);
        setStage("preview");
    }

    function send() {
        if (!canSend) return;
        const draft = {
            mode: attached ? mode : null,
            point,
            expiresAt: attached && mode === "live" ? expiresAt : null,
            message: message.trim(),
        };
        setSent(draft);
        onSend?.(draft);
        setStage("idle");
        setMessage("");
    }

    return (
        <MotionConfig reducedMotion="user" transition={{ layout: spring }}>
            <LayoutGroup>
                <div className="flex min-h-full w-full items-center justify-center bg-[#f5f5f4] px-[clamp(0.625rem,4vi,1.25rem)] py-[var(--location-composer-padding,1.5rem)] text-neutral-900 sm:py-[var(--location-composer-padding,3rem)] @container/tracking">
                    <motion.div
                        layout
                        layoutDependency={stage}
                        className={`min-w-0 max-w-[calc(100%_-_clamp(0px,calc(120px_-_25cqw),24px))] ${picker ? "w-[560px]" : "w-[390px]"}`}
                    >
                        {showSent && (
                            <div className="mb-3 flex flex-col items-end gap-2">
                                {sent.mode && (
                                    <LocationCard
                                        mode={sent.mode}
                                        point={sent.point}
                                        zoom={boundedZoom}
                                        pinColor={pinColor}
                                        until={
                                            sent.expiresAt === null
                                                ? ""
                                                : formatTime(sent.expiresAt)
                                        }
                                        sent
                                    />
                                )}
                                {sent.message && (
                                    <motion.div
                                        key={sent.message}
                                        initial={{
                                            opacity: 0,
                                            transform: reduced
                                                ? "none"
                                                : "translateY(6px)",
                                        }}
                                        animate={{
                                            opacity: 1,
                                            transform: "none",
                                        }}
                                        transition={{
                                            duration: 0.18,
                                            ease: easeOut,
                                        }}
                                        className="max-w-[85%] break-words rounded-xl bg-neutral-800 px-4 py-2.5 text-sm text-white"
                                    >
                                        {sent.message}
                                    </motion.div>
                                )}
                            </div>
                        )}

                        <div className="relative rounded-xl border border-[#dededc]/70 bg-white p-2 shadow-[0_1px_2px_#00000004,0_4px_12px_#00000006]">
                            <AnimatePresence mode="popLayout" initial={false}>
                                {stage !== "idle" && !attached && (
                                    <motion.div
                                        key={mapOpen ? "map" : stage}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{
                                            opacity: 0,
                                            pointerEvents: "none",
                                        }}
                                        transition={{
                                            duration: 0.16,
                                            ease: easeOut,
                                        }}
                                    >
                                        {stage === "menu" && (
                                            <AttachmentMenu
                                                onLocation={() => {
                                                    setPoint(initialPoint);
                                                    setStage("location");
                                                }}
                                            />
                                        )}
                                        {mapOpen && (
                                            <MapPanel
                                                picker={picker}
                                                point={point}
                                                zoom={boundedZoom}
                                                pinColor={pinColor}
                                                onZoomChange={onZoomChange}
                                                onChange={setPoint}
                                                onExpand={openPicker}
                                                onClose={
                                                    picker
                                                        ? () =>
                                                              setStage(
                                                                  "location",
                                                              )
                                                        : close
                                                }
                                                onRequest={() =>
                                                    attach("request")
                                                }
                                                onLive={() =>
                                                    setStage("duration")
                                                }
                                                onConfirm={() => attach("pin")}
                                            />
                                        )}
                                        {stage === "duration" && (
                                            <DurationPicker
                                                onClose={() =>
                                                    setStage("location")
                                                }
                                                onConfirm={(minutes) => {
                                                    setExpiresAt(
                                                        Date.now() +
                                                            minutes * 60000,
                                                    );
                                                    attach("live");
                                                }}
                                            />
                                        )}
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {attached && (
                                <LocationCard
                                    mode={mode}
                                    point={point}
                                    zoom={boundedZoom}
                                    pinColor={pinColor}
                                    until={until}
                                    onRemove={close}
                                    onEdit={
                                        mode === "pin" ? openPicker : undefined
                                    }
                                />
                            )}

                            <motion.div
                                layout="position"
                                layoutDependency={stage}
                            >
                                <input
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    onKeyDown={(e) =>
                                        e.key === "Enter" && send()
                                    }
                                    placeholder="Write a message..."
                                    className="block w-full bg-transparent px-1.5 pb-1.5 pt-2 text-[clamp(13px,calc(24px_-_2cqw),16px)]/5 text-neutral-800 outline-none placeholder:text-neutral-400"
                                />
                                <div className="flex items-center gap-1.5">
                                    <button
                                        onClick={() =>
                                            setStage(
                                                stage === "idle"
                                                    ? "menu"
                                                    : "idle",
                                            )
                                        }
                                        className="flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-md text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900 active:scale-95"
                                        aria-label="Toggle attachments"
                                    >
                                        <motion.span
                                            animate={{
                                                transform:
                                                    stage === "idle" || reduced
                                                        ? "rotate(0deg)"
                                                        : "rotate(45deg)",
                                            }}
                                            transition={spring}
                                        >
                                            <Plus size={16} strokeWidth={1.8} />
                                        </motion.span>
                                    </button>
                                    <span className="select-none text-[10px] text-neutral-400">
                                        {attached
                                            ? "Location attached"
                                            : "Add attachment"}
                                    </span>
                                    <motion.button
                                        whileTap={
                                            reduced
                                                ? undefined
                                                : { scale: 0.96 }
                                        }
                                        transition={{
                                            duration: 0.12,
                                            ease: easeOut,
                                        }}
                                        onClick={send}
                                        disabled={!canSend}
                                        aria-label="Send message"
                                        className="ml-auto flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-md bg-gradient-to-b from-neutral-700 to-neutral-900 text-white shadow-[inset_0_1px_1px_#ffffff40,0_1px_2px_#00000020] transition-colors disabled:cursor-default disabled:bg-none disabled:bg-neutral-100 disabled:text-neutral-400 disabled:shadow-none"
                                    >
                                        <Icon name="send" size={16} />
                                    </motion.button>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </LayoutGroup>
        </MotionConfig>
    );
}
