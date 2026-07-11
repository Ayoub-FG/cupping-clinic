// update-patient-trigger.tsx
"use client";

import { useState } from "react";
import { PatientFormDialog } from "@/components/patients/form/patient-form-dialog";
import { updatePatientAction } from "@/actions/patients/update-patient";
import { useRouter } from "next/navigation";
import { UpdatePatientInput } from "@/lib/validations/patient";

interface UpdatePatientTriggerProps {
    children: (onClick: () => void) => React.ReactNode;
    patient: Partial<UpdatePatientInput> & { id: string };
}

export function UpdatePatientTrigger({
    patient,
    children,
}: UpdatePatientTriggerProps) {
    const [open, setOpen] = useState(false);
    const router = useRouter();

    const onOpenChange = (value: boolean) => {
        setOpen(value);
        router.refresh();
    };

    return (
        <>
            {children(() => setOpen(true))}

            <PatientFormDialog
                mode="update"
                open={open}
                defaultValues={patient}
                onOpenChange={onOpenChange}
                onSubmit={async (values) => {
                    await updatePatientAction(patient.id, values);
                }}
            />
        </>
    );
}
