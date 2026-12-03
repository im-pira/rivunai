import Image from "next/image";

const agents = [
    { name: "Claude Code", mark: "claude-code" },
    { name: "Codex", mark: "codex" },
    { name: "Cursor", mark: "cursor" },
    { name: "Antigravity", mark: "antigravity" },
    { name: "Windsurf", mark: "windsurf" },
    { name: "GitHub Copilot", mark: "github-copilot" },
] as const;

export function HeroAgentStrip() {
    return (
        <section
            aria-labelledby="hero-agent-heading"
            className="mt-11 w-full text-center sm:absolute sm:inset-x-0 sm:top-full sm:mt-12"
        >
            <h2
                id="hero-agent-heading"
                className="text-sm font-medium tracking-tight text-foreground/85"
            >
                Built for your AI-powered workflow.
            </h2>
            <p className="mt-1 text-[11px] text-muted-foreground">
                Planned integrations
            </p>
            <ul className="mx-auto mt-5 grid w-fit max-w-full grid-cols-3 gap-x-5 gap-y-4 sm:grid-cols-6 sm:gap-x-6 lg:gap-x-9">
                {agents.map(({ name, mark }) => (
                    <li
                        key={mark}
                        className="flex min-w-0 flex-col items-center gap-2 text-center text-[11px] leading-tight text-muted-foreground hover:text-foreground motion-safe:transition motion-safe:duration-150 motion-safe:hover:-translate-y-0.5"
                    >
                        <Image
                            src={`/agents/${mark}.svg`}
                            alt=""
                            width={22}
                            height={22}
                            className="size-[22px] object-contain opacity-80 dark:invert"
                            unoptimized
                        />
                        <span>{name}</span>
                    </li>
                ))}
            </ul>
        </section>
    );
}
