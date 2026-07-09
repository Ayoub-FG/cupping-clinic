import { AddPatientButton } from "./add-patient-button";
import { ExportPatientsButton } from "./export-patients-button";

export function PatientsHeader() {
    return (
        <section className="flex flex-row justify-between items-center">
            {/* Title + Description */}
            <div className="flex flex-col gap-2">
                <h2 className="text-xl md:text-3xl text-black font-bold">
                    المرضى
                </h2>
                <p className="text-sm md:text-lg text-gray-600 font-semibold">
                    إدارة جميع مرضى العيادة
                </p>
            </div>

            {/* Buttons */}
            <div className="gap-2 hidden sm:flex">
                <AddPatientButton />
                <ExportPatientsButton />
            </div>
        </section>
    );
}
