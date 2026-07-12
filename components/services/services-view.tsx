"use client";

import { useState } from "react";
import { ServicesTable } from "./table/services-table";
import { getColumns, ServiceRow } from "./table/columns";
import { CreateServiceFloatingButton } from "./create-service-floating-button";
import { EditServiceFormDialog } from "./table/form/edit-service-form-dialog";

interface ServicesViewProps {
    data: ServiceRow[];
}

export function ServicesView({ data }: ServicesViewProps) {
    const [editingService, setEditingService] = useState<ServiceRow | null>(
        null,
    );

    const columns = getColumns({
        onEdit: (service) => {
            setEditingService(service);
        },

        onDelete: (id) => {
            console.log("delete", id);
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

            <CreateServiceFloatingButton />
        </>
    );
}
