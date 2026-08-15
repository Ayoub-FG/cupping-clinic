import { View, Text, Image, StyleSheet } from "@react-pdf/renderer";
import { reportFontFamily } from "./fonts";
import { formatCurrency, formatEmail, formatPhone } from "./formatters";

/**
 * Shared across every document template (treatment report, billing,
 * receipt, ...). Keep this file small — only put things here once a
 * second template actually needs them, to avoid it becoming a dumping
 * ground.
 */

export function genderLabel(gender: string | null): string | null {
    if (!gender) return null;
    const normalized = gender.trim().toLowerCase();
    if (normalized === "male" || normalized === "m" || normalized === "ذكر")
        return "ذكر";
    if (normalized === "female" || normalized === "f" || normalized === "أنثى")
        return "أنثى";
    return gender;
}

// ---------------------------------------------------------------------------
// Shared snapshot sub-types
// ---------------------------------------------------------------------------

export type ClinicInfo = {
    name: string;
    logoUrl: string | null;
    phone: string | null;
    email: string | null;
    address: string | null;
};

export type ServiceLine = {
    name: string;
    quantity: number;
    unitPrice: string;
    total: string;
    notes: string | null;
};

export type BillingTotals = {
    subtotal: string;
    discount: string;
    total: string;
    paid: string;
    remaining: string;
};

// ---------------------------------------------------------------------------
// Design tokens
// ---------------------------------------------------------------------------

export const pdfColor = {
    ink: "#1a2230",
    subink: "#5b6472",
    muted: "#8992a1",
    border: "#dde1e7",
    panel: "#f6f7f9",
    accent: "#1f3a5f",
    totalBg: "#1f3a5f",
    totalText: "#ffffff",
};

// ---------------------------------------------------------------------------
// Shared styles
// ---------------------------------------------------------------------------

export const sharedStyles = StyleSheet.create({
    page: {
        fontFamily: reportFontFamily,
        fontSize: 9.5,
        color: pdfColor.ink,
        direction: "rtl",
    },
    clinicHeader: {
        flexDirection: "row-reverse",
        alignItems: "center",
        paddingBottom: 12,
        marginBottom: 14,
        borderBottomWidth: 1.5,
        borderBottomColor: pdfColor.accent,
    },
    clinicLogo: {
        width: 40,
        height: 40,
        marginLeft: 10,
        objectFit: "contain",
    },
    clinicName: {
        fontSize: 13,
        fontWeight: 700,
        textAlign: "right",
    },
    clinicContactRow: {
        flexDirection: "row-reverse",
        marginTop: 3,
    },
    clinicContactItem: {
        fontSize: 8,
        color: pdfColor.subink,
        textAlign: "right",
        marginLeft: 8,
    },
    sectionHeading: {
        fontSize: 10,
        fontWeight: 700,
        color: pdfColor.accent,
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
        color: pdfColor.subink,
        textAlign: "right",
    },
    infoValue: {
        fontSize: 8.5,
        fontWeight: 500,
        textAlign: "left",
    },
    table: {
        borderWidth: 1,
        borderColor: pdfColor.border,
        borderRadius: 3,
        overflow: "hidden",
    },
    tableHeaderRow: {
        flexDirection: "row-reverse",
        backgroundColor: pdfColor.accent,
        paddingVertical: 6,
        paddingHorizontal: 8,
    },
    tableHeaderCell: {
        fontSize: 8.5,
        fontWeight: 700,
        color: pdfColor.totalText,
        textAlign: "right",
    },
    tableRow: {
        flexDirection: "row-reverse",
        paddingVertical: 6,
        paddingHorizontal: 8,
        borderTopWidth: 1,
        borderTopColor: pdfColor.border,
    },
    tableCell: {
        fontSize: 8.5,
        textAlign: "right",
        lineHeight: 1.5,
    },
    billingBox: {
        width: 220,
        alignSelf: "flex-start",
        marginTop: 12,
    },
    billingRow: {
        flexDirection: "row-reverse",
        justifyContent: "space-between",
        paddingVertical: 4,
        paddingHorizontal: 10,
    },
    billingLabel: {
        fontSize: 8.5,
        color: pdfColor.subink,
    },
    billingValue: {
        fontSize: 8.5,
        fontWeight: 500,
    },
    billingTotalRow: {
        flexDirection: "row-reverse",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: pdfColor.totalBg,
        borderRadius: 3,
        paddingVertical: 8,
        paddingHorizontal: 10,
        marginTop: 6,
    },
    billingTotalLabel: {
        fontSize: 9.5,
        fontWeight: 700,
        color: pdfColor.totalText,
    },
    billingTotalValue: {
        fontSize: 11,
        fontWeight: 700,
        color: pdfColor.totalText,
    },
    footer: {
        position: "absolute",
        bottom: 16,
        left: 32,
        right: 32,
        flexDirection: "row-reverse",
        justifyContent: "space-between",
        borderTopWidth: 0.5,
        borderTopColor: pdfColor.border,
        paddingTop: 6,
    },
    footerText: {
        fontSize: 7.5,
        color: pdfColor.muted,
    },
});

// ---------------------------------------------------------------------------
// Shared small components
// ---------------------------------------------------------------------------

export function ClinicHeader({ clinic }: { clinic: ClinicInfo }) {
    const phone = formatPhone(clinic.phone);
    const email = formatEmail(clinic.email);
    return (
        <View style={sharedStyles.clinicHeader}>
            {clinic.logoUrl ? (
                // eslint-disable-next-line jsx-a11y/alt-text
                <Image src={clinic.logoUrl} style={sharedStyles.clinicLogo} />
            ) : null}
            <View>
                <Text style={sharedStyles.clinicName}>{clinic.name}</Text>
                <View style={sharedStyles.clinicContactRow}>
                    {phone ? (
                        <Text style={sharedStyles.clinicContactItem}>
                            {phone}
                        </Text>
                    ) : null}
                    {email ? (
                        <Text style={sharedStyles.clinicContactItem}>
                            {email}
                        </Text>
                    ) : null}
                    {clinic.address ? (
                        <Text style={sharedStyles.clinicContactItem}>
                            {clinic.address}
                        </Text>
                    ) : null}
                </View>
            </View>
        </View>
    );
}

export function InfoRow({
    label,
    value,
}: {
    label: string;
    value: string | null;
}) {
    if (!value) return null;
    return (
        <View style={sharedStyles.infoRow}>
            <Text style={sharedStyles.infoLabel}>{label}</Text>
            <Text style={sharedStyles.infoValue}>{value}</Text>
        </View>
    );
}

export function BillingSummary({ billing }: { billing: BillingTotals }) {
    return (
        <View style={sharedStyles.billingBox}>
            <View style={sharedStyles.billingRow}>
                <Text style={sharedStyles.billingLabel}>المجموع الفرعي</Text>
                <Text style={sharedStyles.billingValue}>
                    {formatCurrency(billing.subtotal)}
                </Text>
            </View>
            <View style={sharedStyles.billingRow}>
                <Text style={sharedStyles.billingLabel}>الخصم</Text>
                <Text style={sharedStyles.billingValue}>
                    {formatCurrency(billing.discount)}
                </Text>
            </View>
            <View style={sharedStyles.billingRow}>
                <Text style={sharedStyles.billingLabel}>المدفوع</Text>
                <Text style={sharedStyles.billingValue}>
                    {formatCurrency(billing.paid)}
                </Text>
            </View>
            <View style={sharedStyles.billingRow}>
                <Text style={sharedStyles.billingLabel}>المبلغ المتبقي</Text>
                <Text style={sharedStyles.billingValue}>
                    {formatCurrency(billing.remaining)}
                </Text>
            </View>
            <View style={sharedStyles.billingTotalRow}>
                <Text style={sharedStyles.billingTotalLabel}>المجموع</Text>
                <Text style={sharedStyles.billingTotalValue}>
                    {formatCurrency(billing.total)}
                </Text>
            </View>
        </View>
    );
}

export function DocumentFooter({ clinicName }: { clinicName: string }) {
    return (
        <View style={sharedStyles.footer} fixed>
            <Text style={sharedStyles.footerText}>{clinicName}</Text>
            <Text
                style={sharedStyles.footerText}
                render={({ pageNumber, totalPages }) =>
                    `${pageNumber} / ${totalPages}`
                }
            />
        </View>
    );
}
