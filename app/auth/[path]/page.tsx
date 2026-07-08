import { viewPaths } from "@better-auth-ui/core";
import { notFound, redirect } from "next/navigation";

import { Auth } from "@/components/auth/auth";
import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";

export default async function AuthPage({
    params,
}: {
    params: Promise<{
        path: string;
    }>;
}) {
    const session = await auth.api.getSession({
        headers: await headers(),
    });
    if (session) {
        redirect("/admin/dashboard");
    }

    const { path } = await params;

    if (!Object.values(viewPaths.auth).includes(path)) {
        notFound();
    }

    return (
        <div className="flex justify-center my-auto p-4 md:p-6">
            <Auth path={path} />
        </div>
    );
}
