import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/site/logo";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
    return (
        <main className="grid min-h-svh place-content-center justify-items-center gap-3 px-5 text-center">
            <Logo size={28} />
            <h1 className="text-heading-compact">Page not found.</h1>
            <p className="text-sm text-muted-foreground">
                That address doesn’t lead anywhere.
            </p>
            <Link
                href="/components"
                className="mt-2 inline-flex min-h-10 items-center rounded-control border border-border bg-surface px-4 text-[13px] font-medium hover:bg-surface-hover"
            >
                Explore components
            </Link>
        </main>
    );
}
