import React from "react";
import { Card, CardContent } from "../ui/card";
import { LucideIcon, Minus, TrendingDown, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatisticCardProps {
    title: string;
    value: string | number;
    icon: LucideIcon;
    chart?: unknown;
    trend?: number;
    iconBgVar?: string;
    iconColorVar?: string;
}

export default function StatsCard({
    title,
    value,
    icon: Icon,
    trend,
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
                        {value}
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
                    {trend !== null && trend !== undefined && (
                        <span
                            className={cn(
                                "font-bold flex justify-between items-center gap-1",
                                trend >= 0 && "text-primary",
                                trend < 0 && "text-red-400",
                                trend === 0 && "text-gray-500",
                            )}
                        >
                            {trend > 0 ? (
                                <TrendingUp className="h-4 w-4" />
                            ) : trend === 0 ? (
                                <Minus className="h-4 w-4" />
                            ) : (
                                <TrendingDown className="h-4 w-4" />
                            )}
                            {trend * 100} %
                        </span>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
