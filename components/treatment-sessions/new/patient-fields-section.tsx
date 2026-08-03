"use client";

import { Controller, type Control } from "react-hook-form";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import type { CreateSessionFormInput, CreateSessionInput } from "@/lib/validations/session";
import { Section } from "@/components/section";
import {
    Field,
    FieldError,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";

interface PatientFieldsSectionProps {
    control: Control<CreateSessionFormInput>;
}

export function PatientFieldsSection({ control }: PatientFieldsSectionProps) {
    return (
        <Section title="بيانات المريض">
            <FieldGroup className="gap-4">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Controller
                        name="patient.firstName"
                        control={control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel htmlFor={field.name}>
                                    الاسم
                                </FieldLabel>
                                <Input
                                    {...field}
                                    id={field.name}
                                    placeholder="محمد"
                                    aria-invalid={fieldState.invalid}
                                />
                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}
                            </Field>
                        )}
                    />
                    <Controller
                        name="patient.lastName"
                        control={control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel htmlFor={field.name}>
                                    اللقب
                                </FieldLabel>
                                <Input
                                    {...field}
                                    id={field.name}
                                    placeholder="العربي"
                                    aria-invalid={fieldState.invalid}
                                />
                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}
                            </Field>
                        )}
                    />
                </div>

                <Controller
                    name="patient.phone"
                    control={control}
                    render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor={field.name}>
                                رقم الهاتف
                            </FieldLabel>
                            <Input
                                {...field}
                                id={field.name}
                                dir="ltr"
                                placeholder="0555 12 34 56"
                                aria-invalid={fieldState.invalid}
                            />
                            {fieldState.invalid && (
                                <FieldError errors={[fieldState.error]} />
                            )}
                        </Field>
                    )}
                />

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Controller
                        name="patient.email"
                        control={control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel htmlFor={field.name}>
                                    البريد الإلكتروني (اختياري)
                                </FieldLabel>
                                <Input
                                    {...field}
                                    value={field.value ?? ""}
                                    id={field.name}
                                    dir="ltr"
                                    type="email"
                                    placeholder="patient@example.com"
                                    aria-invalid={fieldState.invalid}
                                />
                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}
                            </Field>
                        )}
                    />
                    <Controller
                        name="patient.address"
                        control={control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel htmlFor={field.name}>
                                    العنوان (اختياري)
                                </FieldLabel>
                                <Input
                                    {...field}
                                    value={field.value ?? ""}
                                    id={field.name}
                                    placeholder="حي، مدينة، ولاية..."
                                    aria-invalid={fieldState.invalid}
                                />
                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}
                            </Field>
                        )}
                    />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Controller
                        name="patient.dateOfBirth"
                        control={control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel htmlFor={field.name}>
                                    تاريخ الميلاد (اختياري)
                                </FieldLabel>
                                <Popover>
                                    <PopoverTrigger
                                        render={(props) => (
                                            <Button
                                                {...props}
                                                id={field.name}
                                                type="button"
                                                variant="outline"
                                                aria-invalid={
                                                    fieldState.invalid
                                                }
                                                className={cn(
                                                    "justify-start text-right font-normal",
                                                    !field.value &&
                                                        "text-muted-foreground",
                                                )}
                                            >
                                                <CalendarIcon className="ms-2 h-4 w-4" />
                                                {field.value
                                                    ? format(
                                                          field.value,
                                                          "dd/MM/yyyy",
                                                      )
                                                    : "اختر تاريخًا"}
                                            </Button>
                                        )}
                                    />
                                    <PopoverContent
                                        className="w-auto p-0"
                                        align="start"
                                    >
                                        <Calendar
                                            mode="single"
                                            selected={field.value}
                                            onSelect={field.onChange}
                                            disabled={(date) =>
                                                date > new Date()
                                            }
                                            captionLayout="dropdown"
                                        />
                                    </PopoverContent>
                                </Popover>
                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}
                            </Field>
                        )}
                    />
                    <Controller
                        name="patient.gender"
                        control={control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel htmlFor={field.name}>
                                    الجنس (اختياري)
                                </FieldLabel>
                                <Select
                                    value={field.value ?? "MALE"}
                                    onValueChange={field.onChange}
                                >
                                    <SelectTrigger
                                        id={field.name}
                                        className="w-full"
                                        aria-invalid={fieldState.invalid}
                                    >
                                        <SelectValue placeholder="اختر">
                                            {(value: string) =>
                                                value
                                                    ? value === "MALE"
                                                        ? "ذكر"
                                                        : "أنثى"
                                                    : "اختر"
                                            }
                                        </SelectValue>
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="MALE">
                                            ذكر
                                        </SelectItem>
                                        <SelectItem value="FEMALE">
                                            أنثى
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}
                            </Field>
                        )}
                    />
                </div>
            </FieldGroup>
        </Section>
    );
}
