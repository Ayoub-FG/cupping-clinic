import { renderToBuffer } from "@react-pdf/renderer";
import { registerReportFonts } from "../pdf/fonts";
import { BillingTemplate } from "../templates/billing-template";
import { buildBillingSnapshot } from "../builders/build-billing-snapshot";
import { GeneratedDocumentFile } from "@/lib/documents/config";
import { randomBytes } from "crypto";
import { prisma } from "@/lib/prisma";

export async function generateBillingDocument(
    encounterId: string,
    clinicId: string,
): Promise<GeneratedDocumentFile> {
    try {
        const snapshot = await buildBillingSnapshot(encounterId, clinicId);
        const year = new Date().getFullYear();
        const documentNumber = `BL-${year}-${randomBytes(4)
            .toString("hex")
            .toUpperCase()}`;

        // Create new document row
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

        // Generate PDF Document
        registerReportFonts();

        const pdfBuffer = await renderToBuffer(
            BillingTemplate({ snapshot, documentNumber }),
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
