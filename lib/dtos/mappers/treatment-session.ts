import {
    TreatmentSessionDto,
    TreatmentSessionPayload,
} from "../treatment-session";
import { toServiceDto } from "./service";

export function toTreatmentSessionDto(
    treatment: TreatmentSessionPayload,
): TreatmentSessionDto {
    return {
        ...treatment,
        services: treatment.services.map((s) => ({
            ...s,
            appliedPrice: Number(s.appliedPrice),
            service: {
                ...toServiceDto(s.service),
            },
        })),
    };
}
