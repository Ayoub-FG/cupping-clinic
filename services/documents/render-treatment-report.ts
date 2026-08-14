import { renderToBuffer } from "@react-pdf/renderer";
import { TreatmentReportSnapshot } from "@/lib/types/documents/snapshots/treatment-report-snapshot";
import TreatmentReportTemplate from "./templates/treatment-report-template";
import { registerReportFonts } from "./pdf/fonts";

export async function renderTreatmentReportPdf(
    snapshot: TreatmentReportSnapshot,
    options?: { documentNumber?: string },
): Promise<Buffer> {
    registerReportFonts();

    return renderToBuffer(
        TreatmentReportTemplate({
            snapshot,
            documentNumber: options?.documentNumber,
        }),
    );
}