"use client";

import { useState } from "react";
import { PatientsTable } from "@/components/patients/table/patients-table";
import { getColumns, PatientRow } from "@/components/patients/table/columns";
import { PatientCard } from "@/components/patients/card/patient-card";
import { DeletePatientDialog } from "@/components/patients/delete-patient-dialog";
import { EditPatientFormDialog } from "./edit-patient-form-dialog";

interface PatientsListProps {
    data: PatientRow[];
}

export function PatientsList({ data }: PatientsListProps) {
    const [deletingPatient, setDeletingPatient] = useState<PatientRow | null>(
        null,
    );
    const [editingPatient, setEditingPatient] = useState<PatientRow | null>(
        null,
    );

    const columns = getColumns({
        onDelete: (patient) => {
            setDeletingPatient(patient);
        },
        onEdit: (patient) => {
            setEditingPatient(patient);
        },
    });

    return (
        <>
            <div className="block sm:hidden">
                {data.length &&
                    data.map((patient) => (
                        <PatientCard
                            key={patient.id}
                            patient={patient}
                            onEdit={() => setEditingPatient(patient)}
                            onDelete={() => setDeletingPatient(patient)}
                        />
                    ))}
            </div>

            <div className="hidden sm:block">
                <PatientsTable columns={columns} data={data} />
            </div>

            <DeletePatientDialog
                open={!!deletingPatient}
                onOpenChange={(open) => {
                    if (!open) setDeletingPatient(null);
                }}
                patientId={deletingPatient?.id ?? null}
                patientName={
                    deletingPatient
                        ? `${deletingPatient.firstName} ${deletingPatient.lastName}`
                        : undefined
                }
            />

            {!!editingPatient && (
                <EditPatientFormDialog
                    open={!!editingPatient}
                    onOpenChange={(open) => {
                        if (!open) setEditingPatient(null);
                    }}
                    patient={editingPatient}
                />
            )}
        </>
    );
}
