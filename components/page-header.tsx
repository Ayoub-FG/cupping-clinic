"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreVertical } from "lucide-react";

interface MobileAction {
    label: string;
    icon?: ReactNode;
    onClick?: () => void;
}

interface PageHeaderProps {
    title: string;
    description?: string;
    /** Buttons shown on the right side, visible from `sm` breakpoint up (e.g. AddPatientButton, ExportPatientsButton) */
    actions?: ReactNode;
    /**
     * Same actions but collapsed into a "..." dropdown for mobile,
     * since horizontal space is tight and a FixedAddButton usually
     * already covers the primary action on small screens.
     */
    mobileActions?: MobileAction[];
    className?: string;
}

export function PageHeader({
    title,
    description,
    actions,
    mobileActions,
    className,
}: PageHeaderProps) {
    return (
        <section
            className={cn(
                "flex flex-row items-center justify-between gap-4",
                className,
            )}
        >
            {/* Title + Description */}
            <div className="flex min-w-0 flex-col gap-1 md:gap-2">
                <h2 className="truncate text-xl font-bold text-foreground md:text-3xl">
                    {title}
                </h2>
                {description && (
                    <p className="truncate text-sm font-semibold text-muted-foreground md:text-lg">
                        {description}
                    </p>
                )}
            </div>

            {/* Desktop / tablet actions */}
            {actions && (
                <div className="hidden shrink-0 items-center gap-2 sm:flex">
                    {actions}
                </div>
            )}

            {/* Mobile collapsed actions (optional) */}
            {mobileActions && mobileActions.length > 0 && (
                <div className="flex shrink-0 sm:hidden">
                    <DropdownMenu>
                        <DropdownMenuTrigger
                            render={(props) => (
                                <Button
                                    {...props}
                                    variant="ghost"
                                    size="icon"
                                    aria-label="خيارات إضافية"
                                >
                                    <MoreVertical className="size-5" />
                                </Button>
                            )}
                        ></DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            {mobileActions.map((action) => (
                                <DropdownMenuItem
                                    key={action.label}
                                    onClick={action.onClick}
                                    className="gap-2"
                                >
                                    {action.icon}
                                    {action.label}
                                </DropdownMenuItem>
                            ))}
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            )}
        </section>
    );
}
