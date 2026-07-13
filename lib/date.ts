import { addDays, addMonths, startOfDay, startOfMonth } from "date-fns";

export function toWesternDigits(str: string) {
    return str.replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d).toString());
}

export function getArabicDates(date = new Date()) {
    const hijri = toWesternDigits(
        new Intl.DateTimeFormat("ar-SA-u-ca-islamic", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
        }).format(date),
    );

    const gregorian = toWesternDigits(
        new Intl.DateTimeFormat("ar-SA", {
            day: "numeric",
            month: "long",
            year: "numeric",
        }).format(date),
    );

    return { hijri, gregorian };
}

export function getDayRange(date = new Date()) {
    const start = startOfDay(date);

    return {
        start,
        end: addDays(start, 1),
    };
}

export function getMonthRange(date = new Date()) {
    const start = startOfMonth(date);

    return {
        start,
        end: addMonths(start, 1),
    };
}
