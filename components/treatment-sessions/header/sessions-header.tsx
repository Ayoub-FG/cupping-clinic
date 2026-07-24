import { AddSessionButton } from "./add-session-button";
import { ExportSessionsButton } from "./export-sessions-button";

export function SessionsHeader() {
    return (
        <section className="flex flex-row justify-between items-center">
            {/* Title + Description */}
            <div className="flex flex-col gap-2">
                <h2 className="text-xl md:text-3xl text-black font-bold">
                    الجلسات
                </h2>
                <p className="text-sm md:text-lg text-gray-600 font-semibold">
                    إدارة جميع الجلسات العلاجية في العيادة
                </p>
            </div>

            {/* Buttons */}
            <div className="gap-2 hidden sm:flex">
                <AddSessionButton />
                <ExportSessionsButton />
            </div>
        </section>
    );
}
