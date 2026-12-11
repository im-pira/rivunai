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
            viewBox="0 0 32 32"
            className={`fill-foreground ${className}`}
        >
            <path d="M6.2 13.2C6.6 9.1 11.5 1.4 16.5 1.4c3.6 0 6.3 4.8 7.6 7.6 1.1 2.6-.8 4.3-3.7 5.4-4.1 1.6-9.3 2.8-12.2 2.2-1.6-.3-2.2-1.5-2-3.4ZM2.7 23.5c.4-2.5 4.8-4.6 10.1-6.2 5.4-1.6 10.6-2.8 13.7-.3 2.8 2.3 2.1 7.4-.1 10.4-2.5 3.4-7.3 3.6-12.5 2.6C7.4 28.8 2.2 26.5 2.7 23.5Z" />
        </svg>
    );
}
