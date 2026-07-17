import {
    TreatmentSessionDto,
    TreatmentSessionPayload,
} from "../treatment-session";
import { toPatientDto } from "./patient";
import { toTreatmentSessionServiceDto } from "./treatment-session-service";

export function toTreatmentSessionDto(
    treatment: TreatmentSessionPayload,
): TreatmentSessionDto {
    return {
        ...treatment,
        patient: toPatientDto(treatment.patient),
        services: treatment.services.map(toTreatmentSessionServiceDto),
    };
}
