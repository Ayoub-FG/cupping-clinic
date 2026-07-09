import { redirect } from "next/navigation";
import { auth } from "./auth";
import { headers } from "next/headers";

export async function requireSession() {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) redirect("/auth/sign-in");

    return session;
}

export async function getSession() {
    return await auth.api.getSession({ headers: await headers() });
}
