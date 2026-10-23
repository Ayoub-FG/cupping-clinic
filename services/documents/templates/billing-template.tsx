import { Document, Page, View, Text } from "@react-pdf/renderer";
import {
    ClinicInfo,
    ServiceLine,
    BillingTotals,
    ClinicHeader,
    InfoRow,
    BillingSummary,
    DocumentFooter,
    sharedStyles,
    pdfColor,
} from "../pdf/shared";
import {
    formatArabicDate,
    formatCurrency,
    formatNumber,
    fullPatientName,
} from "../pdf/formatters";
import { StyleSheet } from "@react-pdf/renderer";

export type BillingSnapshot = {
    clinic: ClinicInfo;
    patient: {
        firstName: string;
        lastName: string;
    };
    encounter: {
        date: string;
    };
    services: ServiceLine[];
    billing: BillingTotals;
};

export type BillingTemplateProps = {
    snapshot: BillingSnapshot;
    documentNumber?: string;
};

const styles = StyleSheet.create({
    page: {
        ...sharedStyles.page,
        paddingTop: 34,
        paddingBottom: 46,
        paddingHorizontal: 40,
    },
    titleBlock: {
        flexDirection: "row-reverse",
        justifyContent: "space-between",
        alignItems: "flex-end",
        marginBottom: 18,
    },
    titleAr: {
        fontSize: 17,
        fontWeight: 700,
        color: pdfColor.accent,
        textAlign: "right",
    },
    titleEn: {
        fontSize: 8.5,
        color: pdfColor.muted,
        marginTop: 2,
        textAlign: "right",
    },
    metaGroup: {
        alignItems: "flex-start",
    },
    metaRow: {
        flexDirection: "row-reverse",
        marginBottom: 2,
    },
    metaLabel: {
        fontSize: 8,
        color: pdfColor.muted,
        marginLeft: 4,
    },
    metaValue: {
        fontSize: 8.5,
        fontWeight: 500,
        color: pdfColor.subink,
    },
    patientCard: {
        backgroundColor: pdfColor.panel,
        borderWidth: 1,
        borderColor: pdfColor.border,
        borderRadius: 3,
        padding: 12,
        marginBottom: 16,
    },
    colService: { flex: 3 },
    colQty: { flex: 1, textAlign: "center" },
    colUnitPrice: { flex: 1.4, textAlign: "left" },
    colTotal: { flex: 1.4, textAlign: "left" },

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

export function BillingTemplate({
    snapshot,
    documentNumber,
}: BillingTemplateProps) {
    const { clinic, patient, encounter, services, billing } = snapshot;
    const patientName = fullPatientName(patient.firstName, patient.lastName);
    const encounterDate = formatArabicDate(encounter.date);

    return (
        <Document title={`فاتورة - ${patientName}`}>
            <Page size="A5" style={styles.page} wrap>
                <ClinicHeader clinic={clinic} />

                <View style={styles.titleBlock}>
                    <View>
                        <Text style={styles.titleAr}>فاتورة</Text>
                        <Text style={styles.titleEn}>Billing Statement</Text>
                    </View>
                    <View style={styles.metaGroup}>
                        {documentNumber ? (
                            <View style={styles.metaRow}>
                                <Text style={styles.metaLabel}>
                                    رقم الفاتورة
                                </Text>
                                <Text style={styles.metaValue}>
                                    {documentNumber}
                                </Text>
                            </View>
                        ) : null}
                        {encounterDate ? (
                            <View style={styles.metaRow}>
                                <Text style={styles.metaLabel}>
                                    تاريخ الجلسة
                                </Text>

                                <View style={styles.dateValue}>
                                    <Text style={styles.datePart}>
                                        {encounterDate.year}
                                    </Text>

                                    <Text style={styles.datePart}>
                                        {encounterDate.month}
                                    </Text>

                                    <Text style={styles.datePart}>
                                        {encounterDate.day}
                                    </Text>
                                </View>
                            </View>
                        ) : null}
                    </View>
                </View>

                <View style={styles.patientCard}>
                    <InfoRow label="اسم المريض" value={patientName || null} />
                </View>

                {services.length > 0 && (
                    <View>
                        <Text style={sharedStyles.sectionHeading}>الخدمات</Text>
                        <View style={sharedStyles.table}>
                            <View style={sharedStyles.tableHeaderRow} fixed>
                                <Text
                                    style={[
                                        sharedStyles.tableHeaderCell,
                                        styles.colService,
                                    ]}
                                >
                                    الخدمة
                                </Text>
                                <Text
                                    style={[
                                        sharedStyles.tableHeaderCell,
                                        styles.colQty,
                                    ]}
                                >
                                    الكمية
                                </Text>
                                <Text
                                    style={[
                                        sharedStyles.tableHeaderCell,
                                        styles.colUnitPrice,
                                    ]}
                                >
                                    سعر الوحدة
                                </Text>
                                <Text
                                    style={[
                                        sharedStyles.tableHeaderCell,
                                        styles.colTotal,
                                    ]}
                                >
                                    الإجمالي
                                </Text>
                            </View>
                            {services.map((service, index) => (
                                <View
                                    key={`${service.name}-${index}`}
                                    style={sharedStyles.tableRow}
                                    wrap={false}
                                >
                                    <Text
                                        style={[
                                            sharedStyles.tableCell,
                                            styles.colService,
                                        ]}
                                    >
                                        {service.name}
                                    </Text>
                                    <Text
                                        style={[
                                            sharedStyles.tableCell,
                                            styles.colQty,
                                        ]}
                                    >
                                        {formatNumber(service.quantity)}
                                    </Text>
                                    <Text
                                        style={[
                                            sharedStyles.tableCell,
                                            styles.colUnitPrice,
                                        ]}
                                    >
                                        {formatCurrency(service.unitPrice)}
                                    </Text>
                                    <Text
                                        style={[
                                            sharedStyles.tableCell,
                                            styles.colTotal,
                                        ]}
                                    >
                                        {formatCurrency(service.total)}
                                    </Text>
                                </View>
                            ))}
                        </View>
                    </View>
                )}

                <BillingSummary billing={billing} />

                <DocumentFooter clinicName={clinic.name} />
            </Page>
        </Document>
    );
}

export default BillingTemplate;
