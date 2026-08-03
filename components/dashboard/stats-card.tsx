import React from "react";
import { Card, CardContent } from "../ui/card";
import { LucideIcon } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface StatisticCardProps {
    title: string;
    value: string | number;
    icon: LucideIcon;
    chart?: unknown;
    trend?: number;
    suffix?: string;
    iconBgVar?: string;
    iconColorVar?: string;
}

export default function StatsCard({
    title,
    value,
    icon: Icon,
    trend,
    suffix,
    iconBgVar = "var(--secondary)",
    iconColorVar = "var(--primary)",
}: StatisticCardProps) {
    return (
        <Card className="group border-border shadow-sm hover:shadow-md transition-all duration-200 hover:scale-105">
            <CardContent className="flex items-center justify-between gap-4 px-5 py-4">
                <div className="flex flex-col gap-1">
                    <span className="text-sm text-muted-foreground font-medium">
                        {title}
                    </span>
                    <span className="text-2xl font-bold text-foreground">
                        {value} {suffix}
                    </span>
                </div>
                <div className="flex flex-col gap-4">
                    <div
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                        style={{
                            backgroundColor: iconBgVar,
                            color: iconColorVar,
                        }}
                    >
                        <Icon className="h-5 w-5 group-hover:rotate-360 group-hover:scale-110 transition-all duration-300" />
                    </div>

                    {/* Trend */}
                    <TrendBadge change={trend || 0} />
                </div>
            </CardContent>
        </Card>
    );
}

export function StatsCardSkeleton() {
    return (
        <Card className="border-border shadow-sm">
            <CardContent className="flex items-center justify-between gap-4 px-5 py-4">
                <div className="flex flex-col gap-2">
                    {/* Title */}
                    <Skeleton className="h-4 w-24" />

                    {/* Value */}
                    <Skeleton className="h-8 w-28" />
                </div>

                <div className="flex flex-col items-end gap-4">
                    {/* Icon */}
                    <Skeleton className="h-11 w-11 rounded-xl" />

                    {/* Trend badge */}
                    <Skeleton className="h-6 w-16 rounded-full" />
                </div>
            </CardContent>
        </Card>
    );
}

export function TrendBadge({ change }: { change: number }) {
    const isUp = change >= 0;
    return (
        <span
            className={[
                "inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[11px] font-semibold",
                isUp
                    ? "bg-emerald-50 text-emerald-600"
                    : "bg-rose-50 text-rose-600",
            ].join(" ")}
        >
            <svg
                width="10"
                height="10"
                viewBox="0 0 10 10"
                fill="none"
                className={isUp ? "" : "rotate-180"}
                aria-hidden
            >
                <path
                    d="M5 1v8M5 1l3.5 3.5M5 1 1.5 4.5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
            {(Math.abs(change) * 100).toFixed(2)}%
        </span>
    );
}
