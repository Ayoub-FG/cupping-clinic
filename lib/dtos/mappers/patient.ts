import { Patient } from "@prisma/client";
import { PatientDto } from "../patient";

export function toPatientDto(patient: Patient): PatientDto {
    return patient;
}
