"use client";

import { useRouter } from "next/navigation";
import { Bell, Settings } from "lucide-react";
import { Topbar, type TopbarAction } from "@/components/topbar";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { useDashboard } from "@/components/providers/dashboard-provider";

interface AdminTopbarProps {
    /** Extra page-specific actions, appended after the defaults (notifications, settings) */
    actions?: TopbarAction[];
}

export function AdminTopbar({ actions = [] }: AdminTopbarProps) {
    const router = useRouter();
    const { clinicName, hijriDate, gregorianDate } = useDashboard();

    const defaultActions: TopbarAction[] = [
        {
            id: "notifications",
            label: "الإشعارات",
            icon: <Bell className="h-5 w-5" />,
            badge: 9,
            onClick: () => router.push("/notifications"),
        },
        {
            id: "settings",
            label: "الإعدادات",
            icon: <Settings className="h-5 w-5" />,
            onClick: () => router.push("/settings"),
        },
    ];

    return (
        <Topbar
            clinicName={clinicName}
            hijriDate={hijriDate}
            gregorianDate={gregorianDate}
            sidebarTrigger={<SidebarTrigger />}
            onSearch={(value) => console.log(value)}
            actions={[...defaultActions, ...actions]}
        />
    );
}
