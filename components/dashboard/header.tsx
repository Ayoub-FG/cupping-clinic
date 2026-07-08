"use client";

import { useState, type ReactNode } from "react";
import { Bell, Search, X } from "lucide-react";

export interface HeaderAction {
    id: string;
    /** Used for aria-label and title tooltip */
    label: string;
    icon: ReactNode;
    /** Small numeric badge, e.g. unread notification count. Omit or 0 to hide. */
    badge?: number;
    onClick?: () => void;
}

export interface HeaderProps {
    hijriDate: string;
    gregorianDate: string;
    searchPlaceholder?: string;
    onSearch?: (value: string) => void;
    /** Icon buttons rendered on desktop, e.g. notifications, settings. Defaults to a single notification bell. */
    actions?: HeaderAction[];
    /**
     * Slot for the sidebar toggle button, rendered at the start of the header
     * on both mobile and desktop. Pass your own trigger component here.
     */
    sidebarTrigger?: ReactNode;
    className?: string;
}

const defaultActions: HeaderAction[] = [
    {
        id: "notifications",
        label: "الإشعارات",
        icon: <Bell className="h-5 w-5" />,
        badge: 9,
    },
];

export default function Header({
    hijriDate,
    gregorianDate,
    searchPlaceholder = "ابحث عن مريض، جلسة، خدمة...",
    onSearch,
    actions = defaultActions,
    sidebarTrigger,
    className,
}: HeaderProps) {
    const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

    return (
        <header
            className={[
                "flex h-16 items-center gap-3 border-b border-slate-100 bg-white px-4 sm:px-6",
                className ?? "",
            ].join(" ")}
        >
            {/* Sidebar trigger slot — always visible */}
            {sidebarTrigger && <div className="shrink-0">{sidebarTrigger}</div>}

            {/* ---------- Mobile layout (<sm) ---------- */}
            <div className="flex flex-1 items-center justify-between gap-2 sm:hidden">
                {mobileSearchOpen ? (
                    <div className="flex flex-1 items-center gap-2">
                        <div className="relative flex-1">
                            <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                            <input
                                autoFocus
                                type="search"
                                placeholder={searchPlaceholder}
                                onChange={(e) => onSearch?.(e.target.value)}
                                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pe-3 ps-9 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:border-teal-600 focus:bg-white"
                            />
                        </div>
                        <button
                            type="button"
                            aria-label="إغلاق البحث"
                            onClick={() => setMobileSearchOpen(false)}
                            className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-slate-500 hover:bg-slate-50"
                        >
                            <X className="h-5 w-5" />
                        </button>
                    </div>
                ) : (
                    <>
                        <span className="text-sm font-semibold text-slate-800">
                            مركز الشفاء{" "}
                        </span>
                        <button
                            type="button"
                            aria-label="بحث"
                            onClick={() => setMobileSearchOpen(true)}
                            className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-slate-500 hover:bg-slate-50"
                        >
                            <Search className="h-5 w-5" />
                        </button>
                    </>
                )}
            </div>

            {/* ---------- Desktop / tablet layout (sm+) ---------- */}
            <div className="hidden flex-1 items-center gap-4 sm:flex">
                <div className="relative w-full max-w-sm">
                    <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                        type="search"
                        placeholder={searchPlaceholder}
                        onChange={(e) => onSearch?.(e.target.value)}
                        className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pe-3 ps-9 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:border-teal-600 focus:bg-white"
                    />
                </div>

                <div className="flex flex-1 items-center justify-end gap-4">
                    <div className="flex items-center gap-1">
                        {actions.map((action) => (
                            <button
                                key={action.id}
                                type="button"
                                title={action.label}
                                aria-label={action.label}
                                onClick={action.onClick}
                                className="relative grid h-9 w-9 place-items-center rounded-lg text-slate-500 hover:bg-slate-50"
                            >
                                {action.icon}
                                {!!action.badge && (
                                    <span className="absolute -top-px -left-px grid h-3 min-w-3 place-items-center rounded-full bg-rose-500 px-1 text-[10px] font-semibold leading-none text-white">
                                        {action.badge > 9 ? "9+" : action.badge}
                                    </span>
                                )}
                            </button>
                        ))}
                    </div>

                    <div className="h-6 w-px bg-slate-100" aria-hidden />

                    <div className="whitespace-nowrap text-xs text-slate-500">
                        <span>{hijriDate}</span>
                        <span className="mx-1.5 text-slate-300">•</span>
                        <span>{gregorianDate}</span>
                    </div>
                </div>
            </div>
        </header>
    );
}
