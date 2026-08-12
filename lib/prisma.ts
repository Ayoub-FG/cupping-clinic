// lib/prisma.ts
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";
import fs from "node:fs";
import path from "node:path";
import { Pool } from "pg";

const ca = fs
    .readFileSync(path.join(process.cwd(), "certs", "ca.pem"))
    .toString();

const dbUrl = new URL(process.env.DATABASE_URL!);

const pool = new Pool({
    host: dbUrl.hostname,
    port: Number(dbUrl.port),
    user: decodeURIComponent(dbUrl.username),
    password: decodeURIComponent(dbUrl.password),
    database: dbUrl.pathname.slice(1),
    // ssl:
    //     process.env.NODE_ENV === "production"
    //         ? {
    //               rejectUnauthorized: true,
    //               ca,
    //           }
    //         : { rejectUnauthorized: false },

    ssl: {
        rejectUnauthorized: false,
    },

    max: 3,
    idleTimeoutMillis: 10_000,
    connectionTimeoutMillis: 10_000,
});

const adapter = new PrismaPg(pool);

const globalForPrisma = globalThis as {
    prisma?: PrismaClient;
};

export const prisma =
    globalForPrisma.prisma ??
    new PrismaClient({
        adapter,
    });

if (process.env.NODE_ENV !== "production") {
    globalForPrisma.prisma = prisma;
}
