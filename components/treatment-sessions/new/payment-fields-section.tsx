"use client";

import {
    Controller,
    type Control,
    type UseFormSetValue,
    type UseFormWatch,
} from "react-hook-form";
import type { CreateSessionFormInput } from "@/lib/validations/session";
import { Section } from "@/components/section";
import {
    Field,
    FieldError,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

interface PaymentFieldsSectionProps {
    control: Control<CreateSessionFormInput>;
    watch: UseFormWatch<CreateSessionFormInput>;
    setValue: UseFormSetValue<CreateSessionFormInput>;
}

export function PaymentFieldsSection({
    control,
    watch,
    setValue,
}: PaymentFieldsSectionProps) {
    const mode = watch("mode");
    const recordPayment = watch("recordPayment");
    const services = watch("services");

    if (mode === "scheduled") {
        // Payment doesn't make sense for a future appointment yet.
        return null;
    }

    const servicesTotal = services?.reduce(
        (sum, line) =>
            sum +
            (Number(line.quantity) || 0) * (Number(line.appliedPrice) || 0),
        0,
    );

    return (
        <Section title="الدفع">
            <FieldGroup className="gap-4">
                <Controller
                    name="recordPayment"
                    control={control}
                    render={({ field }) => (
                        <label className="flex w-fit items-center gap-2 text-sm">
                            <Checkbox
                                checked={field.value}
                                onCheckedChange={field.onChange}
                            />
                            تسجيل دفعة الآن
                        </label>
                    )}
                />

                {recordPayment && (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <Controller
                            name="paymentAmount"
                            control={control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor={field.name}>
                                        المبلغ
                                    </FieldLabel>
                                    <div className="flex gap-2">
                                        <Input
                                            {...field}
                                            value={
                                                field.value == null
                                                    ? ""
                                                    : String(field.value)
                                            }
                                            id={field.name}
                                            type="number"
                                            min={0}
                                            step="0.01"
                                            dir="ltr"
                                            aria-invalid={fieldState.invalid}
                                        />
                                        <Button
                                            type="button"
                                            variant="outline"
                                            onClick={() =>
                                                setValue(
                                                    "paymentAmount",
                                                    servicesTotal,
                                                )
                                            }
                                        >
                                            استخدام الإجمالي
                                        </Button>
                                    </div>
                                    {fieldState.invalid && (
                                        <FieldError
                                            errors={[fieldState.error]}
                                        />
                                    )}
                                </Field>
                            )}
                        />

                        <Controller
                            name="paymentStatus"
                            control={control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor={field.name}>
                                        حالة الدفع
                                    </FieldLabel>
                                    <Select
                                        value={field.value}
                                        onValueChange={field.onChange}
                                    >
                                        <SelectTrigger
                                            id={field.name}
                                            className="w-full"
                                            aria-invalid={fieldState.invalid}
                                        >
                                            <SelectValue placeholder="اختر" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="PAID">
                                                مدفوع
                                            </SelectItem>
                                            <SelectItem value="PENDING">
                                                قيد الانتظار
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                    {fieldState.invalid && (
                                        <FieldError
                                            errors={[fieldState.error]}
                                        />
                                    )}
                                </Field>
                            )}
                        />
                    </div>
                )}
            </FieldGroup>
        </Section>
    );
}
