import Image from "next/image";
import fullLogoImage from "@/public/nuvi-full-logo-light.png";
import symbolLogoImage from "@/public/nuvi-symbol-logo-light.png";
import { Button, buttonVariants } from "@/components/ui/button";
import Link from "next/link";
import { MobileMenu } from "@/components/landing/mobile-menu";
import { navLinks } from "@/services/landing/data/nav-links";

export function Navbar() {
    return (
        <section
            className="py-4 max-w-11/12 mx-auto sticky top-0 z-50"
            dir="ltr"
        >
            <div className="container lg:max-w-5xl mx-auto rounded-full border-white/50 border pl-4 pr-4 md:pr-2 py-2 bg-neutral-950/70 backdrop-blur">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <div className="flex items-center">
                        {/* Full logo - tablet/desktop */}
                        <Image
                            alt="logo"
                            src={fullLogoImage}
                            className="mx-2 hidden h-10 w-auto brightness-110 contrast-105 drop-shadow-[0_0_8px_rgba(255,255,255,0.15)] transition-all duration-300 hover:brightness-125 sm:block sm:h-12"
                        />

                        {/* Symbol logo - mobile */}
                        <Image
                            alt="logo"
                            src={symbolLogoImage}
                            className="mx-2 block h-10 w-auto brightness-110 contrast-105 drop-shadow-[0_0_8px_rgba(255,255,255,0.15)] transition-all duration-300 hover:brightness-125 sm:hidden "
                        />
                    </div>

                    {/* Links + Buttons*/}
                    <div className="flex gap-10 items-center">
                        {/* Menu Button in mobile screen */}
                        <MobileMenu />

                        {/* Links in large screens */}
                        <div className="hidden lg:flex justify-between gap-6">
                            {navLinks.map((link, i) => (
                                <Link key={i} href={link.href}>
                                    {link.label}
                                </Link>
                            ))}
                        </div>

                        {/* Action Buttons */}
                        <div className="md:flex gap-2 hidden">
                            {/* Log In */}
                            {/* <Button
                                className="h-12 px-6"
                                variant={"sign-in"}
                                render={<Link href="/auth/sign-in" />}
                            /> */}
                            <Button
                                nativeButton={false}
                                render={<Link href="/auth/sign-in" />}
                                className="h-12 px-6"
                                variant="sign-in"
                            >
                                تسجيل الدخول
                            </Button>
                            {/* Sign Up */}
                            <Button
                                nativeButton={false}
                                render={<Link href="/auth/sign-in" />}
                                className="h-12 px-6"
                                variant="sign-up"
                            >
                                جرّب مجانا
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
