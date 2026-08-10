"use client";

import {
    LayoutDashboard,
    Users,
    CalendarCheck2,
    HandHeart,
    DollarSign,
    Settings2,
    HeartPulse,
    ChevronsUpDown,
    LogOut,
    User,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    useSidebar,
} from "./ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Button } from "./ui/button";
import { authClient } from "@/lib/auth/auth-client";
import { CurrentUser } from "@/lib/types/user";

const menuItems = [
    { title: "لوحة التحكم", url: "/dashboard", icon: LayoutDashboard },
    { title: "المرضى", url: "/patients", icon: Users },
    { title: "الحصص", url: "/sessions", icon: CalendarCheck2 },
    { title: "الخدمات", url: "/services", icon: HandHeart },
    { title: "المدفوعات", url: "/payments", icon: DollarSign },
    { title: "الإعدادات", url: "/settings/account", icon: Settings2 },
];

interface AppSidebarProps {
    user: CurrentUser;
}

export default function AppSidebar({ user }: AppSidebarProps) {
    const pathname = usePathname();
    const { setOpenMobile } = useSidebar();
    const userName = user.name;
    const userRole = user.role;
    const userImage = user.image;

    const initials = userName
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2);

    const router = useRouter();

    const handleLogout = async () => {
        await authClient.signOut();
        router.replace("/auth/sign-in");
    };

    return (
        <Sidebar
            side="right"
            collapsible="icon"
            className="border-l border-sidebar-border"
        >
            {/* Header: app logo + name */}
            <SidebarHeader className="border-b border-sidebar-border">
                <div className="flex items-center gap-2 px-2 py-3 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary shadow-sm">
                        <HeartPulse className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <div className="flex flex-col leading-none group-data-[collapsible=icon]:hidden">
                        <span className="font-heading font-bold text-2xl text-sidebar-foreground">
                            مركز الشفاء{" "}
                        </span>
                        <span className="text-sm text-muted-foreground">
                            لوحة الإدارة
                        </span>
                    </div>
                </div>
            </SidebarHeader>

            {/* Nav items */}
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupContent>
                        <SidebarMenu className="gap-1.5 px-1">
                            {menuItems.map((item) => {
                                const isActive =
                                    pathname === item.url ||
                                    (pathname.startsWith("/settings") &&
                                        item.url.startsWith("/settings"));
                                return (
                                    <SidebarMenuItem key={item.title}>
                                        <SidebarMenuButton
                                            tooltip={item.title}
                                            isActive={isActive}
                                            className="h-11 rounded-xl data-[active=true]:bg-primary data-[active=true]:text-primary-foreground data-[active=true]:shadow-sm hover:bg-sidebar-accent transition-colors"
                                            render={
                                                <Link
                                                    href={item.url}
                                                    onClick={() =>
                                                        setOpenMobile(false)
                                                    }
                                                    className="flex items-center gap-3"
                                                />
                                            }
                                        >
                                            <item.icon className="h-6 w-6 shrink-0" />
                                            <span className="font-medium">
                                                {item.title}
                                            </span>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                );
                            })}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>

            {/* Footer: profile */}
            <SidebarFooter className="border-t border-sidebar-border">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <DropdownMenu>
                            <DropdownMenuTrigger
                                render={
                                    <SidebarMenuButton
                                        size="lg"
                                        className="h-14 rounded-xl hover:bg-sidebar-accent data-[state=open]:bg-sidebar-accent"
                                    />
                                }
                            >
                                <Avatar className="h-12 w-12 rounded-full border border-sidebar-border">
                                    <AvatarImage
                                        src={userImage ?? ""}
                                        alt={userName}
                                    />
                                    <AvatarFallback className="rounded-lg bg-primary text-primary-foreground text-xs font-semibold">
                                        {initials}
                                    </AvatarFallback>
                                </Avatar>
                                <div className="flex flex-1 flex-col text-right leading-none group-data-[collapsible=icon]:hidden">
                                    <span className="text-sm font-semibold">
                                        د. {userName}
                                    </span>
                                    <span className="text-xs text-muted-foreground">
                                        {userRole ?? "مدير المركز"}
                                    </span>
                                </div>
                                <ChevronsUpDown className="h-4 w-4 text-muted-foreground group-data-[collapsible=icon]:hidden" />
                            </DropdownMenuTrigger>
                            <DropdownMenuContent
                                side="top"
                                align="end"
                                className="w-56"
                            >
                                <DropdownMenuGroup>
                                    <DropdownMenuLabel>
                                        <div className="flex flex-col">
                                            <span className="font-semibold">
                                                {userName}
                                            </span>
                                            <span className="text-xs font-normal text-muted-foreground">
                                                {userRole}
                                            </span>
                                        </div>
                                    </DropdownMenuLabel>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem className="cursor-pointer">
                                        <User className="ml-2 h-4 w-4" />
                                        الملف الشخصي
                                    </DropdownMenuItem>
                                    <DropdownMenuItem className="cursor-pointer">
                                        <Settings2 className="ml-2 h-4 w-4" />
                                        الإعدادات
                                    </DropdownMenuItem>
                                </DropdownMenuGroup>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem>
                                    <Button
                                        onClick={handleLogout}
                                        variant={"destructive"}
                                    >
                                        <LogOut className="ml-2 h-4 w-4" />
                                        تسجيل الخروج
                                    </Button>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </Sidebar>
    );
}
