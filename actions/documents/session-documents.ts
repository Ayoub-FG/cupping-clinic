"use server";

import type { DocumentType } from "@prisma/client";
import { getCurrentUser } from "@/lib/auth/user";
import { prisma } from "@/lib/prisma"; // TODO: confirm actual prisma client import path
import { generateTreatmentReport } from "@/services/documents/generators/generate-treatment-report";
import { GeneratedDocumentFile } from "@/lib/documents/config";

// TODO: import your renderer functions — one per DocumentType, implemented in
// services/documents/*, e.g.:
// import { renderTreatmentReport } from "@/services/documents/render-treatment-report";
// import { renderReceipt } from "@/services/documents/render-receipt";
//
// Each "generate" renderer is expected to, for a given sessionId + clinicId:
//   1. load whatever live data it needs (patient, doctor, services, payment...)
//   2. build an immutable `snapshot` (the exact Json saved on `Document.snapshot`)
//   3. create the `Document` row (documentNumber, type, snapshot, ...)
//   4. render + persist the PDF, returning a URL to it
//
// Each "reprint" renderer instead takes an existing `Document.snapshot` and
// re-renders the PDF bytes from it — no new Document row, no live data reads,
// so a reprint always matches exactly what was issued at the time.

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
type DocumentReprinter = (documentId: string) => Promise<{ url: string }>;

const GENERATORS: Partial<Record<DocumentType, DocumentGenerator>> = {
    TREATMENT_REPORT: generateTreatmentReport,
    // RECEIPT: renderReceipt,
};

const REPRINTERS: Partial<Record<DocumentType, DocumentReprinter>> = {
    // TREATMENT_REPORT: reprintTreatmentReport,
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
        const { url } = await reprint(documentId);
        return { success: true, type: "url", documentId, url };
    } catch (error) {
        console.error("[reprintDocumentAction]", error);
        return { success: false, error: "حدث خطأ أثناء تجهيز المستند" };
    }
}
