"use client";

import { updatePatientAction } from "@/actions/patients/update-patient";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import {
    Field,
    FieldError,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
    UpdatePatientInput,
    updatePatientSchema,
} from "@/lib/validations/patient";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarIcon, Loader2 } from "lucide-react";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { PatientRow } from "./table/columns";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "../ui/select";
import { Calendar } from "../ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { useRouter } from "next/navigation";

interface EditPatientFormDialogProps {
    children?: React.ReactNode;

    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    patient: PatientRow;
}

export function EditPatientFormDialog({
    // children,
    onOpenChange,
    open,
    patient,
}: EditPatientFormDialogProps) {
    const form = useForm<UpdatePatientInput>({
        resolver: zodResolver(updatePatientSchema),
        defaultValues: {
            firstName: patient.firstName,
            lastName: patient.lastName,
            phone: patient.phone,
            email: patient.email ?? undefined,
            address: patient.address ?? undefined,
            dateOfBirth: patient.dateOfBirth ?? undefined,
            gender: patient.gender ?? undefined,
        },
    });

    const router = useRouter();

    const onSubmit = async (data: UpdatePatientInput) => {
        try {
            const result = await updatePatientAction(patient.id, data);

            if (!result.success) {
                console.error(result.error);
                // TODO: Error toast
                return;
            }

            // TODO: Success toast
            console.log("Patient updated successfully");
            router.refresh();
        } catch (error) {
            console.error(error);
            // TODO: Success toast
        } finally {
            form.reset();
            onOpenChange?.(false);
        }
    };

    const handleOpenChange = (open: boolean) => {
        if (!open) {
            form.reset();
        }

        onOpenChange?.(open);
    };

    useEffect(() => {
        if (patient) {
            form.reset({
                firstName: patient.firstName,
                lastName: patient.lastName,
                phone: patient.phone,
                email: patient.email ?? undefined,
                address: patient.address ?? undefined,
                dateOfBirth: patient.dateOfBirth ?? undefined,
                gender: patient.gender ?? undefined,
            });
        }
    }, [patient, form]);
    return (
        // <Dialog onOpenChange={handleOpenChange} open={open}>
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogContent dir="rtl" className="sm:max-w-md">
                <DialogHeader className="text-right pr-8">
                    <DialogTitle>تعديل بيانات المريض</DialogTitle>
                    <DialogDescription>
                        قم بتحديث المعلومات ثم احفظ التغييرات.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={form.handleSubmit(onSubmit)}>
                    <FieldGroup className="gap-4">
                        <div className="grid grid-cols-2 gap-3">
                            <Controller
                                name="firstName"
                                control={form.control}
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
                                            <FieldError
                                                errors={[fieldState.error]}
                                            />
                                        )}
                                    </Field>
                                )}
                            />

                            <Controller
                                name="lastName"
                                control={form.control}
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
                                            <FieldError
                                                errors={[fieldState.error]}
                                            />
                                        )}
                                    </Field>
                                )}
                            />
                        </div>

                        <Controller
                            name="phone"
                            control={form.control}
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
                                        <FieldError
                                            errors={[fieldState.error]}
                                        />
                                    )}
                                </Field>
                            )}
                        />

                        <Controller
                            name="email"
                            control={form.control}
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
                                        <FieldError
                                            errors={[fieldState.error]}
                                        />
                                    )}
                                </Field>
                            )}
                        />

                        <Controller
                            name="address"
                            control={form.control}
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
                                        <FieldError
                                            errors={[fieldState.error]}
                                        />
                                    )}
                                </Field>
                            )}
                        />

                        <div className="grid grid-cols-2 gap-3">
                            <Controller
                                name="dateOfBirth"
                                control={form.control}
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
                                            <FieldError
                                                errors={[fieldState.error]}
                                            />
                                        )}
                                    </Field>
                                )}
                            />

                            <Controller
                                name="gender"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor={field.name}>
                                            الجنس (اختياري)
                                        </FieldLabel>
                                        <Select
                                            value={field.value}
                                            onValueChange={field.onChange}
                                        >
                                            <SelectTrigger
                                                id={field.name}
                                                className="w-full"
                                                aria-invalid={
                                                    fieldState.invalid
                                                }
                                            >
                                                <SelectValue placeholder="اختر" />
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
                                            <FieldError
                                                errors={[fieldState.error]}
                                            />
                                        )}
                                    </Field>
                                )}
                            />
                        </div>
                    </FieldGroup>

                    <DialogFooter className="pt-6">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange?.(false)}
                        >
                            إلغاء
                        </Button>
                        <Button
                            type="submit"
                            disabled={
                                form.formState.isSubmitting ||
                                !form.formState.isDirty
                            }
                        >
                            {form.formState.isSubmitting && (
                                <Loader2 className="me-2 h-4 w-4 animate-spin" />
                            )}
                            حفظ التغييرات
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
