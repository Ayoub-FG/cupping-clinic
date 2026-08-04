import { getArabicDates } from "@/lib/date";
import { Card, CardContent } from "./ui/card";

export default function DateCard() {
    const { hijri, gregorian } = getArabicDates(new Date());

    return (
        <Card className="w-fit">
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

