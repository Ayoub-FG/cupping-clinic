import { AddServiceButton } from "./add-service-button";
import { ExportServicesButton } from "./export-services-button";

export function ServicesHeader() {
    return (
        <section className="flex flex-col gap-4 sm:flex-row justify-between sm:items-center">
            {/* Title + Description */}
            <div className="flex flex-col gap-2">
                <h2 className="text-xl md:text-3xl text-black font-bold">
                    الخدمات
                </h2>
                <p className="text-sm md:text-lg text-gray-600 font-semibold">
                    إدارة جميع خدمات العيادة
                </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-row mx-auto sm:mx-0 gap-2">
                <AddServiceButton />
                <ExportServicesButton />
            </div>
        </section>
    );
}
