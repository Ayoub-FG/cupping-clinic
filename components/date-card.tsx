import { Card, CardContent } from "./ui/card";

export default function DateCard() {
    const { hijri, gregorian } = getArabicDates();

    return (
        <Card>
            <CardContent>
                <p className="flex justify-between">
                    <span>اليوم</span>
                    <span className="font-bold">{hijri}</span>
                </p>
                <p className="flex justify-between">
                    <span> الموافق لـ </span>
                    <span className="font-bold">{gregorian + " م"}</span>
                </p>
            </CardContent>
        </Card>
    );
}

function toWesternDigits(str: string) {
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
