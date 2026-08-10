import { Geist, Inter } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({
    subsets: ["latin"],
    variable: "--font-sans",
});

const inter = Inter({
    variable: "--font-inter",
    subsets: ["latin"],
    display: "swap",
    axes: ["opsz"],
});

export default function LandingLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div
            className={cn(
                geist.variable,
                inter.variable,
                "font-sans antialiased bg-neutral-950 min-h-screen text-white",
            )}
        >
            {children}
        </div>
    );
}
