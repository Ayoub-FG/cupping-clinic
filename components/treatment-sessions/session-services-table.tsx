import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import type { TreatmentSessionService } from "@prisma/client";

export function SessionServicesTable({
    services,
}: {
    services: TreatmentSessionService[];
}) {
    if (services.length === 0) {
        return (
            <p className="text-sm text-muted-foreground py-6 text-center">
                لا توجد خدمات مسجلة لهذه الجلسة
            </p>
        );
    }

    const total = services.reduce(
        (sum, s) => sum + Number(s.appliedPrice) * s.quantity,
        0,
    );

    return (
        <div className="rounded-lg border">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="text-start">الخدمة</TableHead>
                        <TableHead className="text-center">الكمية</TableHead>
                        <TableHead className="text-center">السعر</TableHead>
                        <TableHead className="text-center">الإجمالي</TableHead>
                        <TableHead className="text-center">ملاحظات</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {services.map((service) => (
                        <TableRow key={service.serviceId}>
                            <TableCell className="font-medium">
                                {service.serviceName}
                            </TableCell>
                            <TableCell className="text-center">
                                {service.quantity}
                            </TableCell>
                            <TableCell className="text-center">
                                {Number(service.appliedPrice).toLocaleString(
                                    "ar-DZ",
                                )}{" "}
                                دج
                            </TableCell>
                            <TableCell className="text-center font-medium">
                                {(
                                    Number(service.appliedPrice) *
                                    service.quantity
                                ).toLocaleString("ar-DZ")}{" "}
                                دج
                            </TableCell>
                            <TableCell className="text-muted-foreground text-center">
                                {service.notes ?? "—"}
                            </TableCell>
                        </TableRow>
                    ))}

                    <TableRow className="bg-muted/40 hover:bg-muted/40">
                        <TableCell
                            colSpan={3}
                            className="border-t-2 text-end font-semibold"
                        >
                            الإجمالي
                        </TableCell>
                        <TableCell className="border-t-2 text-center text-base font-bold">
                            {total.toLocaleString("ar-DZ")} دج
                        </TableCell>
                        <TableCell className="border-t-2 text-center text-base font-bold"></TableCell>
                    </TableRow>
                </TableBody>
            </Table>

            {/* <div className="flex items-center justify-end gap-4 border-t bg-muted/40 px-4 py-3"> */}

            {/* </div> */}
        </div>
    );
}
