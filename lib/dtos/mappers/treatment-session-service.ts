import { TreatmentSessionServicePayload } from "../treatment-session-service";
import { toServiceDto } from "./service";

export function toTreatmentSessionServiceDto(
    treatmentSessionService: TreatmentSessionServicePayload,
) {
    return {
        ...treatmentSessionService,
        appliedPrice: Number(treatmentSessionService.appliedPrice),
        service: toServiceDto(treatmentSessionService.service),
    };
}
