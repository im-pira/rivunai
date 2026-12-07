import type { Metadata } from "next";
import { AnnouncementBar } from "@/components/site/announcement-bar";
import { DeveloperPrinciples } from "@/components/site/developer-principles";
import { HeroAgentStrip } from "@/components/site/hero-agent-strip";
import { HeroBackground } from "@/components/site/hero-background";
import { HeroContent } from "@/components/site/hero-content";
import { InstallationContent } from "@/components/site/installation/installation-content";
import { ComponentShowcase } from "@/components/site/showcase/component-showcase";
import { SiteClosing } from "@/components/site/site-closing";
import { SiteFaq } from "@/components/site/site-faq";
import { SiteNavbar } from "@/components/site/site-navbar";
import navbarStyles from "@/components/site/site-navbar.module.css";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
    return (
        <div
            data-route-fade
            className={`${navbarStyles.layout} flex min-h-svh flex-col [--landing-section-gap:clamp(2.5rem,5vw,4rem)]`}
        >
            <AnnouncementBar>
                Animated React components{" "}
                <span className="text-muted-foreground">
                    · MIT licensed, built for modern interfaces.
                </span>
            </AnnouncementBar>

            <SiteNavbar />
            <HeroBackground
                className={`${navbarStyles.heroOffset} relative isolate mx-auto mt-2 flex w-[calc(100%-1rem)] max-w-[90rem] flex-1 flex-col overflow-hidden rounded-t-2xl sm:mt-3 sm:w-[calc(100%-1.5rem)]`}
            >
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[30%] rounded-t-2xl border border-b-0 border-border [mask-image:linear-gradient(black,transparent)]"
                />
                <main className="relative isolate grid min-h-svh flex-1 content-center justify-items-center px-5 pt-13 pb-36 sm:grid-rows-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:px-8 sm:pt-10 sm:pb-48">
                    <HeroContent />
                    <HeroAgentStrip />
                </main>
            </HeroBackground>
            <ComponentShowcase />
            <InstallationContent />
            <DeveloperPrinciples />
            <SiteFaq />
            <SiteClosing />
        </div>
    );
}
