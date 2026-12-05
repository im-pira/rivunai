import Icon from "./attachment-icon";

export default function AttachmentMenu({
    onLocation,
}: {
    onLocation: () => void;
}) {
    return (
        <div className="grid grid-cols-3 gap-1.5">
            {(
                [
                    { name: "Media", icon: "media" },
                    { name: "Document", icon: "file" },
                    { name: "Location", icon: "pin" },
                ] as const
            ).map((item) => (
                <button
                    key={item.name}
                    disabled={item.icon !== "pin"}
                    data-demo-location={item.icon === "pin" ? "" : undefined}
                    onClick={onLocation}
                    className="flex min-w-0 items-center justify-center gap-2 rounded-lg @max-[360px]/tracking:flex-col @max-[360px]/tracking:gap-1 @max-[360px]/tracking:px-1 border border-neutral-200/70 bg-[#f7f7f6] px-2 py-2.5 text-xs font-medium text-neutral-600 transition-colors hover:bg-neutral-100 disabled:opacity-50"
                >
                    <Icon name={item.icon} size={15} />
                    {item.name}
                </button>
            ))}
        </div>
    );
}
