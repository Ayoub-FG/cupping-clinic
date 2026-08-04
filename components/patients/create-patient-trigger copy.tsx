// create-patient-trigger.tsx
"use client";

import { useState } from "react";
import { PatientFormDialog } from "@/components/patients/form/patient-form-dialog";
import { createPatientAction } from "@/actions/patients/create-patient";
import { useRouter } from "next/navigation";

interface CreatePatientTriggerProps {
    children: (onClick: () => void) => React.ReactNode;
}

export function CreatePatientTrigger({ children }: CreatePatientTriggerProps) {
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
                mode="create"
                open={open}
                onOpenChange={onOpenChange}
                onSubmit={async (values) => {
                    await createPatientAction(values);
                    router.refresh();
                    // TODO: Add toast
                }}
            />
        </>
    );
}
