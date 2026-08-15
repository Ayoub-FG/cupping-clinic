import {
    DocumentType,
    PaymentStatus,
    TreatmentSessionStatus,
} from "@prisma/client";
import { FileText, Receipt, type LucideIcon } from "lucide-react";

/**
 * Single source of truth for "which documents can be generated from a session".
 *
 * Scalability note: right now every clinic uses the same two document types
 * (treatment-report + receipt). When we generalize to other clinic
 * specialties (dentistry, physiotherapy, ...), each clinic type will likely
 * need its own subset/labels (e.g. "وصفة طبية" for a general clinic,
 * "خطة علاج" for physiotherapy).
 *
 * TODO: once `Clinic` has a `type`/`specialty` field, add a
 * `clinicTypes: ClinicType[]` (or `excludeClinicTypes`) property here and
 * filter `SESSION_DOCUMENT_DEFINITIONS` by the current clinic's type before
 * rendering the action buttons.
 */

export type DocumentAvailabilityContext = {
    session: {
        status: TreatmentSessionStatus;
        payment: { status: PaymentStatus }[] | null;
    };
};

export type DocumentDefinition = {
    type: DocumentType;
    label: string;
    icon: LucideIcon;
    /** Short helper text shown when the button is disabled. */
    unavailableReason: string;
    isAvailable: (ctx: DocumentAvailabilityContext) => boolean;
};

/**
 * What every generator/reprinter in services/documents/generators/* returns.
 * No storage URL on purpose — we don't have object storage (S3/R2/...) wired
 * up yet, so PDFs are shipped as base64 straight through the server action
 * and turned into a client-side Blob for download. If/when a storage layer
 * gets added, this can grow a `url` field instead without touching the UI
 * (see lib/documents/download-pdf.ts).
 */
export type GeneratedDocumentFile = {
    documentId: string;
    fileName: string;
    base64: string;
};

export const SESSION_DOCUMENT_DEFINITIONS: DocumentDefinition[] = [
    {
        type: "TREATMENT_REPORT",
        label: "تقرير العلاج",
        icon: FileText,
        unavailableReason: "يتوفر تقرير العلاج بعد اكتمال الجلسة",
        // isAvailable: ({ session }) => session.status === "COMPLETED",
        isAvailable: ({}) => true,
    },
    // {
    //     type: "RECEIPT",
    //     label: "إيصال الدفع",
    //     icon: Receipt,
    //     unavailableReason: "يتوفر الإيصال بعد تسجيل الدفع",
    //     // isAvailable: ({ session }) => session.payment?.status === "PAID",
    //     isAvailable: ({}) => true,
    // },
    {
        type: "INVOICE",
        label: "الفاتورة",
        icon: Receipt,
        unavailableReason: "يتوفر الإيصال بعد تسجيل الدفع",
        // isAvailable: ({ session }) => session.payment?.status === "PAID",
        isAvailable: ({}) => true,
    },
    // TODO: PRESCRIPTION / MEDICAL_CERTIFICATE / REFERRAL / TREATMENT_PLAN /
    // INVOICE / OTHER exist on `DocumentType` already but have no renderer or
    // UI entry yet — add a definition here + a renderer in
    // services/documents/ once each clinic specialty needs them.
];

export const DOCUMENT_TYPE_LABELS: Record<DocumentType, string> = {
    TREATMENT_REPORT: "تقرير علاج",
    RECEIPT: "إيصال دفع",
    INVOICE: "فاتورة",
    PRESCRIPTION: "وصفة طبية",
    MEDICAL_CERTIFICATE: "شهادة طبية",
    REFERRAL: "إحالة",
    TREATMENT_PLAN: "خطة علاج",
    OTHER: "مستند آخر",
};
