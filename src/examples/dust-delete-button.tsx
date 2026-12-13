import DustDeleteButton, {
    type DustDeleteButtonProps,
} from "@/registry/dust-delete-button/dust-delete-button";
export default function DustDeleteButtonExample(props: DustDeleteButtonProps) {
    return (
        <div className="grid min-h-full w-full font-[system-ui] place-items-center bg-[#0c0c0d] px-6">
            <DustDeleteButton {...props} />
        </div>
    );
}
