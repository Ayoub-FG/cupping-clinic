export const TreatmentSessionStatus = {
    SCHEDULED: "SCHEDULED",
    COMPLETED: "COMPLETED",
    CANCELLED: "CANCELLED",
} as const;

export type TreatmentSessionStatus =
    (typeof TreatmentSessionStatus)[keyof typeof TreatmentSessionStatus];
