import {} from "@/lib/validations/patient";
import { PatientsList } from "./patients-list";
import { TestClient } from "./test-client";

export default function TestPage() {
    return (
        <div>
            <TestClient />

            <PatientsList />
        </div>
    );
}
