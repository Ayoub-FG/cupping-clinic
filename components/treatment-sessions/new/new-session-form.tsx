"use client";

import { useTransition } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import {
    createSessionSchema,
    type CreateSessionInput,
} from "@/lib/validations/session";
import { Button } from "@/components/ui/button";
import { createTreatmentSessionAction } from "@/actions/treatment-sessions/create-treatment-session";
import { PatientFieldsSection } from "./patient-fields-section";
import { SessionFieldsSection } from "./session-fields-section";
import { ServicesFieldsSection } from "./services-fields-section";
import { PaymentFieldsSection } from "./payment-fields-section";
import z from "zod";

interface NewSessionFormProps {
    doctors: { id: string; firstName: string; lastName: string }[];
    services: { id: string; name: string; price: number }[];
}

const defaultValues: CreateSessionInput = {
    patient: {
        firstName: "",
        lastName: "",
        phone: "",
        email: undefined,
        address: undefined,
        dateOfBirth: undefined,
        gender: undefined,
    },
    doctorId: undefined,
    notes: undefined,
    mode: "now",
    scheduledAt: undefined,
    services: [],
    recordPayment: false,
    paymentAmount: undefined,
    paymentStatus: "PAID",
};

export function NewSessionForm({ doctors, services }: NewSessionFormProps) {
    const router = useRouter();
    const [isPending, startTransition] = useTransition();

    const form = useForm<
        z.input<typeof createSessionSchema>,
        any,
        CreateSessionInput
    >({
        resolver: zodResolver(createSessionSchema),
        defaultValues,
    });

    const fieldArray = useFieldArray({
        control: form.control,
        name: "services",
    });

    const mode = form.watch("mode");

    const onSubmit = async (values: CreateSessionInput) => {
        startTransition(async () => {
            const result = await createTreatmentSessionAction(values);

            if (!result.success) {
                toast.error(result.error ?? "حدث خطأ أثناء إنشاء الجلسة");
                console.error(result.fieldErrors);
                return;
            }

            toast.success(
                values.mode === "scheduled"
                    ? "تم حجز الموعد بنجاح"
                    : "تم إنشاء الجلسة بنجاح",
            );

            // Download Report
            const encounterId = result.data.id;
            // const { base64, fileName } =
            //     await generateTreatmentReportPdf(encounterId);
            // const link = document.createElement("a");
            // link.href = `data:application/pdf;base64,${base64}`;
            // link.download = fileName;
            // link.click();

            router.push(`/sessions/${encounterId}`);
        });
    };

    return (
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <PatientFieldsSection control={form.control} />

            <SessionFieldsSection control={form.control} doctors={doctors} />

            <ServicesFieldsSection
                control={form.control}
                services={services}
                fieldArray={fieldArray}
                setValue={form.setValue}
                watch={form.watch}
            />

            <PaymentFieldsSection
                control={form.control}
                watch={form.watch}
                setValue={form.setValue}
            />

            <div className="fixed inset-x-0 bottom-0 z-10 border-t bg-background/95 px-4 py-4 backdrop-blur supports-backdrop-filter:bg-background/80">
                <div className="container mx-auto flex justify-end gap-3">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => router.back()}
                        disabled={isPending}
                    >
                        إلغاء
                    </Button>
                    <Button type="submit" disabled={isPending}>
                        {isPending && (
                            <Loader2 className="me-2 h-4 w-4 animate-spin" />
                        )}
                        {mode === "scheduled" ? "حجز الموعد" : "بدء الجلسة"}
                    </Button>
                </div>
            </div>
        </form>
    );
}
