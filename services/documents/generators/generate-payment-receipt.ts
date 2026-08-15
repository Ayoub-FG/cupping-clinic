import { renderToBuffer } from "@react-pdf/renderer";
import { registerReportFonts } from "../pdf/fonts";
import {
    PaymentReceiptTemplate,
    type PaymentReceiptSnapshot,
} from "../templates/payment-receipt-template";

export async function generatePaymentReceipt(
    documentId: string,
    documentNumber: string,
    snapshot: PaymentReceiptSnapshot,
) {
    registerReportFonts();

    const pdfBuffer = await renderToBuffer(
        PaymentReceiptTemplate({ snapshot, documentNumber }),
    );

    return {
        documentId,
        fileName: `${documentNumber}.pdf`,
        base64: pdfBuffer.toString("base64"),
    };
}
