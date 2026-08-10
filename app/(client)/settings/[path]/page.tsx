import { viewPaths } from "@better-auth-ui/core";
import { ensureSession } from "@better-auth-ui/react/server";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";

import { Settings } from "@/components/auth/settings/settings";
import { auth } from "@/lib/auth/auth";
import { getQueryClient } from "@/lib/query-client";
import { AdminTopbar } from "@/components/admin-topbar";
import { DashboardContainer } from "@/components/dashboard-container";

export const metadata = {
    title: "الإعدادات",
};

export default async function SettingsPage({
    params,
}: {
    params: Promise<{
        path: string;
    }>;
}) {
    const { path } = await params;
    console.log(path);
    if (!Object.values(viewPaths.settings).includes(path)) {
        notFound();
    }

    const requestHeaders = await headers();
    const queryClient = getQueryClient();

    const session = await ensureSession(queryClient, auth, {
        headers: requestHeaders,
    });

    if (!session) {
        redirect(
            `/auth/sign-in?redirectTo=${encodeURIComponent(`/settings/${path}`)}`,
        );
    }

    return (
        <HydrationBoundary state={dehydrate(queryClient)}>
            <div className="w-full">
                <AdminTopbar />

                <DashboardContainer>
                    <div className="w-full max-w-3xl mx-auto p-4 md:p-6">
                        <Settings path={path} />
                    </div>
                </DashboardContainer>
            </div>
        </HydrationBoundary>
    );
}
