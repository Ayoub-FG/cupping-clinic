import Image from "next/image";

import logoImage from "@/public/nuvi-full-logo-light.png";
import Link from "next/link";

export const footerLinks = [
    {
        href: "#features",
        label: "المميزات",
    },
    {
        href: "#how-it-works",
        label: "كيف يعمل؟",
    },
    {
        href: "#faq",
        label: "الأسئلة الشائعة",
    },
    {
        href: "#contact",
        label: "تواصل معنا",
    },
];

export default function Footer() {
    return (
        <section className="py-16">
            <div className="flex flex-col md:flex-row-reverse items-center justify-between gap-16 px-6 md:px-24">
                {/* Logo */}
                <div className="">
                    <Image src={logoImage} alt="Logo" className="h-12 w-auto" />
                </div>
                {/* Nav Links */}

                <div className="flex justify-between gap-8">
                    {footerLinks.map((link) => (
                        <Link
                            key={link.label}
                            href={link.href}
                            className="text-sm text-white/50"
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
