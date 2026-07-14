import { Prisma } from "@prisma/client";
import { ServiceDto } from "./service";

type TreatmentSessionServicePayload = Prisma.TreatmentSessionServiceGetPayload<{
    include: {
        service: true;
    };
}>;

export type TreatmentSessionServiceDto = Omit<
    TreatmentSessionServicePayload,
    "appliedPrice" | "service"
> & {
    appliedPrice: number;
    service: ServiceDto;
};
