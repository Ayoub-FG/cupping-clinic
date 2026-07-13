"use client";

import { createServiceAction } from "@/actions/services/create-service";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import {
    Field,
    FieldError,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon } from "@/components/ui/input-group";
import {
    CreateServiceInput,
    createServiceSchema,
} from "@/lib/validations/service";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

interface CreateServiceFormDialogProps {
    children?: React.ReactNode;

    open?: boolean;
    onOpenChange?: (open: boolean) => void;
}

export function CreateServiceFormDialog({
    children,
}: CreateServiceFormDialogProps) {
    const [open, setOpen] = useState(false);
    const form = useForm<CreateServiceInput>({
        resolver: zodResolver(createServiceSchema),
        defaultValues: {
            name: "",
            price: 0,
        },
    });

    const router = useRouter();

    const onSubmit = async (data: CreateServiceInput) => {
        try {
            const result = await createServiceAction(data);

            if (!result.success) {
                console.error(result.error);

                // TODO: Error Toast
                return;
            }

            // TODO: Success Toast
            console.log("Service created successfully");
            form.reset();
            setOpen(false);
            router.refresh();
        } catch (error) {
            console.error(error);
            // TODO: Error toast
        }
    };
    const handleOpenChange = (open: boolean) => {
        if (!open) {
            form.reset();
        }

        setOpen(open);
    };

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            {children && (
                <DialogTrigger
                    render={(props) => (
                        <Button className="cursor-pointer" {...props}>
                            {children}
                        </Button>
                    )}
                />
            )}

            <DialogContent className="sm:max-w-md">
                {/* Headere */}
                <DialogHeader className="text-right pr-8">
                    <DialogTitle>إضافة خدمة جديدة</DialogTitle>
                    <DialogDescription>
                        أدخل معلومات خدمة جديدة لإضافتها إلى قائمة الخدمات
                        المتوفرة.
                    </DialogDescription>
                </DialogHeader>

                {/* Form */}
                <form onSubmit={form.handleSubmit(onSubmit)}>
                    <FieldGroup className="px-2 py-4">
                        {/* Service name */}
                        <Controller
                            control={form.control}
                            name="name"

                            render={({ field, fieldState }) => (
                                <Field>
                                    <FieldLabel htmlFor={field.name}>
                                        اسم الخدمة
                                    </FieldLabel>

                                    <Input
                                        {...field}
                                        id={field.name}
                                        placeholder={"حجامة"}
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

                        {/* Service price */}
                        <Controller
                            control={form.control}
                            name="price"

                            render={({ field, fieldState }) => (
                                <Field>
                                    <FieldLabel htmlFor={field.name}>
                                        سعر الخدمة
                                    </FieldLabel>

                                    <InputGroup dir="ltr">
                                        <InputGroupAddon className="px-2">
                                            دج
                                        </InputGroupAddon>
                                        <Input
                                            {...field}

                                            value={field.value}
                                            onChange={(e) =>
                                                field.onChange(
                                                    e.target.value === ""
                                                        ? 0
                                                        : e.target
                                                              .valueAsNumber,
                                                )
                                            }
                                            id={field.name}
                                            aria-invalid={fieldState.invalid}
                                            type="number"
                                            dir="rtl"
                                        />
                                    </InputGroup>

                                    {fieldState.invalid && (
                                        <FieldError
                                            errors={[fieldState.error]}
                                        />
                                    )}
                                </Field>
                            )}
                        />
                    </FieldGroup>

                    <DialogFooter className="pt-6">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setOpen(false)}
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
                            إضافة الخدمة
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
