import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "../prisma";

const trustedOrigins = ["http://localhost:3000", process.env.APP_URL];

if (process.env.VERCEL_URL) {
    trustedOrigins.push(`https://${process.env.VERCEL_URL}`);
}

export const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: "postgresql",
    }),

    emailAndPassword: {
        enabled: true,
        autoSignIn: false,
    },
    trustedOrigins:  trustedOrigins.filter(
        (origin): origin is string => Boolean(origin)
    ),,
});
