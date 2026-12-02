import { AnnouncementBar } from "@/components/site/announcement-bar";
import { HeroBackground } from "@/components/site/hero-background";
import { HeroContent } from "@/components/site/hero-content";
import { HeroParticles } from "@/components/site/hero-particles";
import { SiteNavbar } from "@/components/site/site-navbar";

export default function Home() {
    return (
        <div className="flex min-h-svh flex-col">
            <AnnouncementBar>
                Animated React components{" "}
                <span className="text-muted-foreground">
                    · Open source, built for modern interfaces.
                </span>
            </AnnouncementBar>

            <HeroBackground className="relative isolate mx-auto my-2 flex w-[calc(100%-1rem)] max-w-[90rem] flex-1 flex-col overflow-hidden rounded-t-2xl sm:my-3 sm:w-[calc(100%-1.5rem)]">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[30%] rounded-t-2xl border border-b-0 border-border [mask-image:linear-gradient(black,transparent)]"
                />
                <SiteNavbar />
                <main className="relative isolate grid min-h-svh flex-1 place-items-center px-5 pt-14 pb-36 sm:px-8 sm:pt-16 sm:pb-48">
                    <HeroParticles />
                    <HeroContent />
                </main>
            </HeroBackground>
        </div>
    );
}
