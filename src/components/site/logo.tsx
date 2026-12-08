type LogoProps = {
    size?: number;
    className?: string;
};

export function Logo({ size = 32, className = "" }: LogoProps) {
    return (
        <svg
            role="img"
            aria-label="Rivunai"
            width={size}
            height={size}
            viewBox="0.5 0.5 15 15"
            className={`fill-foreground ${className}`}
        >
            <path d="M2 1h3v14H2zM6 1h3.5a4.5 4.5 0 0 1 0 9H6zM6 11h4l4 4h-4z" />
        </svg>
    );
}
