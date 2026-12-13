import GlowButton, {
    type GlowButtonProps,
} from "@/registry/glow-button/glow-button";
export default function GlowButtonExample(props: GlowButtonProps) {
    return (
        <div className="grid min-h-full w-full font-[system-ui] place-items-center bg-[#0a0a0a] px-6">
            <GlowButton {...props} />
        </div>
    );
}
