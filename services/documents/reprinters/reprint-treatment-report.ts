import { GeneratedDocumentFile } from "@/lib/documents/config";
import { buildTreatmentReportSnapshot } from "../builders/build-treatment-report-snapshot";
import { renderTreatmentReportPdf } from "../render-treatment-report";
import { prisma } from "@/lib/prisma";
import { TreatmentReportSnapshot } from "@/lib/types/documents/snapshots/treatment-report-snapshot";

export async function reprintTreatmentReport(
    documentId: string,
    clinicId: string,
): Promise<GeneratedDocumentFile> {
    try {
        const [document] = await prisma.document.findMany({
            where: {
                clinicId,
                id: documentId,
            },
        });
        if (!document) {
            throw new Error("Document not found!");
        }

        const documentNumber = document.documentNumber;

        const pdfBuffer = await renderTreatmentReportPdf(
            document.snapshot as TreatmentReportSnapshot,
            {
                documentNumber,
            },
        );

        return {
            documentId: document.id,
            fileName: `${documentNumber}.pdf`,
            base64: pdfBuffer.toString("base64"),
        };
    } catch (error) {
        console.error(error);
        throw new Error(error as string);
    }
}
