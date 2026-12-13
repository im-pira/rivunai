import LoveToggle, {
    type LoveToggleProps,
} from "@/registry/love-toggle/love-toggle";
export default function LoveToggleExample(props: LoveToggleProps) {
    return (
        <div className="grid min-h-full w-full place-items-center bg-[#f3f3f3]">
            <LoveToggle {...props} />
        </div>
    );
}
