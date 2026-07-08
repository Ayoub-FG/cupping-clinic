import Image from "next/image";

export interface WelcomeCardProps {
    /** Person's first name, used in the greeting */
    name?: string;
    /** Hijri date line, e.g. "اليوم الأربعاء، 23 محرم 1448 هـ" */
    hijriDate: string;
    /** Gregorian date line, e.g. "الموافق 8 يوليو 2026 م" */
    gregorianDate: string;
    /** Optional override for the subtitle line */
    subtitle?: string;
    className?: string;
}

export default function WelcomeCard({
    name,
    hijriDate,
    gregorianDate,
    subtitle = "نتمنى لك يومًا موفقًا في إدارة العيادة",
    className,
}: WelcomeCardProps) {
    return (
        <section
            className={[
                "relative overflow-hidden rounded-2xl bg-linear-to-r from-white via-white via-5% to-secondary shadow-sm ring-1 ring-slate-100",
                className ?? "",
            ].join(" ")}
        >
            <div className="flex flex-col gap-6 p-6 sm:flex-row-reverse sm:items-start sm:justify-between sm:p-7">
                {/* Illustration */}

                <div className="relative h-24 w-24 shrink-0 self-center sm:h-28 sm:w-28 sm:self-start">
                    <Image
                        src="/illustrations/welcome-card.svg"
                        alt="welcome card illustration"
                        fill
                        className="translate-x-10 scale-200 object-contain"
                    />
                </div>

                {/* Text + stats */}
                <div className="flex-1">
                    <h2 className="text-xl font-bold text-slate-800 sm:text-2xl md:text-3xl">
                        صباح الخير{name && `، د. ${name}`}
                    </h2>
                    <p className="mt-1 text-sm sm:text-base text-slate-500">
                        {subtitle}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs sm:text-base text-slate-400 bg-white w-fit px-4 py-2 rounded-xl">
                        <span>{hijriDate}</span>
                        <span className="text-slate-300">•</span>
                        <span>{gregorianDate}</span>
                    </div>

                    {/* <DateCard /> */}
                </div>
            </div>
        </section>
    );
}
