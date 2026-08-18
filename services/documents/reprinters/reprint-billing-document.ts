import { prisma } from "@/lib/prisma";
import { registerReportFonts } from "../pdf/fonts";
import { renderToBuffer } from "@react-pdf/renderer";
import BillingTemplate, {
    BillingSnapshot,
} from "../templates/billing-template";
import { GeneratedDocumentFile } from "@/lib/documents/config";

export async function reprintBillingDocument(
    documentId: string,
    clinicId: string,
): Promise<GeneratedDocumentFile> {
    try {
        const document = await prisma.document.findFirst({
            where: {
                id: documentId,
                clinicId,
            },
        });

        if (!document) {
            throw new Error("Document not found!");
        }
        const documentNumber = document.documentNumber;
        const snapshot = document.snapshot as BillingSnapshot;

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
        throw error;
    }
}
