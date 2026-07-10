"use client";

import { createPatientAction } from "@/actions/patients/create-patient";
import { deletePatientAction } from "@/actions/patients/delete-patient";
import { updatePatientAction } from "@/actions/patients/update-patient";
import { Button } from "@/components/ui/button";
import {
    CreatePatientInput,
    UpdatePatientInput,
} from "@/lib/validations/patient";

export default function TestPage() {
    const createData: CreatePatientInput = {
        firstName: "Ayoub",
        lastName: "Fergag",
        phone: "0245641345",
    };
    // Test createPatientAction
    const handleCreate = async () => {
        const res = await createPatientAction(createData);
        console.log("======= Test ==========================================");
        console.log(res);
        console.log("======= Test ==========================================");
    };

    // Test updatePatientAction
    const updateData: UpdatePatientInput = {
        // firstName: "Ayoub",
        // lastName: "Fergag",
        phone: "5500000000",
    };
    const patientId = "6ee49134-93cc-4d61-970a-6166c6c82ee0";
    const handleUpdate = async () => {
        const res = await updatePatientAction(patientId, updateData);
        console.log("======= Test ==========================================");
        console.log(res);
        console.log("======= Test ==========================================");
    };

    const patientId2 = "6ee49134-93cc-4d61-970a-6166c6c82ee0";
    const handleDelete = async () => {
        const res = await deletePatientAction(patientId2);
        console.log("======= Test ==========================================");
        console.log(res);
        console.log("======= Test ==========================================");
    };
    return (
        <div>
            <Button onClick={handleCreate}>Create Patient</Button>
            <Button onClick={handleUpdate}>Update Patient</Button>
            <Button onClick={handleDelete}>Delete Patient</Button>
        </div>
    );
}
