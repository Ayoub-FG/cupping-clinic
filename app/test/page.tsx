"use client";

import { createPatientAction } from "@/actions/patients/create-patient";
import { updatePatientAction } from "@/actions/patients/update-patient";
import { Button } from "@/components/ui/button";
import {
    CreatePatientInput,
    UpdatePatientInput,
} from "@/lib/validations/patient";

export default function TestPage() {
    // const data: CreatePatientInput = {
    //     firstName: "Ayoub",
    //     lastName: "Fergag",
    //     phone: "0245641345",
    // };
    // Test createPatientAction
    // const handleClick = async () => {
    //     const res = await createPatientAction(data);
    //     console.log("======= Test ==========================================")
    //     console.log(res);
    //     console.log("======= Test ==========================================")
    // };

    // Test updatePatientAction
    const data: UpdatePatientInput = {
        // firstName: "Ayoub",
        // lastName: "Fergag",
        phone: "1200000000",
    };
    const patientId = "6ee49134-93cc-4d61-970a-6166c6c82ee0";
    const handleClick = async () => {
        const res = await updatePatientAction(patientId, data);
        console.log("======= Test ==========================================");
        console.log(res);
        console.log("======= Test ==========================================");
    };
    return (
        <div>
            <Button onClick={handleClick}>Create Patient</Button>
        </div>
    );
}
