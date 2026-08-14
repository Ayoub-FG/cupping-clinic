// const LRI = "\u2066"; // Left-to-Right Isolate
// const PDI = "\u2069"; // Pop Directional Isolate

const CURRENCY_LABEL = "دج";

function isolateLTR(value: string): string {
    return ` ${value} `;
    // return `${LRI}${value}${PDI}`;
}

export function formatCurrency(value: string): string {
    const trimmed = (value ?? "").trim();
    const amount = trimmed.length > 0 ? trimmed : "0";
    return `${isolateLTR(amount)} ${CURRENCY_LABEL}`;
}

/**
 * Formats an ISO-ish date string into a long-form Arabic date
 * (e.g. "13 أغسطس 2026"). Falls back to the raw input if it can't be
 * parsed, rather than throwing or showing "Invalid Date".
 */
export function formatArabicDate(
    isoDate: string | null | undefined,
): string | null {
    if (!isoDate) return null;

    const date = new Date(isoDate);
    if (Number.isNaN(date.getTime())) return isoDate;

    const months = [
        "جانفي",
        "فيفري",
        "مارس",
        "أفريل",
        "ماي",
        "جوان",
        "جويلية",
        "أوت",
        "سبتمبر",
        "أكتوبر",
        "نوفمبر",
        "ديسمبر",
    ];

    const day = date.getDate();
    const month = months[date.getMonth()];
    const year = date.getFullYear();

    return `${year} ${month} ${day}`;
}

/** Keeps a phone number visually LTR inside RTL paragraphs. */
export function formatPhone(phone: string | null | undefined): string | null {
    if (!phone) return null;
    return isolateLTR(phone);
}

/** Keeps an email address visually LTR inside RTL paragraphs. */
export function formatEmail(email: string | null | undefined): string | null {
    if (!email) return null;
    return isolateLTR(email);
}

/** Keeps a plain quantity/number LTR-isolated (e.g. inside a table cell). */
export function formatNumber(value: number): string {
    return isolateLTR(String(value));
}

/** Joins first/last name into a natural full-name string. */
export function fullPatientName(firstName: string, lastName: string): string {
    return [firstName, lastName]
        .filter((part) => part && part.trim().length > 0)
        .join(" ");
}
