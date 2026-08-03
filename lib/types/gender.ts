export const Gender = {
    MALE: "MALE",
    FEMALE: "FEMALE",
    UNSET: "UNSET"
} as const;

export type Gender = (typeof Gender)[keyof typeof Gender];
