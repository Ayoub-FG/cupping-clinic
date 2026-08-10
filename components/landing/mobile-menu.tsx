"use client";

import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Button } from "../ui/button";
import { navLinks } from "@/services/landing/data/nav-links";

export function MobileMenu() {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    // Close when clicking outside
    useEffect(() => {
        if (!isOpen) return;

        function handleClickOutside(event: MouseEvent) {
            if (
                menuRef.current &&
                !menuRef.current.contains(event.target as Node)
            ) {
                setIsOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpen]);

    // Close when scrolling
    useEffect(() => {
        if (!isOpen) return;

        function handleScroll() {
            setIsOpen(false);
        }

        window.addEventListener("scroll", handleScroll, { passive: true });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, [isOpen]);

    // Close with Escape
    useEffect(() => {
        if (!isOpen) return;

        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape") {
                setIsOpen(false);
            }
        }

        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen]);

    return (
        <div ref={menuRef} className="relative md:hidden">
            {/* Menu button */}
            <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                aria-label={isOpen ? "Close menu" : "Open menu"}
                aria-expanded={isOpen}
                className="relative flex size-6 items-center justify-center"
            >
                <AnimatePresence mode="wait" initial={false}>
                    {isOpen ? (
                        <motion.div
                            key="close"
                            initial={{
                                rotate: -90,
                                opacity: 0,
                                scale: 0.5,
                            }}
                            animate={{
                                rotate: 0,
                                opacity: 1,
                                scale: 1,
                            }}
                            exit={{
                                rotate: 90,
                                opacity: 0,
                                scale: 0.5,
                            }}
                            transition={{ duration: 0.2 }}
                        >
                            <X className="size-6 text-white" />
                        </motion.div>
                    ) : (
                        <motion.div
                            key="menu"
                            initial={{
                                rotate: 90,
                                opacity: 0,
                                scale: 0.5,
                            }}
                            animate={{
                                rotate: 0,
                                opacity: 1,
                                scale: 1,
                            }}
                            exit={{
                                rotate: -90,
                                opacity: 0,
                                scale: 0.5,
                            }}
                            transition={{ duration: 0.2 }}
                        >
                            <Menu className="size-6 text-white" />
                        </motion.div>
                    )}
                </AnimatePresence>
            </button>

            {/* Mobile menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{
                            opacity: 0,
                            y: -10,
                            scale: 0.98,
                        }}
                        animate={{
                            opacity: 1,
                            y: 0,
                            scale: 1,
                        }}
                        exit={{
                            opacity: 0,
                            y: -10,
                            scale: 0.98,
                        }}
                        transition={{
                            duration: 0.2,
                            ease: "easeOut",
                        }}
                        className="absolute right-0 top-full mt-3 w-56 origin-top-right rounded-2xl border border-white/10 bg-neutral-950/95 p-4 shadow-xl backdrop-blur"
                    >
                        <nav className="flex flex-col gap-1">
                            {navLinks.map((link, index) => (
                                <motion.div
                                    key={link.href}
                                    initial={{ opacity: 0, x: -8 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{
                                        delay: index * 0.05,
                                        duration: 0.2,
                                    }}
                                >
                                    <Link
                                        href={link.href}
                                        onClick={() => setIsOpen(false)}
                                        className="block rounded-lg px-3 py-2 text-white transition-colors hover:bg-white/10"
                                    >
                                        {link.label}
                                    </Link>
                                </motion.div>
                            ))}

                            {/* Log In */}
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
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
