// lib/types/user.ts

import { Prisma } from "@prisma/client";

export type CurrentUser = Prisma.UserGetPayload<{
    include: {
        clinic: true;
        doctor: true;
    };
}>;
