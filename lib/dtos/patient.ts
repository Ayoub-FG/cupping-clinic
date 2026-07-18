import { Patient, Prisma } from "@prisma/client";

export type PatientPayload =
    Prisma.PatientGetPayload<Prisma.PatientDefaultArgs>;

export type PatientDto = Patient;
