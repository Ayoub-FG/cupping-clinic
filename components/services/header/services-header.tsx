import { AddServiceButton } from "./add-service-button";
import { ExportServicesButton } from "./export-services-button";

export function ServicesHeader() {
    return (
        <section className="flex flex-row justify-between items-center">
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
            <div className="gap-2 hidden sm:flex">
                <AddServiceButton />
                <ExportServicesButton />
            </div>
        </section>
    );
}
