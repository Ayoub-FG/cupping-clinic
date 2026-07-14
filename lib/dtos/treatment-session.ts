import { Prisma } from "@prisma/client";
import { PatientDto } from "./patient";
import { TreatmentSessionServiceDto } from "./treatment-session-service";

export type TreatmentSessionPayload = Prisma.TreatmentSessionGetPayload<{
    include: {
        patient: true;
        services: {
            include: {
                service: true;
            };
        };
    };
}>;

export type TreatmentSessionDto = Omit<
    TreatmentSessionPayload,
    "patient" | "services"
> & {
    patient: PatientDto;
    services: TreatmentSessionServiceDto[];
};
