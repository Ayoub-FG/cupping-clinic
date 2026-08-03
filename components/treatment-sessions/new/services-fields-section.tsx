"use client";

import {
    Controller,
    type Control,
    type UseFieldArrayReturn,
    type UseFormSetValue,
    type UseFormWatch,
} from "react-hook-form";
import { Plus, Trash2 } from "lucide-react";
import type { CreateSessionFormInput } from "@/lib/validations/session";
import { Section } from "@/components/section";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

interface ServicesFieldsSectionProps {
    control: Control<CreateSessionFormInput>;
    services: { id: string; name: string; price: number }[];
    fieldArray: UseFieldArrayReturn<CreateSessionFormInput, "services">;
    setValue: UseFormSetValue<CreateSessionFormInput>;
    watch: UseFormWatch<CreateSessionFormInput>;
}

export function ServicesFieldsSection({
    control,
    services,
    fieldArray,
    setValue,
    watch,
}: ServicesFieldsSectionProps) {
    const { fields, append, remove } = fieldArray;
    const lines = watch("services");

    const total = lines?.reduce(
        (sum, line) =>
            sum +
            (Number(line.quantity) || 0) * (Number(line.appliedPrice) || 0),
        0,
    );

    return (
        <Section title="الخدمات">
            <div className="space-y-3">
                {fields.length === 0 && (
                    <p className="text-sm text-muted-foreground">
                        لم تتم إضافة أي خدمة بعد.
                    </p>
                )}

                {fields.map((field, index) => (
                    <div
                        key={field.id}
                        className="grid grid-cols-1 items-start gap-3 rounded-lg border p-3 sm:grid-cols-[1fr_100px_120px_auto]"
                    >
                        <Controller
                            name={`services.${index}.serviceId`}
                            control={control}
                            render={({ field: serviceField, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor={serviceField.name}>
                                        الخدمة
                                    </FieldLabel>
                                    <Select
                                        value={serviceField.value}
                                        onValueChange={(value) => {
                                            serviceField.onChange(value);
                                            const service = services.find(
                                                (s) => s.id === value,
                                            );
                                            if (service) {
                                                setValue(
                                                    `services.${index}.appliedPrice`,
                                                    service.price,
                                                );
                                                setValue(
                                                    `services.${index}.serviceName`,
                                                    service.name,
                                                );
                                            }
                                        }}
                                    >
                                        <SelectTrigger
                                            id={serviceField.name}
                                            className="w-full"
                                            aria-invalid={fieldState.invalid}
                                        >
                                            <SelectValue placeholder="اختر خدمة">
                                                {(value: string) =>
                                                    services.find(
                                                        (s) => s.id === value,
                                                    )?.name ?? "اختر خدمة"
                                                }
                                            </SelectValue>
                                        </SelectTrigger>
                                        <SelectContent>
                                            {services.map((service) => (
                                                <SelectItem
                                                    key={service.id}
                                                    value={service.id}
                                                    label={service.name}
                                                >
                                                    {service.name}
                                                </SelectItem>
                                            ))}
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

                        <Controller
                            name={`services.${index}.quantity`}
                            control={control}
                            render={({ field: qtyField, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor={qtyField.name}>
                                        الكمية
                                    </FieldLabel>
                                    <Input
                                        {...qtyField}
                                        value={
                                            qtyField.value === null
                                                ? "1"
                                                : String(qtyField.value)
                                        }

                                        id={qtyField.name}
                                        type="number"
                                        min={1}
                                        aria-invalid={fieldState.invalid}
                                    />
                                    {fieldState.invalid && (
                                        <FieldError
                                            errors={[fieldState.error]}
                                        />
                                    )}
                                </Field>
                            )}
                        />

                        <Controller
                            name={`services.${index}.appliedPrice`}
                            control={control}
                            render={({ field: priceField, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor={priceField.name}>
                                        السعر
                                    </FieldLabel>
                                    <Input
                                        {...priceField}
                                        value={
                                            priceField.value === null
                                                ? "0"
                                                : String(priceField.value)
                                        }
                                        id={priceField.name}
                                        type="number"
                                        min={0}
                                        step="0.01"
                                        dir="ltr"
                                        aria-invalid={fieldState.invalid}
                                    />
                                    {fieldState.invalid && (
                                        <FieldError
                                            errors={[fieldState.error]}
                                        />
                                    )}
                                </Field>
                            )}
                        />

                        <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="mt-6 text-destructive"
                            onClick={() => remove(index)}
                        >
                            <Trash2 className="h-4 w-4" />
                        </Button>
                    </div>
                ))}

                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() =>
                        append({
                            serviceId: "",
                            quantity: 1,
                            appliedPrice: 0,
                            notes: undefined,
                            serviceName: "",
                        })
                    }
                >
                    <Plus className="me-2 h-4 w-4" />
                    إضافة خدمة
                </Button>

                {fields.length > 0 && (
                    <div className="flex justify-end border-t pt-3 text-sm font-medium">
                        الإجمالي: {(total ?? 0).toFixed(2)} د.ج
                    </div>
                )}
            </div>
        </Section>
    );
}
