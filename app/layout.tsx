import type { Metadata } from "next";
import { Geist, Geist_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { TooltipProvider } from "@/components/ui/tooltip";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

export const ibmPlexArabic = IBM_Plex_Sans_Arabic({
    subsets: ["arabic"],
    weight: ["300", "400", "500", "600", "700"],
    variable: "--font-arabic",
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Nuvi",
    description: "A modern & resopnsive clinic management SaaS",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="ar"
            dir="rtl"
            className={`${geistSans.variable} ${ibmPlexArabic.variable} ${geistMono.variable} h-full antialiased`}
            suppressContentEditableWarning
        >
            <body className="min-h-screen flex flex-col">
                <TooltipProvider>
                    <Providers>{children}</Providers>
                </TooltipProvider>
            </body>
        </html>
    );
}
