"use client";

import { useState } from "react";
import { ServicesTable } from "./table/services-table";
import { getColumns, ServiceRow } from "./table/columns";
import { CreateServiceFloatingButton } from "./create-service-floating-button";
import { EditServiceFormDialog } from "./table/form/edit-service-form-dialog";
import { DeleteServiceDialog } from "./delete-service-dialog";

interface ServicesViewProps {
    data: ServiceRow[];
}

export function ServicesView({ data }: ServicesViewProps) {
    const [editingService, setEditingService] = useState<ServiceRow | null>(
        null,
    );
    const [deletingService, setDeletingService] = useState<ServiceRow | null>(
        null,
    );

    const columns = getColumns({
        onEdit: (service) => {
            setEditingService(service);
        },

        onDelete: (service) => {
            console.log("delete", service);
            setDeletingService(service);
        },
    });

    return (
        <>
            <ServicesTable columns={columns} data={data} />

            {editingService && (
                <EditServiceFormDialog
                    service={editingService}
                    open={!!editingService}
                    onOpenChange={(open) => {
                        if (!open) {
                            setEditingService(null);
                        }
                    }}
                />
            )}

            <DeleteServiceDialog
                open={!!deletingService}
                onOpenChange={(open) => {
                    if (!open) setDeletingService(null);
                }}
                serviceId={deletingService?.id ?? null}
                serviceName={deletingService?.name}
            />

            <CreateServiceFloatingButton />
        </>
    );
}
