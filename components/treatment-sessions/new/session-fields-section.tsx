"use client";

import { Controller, type Control } from "react-hook-form";
import { format } from "date-fns";
import { CalendarIcon, Clock } from "lucide-react";
import type { CreateSessionFormInput } from "@/lib/validations/session";
import { Section } from "@/components/section";
import {
    Field,
    FieldError,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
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

interface SessionFieldsSectionProps {
    control: Control<CreateSessionFormInput>;
    doctors: { id: string; firstName: string; lastName: string }[];
}

export function SessionFieldsSection({
    control,
    doctors,
}: SessionFieldsSectionProps) {
    return (
        <Section title="بيانات الجلسة">
            <FieldGroup className="gap-4">
                <Controller
                    name="mode"
                    control={control}
                    render={({ field }) => (
                        <Field>
                            <FieldLabel>نوع الجلسة</FieldLabel>
                            <div className="grid grid-cols-2 gap-2 rounded-lg bg-muted p-1">
                                <Button
                                    type="button"
                                    variant={
                                        field.value === "now"
                                            ? "default"
                                            : "ghost"
                                    }
                                    onClick={() => field.onChange("now")}
                                    className="w-full"
                                >
                                    بدء الآن
                                </Button>
                                <Button
                                    type="button"
                                    variant={
                                        field.value === "scheduled"
                                            ? "default"
                                            : "ghost"
                                    }
                                    onClick={() => field.onChange("scheduled")}
                                    className="w-full"
                                >
                                    حجز موعد لاحقًا
                                </Button>
                            </div>
                        </Field>
                    )}
                />

                <Controller
                    name="mode"
                    control={control}
                    render={({ field: modeField }) =>
                        modeField.value !== "scheduled" ? (
                            <></>
                        ) : (
                            <Controller
                                name="scheduledAt"
                                control={control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor={field.name}>
                                            تاريخ ووقت الموعد
                                        </FieldLabel>
                                        <div className="grid grid-cols-2 gap-3">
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
                                                        onSelect={(date) => {
                                                            if (!date) return;
                                                            const current =
                                                                field.value ??
                                                                new Date();
                                                            const merged =
                                                                new Date(date);
                                                            merged.setHours(
                                                                current.getHours(),
                                                                current.getMinutes(),
                                                            );
                                                            field.onChange(
                                                                merged,
                                                            );
                                                        }}
                                                        disabled={(date) =>
                                                            date <
                                                            new Date(
                                                                new Date().setHours(
                                                                    0,
                                                                    0,
                                                                    0,
                                                                    0,
                                                                ),
                                                            )
                                                        }
                                                        captionLayout="dropdown"
                                                    />
                                                </PopoverContent>
                                            </Popover>

                                            <div className="relative">
                                                <Clock className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                                <Input
                                                    type="time"
                                                    dir="ltr"
                                                    className="pr-9"
                                                    value={
                                                        field.value
                                                            ? format(
                                                                  field.value,
                                                                  "HH:mm",
                                                              )
                                                            : ""
                                                    }
                                                    onChange={(e) => {
                                                        const [hours, minutes] =
                                                            e.target.value
                                                                .split(":")
                                                                .map(Number);
                                                        const base =
                                                            field.value ??
                                                            new Date();
                                                        const merged = new Date(
                                                            base,
                                                        );
                                                        merged.setHours(
                                                            hours ?? 0,
                                                            minutes ?? 0,
                                                        );
                                                        field.onChange(merged);
                                                    }}
                                                />
                                            </div>
                                        </div>
                                        {fieldState.invalid && (
                                            <FieldError
                                                errors={[fieldState.error]}
                                            />
                                        )}
                                    </Field>
                                )}
                            />
                        )
                    }
                />

                <Controller
                    name="doctorId"
                    control={control}
                    render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor={field.name}>
                                الطبيب (اختياري)
                            </FieldLabel>
                            <Select
                                value={field.value ?? ""}
                                onValueChange={field.onChange}
                            >
                                <SelectTrigger
                                    id={field.name}
                                    className="w-full"
                                    aria-invalid={fieldState.invalid}
                                >
                                    <SelectValue placeholder="اختر الطبيب">
                                        {(value: string) => {
                                            const doctor = doctors.find(
                                                (d) => d.id === value,
                                            );
                                            if (doctor)
                                                return (
                                                    doctor.firstName +
                                                    " " +
                                                    doctor.lastName
                                                );
                                            else return "اختر الطبيب";
                                        }}
                                    </SelectValue>
                                </SelectTrigger>
                                <SelectContent>
                                    {doctors.map((doctor) => (
                                        <SelectItem
                                            key={doctor.id}
                                            value={doctor.id}
                                        >
                                            {doctor.firstName} {doctor.lastName}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            {fieldState.invalid && (
                                <FieldError errors={[fieldState.error]} />
                            )}
                        </Field>
                    )}
                />

                <Controller
                    name="notes"
                    control={control}
                    render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor={field.name}>
                                ملاحظات (اختياري)
                            </FieldLabel>
                            <Textarea
                                {...field}
                                value={field.value ?? ""}
                                id={field.name}
                                placeholder="أي ملاحظات إضافية حول الجلسة..."
                                aria-invalid={fieldState.invalid}
                            />
                            {fieldState.invalid && (
                                <FieldError errors={[fieldState.error]} />
                            )}
                        </Field>
                    )}
                />
            </FieldGroup>
        </Section>
    );
}
