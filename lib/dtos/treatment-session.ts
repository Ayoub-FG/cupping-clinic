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
    patient: Partial<PatientDto>;
    services: Partial<TreatmentSessionServiceDto>[];
};

// type TreatmentSessionPatientDto = Pick<
//     PatientDto,
//     "firstName" | "lastName" | "phone"
// >;

// type TreatmentSessionServiceInfoDto = Pick<
//     TreatmentSessionServiceDto,
//     "quantity" | "appliedPrice" | "service"
// >;

// export type TreatmentSessionDto = Omit<
//     TreatmentSessionPayload,
//     "patient" | "services"
// > & {
//     patient: TreatmentSessionPatientDto;
//     services: TreatmentSessionServiceInfoDto[];
// };