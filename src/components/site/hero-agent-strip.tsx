import Image from "next/image";
import { MakingTag } from "./making-tag";

const agents = [
    { name: "Claude Code", mark: "claude-code.svg", tested: true },
    { name: "Codex", mark: "codex.svg", tested: false },
    { name: "Cursor", mark: "cursor.svg", tested: false },
    { name: "Antigravity", mark: "antigravity.svg", tested: false },
    { name: "Windsurf", mark: "windsurf.svg", tested: false },
    { name: "GitHub Copilot", mark: "github-copilot.svg", tested: false },
] as const;

export function HeroAgentStrip() {
    return (
        <section
            aria-labelledby="hero-agent-heading"
            className="mt-16 w-full self-start text-center sm:row-start-3"
        >
            <h2
                id="hero-agent-heading"
                className="text-sm font-medium tracking-tight text-foreground/85"
            >
                Built for your AI-powered workflow.
            </h2>
            <p className="mt-1 text-[11px] text-muted-foreground">
                Copy Prompt is tested with Claude Code only.
            </p>
            <ul className="mx-auto mt-5 grid w-fit max-w-full grid-cols-3 gap-x-5 gap-y-4 sm:grid-cols-6 sm:gap-x-6 lg:gap-x-9">
                {agents.map(({ name, mark, tested }) => (
                    <li
                        key={mark}
                        className="flex min-w-0 flex-col items-center gap-2 text-center text-[11px] leading-tight text-muted-foreground hover:text-foreground motion-safe:transition motion-safe:duration-150 motion-safe:hover:-translate-y-0.5"
                    >
                        <Image
                            src={`/agents/${mark}`}
                            alt=""
                            width={22}
                            height={22}
                            className={`size-[22px] object-contain ${tested ? "" : "opacity-45 grayscale"}`}
                            unoptimized
                        />
                        <span>{name}</span>
                        {tested ? (
                            <small className="rounded-full border border-emerald-300/30 px-1.5 font-mono text-[9px]/[1.5] text-emerald-300">
                                Tested
                            </small>
                        ) : (
                            <MakingTag />
                        )}
                    </li>
                ))}
            </ul>
        </section>
    );
}
