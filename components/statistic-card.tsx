import React from "react";
import { Card, CardContent } from "./ui/card";
import { LucideIcon } from "lucide-react";

interface StatisticCardProps {
    title: string;
    value: string | number;
    icon: LucideIcon;
    iconBgVar?: string;
    iconColorVar?: string;
}

export default function StatisticCard({
    title,
    value,
    icon: Icon,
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
                <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                    style={{ backgroundColor: iconBgVar, color: iconColorVar }}
                >
                    <Icon className="h-5 w-5 group-hover:rotate-360 group-hover:scale-110 transition-all duration-300" />
                </div>
            </CardContent>
        </Card>
    );
}
