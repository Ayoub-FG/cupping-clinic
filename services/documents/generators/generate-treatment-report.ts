import { GeneratedDocumentFile } from "@/lib/documents/config";
import { buildTreatmentReportSnapshot } from "../builders/build-treatment-report-snapshot";
import { renderTreatmentReportPdf } from "../render-treatment-report";
import { prisma } from "@/lib/prisma";
import { randomBytes } from "crypto";

export async function generateTreatmentReport(
    encounterId: string,
    clinicId: string,
): Promise<GeneratedDocumentFile> {
    const snapshot = await buildTreatmentReportSnapshot(encounterId, clinicId);
    const year = new Date().getFullYear();
    const documentNumber = `TR-${year}-${randomBytes(4)
        .toString("hex")
        .toUpperCase()}`;

    try {
        const document = await prisma.document.create({
            data: {
                clinicId,
                documentNumber,
                snapshot,
                encounterId,
                type: "TREATMENT_REPORT",
            },
            select: { id: true },
        });

        const pdfBuffer = await renderTreatmentReportPdf(snapshot, {
            documentNumber,
        });

        return {
            documentId: document.id,
            fileName: `treatment-report-${encounterId}.pdf`,
            base64: pdfBuffer.toString("base64"),
        };
    } catch (error) {
        console.error(error);
        throw new Error(error as string);
    }
}
