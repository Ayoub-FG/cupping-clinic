import {
    TreatmentSessionDto,
    TreatmentSessionPayload,
} from "../treatment-session";
import { toTreatmentSessionServiceDto } from "./treatment-session-service";

export function toTreatmentSessionDto(
    treatment: TreatmentSessionPayload,
): TreatmentSessionDto {
    return {
        ...treatment,
        services: treatment.services.map(toTreatmentSessionServiceDto),
    };
}
