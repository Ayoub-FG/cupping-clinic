import AdminSidebar from "@/components/admin-sidebar";
// import AdminTopBar from "@/components/admin/admin-topbar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { requireSession } from "@/lib/auth/session";
import { getCurrentUser } from "@/lib/auth/user";
import { ReactNode } from "react";

export default async function AdminLayout({
    children,
}: {
    children: ReactNode;
}) {
    console.log("1--------------");
    await requireSession();
    console.log("2--------------");
    const user = await getCurrentUser();
    console.log("3--------------");

    return (
        <SidebarProvider>
            <div className="min-h-screen w-full flex bg-background">
                {/* Sidebar */}
                <AdminSidebar user={user!} />

                {/* Main content */}
                <div className="flex-1 flex flex-col">
                    {/* Top bar */}
                    <SidebarTrigger />
                    {/* <AdminTopBar /> */}

                    {/* Page content */}
                    <main className="flex-1 overflow-auto p-6">{children}</main>
                </div>
            </div>
        </SidebarProvider>
    );
}
