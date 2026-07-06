import AdminSidebar from "@/components/admin-sidebar";
// import AdminTopBar from "@/components/admin/admin-topbar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { ReactNode } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
    return (
        <SidebarProvider>
            <div className="min-h-screen w-full flex bg-background">
                {/* Sidebar */}
                <AdminSidebar />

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
