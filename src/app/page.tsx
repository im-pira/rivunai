import { AnnouncementBar } from "@/components/site/announcement-bar";
import { HeroBackground } from "@/components/site/hero-background";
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

            <div className="mx-auto my-2 flex w-[calc(100%-1rem)] max-w-[90rem] flex-1 flex-col overflow-hidden rounded-2xl border border-border sm:my-3 sm:w-[calc(100%-1.5rem)]">
                <SiteNavbar />
                <main className="flex-1">
                    <h1 className="sr-only">Rivunai</h1>
                    <HeroBackground />
                </main>
            </div>
        </div>
    );
}
