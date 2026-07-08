import React from "react";
import {
    CalendarPlus,
    Tag,
    UserPlus,
    FileBarChart,
    LucideIcon,
} from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { prisma } from "@/lib/prisma";
import { createClinic } from "@/actions/clinic.actions";

interface ActionCardProps {
    title: string;
    icon: LucideIcon;
    bgVar: string;
    textVar: string;
}

const actions: ActionCardProps[] = [
    {
        title: "إنشاء موعد",
        icon: CalendarPlus,
        bgVar: "var(--chart-5)",
        textVar: "var(--chart-4)",
    },
    {
        title: "إنشاء عملية بيع",
        icon: Tag,
        bgVar: "var(--chart-2)",
        textVar: "oklch(0.3 0.06 45)",
    },
    {
        title: "إضافة مريض جديد",
        icon: UserPlus,
        bgVar: "var(--chart-3)",
        textVar: "oklch(0.3 0.08 300)",
    },
    {
        title: "إنشاء تقرير شهري",
        icon: FileBarChart,
        bgVar: "var(--chart-4)",
        textVar: "var(--chart-5)",
    },
];

function ActionCard({ title, icon: Icon, bgVar, textVar }: ActionCardProps) {
    return (
        <Card className="bg-primary/90 hover:bg-primary transition-all duration-300">
            <CardContent className="flex flex-col items-center justify-center gap-2">
                <Icon
                    className="text-background w-16 h-16"
                    fill="white"
                    stroke="black"
                    strokeWidth={1}
                />

                <span className="text-background text-lg">{title}</span>
            </CardContent>
        </Card>
    );
}

export default function QuickActionsGrid() {
    return (
        <div className="w-full p-4">
            <h2 className="mb-4 font-bold text-lg text-foreground">
                إجراءات سريعة
            </h2>
            <div className="grid grid-cols-2 gap-4">
                {actions.map((action) => (
                    <ActionCard key={action.title} {...action} />
                ))}
            </div>

            <form action={createClinic}>
                <button type="submit">Create Clinic</button>
            </form>
        </div>
    );
}
