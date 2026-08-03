"use client";

import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { CalendarIcon, Loader2 } from "lucide-react";
import {
    createPatientSchema,
    updatePatientSchema,
    type CreatePatientInput,
    type UpdatePatientInput,
} from "@/lib/validations/patient";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from "@/components/ui/dialog";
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

// type PatientFormValues = CreatePatientInput;
type PatientFormValues = CreatePatientInput | UpdatePatientInput;

interface PatientFormDialogProps {
    mode: "create" | "update";
    open: boolean;
    onOpenChange: (open: boolean) => void;
    defaultValues?: Partial<PatientFormValues>;
    onSubmit: (
        values: CreatePatientInput | UpdatePatientInput,
    ) => Promise<void> | void;
}

const emptyValues: PatientFormValues = {
    firstName: "",
    lastName: "",
    phone: "",
    email: undefined,
    address: undefined,
    dateOfBirth: undefined,
    gender: undefined,
};

export function PatientFormDialog({
    mode,
    open,
    onOpenChange,
    defaultValues,
    onSubmit,
}: PatientFormDialogProps) {
    const isUpdate = mode === "update";

    const form = useForm({
        resolver: zodResolver(
            isUpdate ? updatePatientSchema : createPatientSchema,
        ),
        defaultValues: { ...emptyValues, ...defaultValues },
    });

    // Re-sync the form whenever the dialog opens for a (possibly different) patient
    useEffect(() => {
        if (open) {
            form.reset({
                ...emptyValues,
                ...defaultValues,
                email: defaultValues?.email ?? undefined,
                address: defaultValues?.address ?? undefined,
                dateOfBirth: defaultValues?.dateOfBirth ?? undefined,
                gender: defaultValues?.gender ?? undefined,
            });
        }
    }, [open, defaultValues, form]);

    const handleSubmit = async (values: PatientFormValues) => {
        await onSubmit(values);
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent dir="rtl" className="sm:max-w-md">
                <DialogHeader className="text-right pr-8">
                    <DialogTitle>
                        {isUpdate ? "تعديل بيانات المريض" : "إضافة مريض جديد"}
                    </DialogTitle>
                    <DialogDescription>
                        {isUpdate
                            ? "قم بتحديث المعلومات ثم احفظ التغييرات."
                            : "أدخل معلومات المريض لإضافته إلى قائمة المرضى."}
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={form.handleSubmit(handleSubmit)}>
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
                            onClick={() => onOpenChange(false)}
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
                            {isUpdate ? "حفظ التغييرات" : "إضافة المريض"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
