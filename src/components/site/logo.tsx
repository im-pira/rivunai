import Image from "next/image";

type LogoProps = {
    size?: number;
    className?: string;
};

export function Logo({ size = 32, className }: LogoProps) {
    return (
        <Image
            src="/icon.svg"
            alt="Rivunai"
            width={size}
            height={size}
            className={className}
            unoptimized
        />
    );
}
