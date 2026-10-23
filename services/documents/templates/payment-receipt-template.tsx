import { Document, Page, View, Text, StyleSheet } from "@react-pdf/renderer";
import {
    ClinicInfo,
    ClinicHeader,
    pdfColor,
    sharedStyles,
} from "../pdf/shared";
import {
    formatArabicDate,
    formatCurrency,
    fullPatientName,
} from "../pdf/formatters";

export type PaymentReceiptSnapshot = {
    clinic: ClinicInfo;
    patient: {
        firstName: string;
        lastName: string;
    };
    payment: {
        amount: string;
        method: string | null; // e.g. "نقدا" / "بطاقة" / "تحويل بنكي"
        date: string;
        note: string | null;
    };
};

export type PaymentReceiptTemplateProps = {
    snapshot: PaymentReceiptSnapshot;
    documentNumber?: string;
};

const styles = StyleSheet.create({
    page: {
        ...sharedStyles.page,
        paddingTop: 26,
        paddingBottom: 26,
        paddingHorizontal: 26,
    },
    titleAr: {
        fontSize: 15,
        fontWeight: 700,
        color: pdfColor.accent,
        textAlign: "center",
        marginTop: 6,
        marginBottom: 2,
    },
    titleEn: {
        fontSize: 8,
        color: pdfColor.muted,
        textAlign: "center",
        marginBottom: 16,
    },
    metaRow: {
        flexDirection: "row-reverse",
        justifyContent: "space-between",
        marginBottom: 10,
    },
    metaLabel: {
        fontSize: 8,
        color: pdfColor.muted,
    },
    metaValue: {
        fontSize: 8.5,
        fontWeight: 500,
    },
    amountBlock: {
        backgroundColor: pdfColor.totalBg,
        borderRadius: 4,
        paddingVertical: 16,
        alignItems: "center",
        marginVertical: 14,
    },
    amountLabel: {
        fontSize: 8.5,
        color: pdfColor.totalText,
        opacity: 0.85,
        marginBottom: 4,
    },
    amountValue: {
        fontSize: 20,
        fontWeight: 700,
        color: pdfColor.totalText,
    },
    detailsCard: {
        backgroundColor: pdfColor.panel,
        borderWidth: 1,
        borderColor: pdfColor.border,
        borderRadius: 3,
        padding: 10,
    },
    detailRow: {
        flexDirection: "row-reverse",
        justifyContent: "space-between",
        marginBottom: 5,
    },
    detailLabel: {
        fontSize: 8.5,
        color: pdfColor.subink,
    },
    detailValue: {
        fontSize: 8.5,
        fontWeight: 500,
    },
    noteText: {
        fontSize: 8.5,
        lineHeight: 1.5,
        textAlign: "right",
        marginTop: 8,
    },
    footerNote: {
        fontSize: 7.5,
        color: pdfColor.muted,
        textAlign: "center",
        marginTop: 20,
    },

    dateValue: {
        flexDirection: "row",
        alignItems: "center",
        gap: 3,
    },
    datePart: {
        fontSize: 8.5,
        fontWeight: 500,
        color: pdfColor.subink,
    },
});

export function PaymentReceiptTemplate({
    snapshot,
    documentNumber,
}: PaymentReceiptTemplateProps) {
    const { clinic, patient, payment } = snapshot;
    const patientName = fullPatientName(patient.firstName, patient.lastName);
    const paymentDate = formatArabicDate(payment.date);
    const hasNote = Boolean(payment.note && payment.note.trim());

    return (
        <Document title={`إيصال دفع - ${patientName}`}>
            <Page size="A5" style={styles.page}>
                <ClinicHeader clinic={clinic} />

                <Text style={styles.titleAr}>إيصال دفع</Text>
                <Text style={styles.titleEn}>Payment Receipt</Text>

                <View style={styles.metaRow}>
                    {documentNumber ? (
                        <View>
                            <Text style={styles.metaLabel}>رقم الإيصال</Text>
                            <Text style={styles.metaValue}>
                                {documentNumber}
                            </Text>
                        </View>
                    ) : (
                        <View />
                    )}
                    {paymentDate ? (
                        <View>
                            <Text style={styles.metaLabel}>تاريخ الدفع</Text>
                            {paymentDate ? (
                                <View style={styles.metaRow}>
                                    <Text style={styles.metaLabel}>
                                        تاريخ الجلسة
                                    </Text>

                                    <View style={styles.dateValue}>
                                        <Text style={styles.datePart}>
                                            {paymentDate.year}
                                        </Text>

                                        <Text style={styles.datePart}>
                                            {paymentDate.month}
                                        </Text>

                                        <Text style={styles.datePart}>
                                            {paymentDate.day}
                                        </Text>
                                    </View>
                                </View>
                            ) : null}
                        </View>
                    ) : null}
                </View>

                <View style={styles.amountBlock}>
                    <Text style={styles.amountLabel}>المبلغ المدفوع</Text>
                    <Text style={styles.amountValue}>
                        {formatCurrency(payment.amount)}
                    </Text>
                </View>

                <View style={styles.detailsCard}>
                    <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>اسم المريض</Text>
                        <Text style={styles.detailValue}>{patientName}</Text>
                    </View>
                    {payment.method ? (
                        <View style={styles.detailRow}>
                            <Text style={styles.detailLabel}>طريقة الدفع</Text>
                            <Text style={styles.detailValue}>
                                {payment.method}
                            </Text>
                        </View>
                    ) : null}
                    {hasNote ? (
                        <Text style={styles.noteText}>{payment.note}</Text>
                    ) : null}
                </View>

                <Text style={styles.footerNote}>{clinic.name}</Text>
            </Page>
        </Document>
    );
}

export default PaymentReceiptTemplate;
