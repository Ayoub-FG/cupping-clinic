import { Prisma } from "@prisma/client";
import { PatientDto } from "./patient";
import { TreatmentSessionServiceDto } from "./treatment-session-service";
import { ServiceDto } from "./service";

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
    // patient: Pick<PatientDto, "id" | "firstName" | "lastName" | "phone">;
    patient: PatientDto;
    services: Array<
        Pick<
            TreatmentSessionServiceDto,
            "serviceId" | "quantity" | "appliedPrice" | "serviceName"
        > & {
            service: Pick<ServiceDto, "name">;
        }
    >;
};
