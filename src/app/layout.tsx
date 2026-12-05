import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import type { ReactNode } from "react";
import "@/app/globals.css";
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
    title: "Rivunai",
    description: "An open-source animated React component library.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
            <body>
                <RouteFade />
                {children}
            </body>
        </html>
    );
}
