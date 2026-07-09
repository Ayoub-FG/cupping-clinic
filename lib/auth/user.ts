import { prisma } from "../prisma";
import { requireSession } from "./session";

export async function getCurrentUser() {
    const session = await requireSession();

    const user = await prisma.user.findUniqueOrThrow({
        where: {
            id: session.user.id,
        },
        include: {
            clinic: true,
            doctor: true,
        },
    });

    return user;
}
