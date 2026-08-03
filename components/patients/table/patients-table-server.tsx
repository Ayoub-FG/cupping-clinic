import { PaginatedResult } from "@/lib/types/pagination";
import { PatientsTable } from "./patients-table";
import { PatientDto } from "@/lib/dtos/patient";
import { Prisma } from "@prisma/client";
import { getPatients } from "@/services/patients/get-patients";
import { toPatientDto } from "@/lib/dtos/mappers/patient";
import { Gender } from "@/lib/types/gender";

interface PatientsTableServerProps {
    clinicId: string;
    search?: string;
    gender?: Gender;
    page?: number;
}
async function getData({
    clinicId,
    search,
    gender,
    page,
    limit,
    order,
    orderBy,
}: {
    clinicId: string;
    search?: string;
    order?: Prisma.SortOrder;
    orderBy?: "firstName" | "lastName" | "createdAt" | "updatedAt";
    gender?: Gender;
    page?: number;
    limit?: number;
}): Promise<PaginatedResult<PatientDto>> {
    const result = await getPatients({
        userClinicId: clinicId,
        search,
        gender,
        page,
        limit,
        order,
        orderBy,
    });
    return { ...result, data: result.data.map((p) => toPatientDto(p)) };
}

export async function PatientsTableServer({
    clinicId,
    gender,
    page,
    search,
}: PatientsTableServerProps) {
    const result = await getData({
        clinicId,
        search,
        gender,
        page,
    });

    return <PatientsTable result={result} />;
}
