import {
    Document,
    Page,
    View,
    Text,
    Image,
    StyleSheet,
} from "@react-pdf/renderer";
import { reportFontFamily } from "../pdf/fonts";
import {
    formatArabicDate,
    formatCurrency,
    formatEmail,
    formatNumber,
    formatPhone,
    fullPatientName,
} from "../pdf/formatters";
import { TreatmentReportSnapshot } from "@/lib/types/documents/snapshots/treatment-report-snapshot";

export type TreatmentReportTemplateProps = {
    snapshot: TreatmentReportSnapshot;
    documentNumber?: string;
};

// ---------------------------------------------------------------------------
// Design tokens
// ---------------------------------------------------------------------------

const color = {
    ink: "#1a2230",
    subink: "#5b6472",
    muted: "#8992a1",
    border: "#dde1e7",
    borderStrong: "#c3c9d3",
    panel: "#f6f7f9",
    accent: "#1f3a5f",
    accentSoft: "#eef2f6",
    totalBg: "#1f3a5f",
    totalText: "#ffffff",
};

const styles = StyleSheet.create({
    page: {
        fontFamily: reportFontFamily,
        fontSize: 9.5,
        color: color.ink,
        paddingTop: 34,
        paddingBottom: 46,
        paddingHorizontal: 40,
        direction: "rtl",
    },

    // ---- Clinic header --------------------------------------------------
    clinicHeader: {
        flexDirection: "row-reverse",
        alignItems: "center",
        justifyContent: "flex-start",
        paddingBottom: 14,
        marginBottom: 18,
        borderBottomWidth: 1.5,
        borderBottomColor: color.accent,
    },
    clinicLogo: {
        width: 46,
        height: 46,
        marginLeft: 12,
        objectFit: "contain",
    },
    clinicHeaderText: {
        flexDirection: "column",
        alignItems: "flex-end",
    },
    clinicName: {
        fontSize: 15,
        fontWeight: 700,
        color: color.ink,
        textAlign: "right",
    },
    clinicContactRow: {
        flexDirection: "row-reverse",
        marginTop: 3,
    },
    clinicContactItem: {
        fontSize: 8.5,
        color: color.subink,
        textAlign: "right",
        marginLeft: 10,
    },

    // ---- Document title ---------------------------------------------------
    titleBlock: {
        flexDirection: "row-reverse",
        justifyContent: "space-between",
        alignItems: "flex-end",
        marginBottom: 20,
    },
    titleTextGroup: {
        alignItems: "flex-end",
    },
    titleAr: {
        fontSize: 19,
        fontWeight: 700,
        color: color.accent,
        textAlign: "right",
    },
    titleEn: {
        fontSize: 8.5,
        color: color.muted,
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
        color: color.muted,
        marginLeft: 4,
    },
    metaValue: {
        fontSize: 8.5,
        color: color.subink,
        fontWeight: 500,
    },

    // ---- Generic section -------------------------------------------------
    sectionHeading: {
        fontSize: 10,
        fontWeight: 700,
        color: color.accent,
        textAlign: "right",
        marginBottom: 8,
    },
    section: {
        marginBottom: 16,
    },

    // ---- Info cards (patient / practitioner) ------------------------------
    cardsRow: {
        flexDirection: "row-reverse",
        marginBottom: 16,
    },
    card: {
        flex: 1,
        backgroundColor: color.panel,
        borderWidth: 1,
        borderColor: color.border,
        borderRadius: 3,
        padding: 12,
    },
    cardSpacer: {
        width: 14,
    },
    cardTitle: {
        fontSize: 9.5,
        fontWeight: 700,
        color: color.accent,
        textAlign: "right",
        marginBottom: 8,
    },
    infoRow: {
        flexDirection: "row-reverse",
        justifyContent: "space-between",
        marginBottom: 5,
    },
    infoLabel: {
        fontSize: 8.5,
        color: color.subink,
        textAlign: "right",
    },
    infoValue: {
        fontSize: 8.5,
        fontWeight: 500,
        color: color.ink,
        textAlign: "left",
    },

    // ---- Encounter notes ---------------------------------------------------
    noteBlock: {
        marginBottom: 8,
    },
    noteLabel: {
        fontSize: 8.5,
        fontWeight: 700,
        color: color.subink,
        textAlign: "right",
        marginBottom: 3,
    },
    noteText: {
        fontSize: 9,
        lineHeight: 1.6,
        color: color.ink,
        textAlign: "right",
    },

    // ---- Services table -----------------------------------------------------
    table: {
        borderWidth: 1,
        borderColor: color.border,
        borderRadius: 3,
        overflow: "hidden",
    },
    tableHeaderRow: {
        flexDirection: "row-reverse",
        backgroundColor: color.accent,
        paddingVertical: 6,
        paddingHorizontal: 8,
    },
    tableHeaderCell: {
        fontSize: 8.5,
        fontWeight: 700,
        color: color.totalText,
        textAlign: "right",
    },
    tableRow: {
        flexDirection: "row-reverse",
        paddingVertical: 6,
        paddingHorizontal: 8,
        borderTopWidth: 1,
        borderTopColor: color.border,
    },
    tableRowAlt: {
        backgroundColor: "#fbfbfc",
    },
    tableCell: {
        fontSize: 8.5,
        color: color.ink,
        textAlign: "right",
        lineHeight: 1.5,
    },
    tableCellMuted: {
        fontSize: 8,
        color: color.subink,
        textAlign: "right",
        lineHeight: 1.5,
    },
    colService: { flex: 3 },
    colQty: { flex: 1, textAlign: "center", gap: 4 },
    colUnitPrice: { flex: 1.4, textAlign: "left", gap: 4 },
    colTotal: { flex: 1.4, textAlign: "center" },
    colNotes: { flex: 2.2, textAlign: "left" },

    // ---- Billing summary -----------------------------------------------------
    billingWrap: {
        flexDirection: "row-reverse",
        marginTop: 14,
    },
    billingSpacer: {
        flex: 1,
    },
    billingBox: {
        width: 230,
    },
    billingRow: {
        flexDirection: "row-reverse",
        justifyContent: "space-between",
        paddingVertical: 4,
        paddingHorizontal: 10,
    },
    billingLabel: {
        fontSize: 8.5,
        color: color.subink,
    },
    billingValue: {
        fontSize: 8.5,
        fontWeight: 500,
        color: color.ink,
    },
    billingDivider: {
        borderTopWidth: 1,
        borderTopColor: color.border,
        marginVertical: 3,
    },
    billingTotalRow: {
        flexDirection: "row-reverse",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: color.totalBg,
        borderRadius: 3,
        paddingVertical: 8,
        paddingHorizontal: 10,
        marginTop: 6,
    },
    billingTotalLabel: {
        fontSize: 9.5,
        fontWeight: 700,
        color: color.totalText,
    },
    billingTotalValue: {
        fontSize: 11,
        fontWeight: 700,
        color: color.totalText,
    },

    // ---- Signature / stamp area -----------------------------------------------
    signatureSection: {
        flexDirection: "row-reverse",
        justifyContent: "space-between",
        marginTop: 30,
    },
    signatureBlock: {
        width: 190,
        alignItems: "flex-end",
    },
    signatureLine: {
        width: "100%",
        height: 46,
        borderWidth: 1,
        borderColor: color.border,
        borderStyle: "dashed",
        borderRadius: 3,
    },
    signatureCaption: {
        fontSize: 8,
        color: color.muted,
        marginTop: 4,
        textAlign: "right",
    },
    stampBlock: {
        width: 110,
        alignItems: "center",
    },
    stampBox: {
        width: 90,
        height: 90,
        borderWidth: 1,
        borderColor: color.border,
        borderStyle: "dashed",
        borderRadius: 45,
    },

    // ---- Footer -----------------------------------------------------------
    footer: {
        position: "absolute",
        bottom: 18,
        left: 40,
        right: 40,
        flexDirection: "row-reverse",
        justifyContent: "space-between",
        alignItems: "center",
        borderTopWidth: 0.5,
        borderTopColor: color.border,
        paddingTop: 6,
    },
    footerText: {
        fontSize: 7.5,
        color: color.muted,
    },
});

// ---------------------------------------------------------------------------
// Small presentational helpers
// ---------------------------------------------------------------------------

function InfoRow({ label, value }: { label: string; value: string | null }) {
    if (!value) return null;
    return (
        <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>{label}</Text>
            <Text style={styles.infoValue}>{value}</Text>
        </View>
    );
}

function BillingRow({
    label,
    value,
    emphasize,
}: {
    label: string;
    value: string;
    emphasize?: boolean;
}) {
    return (
        <View style={styles.billingRow}>
            <Text style={styles.billingLabel}>{label}</Text>
            <Text
                style={
                    emphasize
                        ? { ...styles.billingValue, fontWeight: 700 }
                        : styles.billingValue
                }
            >
                {value}
            </Text>
        </View>
    );
}

function genderLabel(gender: string | null): string | null {
    if (!gender) return null;
    const normalized = gender.trim().toLowerCase();
    if (normalized === "male" || normalized === "m" || normalized === "ذكر")
        return "ذكر";
    if (normalized === "female" || normalized === "f" || normalized === "أنثى")
        return "أنثى";
    return gender;
}

// ---------------------------------------------------------------------------
// Main template
// ---------------------------------------------------------------------------

export function TreatmentReportTemplate({
    snapshot,
    documentNumber,
}: TreatmentReportTemplateProps) {
    const { clinic, patient, practitioner, encounter, services, billing } =
        snapshot;

    const patientName = fullPatientName(patient.firstName, patient.lastName);
    const patientPhone = formatPhone(patient.phone);
    const patientDob = formatArabicDate(patient.dateOfBirth);
    const patientGender = genderLabel(patient.gender);

    const clinicPhone = formatPhone(clinic.phone);
    const clinicEmail = formatEmail(clinic.email);

    const encounterDate = formatArabicDate(encounter.date);
    const hasNotes = Boolean(encounter.notes && encounter.notes.trim());
    const hasObservations = Boolean(
        encounter.observations && encounter.observations.trim(),
    );

    return (
        <Document title={`تقرير علاج - ${patientName}`}>
            <Page size="A4" style={styles.page} wrap>
                {/* Clinic header — page 1 only; intentionally not `fixed` so it
            doesn't repeat on every page of a long report. */}
                <View style={styles.clinicHeader}>
                    {clinic.logoUrl ? (
                        // eslint-disable-next-line jsx-a11y/alt-text
                        <Image src={clinic.logoUrl} style={styles.clinicLogo} />
                    ) : null}
                    <View style={styles.clinicHeaderText}>
                        <Text style={styles.clinicName}>{clinic.name}</Text>
                        <View style={styles.clinicContactRow}>
                            {clinicPhone ? (
                                <Text style={styles.clinicContactItem}>
                                    {clinicPhone}
                                </Text>
                            ) : null}
                            {clinicEmail ? (
                                <Text style={styles.clinicContactItem}>
                                    {clinicEmail}
                                </Text>
                            ) : null}
                            {clinic.address ? (
                                <Text style={styles.clinicContactItem}>
                                    {clinic.address}
                                </Text>
                            ) : null}
                        </View>
                    </View>
                </View>

                {/* Document title + metadata */}
                <View style={styles.titleBlock}>
                    <View style={styles.titleTextGroup}>
                        <Text style={styles.titleAr}>تقرير العلاج</Text>
                        <Text style={styles.titleEn}>Treatment Report</Text>
                    </View>
                    <View style={styles.metaGroup}>
                        {documentNumber ? (
                            <View style={styles.metaRow}>
                                <Text style={styles.metaLabel}>
                                    رقم المستند
                                </Text>
                                <Text style={styles.metaValue}>
                                    {documentNumber}
                                </Text>
                            </View>
                        ) : null}
                        {encounterDate ? (
                            <View style={styles.metaRow}>
                                <Text style={styles.metaLabel}>
                                    تاريخ الزيارة
                                </Text>
                                <Text style={styles.metaValue}>
                                    {encounterDate}
                                </Text>
                            </View>
                        ) : null}
                    </View>
                </View>

                {/* Patient + practitioner cards */}
                <View style={styles.cardsRow}>
                    <View style={styles.card}>
                        <Text style={styles.cardTitle}>معلومات المريض</Text>
                        <InfoRow
                            label="اسم المريض"
                            value={patientName || null}
                        />
                        <InfoRow label="رقم الهاتف" value={patientPhone} />
                        <InfoRow label="تاريخ الميلاد" value={patientDob} />
                        <InfoRow label="الجنس" value={patientGender} />
                    </View>
                    <View style={styles.cardSpacer} />
                    <View style={styles.card}>
                        <Text style={styles.cardTitle}>معلومات الممارس</Text>
                        <InfoRow
                            label="اسم الممارس"
                            value={practitioner.name || null}
                        />
                        <InfoRow
                            label="التخصص"
                            value={practitioner.specialty}
                        />
                    </View>
                </View>

                {/* Encounter notes / observations */}
                {(hasNotes || hasObservations) && (
                    <View style={styles.section}>
                        <Text style={styles.sectionHeading}>
                            معلومات الزيارة
                        </Text>
                        {hasNotes ? (
                            <View style={styles.noteBlock}>
                                <Text style={styles.noteLabel}>ملاحظات</Text>
                                <Text style={styles.noteText}>
                                    {encounter.notes}
                                </Text>
                            </View>
                        ) : null}
                        {hasObservations ? (
                            <View style={styles.noteBlock}>
                                <Text style={styles.noteLabel}>
                                    الملاحظات والمعاينات
                                </Text>
                                <Text style={styles.noteText}>
                                    {encounter.observations}
                                </Text>
                            </View>
                        ) : null}
                    </View>
                )}

                {/* Services table */}
                {services.length > 0 && (
                    <View style={styles.section}>
                        <Text style={styles.sectionHeading}>
                            الخدمات والعلاجات
                        </Text>
                        <View style={styles.table}>
                            {/* `fixed` makes this row re-render at the top of every page
                  the table spills onto, giving a repeating header. */}
                            <View style={styles.tableHeaderRow} fixed>
                                <Text
                                    style={[
                                        styles.tableHeaderCell,
                                        styles.colService,
                                    ]}
                                >
                                    الخدمة
                                </Text>
                                <Text
                                    style={[
                                        styles.tableHeaderCell,
                                        styles.colQty,
                                    ]}
                                >
                                    الكمية
                                </Text>
                                <Text
                                    style={[
                                        styles.tableHeaderCell,
                                        styles.colUnitPrice,
                                    ]}
                                >
                                    سعر الوحدة
                                </Text>
                                <Text
                                    style={[
                                        styles.tableHeaderCell,
                                        styles.colTotal,
                                    ]}
                                >
                                    الإجمالي
                                </Text>
                                <Text
                                    style={[
                                        styles.tableHeaderCell,
                                        styles.colNotes,
                                    ]}
                                >
                                    ملاحظات
                                </Text>
                            </View>

                            {services.map((service, index) => (
                                <View
                                    key={`${service.name}-${index}`}
                                    style={[
                                        styles.tableRow,
                                        ...(index % 2 === 1
                                            ? [styles.tableRowAlt]
                                            : []),
                                    ]}
                                    wrap={false}
                                >
                                    <Text
                                        style={[
                                            styles.tableCell,
                                            styles.colService,
                                        ]}
                                    >
                                        {service.name}
                                    </Text>
                                    <Text
                                        style={[
                                            styles.tableCell,
                                            styles.colQty,
                                        ]}
                                    >
                                        {formatNumber(service.quantity)}
                                    </Text>
                                    <Text
                                        style={[
                                            styles.tableCell,
                                            styles.colUnitPrice,
                                        ]}
                                    >
                                        {formatCurrency(service.unitPrice)}
                                    </Text>
                                    <Text
                                        style={[
                                            styles.tableCell,
                                            styles.colTotal,
                                        ]}
                                    >
                                        {formatCurrency(service.total)}
                                    </Text>
                                    <Text
                                        style={[
                                            styles.tableCellMuted,
                                            styles.colNotes,
                                        ]}
                                    >
                                        {service.notes ?? ""}
                                    </Text>
                                </View>
                            ))}
                        </View>
                    </View>
                )}

                {/* Billing summary */}
                <View style={styles.billingWrap}>
                    <View style={styles.billingSpacer} />
                    <View style={styles.billingBox}>
                        <BillingRow
                            label="المجموع الفرعي"
                            value={formatCurrency(billing.subtotal)}
                        />
                        <BillingRow
                            label="الخصم"
                            value={formatCurrency(billing.discount)}
                        />
                        <View style={styles.billingDivider} />
                        <BillingRow
                            label="المدفوع"
                            value={formatCurrency(billing.paid)}
                        />
                        <BillingRow
                            label="المبلغ المتبقي"
                            value={formatCurrency(billing.remaining)}
                            emphasize
                        />
                        <View style={styles.billingTotalRow}>
                            <Text style={styles.billingTotalLabel}>
                                المجموع
                            </Text>
                            <Text style={styles.billingTotalValue}>
                                {formatCurrency(billing.total)}
                            </Text>
                        </View>
                    </View>
                </View>

                {/* Signature + stamp area */}
                <View style={styles.signatureSection}>
                    <View style={styles.stampBlock}>
                        <View style={styles.stampBox} />
                    </View>
                    <View style={styles.signatureBlock}>
                        <View style={styles.signatureLine} />
                        <Text style={styles.signatureCaption}>
                            {practitioner.name}
                        </Text>
                    </View>
                </View>

                {/* Footer, repeated on every page */}
                <View style={styles.footer} fixed>
                    <Text style={styles.footerText}>{clinic.name}</Text>
                    <Text
                        style={styles.footerText}
                        render={({ pageNumber, totalPages }) =>
                            `${pageNumber} / ${totalPages}`
                        }
                    />
                </View>
            </Page>
        </Document>
    );
}

export default TreatmentReportTemplate;
