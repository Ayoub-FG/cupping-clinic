import { headers } from "next/headers";
import { prisma } from "../prisma";
import { auth } from "./auth";
import { redirect } from "next/navigation";
import { cache } from "react";

export const getCurrentUser = cache(async () => {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session) {
        redirect("/auth/sign-in");
    }

    return prisma.user.findUniqueOrThrow({
        where: {
            id: session.user.id,
        },
        include: {
            clinic: {
                include: {
                    subscription: true,
                },
            },
            doctor: true,
        },
    });
});
