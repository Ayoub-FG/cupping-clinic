"use client";

import { useState, type ReactNode } from "react";
import { Bell, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip";

export interface TopbarAction {
    id: string;
    /** Used for aria-label and the tooltip text */
    label: string;
    icon: ReactNode;
    /** Small numeric badge, e.g. unread notification count. Omit or 0 to hide. */
    badge?: number;
    onClick?: () => void;
}

export interface TopbarProps {
    // Shown on mobile in place of the search bar, and can double as a page/brand label
    clinicName: string;
    hijriDate: string;
    gregorianDate: string;
    searchPlaceholder?: string;
    onSearch?: (value: string) => void;

    // Icon buttons rendered on desktop, e.g. notifications, settings
    actions?: TopbarAction[];

    sidebarTrigger?: ReactNode;
    className?: string;
}

const defaultActions: TopbarAction[] = [
    {
        id: "notifications",
        label: "الإشعارات",
        icon: <Bell className="h-5 w-5" />,
        badge: 9,
    },
];

export function Topbar({
    clinicName,
    hijriDate,
    gregorianDate,
    searchPlaceholder = "ابحث عن مريض، جلسة، خدمة...",
    onSearch,
    actions = defaultActions,
    sidebarTrigger,
    className,
}: TopbarProps) {
    const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

    return (
        <header
            className={cn(
                "flex h-16 items-center gap-3 border-b border-border bg-background px-4 sm:px-6",
                className,
            )}
        >
            {/* Sidebar trigger slot — always visible */}
            {sidebarTrigger && <div className="shrink-0">{sidebarTrigger}</div>}

            {/* ---------- Mobile layout (<sm) ---------- */}
            <div className="flex flex-1 items-center justify-between gap-2 sm:hidden">
                {mobileSearchOpen ? (
                    <div className="flex flex-1 items-center gap-2">
                        <div className="relative flex-1">
                            <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <input
                                autoFocus
                                type="search"
                                placeholder={searchPlaceholder}
                                onChange={(e) => onSearch?.(e.target.value)}
                                className="w-full rounded-lg border border-border bg-muted py-2 pe-3 ps-9 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-primary focus:bg-background"
                            />
                        </div>
                        <Button
                            variant="ghost"
                            size="icon"
                            aria-label="إغلاق البحث"
                            onClick={() => setMobileSearchOpen(false)}
                            className="h-9 w-9 shrink-0 text-muted-foreground"
                        >
                            <X className="h-5 w-5" />
                        </Button>
                    </div>
                ) : (
                    <>
                        <span className="truncate text-sm font-semibold text-foreground">
                            {clinicName}
                        </span>
                        <Button
                            variant="ghost"
                            size="icon"
                            aria-label="بحث"
                            onClick={() => setMobileSearchOpen(true)}
                            className="h-9 w-9 shrink-0 text-muted-foreground"
                        >
                            <Search className="h-5 w-5" />
                        </Button>
                    </>
                )}
            </div>

            {/* ---------- Desktop / tablet layout (sm+) ---------- */}
            <div className="hidden flex-1 items-center gap-4 sm:flex">
                <div className="relative w-full max-w-sm">
                    <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <input
                        type="search"
                        placeholder={searchPlaceholder}
                        onChange={(e) => onSearch?.(e.target.value)}
                        className="w-full rounded-lg border border-border bg-muted py-2 pe-3 ps-9 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-primary focus:bg-background"
                    />
                </div>

                <div className="flex flex-1 items-center justify-end gap-4">
                    <div className="flex items-center gap-1">
                        {actions.map((action) => (
                            <Tooltip key={action.id}>
                                <TooltipTrigger
                                    render={(props) => (
                                        <Button
                                            {...props}
                                            variant="ghost"
                                            size="icon"
                                            aria-label={action.label}
                                            onClick={action.onClick}
                                            className="relative h-9 w-9 text-muted-foreground hover:text-foreground"
                                        >
                                            {action.icon}
                                            {!!action.badge && (
                                                <span className="absolute -top-0.5 -left-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-destructive px-1 text-[10px] font-semibold leading-none text-destructive-foreground">
                                                    {action.badge > 9
                                                        ? "9+"
                                                        : action.badge}
                                                </span>
                                            )}
                                        </Button>
                                    )}
                                />
                                <TooltipContent side="bottom">
                                    {action.label}
                                </TooltipContent>
                            </Tooltip>
                        ))}
                    </div>

                    <div className="h-6 w-px bg-border" aria-hidden />

                    <div className="whitespace-nowrap text-xs text-muted-foreground">
                        <span>{hijriDate}</span>
                        <span className="mx-1.5 text-border">•</span>
                        <span>{gregorianDate}</span>
                    </div>
                </div>
            </div>
        </header>
    );
}
