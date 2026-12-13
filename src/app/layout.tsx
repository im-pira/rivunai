import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import type { ReactNode } from "react";
import "@/app/globals.css";
import { PreferencesProvider } from "@/components/site/preferences/preferences";
import { themeScript } from "@/components/site/preferences/theme";
import { siteDescription, siteUrl } from "@/lib/site";
import { RouteFade } from "./route-fade";

const geist = Geist({
    subsets: ["latin"],
    variable: "--font-geist",
});

const geistMono = Geist_Mono({
    subsets: ["latin"],
    variable: "--font-geist-mono",
    preload: false,
});

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title: {
        default: "Rivunai · Animated React components",
        template: "%s · Rivunai",
    },
    description: siteDescription,
    openGraph: { type: "website", siteName: "Rivunai" },
    twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html
            lang="en"
            className={`${geist.variable} ${geistMono.variable}`}
            suppressHydrationWarning
        >
            <head>
                <script dangerouslySetInnerHTML={{ __html: themeScript }} />
            </head>
            <body>
                <RouteFade />
                <PreferencesProvider>{children}</PreferencesProvider>
            </body>
        </html>
    );
}
