"use server";

import type { DocumentType } from "@prisma/client";
import { getCurrentUser } from "@/lib/auth/user";
import { prisma } from "@/lib/prisma"; // TODO: confirm actual prisma client import path
import { generateTreatmentReport } from "@/services/documents/generators/generate-treatment-report";
import { GeneratedDocumentFile } from "@/lib/documents/config";
import { reprintTreatmentReport } from "@/services/documents/reprinters/reprint-treatment-report";
import { generateBillingDocument } from "@/services/documents/generators/generate-billing-document";
import { reprintBillingDocument } from "@/services/documents/reprinters/reprint-billing-document";

type GenerateResult =
    | {
          success: true;
          type: "file";
          documentId: string;
          fileName: string;
          base64: string;
      }
    | { success: true; type: "url"; documentId: string; url: string }
    | { success: false; error: string };

type DocumentGenerator = (
    sessionId: string,
    clinicId: string,
) => Promise<GeneratedDocumentFile>;
type DocumentReprinter = (
    documentId: string,
    clinicId: string,
) => Promise<GeneratedDocumentFile>;

const GENERATORS: Partial<Record<DocumentType, DocumentGenerator>> = {
    TREATMENT_REPORT: generateTreatmentReport,
    INVOICE: generateBillingDocument,
    // RECEIPT: renderReceipt,
};

const REPRINTERS: Partial<Record<DocumentType, DocumentReprinter>> = {
    TREATMENT_REPORT: reprintTreatmentReport,
    INVOICE: reprintBillingDocument,
    // RECEIPT: reprintReceipt,
};

// Generates a brand-new document (new Document row + documentNumber) from live session data
export async function generateSessionDocumentAction(
    sessionId: string,
    type: DocumentType,
): Promise<GenerateResult> {
    const user = await getCurrentUser();
    const clinicId = user.clinicId;

    if (!clinicId) {
        return { success: false, error: "غير مصرح" };
    }

    const generate = GENERATORS[type];

    if (!generate) {
        return {
            success: false,
            error: "هذا النوع من المستندات غير مدعوم بعد",
        };
    }

    // TODO: re-check `isAvailable(...)` (from lib/documents/config.ts) here
    // server-side too, not just in the UI — the client check is only for UX.

    const session = await prisma.treatmentSession.findFirst({
        where: { id: sessionId, clinicId },
        select: { id: true },
    });

    if (!session) {
        return { success: false, error: "الجلسة غير موجودة" };
    }

    try {
        const { documentId, base64, fileName } = await generate(
            sessionId,
            clinicId,
        );
        return { success: true, type: "file", documentId, base64, fileName };
    } catch (error) {
        console.error("[generateSessionDocumentAction]", error);
        return { success: false, error: "حدث خطأ أثناء إنشاء المستند" };
    }
}

// Re-renders an already-issued document's PDF from its stored snapshot (no new row, no live data)
export async function reprintDocumentAction(
    documentId: string,
    type: DocumentType,
): Promise<GenerateResult> {
    const user = await getCurrentUser();
    const clinicId = user.clinicId;

    if (!clinicId) {
        return { success: false, error: "غير مصرح" };
    }

    const reprint = REPRINTERS[type];

    if (!reprint) {
        return {
            success: false,
            error: "هذا النوع من المستندات غير مدعوم بعد",
        };
    }

    // TODO: verify `documentId` belongs to `clinicId` before reprinting.

    try {
        const { base64, fileName } = await reprint(documentId, clinicId);
        return { success: true, type: "file", documentId, base64, fileName };
    } catch (error) {
        console.error("[reprintDocumentAction]", error);
        return { success: false, error: "حدث خطأ أثناء تجهيز المستند" };
    }
}
