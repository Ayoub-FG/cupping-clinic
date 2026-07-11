"use client";

import { createPatientAction } from "@/actions/patients/create-patient";
import { deletePatientAction } from "@/actions/patients/delete-patient";
import { updatePatientAction } from "@/actions/patients/update-patient";
import { createServiceAction } from "@/actions/services/create-service";
import { deleteServiceAction } from "@/actions/services/delete-service";
import { updateServiceAction } from "@/actions/services/update-service";
import { Button } from "@/components/ui/button";
import {
    CreatePatientInput,
    UpdatePatientInput,
} from "@/lib/validations/patient";
import {
    CreateServiceInput,
    UpdateServiceInput,
} from "@/lib/validations/service";

export function TestClient() {
    // ======================= Patient =======================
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

    // ======================= Service =======================
    const createServiceData: CreateServiceInput = {
        name: "ماساج",
        price: 1000,
    };
    // Test createPatientAction
    const handleCreateService = async () => {
        const res = await createServiceAction(createServiceData);
        console.log("======= Test ==========================================");
        console.log(res);
        console.log("======= Test ==========================================");
    };

    // Test updatePatientAction
    const updateServiceData: UpdateServiceInput = {
        // firstName: "Ayoub",
        // lastName: "Fergag",
        // price: 2000,
        name: "حجامة علاجية",
    };
    const serviceId = "6efd6a76-0719-4c49-8600-f52467552d57";
    const handleUpdateService = async () => {
        const res = await updateServiceAction(serviceId, updateServiceData);
        console.log("======= Test ==========================================");
        console.log(res);
        console.log("======= Test ==========================================");
    };

    const serviceId2 = "af5e2957-788e-460f-8b8e-8d95fef318f1";
    const handleDeleteService = async () => {
        const res = await deleteServiceAction(serviceId2);
        console.log("======= Test ==========================================");
        console.log(res);
        console.log("======= Test ==========================================");
    };

    return (
        <div>
            <h2 className="text-2xl text-center">Patients</h2>
            <div className="flex justify-center gap-4 items-center">
                <Button onClick={handleCreate}>Create Patient</Button>
                <Button onClick={handleUpdate}>Update Patient</Button>
                <Button onClick={handleDelete}>Delete Patient</Button>
            </div>

            <div className="h-10"></div>

            <h2 className="text-2xl text-center">Services</h2>
            <div className="flex justify-center gap-4 items-center">
                <Button onClick={handleCreateService}>Create Service</Button>
                <Button onClick={handleUpdateService}>Update Service</Button>
                <Button onClick={handleDeleteService}>Delete Service</Button>
            </div>
        </div>
    );
}
