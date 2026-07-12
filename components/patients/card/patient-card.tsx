"use client";

import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Pencil, Trash2, Phone } from "lucide-react";

interface Patient {
    id: string;
    clinicId: string;
    createdAt: Date;
    updatedAt: Date;
    firstName: string;
    lastName: string;
    phone: string;
    sessionsCount: number;
}

interface PatientCardProps {
    patient: Patient;
    onEdit?: (patient: Patient) => void;
    onDelete?: (patient: Patient) => void;
}

export function PatientCard({ patient, onEdit, onDelete }: PatientCardProps) {
    const { firstName, lastName, phone, sessionsCount } = patient;
    const fullName = `${firstName} ${lastName}`;
    const initials = `${firstName?.[0] ?? ""}${lastName?.[0] ?? ""}`;

    return (
        <Card
            dir="rtl"
            className="w-full max-w-sm rounded-2xl border-none shadow-sm bg-card p-0 overflow-hidden"
        >
            <CardHeader className="flex flex-row items-center gap-3 p-4 pb-3 space-y-0">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-base font-semibold">
                    {initials}
                </div>

                <div className="flex-1 min-w-0">
                    <h3 className="truncate text-base font-semibold text-foreground">
                        {fullName}
                    </h3>
                    <div className="mt-0.5 flex items-center gap-1.5 text-sm text-muted-foreground">
                        <Phone className="h-3.5 w-3.5" />
                        <span dir="ltr" className="truncate">
                            {phone}
                        </span>
                    </div>
                </div>

                <Badge
                    variant="secondary"
                    className="shrink-0 rounded-full px-2.5 py-1 text-xs font-medium"
                >
                    {sessionsCount} جلسة
                </Badge>
            </CardHeader>

            <CardContent className="hidden" />

            <CardFooter className="grid grid-cols-2 gap-2 p-4 pt-0">
                <Button
                    onClick={() => onEdit?.(patient)}
                    className="w-full gap-1.5 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90"
                >
                    <Pencil className="h-4 w-4" />
                    تعديل
                </Button>

                <Button
                    onClick={() => onDelete?.(patient)}
                    variant="destructive"
                    className="w-full gap-1.5 rounded-xl"
                >
                    <Trash2 className="h-4 w-4" />
                    حذف
                </Button>
            </CardFooter>
        </Card>
    );
}
